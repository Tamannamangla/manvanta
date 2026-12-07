/**
 * Google index status of every sitemap URL, through the Search Console URL Inspection API
 * (via `rork connect call google-search-console …`, the owner's connected account).
 *
 * Run from the project root: bun web-manvanta-essentials/scripts/google-index-report.ts [concurrency]
 * Output: web-manvanta-essentials/reports/google-index-<date>.json and .csv
 * Quota: 2,000 inspections a day per property, so one full run (361) is well within it.
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { fetchSitemapXml } from "./sitemap-xml.mjs";

const SITE = "sc-domain:manvantaessentials.com";
const ORIGIN = "https://manvantaessentials.com";
const CONC = Number(process.argv[2] ?? 4);
const reports = join(import.meta.dir, "..", "reports");
const today = new Date().toISOString().slice(0, 10);

const sitemap = await fetchSitemapXml(ORIGIN);
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

type Row = {
  url: string; coverage: string; verdict: string; lastCrawl: string | null; googleCanonical: string | null; canonicalMatches: boolean;
  referringUrls: number; productSnippet: string; productSnippetIssues: string; error?: string;
};

async function inspect(url: string): Promise<Row> {
  for (let attempt = 0; attempt < 3; attempt++) {
    const p = Bun.spawn(
      ["rork", "connect", "call", "google-search-console", "GOOGLE_SEARCH_CONSOLE_INSPECT_URL", "--args", JSON.stringify({ site_url: SITE, inspection_url: url })],
      { stdout: "pipe", stderr: "pipe" },
    );
    const out = await new Response(p.stdout).text();
    await p.exited;
    try {
      const j = JSON.parse(out);
      const r = j?.data?.inspectionResult;
      if (!j.successful || !r) throw new Error(j?.error ?? "no result");
      const ix = r.indexStatusResult ?? {};
      const prod = (r.richResultsResult?.detectedItems ?? []).find((d: { richResultType: string }) => d.richResultType === "Product snippets");
      const issues = prod ? [...new Set(prod.items.flatMap((i: { issues?: { issueMessage: string }[] }) => (i.issues ?? []).map((x) => x.issueMessage)))] : [];
      return {
        url, coverage: ix.coverageState ?? "", verdict: ix.verdict ?? "", lastCrawl: ix.lastCrawlTime ?? null,
        googleCanonical: ix.googleCanonical ?? null, canonicalMatches: !ix.googleCanonical || ix.googleCanonical === url,
        referringUrls: (ix.referringUrls ?? []).length, productSnippet: prod ? (issues.length ? "error" : "valid") : "", productSnippetIssues: issues.join("; "),
      };
    } catch (e) {
      if (attempt === 2) return { url, coverage: "", verdict: "", lastCrawl: null, googleCanonical: null, canonicalMatches: true, referringUrls: 0, productSnippet: "", productSnippetIssues: "", error: String(e).slice(0, 200) };
      await Bun.sleep(5000 * (attempt + 1));
    }
  }
  throw new Error("unreachable");
}

const rows: Row[] = [];
const queue = [...urls];
await Promise.all(
  Array.from({ length: CONC }, async () => {
    while (queue.length) {
      rows.push(await inspect(queue.shift()!));
      if (rows.length % 25 === 0) console.error(`  …${rows.length}/${urls.length}`);
    }
  }),
);
rows.sort((a, b) => urls.indexOf(a.url) - urls.indexOf(b.url));

const section = (u: string) => {
  const p = u.replace(ORIGIN, "") || "/";
  if (p === "/") return "home";
  const s = p.split("/")[1];
  return p.split("/").length > 2 ? s : `top-level`;
};
const bySection: Record<string, Record<string, number>> = {};
for (const r of rows) {
  const s = section(r.url);
  const k = r.error ? "Not checked" : r.coverage || "Unknown";
  bySection[s] ??= {};
  bySection[s][k] = (bySection[s][k] ?? 0) + 1;
  bySection[s].total = (bySection[s].total ?? 0) + 1;
}
const coverage: Record<string, number> = {};
for (const r of rows) coverage[r.error ? "Not checked" : r.coverage || "Unknown"] = (coverage[r.error ? "Not checked" : r.coverage || "Unknown"] ?? 0) + 1;
const summary = {
  date: today, property: SITE, urls: urls.length, coverage, bySection,
  canonicalMismatches: rows.filter((r) => !r.canonicalMatches).map((r) => ({ url: r.url, google: r.googleCanonical })),
  productSnippetErrors: rows.filter((r) => r.productSnippet === "error").length,
  productSnippetIssues: [...new Set(rows.flatMap((r) => (r.productSnippetIssues ? r.productSnippetIssues.split("; ") : [])))],
};
const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
const cols = Object.keys(rows[0]) as (keyof Row)[];
writeFileSync(join(reports, `google-index-${today}.csv`), [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n"));
writeFileSync(join(reports, `google-index-${today}.json`), JSON.stringify({ summary, pages: rows }, null, 1));
console.log(JSON.stringify(summary, null, 1));
