/**
 * Automatic IndexNow: tells Bing (and Copilot, Yandex, Seznam, Naver) about new, changed and
 * removed pages of manvantaessentials.com without anyone running a script.
 *
 * Rork's cron calls POST /cron/indexnow every 15 minutes. Each run:
 *  1. reads the live sitemap;
 *  2. submits URLs that are new in it (a new product, guide or page) and URLs that left it;
 *  3. re-reads the next 30 pages in turn and fingerprints their visible text, title, description
 *     and canonical, submitting the ones whose fingerprint changed (an edited product or guide, or
 *     a code publish that changed a page). Every page is re-checked about every 3½ hours.
 * The first run only records what exists (the whole site was submitted when Phase 3 went live).
 *
 * Unchanged pages are never re-sent: a page is submitted only when it is new, removed, or its
 * fingerprint differs from the one already stored.
 * Failed submissions are retried: when IndexNow does not accept a batch (an HTTP error, a timeout,
 * a network failure), every URL in it goes into a retry queue that each following run sends again,
 * together with anything new, until IndexNow accepts it.
 *
 * State lives in KV: the known URL list, each page's fingerprint and last-changed date, a cursor,
 * the retry queue, running totals and the last 300 runs (about three days).
 */

const HOST = "manvantaessentials.com";
const SITE = `https://${HOST}`;
export const INDEXNOW_KEY = "022b8f9a741ed5d0f2e41c15b8f6abd0";
const PAGES_PER_RUN = 30;
const LOG_SIZE = 300;
/** The day every page present before change tracking began was last sent in full (Phase 3). */
const BASELINE_DAY = "2026-11-30";

const K_KNOWN = "indexnow:known";
const K_HASHES = "indexnow:hashes";
const K_CURSOR = "indexnow:cursor";
const K_LOG = "indexnow:log";
const K_PENDING = "indexnow:pending";
const K_LASTMOD = "indexnow:lastmod";
const K_TOTALS = "indexnow:totals";

export interface PendingUrl {
  since: string;
  attempts: number;
  lastError: string;
}
export interface IndexNowTotals {
  since: string;
  runs: number;
  runsWithSubmission: number;
  urlsSubmitted: number;
  failedSubmissions: number;
}

export interface IndexNowRun {
  at: string;
  trigger: "cron" | "manual";
  sitemapUrls: number;
  checked: number;
  added: string[];
  removed: string[];
  changed: string[];
  /** URLs from earlier failed submissions, sent again in this run. */
  retried?: string[];
  /** How many URLs this run sent to IndexNow. */
  submitted?: number;
  /** HTTP status from api.indexnow.org (0 for a network failure), or null when nothing needed submitting. */
  status: number | null;
  error?: string;
}

export interface IndexNowStatus {
  key: string;
  keyLocation: string;
  schedule: string;
  knownUrls: number;
  fingerprinted: number;
  retryQueue: Record<string, PendingUrl>;
  totals: IndexNowTotals | null;
  lastRun: IndexNowRun | null;
  lastSubmission: IndexNowRun | null;
  runs: IndexNowRun[];
}

export type Submitter = (urls: string[]) => Promise<number>;

/** Rork signs each cron fire with HMAC-SHA256 of the raw body, keyed with CRON_SECRET. */
export async function verifyCronSignature(secret: string | undefined, body: string, header: string | null): Promise<boolean> {
  if (!secret || !header?.startsWith("sha256=")) return false;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(body)));
  const want = [...mac].map((b) => b.toString(16).padStart(2, "0")).join("");
  const got = header.slice(7).toLowerCase();
  if (got.length !== want.length) return false;
  let diff = 0;
  for (let i = 0; i < want.length; i++) diff |= want.charCodeAt(i) ^ got.charCodeAt(i);
  return diff === 0;
}

async function fetchSitemap(url: string): Promise<string> {
  const res = await fetch(url, { headers: { "User-Agent": "ManvantaIndexNow/1.0" }, cf: { cacheTtl: 0 } } as RequestInit);
  if (!res.ok) throw new Error(`Sitemap ${url} returned HTTP ${res.status}`);
  return res.text();
}

