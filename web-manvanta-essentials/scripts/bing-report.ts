/**
 * Bing Webmaster Tools setup and health report, through Bing's official Webmaster API.
 *
 *   rork env run -- bun web-manvanta-essentials/scripts/bing-report.ts [outFile.json]
 *
 * Needs BING_WEBMASTER_API_KEY (Bing Webmaster > Settings > API access). It:
 *  1. finds manvantaessentials.com in the account (adds it, then verifies through the live
 *     BingSiteAuth.xml file, when it is missing or unverified);
 *  2. submits https://manvantaessentials.com/sitemap.xml when Bing does not have it yet;
 *  3. reads the sitemap status, crawl stats (pages in index, errors, robots blocks), crawl issues,
 *     the URL submission quota, and crawl details for every sitemap URL;
 *  4. writes everything to a JSON file and prints a summary. The key is never printed.
 */
const KEY = process.env.BING_WEBMASTER_API_KEY?.trim();
if (!KEY) throw new Error("BING_WEBMASTER_API_KEY is not set");
const SITE = "https://manvantaessentials.com/";
const SITEMAP = "https://manvantaessentials.com/sitemap.xml";
const OUT = process.argv[2] ?? `${process.env.TMPDIR ?? "/tmp"}/bing-report.json`;
const BASE = "https://ssl.bing.com/webmaster/api.svc/json/";

const hide = (s: string) => s.split(KEY).join("•••");

