/**
 * The 50 commercially most important pages, each with its target search, and where it stands today:
 * Google impressions / clicks / position (Search Console), Google index status, and how many
 * pages link to it from their main content (seo-product-audit / live crawl).
 *
 * Run: bun scripts/priority-pages.ts   (after google-index-report.ts and seo-product-audit.ts)
 * Output: reports/priority-pages-<date>.csv and .json
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fetchSitemapXml } from "./sitemap-xml.mjs";

const ORIGIN = "https://manvantaessentials.com";
const reports = join(import.meta.dir, "..", "reports");
const today = new Date().toISOString().slice(0, 10);
const latest = (re: RegExp) => readdirSync(reports).filter((f) => re.test(f)).sort().pop();
const load = (re: RegExp) => { const f = latest(re); return f ? JSON.parse(readFileSync(join(reports, f), "utf8")) : null; };

/** tier 1 = your named priority keywords; 2 = core category / money pages; 3 = supporting commercial pages. */
const PAGES: [path: string, target: string, tier: 1 | 2 | 3][] = [
  ["/", "food ingredients and chemicals supplier India (brand)", 1],
  ["/food-ingredients", "food ingredients suppliers in India", 1],
  ["/industrial-chemicals", "food chemicals suppliers / industrial ingredient suppliers", 1],
  ["/products/food-additives", "food additives suppliers", 1],
  ["/ingredients/food-preservatives", "food additives / preservatives supplier", 1],
  ["/products/dairy-ingredients", "dairy ingredients suppliers", 1],
  ["/ingredients/whey-protein", "whey protein concentrate supplier", 1],
  ["/product/dairy-ingredients--whey-protein-concentrate-wpc-80-regular-instant", "WPC 80 supplier", 1],
  ["/product/dairy-ingredients--whey-protein-concentrate-wpcf-80", "WPC 80 supplier (already shown by Google)", 1],
  ["/ingredients/milk-powder", "SMP / WMP suppliers", 1],
  ["/product/dairy-ingredients--milk-powders-skimmed-milk-powder-smp", "SMP suppliers", 1],
  ["/product/dairy-ingredients--milk-powders-whole-milk-powder-wmp", "WMP suppliers and distributors", 1],
  ["/products/cocoa-powder", "cocoa powder supplier", 1],
  ["/ingredients/xanthan-gum", "xanthan gum supplier", 1],
  ["/product/gums--xanthan-gum-xanthan-gum-80-200-mesh", "xanthan gum 200 mesh supplier", 1],
  ["/product/gums--guar-agar-guar-gum", "guar gum supplier", 1],
  ["/product/starch--maltodextrin", "maltodextrin supplier", 1],
  ["/product/sweeteners--sucralose", "sucralose suppliers", 1],
  ["/product/flavours--i-g-flavour-enhancer-disodium-inosinate-guanylate", "I+G suppliers", 1],
  ["/why-manvanta", "best / reliable chemical suppliers", 1],
  ["/guides/how-to-choose-a-reliable-chemical-supplier", "best chemical suppliers in India", 1],
  ["/products", "bulk food ingredients wholesaler", 2],
  ["/products/gums", "gums and stabilisers supplier", 2],
  ["/products/emulsifiers", "food / cake emulsifier supplier", 2],
  ["/products/sweeteners", "sweetener supplier", 2],
  ["/products/starch", "starch supplier", 2],
  ["/products/flavours", "flavour enhancer / MSG supplier", 2],
  ["/products/acids-preservatives", "citric acid / sodium benzoate supplier", 2],
  ["/products/bakery-ingredients", "bakery raw material supplier", 2],
  ["/products/plant-proteins", "soy / pea protein isolate supplier", 2],
  ["/ingredients/food-phosphates", "STPP / food phosphates supplier", 2],
  ["/locations/delhi", "food ingredients supplier Delhi NCR", 2],
  ["/locations/mumbai", "food ingredients supplier Mumbai", 2],
  ["/locations/ahmedabad", "food ingredients supplier Ahmedabad", 2],
  ["/product/cocoa-powder--natural-light-brown", "natural cocoa powder supplier", 3],
  ["/product/cocoa-powder--alkalized-dark-brown-s8-s9", "alkalized cocoa powder supplier", 3],
  ["/product/dairy-ingredients--whey-protein-concentrate-wpc-34-35", "WPC 35 supplier", 3],
  ["/product/dairy-ingredients--milk-protein-concentrate-mp85-uht-stable", "milk protein concentrate 85 supplier", 3],
  ["/product/emulsifiers--admul-emulsifier-sponge-5306-cake-gel-for-sponges", "sponge cake gel / cake emulsifier", 3],
  ["/product/emulsifiers--datem-powder-liquid", "DATEM supplier India", 3],
  ["/product/emulsifiers--gms-40-flakes-powder", "GMS 40 supplier", 3],
  ["/product/acids-preservatives--acids-citric-acid", "citric acid supplier", 3],
  ["/product/acids-preservatives--preservatives-sodium-benzoate", "sodium benzoate supplier", 3],
  ["/product/food-additives--phosphates-minerals-sodium-tripolyphosphate-stpp", "STPP supplier", 3],
  ["/product/flavours--savoury-enhancers-monosodium-glutamate-msg", "MSG supplier", 3],
  ["/product/plant-proteins--isolated-soy-protein", "soy protein isolate supplier", 3],
  ["/industries/bakery", "bakery ingredients supplier", 3],
  ["/industries/dairy", "dairy processing ingredients", 3],
  ["/industries/ice-cream", "ice cream stabiliser supplier", 3],
  ["/industries/confectionery", "confectionery ingredients supplier", 3],
];
if (PAGES.length !== 50 || new Set(PAGES.map((p) => p[0])).size !== 50) throw new Error(`expected 50 unique pages, got ${PAGES.length}`);