/** Every page URL in the live sitemap; a sitemap index is followed into its child sitemaps. */
async function sitemapUrls(): Promise<string[]> {
  const root = await fetchSitemap(`${SITE}/sitemap.xml`);
  const locs = (xml: string) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]!.trim());
  const xmls = /<sitemapindex/.test(root)
    ? await Promise.all(locs(root).filter((u) => u.startsWith(SITE)).map(fetchSitemap))
    : [root];
  const urls = xmls.flatMap(locs).filter((u) => u.startsWith(SITE));
  if (urls.length < 50) throw new Error(`Sitemap has only ${urls.length} URLs; skipping this run to be safe`);
  return [...new Set(urls)].sort();
}

/** What a search engine indexes: title, description, canonical and the body's visible text. */
export function fingerprintSource(html: string): string {
  const pick = (re: RegExp) => html.match(re)?.[1]?.trim() ?? "";
  const title = pick(/<title>([\s\S]*?)<\/title>/i);
  const desc = pick(/<meta name="description" content="([^"]*)"/i);
  const canon = pick(/<link rel="canonical" href="([^"]*)"/i);
  const body = (html.match(/<body[^>]*>([\s\S]*)<\/body>/i)?.[1] ?? html)
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<template[\s\S]*?<\/template>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  return `${title}\n${desc}\n${canon}\n${body}`;
}

async function sha256(text: string): Promise<string> {
  const d = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)));
  return [...d.slice(0, 12)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function fingerprint(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, { headers: { "User-Agent": "ManvantaIndexNow/1.0" }, redirect: "manual" });
    if (res.status !== 200) return null;
    return await sha256(fingerprintSource(await res.text()));
  } catch {
    return null;
  }
}

export const submitToIndexNow: Submitter = async (urls) => {
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: INDEXNOW_KEY, keyLocation: `${SITE}/${INDEXNOW_KEY}.txt`, urlList: urls.slice(0, 10000) }),
    signal: AbortSignal.timeout(20_000),
  });
  return res.status;
};

async function logRun(kv: KVNamespace, run: IndexNowRun) {
  const log = (await kv.get<IndexNowRun[]>(K_LOG, "json")) ?? [];
  await kv.put(K_LOG, JSON.stringify([run, ...log].slice(0, LOG_SIZE)));
}

/**
 * One pass. `all` (owner's "Send every page now") submits the whole sitemap.
 * `submit` is injectable so the retry and no-repeat behaviour can be tested without IndexNow.
 */
