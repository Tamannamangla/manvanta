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
 * State lives in KV: the known URL list, each page's fingerprint, a cursor and the last 30 runs.
 */

const HOST = "manvantaessentials.com";
const SITE = `https://${HOST}`;
export const INDEXNOW_KEY = "022b8f9a741ed5d0f2e41c15b8f6abd0";
const PAGES_PER_RUN = 30;
const LOG_SIZE = 30;

const K_KNOWN = "indexnow:known";
const K_HASHES = "indexnow:hashes";
const K_CURSOR = "indexnow:cursor";
const K_LOG = "indexnow:log";

export interface IndexNowRun {
  at: string;
  trigger: "cron" | "manual";
  sitemapUrls: number;
  checked: number;
  added: string[];
  removed: string[];
  changed: string[];
  /** HTTP status from api.indexnow.org, or null when nothing needed submitting. */
  status: number | null;
  error?: string;
}

export interface IndexNowStatus {
  key: string;
  keyLocation: string;
  schedule: string;
  knownUrls: number;
  fingerprinted: number;
  lastRun: IndexNowRun | null;
  lastSubmission: IndexNowRun | null;
  runs: IndexNowRun[];
}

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

async function sitemapUrls(): Promise<string[]> {
  const res = await fetch(`${SITE}/sitemap.xml`, { headers: { "User-Agent": "ManvantaIndexNow/1.0" }, cf: { cacheTtl: 0 } } as RequestInit);
  if (!res.ok) throw new Error(`Sitemap returned HTTP ${res.status}`);
  const xml = await res.text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]!.trim()).filter((u) => u.startsWith(SITE));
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

export async function submitToIndexNow(urls: string[]): Promise<number> {
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: INDEXNOW_KEY, keyLocation: `${SITE}/${INDEXNOW_KEY}.txt`, urlList: urls.slice(0, 10000) }),
  });
  return res.status;
}

async function logRun(kv: KVNamespace, run: IndexNowRun) {
  const log = (await kv.get<IndexNowRun[]>(K_LOG, "json")) ?? [];
  await kv.put(K_LOG, JSON.stringify([run, ...log].slice(0, LOG_SIZE)));
}

/** One pass. `all` (owner's "Send every page now") submits the whole sitemap. */
export async function runIndexNow(kv: KVNamespace, trigger: "cron" | "manual", all = false): Promise<IndexNowRun> {
  const run: IndexNowRun = { at: new Date().toISOString(), trigger, sitemapUrls: 0, checked: 0, added: [], removed: [], changed: [], status: null };
  try {
    const urls = await sitemapUrls();
    run.sitemapUrls = urls.length;
    const known = await kv.get<string[]>(K_KNOWN, "json");
    const hashes = (await kv.get<Record<string, string>>(K_HASHES, "json")) ?? {};
    const current = new Set(urls);

    if (known) {
      const before = new Set(known);
      run.added = urls.filter((u) => !before.has(u));
      run.removed = known.filter((u) => !current.has(u));
    }
    for (const u of Object.keys(hashes)) if (!current.has(u)) delete hashes[u];

    // Fingerprint the next slice of pages (new pages are recorded when the cursor reaches them).
    let cursor = Number(await kv.get(K_CURSOR)) || 0;
    if (cursor >= urls.length) cursor = 0;
    const slice = urls.slice(cursor, cursor + PAGES_PER_RUN);
    const prints = await Promise.all(slice.map((u) => fingerprint(u)));
    const pending: Record<string, string> = {};
    slice.forEach((u, i) => {
      const fp = prints[i];
      if (!fp) return;
      run.checked++;
      if (hashes[u] && hashes[u] !== fp && !run.added.includes(u)) {
        run.changed.push(u);
        pending[u] = fp;
      } else hashes[u] = fp;
    });
    cursor = cursor + PAGES_PER_RUN >= urls.length ? 0 : cursor + PAGES_PER_RUN;

    const submit = all ? urls : [...run.added, ...run.changed, ...run.removed];
    if (submit.length) run.status = await submitToIndexNow(submit);
    if (all) run.changed = ["(every page in the sitemap)"];
    const ok = run.status === null || run.status === 200 || run.status === 202;
    if (!ok) run.error = `IndexNow answered HTTP ${run.status}; these URLs will be sent again next run.`;

    // Only remember new and removed URLs once IndexNow accepted them, so a failure retries.
    if (ok) await kv.put(K_KNOWN, JSON.stringify(urls));
    // A changed page keeps its old fingerprint until IndexNow accepted it, so a failure retries.
    if (ok) Object.assign(hashes, pending);
    await kv.put(K_HASHES, JSON.stringify(hashes));
    if (ok) await kv.put(K_CURSOR, String(cursor));
  } catch (err) {
    run.error = err instanceof Error ? err.message : String(err);
  }
  await logRun(kv, run);
  return run;
}

export async function indexNowStatus(kv: KVNamespace): Promise<IndexNowStatus> {
  const [known, hashes, log] = await Promise.all([
    kv.get<string[]>(K_KNOWN, "json"),
    kv.get<Record<string, string>>(K_HASHES, "json"),
    kv.get<IndexNowRun[]>(K_LOG, "json"),
  ]);
  const runs = log ?? [];
  return {
    key: INDEXNOW_KEY,
    keyLocation: `${SITE}/${INDEXNOW_KEY}.txt`,
    schedule: "Every 15 minutes",
    knownUrls: known?.length ?? 0,
    fingerprinted: Object.keys(hashes ?? {}).length,
    lastRun: runs[0] ?? null,
    lastSubmission: runs.find((r) => r.status !== null) ?? null,
    runs,
  };
}