async function call<T>(method: string, params: Record<string, string> = {}, body?: unknown): Promise<T> {
  const u = new URL(BASE + method);
  u.searchParams.set("apikey", KEY!);
  for (const [k, v] of Object.entries(params)) u.searchParams.set(k, v);
  const res = await fetch(u, {
    method: body ? "POST" : "GET",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`${method}: HTTP ${res.status} ${hide(text).slice(0, 300)}`);
  return (text ? (JSON.parse(text) as { d: T }).d : null) as T;
}

/** "/Date(1316213995040-0700)/" → ISO date. */
const date = (v: unknown) => {
  const m = typeof v === "string" ? v.match(/\/Date\((-?\d+)/) : null;
  if (!m) return null;
  const t = Number(m[1]);
  return t > 0 ? new Date(t).toISOString().slice(0, 10) : null;
};

type Site = { Url: string; IsVerified: boolean; AuthenticationCode: string };
const report: Record<string, unknown> = { generatedAt: new Date().toISOString() };
const step = async <T>(name: string, fn: () => Promise<T>): Promise<T | null> => {
  try {
    const v = await fn();
    report[name] = v;
    return v;
  } catch (e) {
    report[`${name}Error`] = hide(e instanceof Error ? e.message : String(e));
    console.log(`! ${name}: ${report[`${name}Error`]}`);
    return null;
  }
};

// 1. Site and ownership
const norm = (u: string) => u.replace(/^https?:\/\//, "").replace(/\/+$/, "").replace(/^www\./, "");
let sites = (await call<Site[]>("GetUserSites")) ?? [];
report.accountSites = sites.map((s) => ({ url: s.Url, verified: s.IsVerified }));
let site = sites.find((s) => norm(s.Url) === "manvantaessentials.com" && s.Url.startsWith("https")) ?? sites.find((s) => norm(s.Url) === "manvantaessentials.com");
if (!site) {
  await step("addSite", () => call("AddSite", {}, { siteUrl: SITE }));
  sites = (await call<Site[]>("GetUserSites")) ?? [];
  site = sites.find((s) => norm(s.Url) === "manvantaessentials.com");
}
if (!site) throw new Error("Could not find or add manvantaessentials.com in this Bing account");
const siteUrl = site.Url;
const liveAuth = await (await fetch("https://manvantaessentials.com/BingSiteAuth.xml")).text();
report.site = { url: siteUrl, verifiedBefore: site.IsVerified, authCode: site.AuthenticationCode, liveFileMatches: liveAuth.includes(site.AuthenticationCode) };
if (!site.IsVerified) {
  await step("verifySite", () => call<boolean>("VerifySite", {}, { siteUrl }));
  sites = (await call<Site[]>("GetUserSites")) ?? [];
  site = sites.find((s) => s.Url === siteUrl) ?? site;
}
(report.site as Record<string, unknown>).verified = site.IsVerified;
console.log(`Site ${siteUrl}: ${site.IsVerified ? "verified" : "NOT verified"} (BingSiteAuth.xml ${(report.site as { liveFileMatches: boolean }).liveFileMatches ? "matches" : "does not match"} this account)`);

if (site.IsVerified) {
  // 2. Sitemap
  type Feed = { Url: string; Status: string; UrlCount: number; Submitted: string; LastCrawled: string; Type: string; FileSize: number };
  let feeds = (await step("feedsBefore", () => call<Feed[]>("GetFeeds", { siteUrl }))) ?? [];
  if (!feeds.some((f) => f.Url.replace(/\/$/, "") === SITEMAP)) {
    await step("submitFeed", () => call("SubmitFeed", {}, { siteUrl, feedUrl: SITEMAP }));
    report.sitemapSubmittedNow = true;
    feeds = (await call<Feed[]>("GetFeeds", { siteUrl })) ?? [];
  } else report.sitemapSubmittedNow = false;
  report.feeds = feeds.map((f) => ({ url: f.Url, type: f.Type, status: f.Status, urlCount: f.UrlCount, submitted: date(f.Submitted), lastCrawled: date(f.LastCrawled), sizeBytes: f.FileSize }));

  // 3. Health
  type Crawl = { Date: string; CrawledPages: number; InIndex: number; CrawlErrors: number; BlockedByRobotsTxt: number; Code2xx: number; Code301: number; Code302: number; Code4xx: number; Code5xx: number; AllOtherCodes: number; InLinks: number; ContainsMalware: number };
  const crawl = (await step("crawlStatsRaw", () => call<Crawl[]>("GetCrawlStats", { siteUrl }))) ?? [];
  report.crawlStats = crawl
    .map((c) => ({ date: date(c.Date), crawled: c.CrawledPages, inIndex: c.InIndex, errors: c.CrawlErrors, robotsBlocked: c.BlockedByRobotsTxt, ok2xx: c.Code2xx, r301: c.Code301, r302: c.Code302, e4xx: c.Code4xx, e5xx: c.Code5xx, other: c.AllOtherCodes, malware: c.ContainsMalware }))
    .sort((a, b) => String(a.date).localeCompare(String(b.date)));
  delete report.crawlStatsRaw;
  type Issue = { Url: string; HttpCode: number; Issues: number; InLinks: number };
  const issues = (await step("crawlIssuesRaw", () => call<Issue[]>("GetCrawlIssues", { siteUrl }))) ?? [];
  report.crawlIssues = issues.map((i) => ({ url: i.Url, http: i.HttpCode, issueFlags: i.Issues, inLinks: i.InLinks }));
  delete report.crawlIssuesRaw;
  await step("urlSubmissionQuota", () => call("GetUrlSubmissionQuota", { siteUrl }));

  // Per-URL crawl details for every sitemap page.
  const xml = await (await fetch(SITEMAP)).text();
  const all = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]!);
  // Bing throttles per-page lookups hard, so check a sample: every top-level page plus up to
  // SAMPLE_PER_SECTION pages of each section (products, guides, industries…). SAMPLE_PER_SECTION=0 checks all.
  const per = Number(process.env.SAMPLE_PER_SECTION ?? 4);
  const section = (u: string) => new URL(u).pathname.split("/").filter(Boolean);
  const seen: Record<string, number> = {};
  const urls = per === 0 ? all : all.filter((u) => {
    const p = section(u);
    if (p.length <= 1) return true;
    seen[p[0]!] = (seen[p[0]!] ?? 0) + 1;
    return seen[p[0]!]! <= per;
  });
  report.sitemapUrlCount = all.length;
  type Info = { Url: string; HttpStatus: number; DiscoveryDate: string; LastCrawledDate: string; DocumentSize: number; AnchorCount: number };
  const pages: { url: string; http: number; discovered: string | null; lastCrawled: string | null; size: number; error?: string }[] = [];
  // One at a time: Bing answers "ThrottleHost" to parallel lookups, so back off and retry.
  for (const url of urls) {
    let row: (typeof pages)[number] | null = null;
    for (let attempt = 0; attempt < 5 && !row; attempt++) {
      try {
        const d = await call<Info>("GetUrlInfo", { siteUrl, url });
        row = { url, http: d?.HttpStatus ?? 0, discovered: date(d?.DiscoveryDate), lastCrawled: date(d?.LastCrawledDate), size: d?.DocumentSize ?? 0 };
      } catch (e) {
        const msg = hide(String(e));
        if (/Throttle/i.test(msg) && attempt < 4) await Bun.sleep(4000 * (attempt + 1));
        else row = { url, http: 0, discovered: null, lastCrawled: null, size: 0, error: msg.slice(0, 160) };
      }
    }
    pages.push(row!);
    await Bun.sleep(2500);
  }
  report.pages = pages;
  const crawled = pages.filter((p) => p.lastCrawled);
  const known = pages.filter((p) => p.discovered || p.lastCrawled);
  report.pageSummary = {
    sitemapUrls: all.length,
    sampled: urls.length,
    knownToBing: known.length,
    crawled: crawled.length,
    notYetDiscovered: pages.length - known.length,
    nonOkStatus: crawled.filter((p) => p.http && p.http !== 200).map((p) => `${p.http} ${p.url}`),
    lookupErrors: pages.filter((p) => p.error).length,
  };

  const latest = (report.crawlStats as { inIndex: number; date: string | null }[]).at(-1);
  console.log(`Sitemap: ${(report.feeds as { status: string; urlCount: number }[]).map((f) => `${f.status} (${f.urlCount} URLs)`).join(", ") || "none"}${report.sitemapSubmittedNow ? " — submitted now" : ""}`);
  console.log(`Pages in Bing's index (crawl stats): ${latest ? `${latest.inIndex} on ${latest.date}` : "no data yet"}`);
  console.log(`Sampled sitemap pages known to Bing: ${known.length}/${urls.length} (of ${all.length}), crawled ${crawled.length}`);
  console.log(`Crawl issues listed by Bing: ${issues.length}`);
}

await Bun.write(OUT, JSON.stringify(report, null, 2));
console.log(`Report written to ${OUT}`);
