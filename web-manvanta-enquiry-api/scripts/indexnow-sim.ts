/**
 * Simulates the automatic IndexNow job against the LIVE site with an in-memory store and a fake
 * IndexNow endpoint, so nothing is really submitted. Proves:
 *   - the first run only records a baseline (no submission);
 *   - unchanged pages are never submitted again (a full cycle over every page sends nothing);
 *   - a new and an edited page are submitted once;
 *   - a failed submission (HTTP 500, then a network error) is queued and retried until accepted;
 *   - each page's last-changed date moves only when its content changes.
 *
 *   bun web-manvanta-enquiry-api/scripts/indexnow-sim.ts
 */
import { indexNowStatus, runIndexNow, type IndexNowRun, type Submitter } from "../indexnow";

const store = new Map<string, string>();
const kv = {
  get: async (k: string, t?: string) => {
    const v = store.get(k);
    return v == null ? null : t === "json" ? JSON.parse(v) : v;
  },
  put: async (k: string, v: string) => void store.set(k, v),
} as unknown as KVNamespace;

const sent: string[][] = [];
let mode: "ok" | "500" | "network" = "ok";
const fake: Submitter = async (urls) => {
  if (mode === "network") throw new Error("connect timeout");
  sent.push(urls);
  return mode === "500" ? 500 : 200;
};
const path = (u: string) => u.replace("https://manvantaessentials.com", "") || "/";
const results: { step: string; pass: boolean; detail: string }[] = [];
const expect = (step: string, pass: boolean, r: IndexNowRun) =>
  results.push({
    step,
    pass,
    detail: `checked ${r.checked}, new ${r.added.length}, edited ${r.changed.length}, retried ${r.retried?.length ?? 0}, submitted ${r.submitted ?? 0}, status ${r.status ?? "nothing to send"}${r.error ? ` (${r.error})` : ""}`,
  });
const run = () => runIndexNow(kv, "cron", false, fake);

// 1. Baseline.
let r = await run();
expect("1. First run records a baseline and sends nothing", r.status === null && sent.length === 0, r);

// 2. A full cycle over every page with no changes sends nothing.
const cycles = Math.ceil(r.sitemapUrls / 30);
let quiet = true;
let checked = r.checked;
for (let i = 1; i < cycles + 1; i++) {
  r = await run();
  checked += r.checked;
  if (r.status !== null) quiet = false;
}
expect(`2. ${cycles} more runs (every page re-checked, ${checked} checks): nothing re-sent`, quiet && sent.length === 0, r);
const lastmodBefore = JSON.parse(store.get("indexnow:lastmod")!) as Record<string, string>;

// 3. One new page and one edited page, and IndexNow fails with HTTP 500.
const known = JSON.parse(store.get("indexnow:known")!) as string[];
const newPage = known.find((u) => u.endsWith("/ingredients/xanthan-gum"))!;
store.set("indexnow:known", JSON.stringify(known.filter((u) => u !== newPage)));
const hashes = JSON.parse(store.get("indexnow:hashes")!) as Record<string, string>;
store.set("indexnow:cursor", "0");
const edited = [...known].sort()[3]!;
hashes[edited] = "old-fingerprint";
store.set("indexnow:hashes", JSON.stringify(hashes));
mode = "500";
r = await run();
const queue1 = Object.keys(JSON.parse(store.get("indexnow:pending")!));
expect(`3. New ${path(newPage)} + edited ${path(edited)}; IndexNow answers 500: both queued`, r.status === 500 && queue1.length === 2, r);

// 4. Next run: IndexNow unreachable. Still queued, attempts counted.
mode = "network";
r = await run();
const queue2 = JSON.parse(store.get("indexnow:pending")!) as Record<string, { attempts: number }>;
expect("4. Next run, IndexNow unreachable: retried, still queued (2 attempts)", r.status === 0 && r.retried?.length === 2 && Object.values(queue2).every((p) => p.attempts === 2), r);

// 5. IndexNow recovers: the queued URLs are sent and the queue empties.
mode = "ok";
r = await run();
const last = sent.at(-1) ?? [];
expect("5. IndexNow recovers: both retried URLs accepted (HTTP 200), queue empty", r.status === 200 && last.includes(newPage) && last.includes(edited) && store.get("indexnow:pending") === "{}", r);

// 6. Settled: nothing is sent again.
const before = sent.length;
for (let i = 0; i < 3; i++) r = await run();
expect("6. Three more runs: nothing re-sent", sent.length === before, r);

// 7. Last-changed dates: only the edited and new page moved.
const lastmodAfter = JSON.parse(store.get("indexnow:lastmod")!) as Record<string, string>;
const moved = Object.keys(lastmodAfter).filter((u) => lastmodAfter[u] !== lastmodBefore[u]);
results.push({ step: "7. Last-changed date moved only for the new and the edited page", pass: moved.length <= 2 && moved.every((u) => u === edited || u === newPage), detail: `moved: ${moved.map(path).join(", ") || "none"}` });

const s = await indexNowStatus(kv);
console.log(JSON.stringify({ results, totals: s.totals, fakeSubmissions: sent.map((b) => b.map(path)) }, null, 2));
if (results.some((x) => !x.pass)) process.exit(1);
