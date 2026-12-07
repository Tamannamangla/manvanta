/**
 * Bing index report: for every page in the live sitemap, keeps three things apart:
 *   1. SUBMITTED  – how Bing was told about the page (sitemap, IndexNow, direct URL submission)
 *   2. CRAWLED    – Bing's own discovery and last-crawl dates (GetUrlInfo)
 *   3. INDEXED    – evidence the page is in Bing's index: it earned search impressions
 *                   (GetPageStats), plus Bing's site-wide "pages in index" count (GetCrawlStats).
 *
 *   rork env run -- bun web-manvanta-essentials/scripts/bing-index-report.ts
 *
 * Writes reports/bing-index-<date>.csv and .json. Bing throttles per-page lookups ("ThrottleHost"),
 * so they run one at a time with back-off; a page that stays throttled is reported as "not checked",
 * never as "not crawled". Needs BING_WEBMASTER_API_KEY; the key is never printed.
 */
import { fetchSitemapXml } from "./sitemap-xml.mjs";
const KEY = process.env.BING_WEBMASTER_API_KEY?.trim();
if (!KEY) throw new Error("BING_WEBMASTER_API_KEY is not set");
const SITE = "https://manvantaessentials.com/";
const API = "https://manvanta-enquiry-api.rork.app/indexnow/status";
const BASE = "https://ssl.bing.com/webmaster/api.svc/json/";
const DIR = new URL("../reports/", import.meta.url).pathname;
const hide = (s: string) => s.split(KEY).join("•••");
const day = (v: unknown) => {
  const ms = Number(String(v ?? "").match(/Date\((-?\d+)/)?.[1]);
  return ms > 0 ? new Date(ms).toISOString().slice(0, 10) : null;
};

async function call<T>(method: string, params: Record<string, string> = {}): Promise<T> {
  const u = new URL(BASE + method);
  u.searchParams.set("apikey", KEY!);
  u.searchParams.set("siteUrl", SITE);
  for (const [k, v] of Object.entries(params)) u.searchParams.set(k, v);
  const res = await fetch(u);
  const text = await res.text();
  if (!res.ok) throw new Error(`${method}: HTTP ${res.status} ${hide(text).slice(0, 200)}`);
  return (JSON.parse(text) as { d: T }).d;
}

const section = (url: string) => {
  const p = new URL(url).pathname.split("/").filter(Boolean);
  if (p.length === 0) return "Home";
  if (p.length === 1) return ["food-ingredients", "industrial-chemicals", "specialty-materials", "products"].includes(p[0]!) ? "Category pages" : "Hubs and company pages";
  return ({ product: "Product pages", products: "Category pages", guides: "Buyer guides", industries: "Industry pages", locations: "Location pages", ingredients: "Ingredient pages", applications: "Application pages", tools: "Tools" } as Record<string, string>)[p[0]!] ?? "Other";
};

// ---- Sitemap and submissions -------------------------------------------------------------
const xml = await fetchSitemapXml(SITE);
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]!);
const feeds = await call<{ Url: string; Status: string; UrlCount: number; Submitted: string; LastCrawled: string }[]>("GetFeeds");
const feed = feeds.find((f) => f.Url === `${SITE}sitemap.xml`);

const direct = new Map<string, string>();
for (const b of (await Bun.file(`${DIR}bing-url-submissions.json`).json().catch(() => [])) as { date: string; urls: string[] }[])
  for (const u of b.urls) direct.set(u, b.date);

type Run = { at: string; status: number | null; added: string[]; changed: string[]; removed: string[]; retried?: string[] };
const indexNow = new Map<string, string>();
let indexNowRuns: Run[] = [];
try {
  const s = (await (await fetch(API)).json()) as { runs: Run[] };
  indexNowRuns = s.runs;
  for (const r of [...s.runs].reverse())
    if (r.status === 200 || r.status === 202) for (const u of [...r.added, ...r.changed, ...(r.retried ?? [])]) indexNow.set(u, r.at.slice(0, 10));
} catch (err) {
  console.warn(`IndexNow status unavailable: ${err instanceof Error ? err.message : err}`);
}
// Every sitemap page was sent to IndexNow when Phase 3 went live (scripts/indexnow.mjs, HTTP 200).
const INDEXNOW_FULL_SUBMIT = "2026-11-30";

