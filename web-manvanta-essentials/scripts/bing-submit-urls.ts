/**
 * Uses Bing's daily URL Submission quota on the most important sitemap pages Bing has not crawled
 * yet (highest sitemap priority first). IndexNow already notifies Bing of every change; this is
 * an extra, direct push for pages still missing from Bing.
 *
 *   rork env run -- bun web-manvanta-essentials/scripts/bing-submit-urls.ts <bing-report.json>
 *
 * The report comes from bing-report.ts. Needs BING_WEBMASTER_API_KEY; the key is never printed.
 */
import { fetchSitemapXml } from "./sitemap-xml.mjs";
const KEY = process.env.BING_WEBMASTER_API_KEY?.trim();
if (!KEY) throw new Error("BING_WEBMASTER_API_KEY is not set");
const REPORT = process.argv[2];
if (!REPORT) throw new Error("Pass the bing-report.json path");
const SITE = "https://manvantaessentials.com/";
const BASE = "https://ssl.bing.com/webmaster/api.svc/json/";
const hide = (s: string) => s.split(KEY).join("•••");

async function call<T>(method: string, params: Record<string, string>, body?: unknown): Promise<T> {
  const u = new URL(BASE + method);
  u.searchParams.set("apikey", KEY!);
  for (const [k, v] of Object.entries(params)) u.searchParams.set(k, v);
  const res = await fetch(u, { method: body ? "POST" : "GET", headers: { "Content-Type": "application/json; charset=utf-8" }, body: body ? JSON.stringify(body) : undefined });
  const text = await res.text();
  if (!res.ok) throw new Error(`${method}: HTTP ${res.status} ${hide(text).slice(0, 300)}`);
  return (text ? (JSON.parse(text) as { d: T }).d : null) as T;
}

type Page = { url: string; lastCrawled: string | null; error?: string };
const report = (await Bun.file(REPORT).json()) as { pages?: Page[] };
const crawled = new Set((report.pages ?? []).filter((p) => p.lastCrawled).map((p) => p.url));

const xml = await fetchSitemapXml(SITE);
const entries = [...xml.matchAll(/<loc>([^<]+)<\/loc>[\s\S]*?<priority>([\d.]+)<\/priority>/g)].map((m, i) => ({ url: m[1]!, priority: Number(m[2]), i }));
const todo = entries.filter((e) => !crawled.has(e.url)).sort((a, b) => b.priority - a.priority || a.i - b.i);

const quota = await call<{ DailyQuota: number; MonthlyQuota: number }>("GetUrlSubmissionQuota", { siteUrl: SITE });
const n = Math.min(quota.DailyQuota, quota.MonthlyQuota, todo.length);
console.log(`Not yet crawled by Bing: ${todo.length}. Quota left today: ${quota.DailyQuota} (month ${quota.MonthlyQuota}).`);
if (n > 0) {
  const urlList = todo.slice(0, n).map((e) => e.url);
  await call("SubmitUrlBatch", {}, { siteUrl: SITE, urlList });
  console.log(`Submitted ${n} URLs directly to Bing:`);
  for (const u of urlList) console.log(`  ${u.replace("https://manvantaessentials.com", "") || "/"}`);
  const after = await call<{ DailyQuota: number }>("GetUrlSubmissionQuota", { siteUrl: SITE });
  console.log(`Quota left today after submitting: ${after.DailyQuota}`);
}