const gscPages = load(/^gsc-pages-.*\.json$/)?.rows ?? [];
const gscQP = load(/^gsc-query-page-.*\.json$/)?.rows ?? [];
const gIndex = load(/^google-index-.*\.json$/)?.pages ?? [];
const bing = load(/^bing-index-.*\.json$/)?.pages ?? [];
const sitemap = await fetchSitemapXml(ORIGIN);
const inSitemap = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(ORIGIN, "") || "/"));

// Inbound links from main content, counted live (menus/footer excluded), for these 50 pages only.
const norm = (h: string) => { const p = h.replace(ORIGIN, "").split(/[?#]/)[0]; return p === "" || p === "/" ? "/" : p.replace(/\/$/, ""); };
const inbound = new Map<string, number>();
const all = [...inSitemap];
const q = [...all];
await Promise.all(Array.from({ length: 8 }, async () => {
  while (q.length) {
    const p = q.shift()!;
    const html = await (await fetch(ORIGIN + p)).text();
    const s = html.indexOf("<main"), e = html.indexOf("</main>");
    const main = html.slice(s, e > s ? e : undefined);
    for (const h of new Set([...main.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)].map((m) => m[1]).filter((h) => h.startsWith("/")).map(norm))) {
      if (h !== p) inbound.set(h, (inbound.get(h) ?? 0) + 1);
    }
  }
}));

const rows = PAGES.map(([path, target, tier], i) => {
  const url = ORIGIN + (path === "/" ? "/" : path);
  const g = gscPages.find((r: { page: string }) => r.page === url);
  const top = gscQP.filter((r: { page: string }) => r.page === url).sort((a: { impressions: number }, b: { impressions: number }) => b.impressions - a.impressions).slice(0, 3);
  const gi = gIndex.find((r: { url: string }) => r.url === url);
  const b = bing.find((r: { url: string }) => r.url === url);
  return {
    rank: i + 1, tier, page: path, targetSearch: target, inSitemap: inSitemap.has(path),
    googleIndex: gi ? gi.coverage || gi.error || "" : "not checked",
    googleImpressions: g?.impressions ?? 0, googleClicks: g?.clicks ?? 0, googlePosition: g ? Math.round(g.position * 10) / 10 : null,
    topGoogleSearches: top.map((t: { query: string; position: number }) => `${t.query} (#${Math.round(t.position)})`).join("; "),
    bingStatus: b?.status ?? "", internalLinksIn: inbound.get(path) ?? 0,
  };
});
const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
const cols = Object.keys(rows[0]) as (keyof (typeof rows)[number])[];
writeFileSync(join(reports, `priority-pages-${today}.csv`), [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n"));
writeFileSync(join(reports, `priority-pages-${today}.json`), JSON.stringify(rows, null, 1));
for (const r of rows) console.log(`${String(r.rank).padStart(2)} T${r.tier} ${r.googleIndex.padEnd(26).slice(0, 26)} imp ${String(r.googleImpressions).padStart(4)} pos ${String(r.googlePosition ?? "-").padStart(5)} links ${String(r.internalLinksIn).padStart(3)}  ${r.page}`);
if (!existsSync(join(reports, latest(/^google-index-.*\.json$/) ?? "x"))) console.error("note: run google-index-report.ts for Google index status");