// ---- Index evidence ----------------------------------------------------------------------
const pageStats = await call<{ Query: string; Impressions: number; Clicks: number }[]>("GetPageStats");
const impressions = new Map<string, number>();
for (const p of pageStats) impressions.set(p.Query, (impressions.get(p.Query) ?? 0) + p.Impressions);
const crawlStats = await call<{ Date: string; InIndex: number; CrawledPages: number; CrawlErrors: number }[]>("GetCrawlStats");
const latest = crawlStats.at(-1);
const issues = await call<unknown[]>("GetCrawlIssues");

// ---- Crawl status, one page at a time ----------------------------------------------------
type Row = { url: string; section: string; sitemap: string; indexNow: string; directSubmit: string; discovered: string; lastCrawled: string; impressions: number; status: string };
const rows: Row[] = [];
let throttledInARow = 0;
for (const [i, url] of urls.entries()) {
  let info: { DiscoveryDate?: string; LastCrawledDate?: string } | null = null;
  let checked = false;
  for (let attempt = 0; attempt < 4 && !checked; attempt++) {
    try {
      info = await call("GetUrlInfo", { url });
      checked = true;
      throttledInARow = 0;
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (!/Throttle/i.test(msg)) { checked = true; break; } // e.g. "not found": Bing does not know the URL
      await Bun.sleep(8000 * (attempt + 1));
    }
  }
  if (!checked) throttledInARow++;
  const discovered = day(info?.DiscoveryDate) ?? "";
  const lastCrawled = day(info?.LastCrawledDate) ?? "";
  const imp = impressions.get(url) ?? 0;
  rows.push({
    url, section: section(url),
    sitemap: feed ? day(feed.Submitted) ?? "" : "",
    indexNow: indexNow.get(url) ?? INDEXNOW_FULL_SUBMIT,
    directSubmit: direct.get(url) ?? "",
    discovered, lastCrawled, impressions: imp,
    status: imp > 0 ? "Indexed (has impressions)" : lastCrawled ? "Crawled" : discovered ? "Discovered, not crawled yet" : checked ? "Not discovered yet" : "Not checked (Bing throttled)",
  });
  if ((i + 1) % 25 === 0) console.log(`  …${i + 1}/${urls.length}`);
  if (throttledInARow >= 15) { // Bing has stopped answering for now: record the rest as not checked
    for (const u of urls.slice(i + 1)) rows.push({ url: u, section: section(u), sitemap: feed ? day(feed.Submitted) ?? "" : "", indexNow: indexNow.get(u) ?? INDEXNOW_FULL_SUBMIT, directSubmit: direct.get(u) ?? "", discovered: "", lastCrawled: "", impressions: impressions.get(u) ?? 0, status: "Not checked (Bing throttled)" });
    break;
  }
  await Bun.sleep(3000);
}

// ---- Output ------------------------------------------------------------------------------
const today = new Date().toISOString().slice(0, 10);
const bySection: Record<string, Record<string, number>> = {};
for (const r of rows) {
  const s = (bySection[r.section] ??= { total: 0, submitted: 0, directSubmit: 0, discovered: 0, crawled: 0, indexed: 0, notChecked: 0 });
  s.total!++;
  s.submitted!++;
  if (r.directSubmit) s.directSubmit!++;
  if (r.discovered || r.lastCrawled) s.discovered!++;
  if (r.lastCrawled) s.crawled!++;
  if (r.impressions > 0) s.indexed!++;
  if (r.status.startsWith("Not checked")) s.notChecked!++;
}
const summary = {
  date: today,
  sitemap: feed ? { status: feed.Status, urls: feed.UrlCount, submitted: day(feed.Submitted), lastReadByBing: day(feed.LastCrawled) } : null,
  sitemapUrls: urls.length,
  bingPagesInIndex: latest ? latest.InIndex : null,
  pagesWithImpressions: pageStats.length,
  crawlIssues: issues.length,
  indexNowRunsLogged: indexNowRuns.length,
  bySection,
};
const csvCell = (v: unknown) => `"${String(v).replace(/"/g, '""')}"`;
const csv = [
  "Page,Section,Sitemap submitted,IndexNow submitted,Direct URL submission,Bing discovered,Bing last crawled,Bing impressions,Status",
  ...rows.map((r) => [r.url, r.section, r.sitemap, r.indexNow, r.directSubmit, r.discovered, r.lastCrawled, r.impressions, r.status].map(csvCell).join(",")),
].join("\n");
await Bun.write(`${DIR}bing-index-${today}.csv`, csv + "\n");
await Bun.write(`${DIR}bing-index-${today}.json`, JSON.stringify({ summary, pages: rows }, null, 2) + "\n");
console.log(JSON.stringify(summary, null, 2));