export async function runIndexNow(kv: KVNamespace, trigger: "cron" | "manual", all = false, submit: Submitter = submitToIndexNow): Promise<IndexNowRun> {
  const now = new Date();
  const today = now.toISOString().slice(0, 10);
  const run: IndexNowRun = { at: now.toISOString(), trigger, sitemapUrls: 0, checked: 0, added: [], removed: [], changed: [], retried: [], submitted: 0, status: null };
  try {
    const urls = await sitemapUrls();
    run.sitemapUrls = urls.length;
    const [known, storedHashes, storedLastmod, storedPending, cursorRaw] = await Promise.all([
      kv.get<string[]>(K_KNOWN, "json"),
      kv.get<Record<string, string>>(K_HASHES, "json"),
      kv.get<Record<string, string>>(K_LASTMOD, "json"),
      kv.get<Record<string, PendingUrl>>(K_PENDING, "json"),
      kv.get(K_CURSOR),
    ]);
    const hashes = storedHashes ?? {};
    const lastmod = storedLastmod ?? {};
    const pending = storedPending ?? {};
    const current = new Set(urls);

    if (known) {
      const before = new Set(known);
      run.added = urls.filter((u) => !before.has(u));
      run.removed = known.filter((u) => !current.has(u));
    }
    for (const u of Object.keys(hashes)) if (!current.has(u)) delete hashes[u];
    for (const u of Object.keys(lastmod)) if (!current.has(u)) delete lastmod[u];
    for (const u of run.added) lastmod[u] = today;
    // Pages already live when change tracking began: the day the whole site was last sent.
    for (const u of urls) lastmod[u] ??= BASELINE_DAY;

    // Fingerprint the next slice of pages (new pages are recorded when the cursor reaches them).
    let cursor = Number(cursorRaw) || 0;
    if (cursor >= urls.length) cursor = 0;
    const slice = urls.slice(cursor, cursor + PAGES_PER_RUN);
    const prints = await Promise.all(slice.map((u) => fingerprint(u)));
    slice.forEach((u, i) => {
      const fp = prints[i];
      if (!fp) return;
      run.checked++;
      if (hashes[u] && hashes[u] !== fp && !run.added.includes(u)) {
        run.changed.push(u);
        lastmod[u] = today;
      }
      hashes[u] = fp;
    });
    cursor = cursor + PAGES_PER_RUN >= urls.length ? 0 : cursor + PAGES_PER_RUN;

    const fresh = [...run.added, ...run.changed, ...run.removed];
    run.retried = Object.keys(pending).filter((u) => !fresh.includes(u));
    const batch = all ? urls : [...fresh, ...run.retried];
    if (batch.length) {
      run.submitted = batch.length;
      try {
        run.status = await submit(batch);
      } catch (err) {
        run.status = 0;
        run.error = `IndexNow could not be reached (${err instanceof Error ? err.message : String(err)})`;
      }
    }
    if (all) run.changed = ["(every page in the sitemap)"];
    const ok = run.status === null || run.status === 200 || run.status === 202;
    if (ok) {
      for (const u of batch) delete pending[u];
    } else {
      run.error ??= `IndexNow answered HTTP ${run.status}`;
      run.error += `; ${batch.length} URL(s) queued and sent again next run.`;
      for (const u of batch) {
        const p = pending[u];
        pending[u] = { since: p?.since ?? run.at, attempts: (p?.attempts ?? 0) + 1, lastError: String(run.status) };
      }
    }

    // Fingerprints always move forward: a failed batch is held in the retry queue instead, so the
    // cursor keeps moving and unchanged pages are never submitted again.
    await Promise.all([
      kv.put(K_KNOWN, JSON.stringify(urls)),
      kv.put(K_HASHES, JSON.stringify(hashes)),
      kv.put(K_LASTMOD, JSON.stringify(lastmod)),
      kv.put(K_PENDING, JSON.stringify(pending)),
      kv.put(K_CURSOR, String(cursor)),
    ]);
  } catch (err) {
    run.error = err instanceof Error ? err.message : String(err);
  }
  await logRun(kv, run);
  const t = (await kv.get<IndexNowTotals>(K_TOTALS, "json")) ?? { since: run.at, runs: 0, runsWithSubmission: 0, urlsSubmitted: 0, failedSubmissions: 0 };
  t.runs++;
  if (run.status !== null) {
    t.runsWithSubmission++;
    if (run.status === 200 || run.status === 202) t.urlsSubmitted += run.submitted ?? 0;
    else t.failedSubmissions++;
  }
  await kv.put(K_TOTALS, JSON.stringify(t));
  console.log(
    `indexnow_run trigger=${run.trigger} sitemap=${run.sitemapUrls} checked=${run.checked} added=${run.added.length} changed=${run.changed.length} removed=${run.removed.length} retried=${run.retried?.length ?? 0} submitted=${run.submitted ?? 0} status=${run.status ?? "none"}${run.error ? ` error=${JSON.stringify(run.error)}` : ""}`,
  );
  return run;
}

/** Each page's last-changed day, for the sitemap's <lastmod>. */
export async function indexNowLastmod(kv: KVNamespace): Promise<Record<string, string>> {
  return (await kv.get<Record<string, string>>(K_LASTMOD, "json")) ?? {};
}

export async function indexNowStatus(kv: KVNamespace): Promise<IndexNowStatus> {
  const [known, hashes, log, pending, totals] = await Promise.all([
    kv.get<string[]>(K_KNOWN, "json"),
    kv.get<Record<string, string>>(K_HASHES, "json"),
    kv.get<IndexNowRun[]>(K_LOG, "json"),
    kv.get<Record<string, PendingUrl>>(K_PENDING, "json"),
    kv.get<IndexNowTotals>(K_TOTALS, "json"),
  ]);
  const runs = log ?? [];
  return {
    key: INDEXNOW_KEY,
    keyLocation: `${SITE}/${INDEXNOW_KEY}.txt`,
    schedule: "Every 15 minutes",
    knownUrls: known?.length ?? 0,
    fingerprinted: Object.keys(hashes ?? {}).length,
    retryQueue: pending ?? {},
    totals: totals ?? null,
    lastRun: runs[0] ?? null,
    lastSubmission: runs.find((r) => r.status !== null) ?? null,
    runs,
  };
}
