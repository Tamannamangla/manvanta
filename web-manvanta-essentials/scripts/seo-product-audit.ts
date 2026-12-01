/**
 * Product-page SEO audit of the LIVE site, read as raw server HTML (what Google and Bing see).
 *
 *  1. Internal links: for every /product/ page, which pages link to it from their main content
 *     (menus and footer excluded), grouped by category page, industry, guide, ingredient page, etc.
 *  2. Uniqueness: how much of each product page's main text is unique to it versus shared template
 *     text, its closest sibling page, and duplicate titles / descriptions.
 *  3. Optional: Google Search Console impressions per page (reports/gsc-pages-*.json).
 *
 * Run: bun scripts/seo-product-audit.ts [https://manvantaessentials.com]
 * Output: reports/product-audit-<date>.json and .csv
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ORIGIN = (process.argv[2] ?? "https://manvantaessentials.com").replace(/\/$/, "");
const root = join(import.meta.dir, "..");
const reports = join(root, "reports");
const today = new Date().toISOString().slice(0, 10);

const decode = (s: string) =>
  s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ");
const norm = (h: string) => {
  const p = h.replace(ORIGIN, "").replace(/https:\/\/manvantaessentials\.com/, "").split(/[?#]/)[0];
  return p === "/" || p === "" ? "/" : p.replace(/\/$/, "");
};

async function get(url: string, tries = 3): Promise<string> {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url, { headers: { "user-agent": "ManvantaSeoAudit/1.0" } });
      if (r.ok) return await r.text();
    } catch {}
    await Bun.sleep(500 * (i + 1));
  }
  throw new Error(`fetch failed ${url}`);
}

const sitemap = await get(`${ORIGIN}/sitemap.xml`);
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => norm(m[1]));
console.error(`sitemap: ${urls.length} URLs`);

type Page = { path: string; title: string; desc: string; h1: string; links: Set<string>; text: string; words: number; faqs: number; specRows: number };
const pages = new Map<string, Page>();

function parse(path: string, html: string): Page {
  const title = decode(html.match(/<title>([^<]*)/)?.[1] ?? "");
  const desc = decode(html.match(/name="description" content="([^"]*)/)?.[1] ?? "");
  const mainStart = html.indexOf("<main");
  const mainEnd = html.indexOf("</main>");
  const main = mainStart >= 0 ? html.slice(mainStart, mainEnd > mainStart ? mainEnd : undefined) : html;
  const h1 = decode((main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? "").replace(/<[^>]+>/g, "").trim());
  const links = new Set(
    [...main.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)].map((m) => m[1]).filter((h) => h.startsWith("/") || h.startsWith(ORIGIN)).map(norm),
  );
  links.delete(path);
  const text = decode(
    main.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<form[\s\S]*?<\/form>/g, " ").replace(/<[^>]+>/g, " "),
  ).replace(/\s+/g, " ").trim();
  const faqs = (html.match(/"@type":"Question"/g) ?? []).length;
  const specRows = (main.match(/<tr\b/g) ?? []).length;
  return { path, title, desc, h1, links, text, words: text.split(" ").filter(Boolean).length, faqs, specRows };
}

let done = 0;
const queue = [...urls];
await Promise.all(
  Array.from({ length: 8 }, async () => {
    while (queue.length) {
      const p = queue.shift()!;
      pages.set(p, parse(p, await get(ORIGIN + p)));
      if (++done % 50 === 0) console.error(`  …${done}/${urls.length}`);
    }
  }),
);

// ---------- Google Search Console (optional) ----------
const gscFile = existsSync(reports) ? readdirSync(reports).filter((f) => /^gsc-pages-.*\.json$/.test(f)).sort().pop() : undefined;
const gsc = new Map<string, { clicks: number; impressions: number; position: number }>();
if (gscFile) {
  const rows = JSON.parse(readFileSync(join(reports, gscFile), "utf8")).rows as { page: string; clicks: number; impressions: number; position: number }[];
  for (const r of rows) gsc.set(norm(r.page), r);
}

// ---------- 1. Internal links ----------
const kindOf = (p: string) => {
  if (p === "/") return "home";
  const s = p.split("/")[1];
  const deep = p.split("/").length > 2;
  return (
    {
      product: "product", products: deep ? "category" : "catalogue", guides: deep ? "guide" : "hub", industries: deep ? "industry" : "hub",
      ingredients: deep ? "ingredient" : "hub", applications: deep ? "application" : "hub", locations: deep ? "location" : "hub", tools: deep ? "tool" : "hub",
    } as Record<string, string>
  )[s] ?? "other";
};
const inbound = new Map<string, Map<string, string[]>>();
for (const pg of pages.values()) {
  for (const l of pg.links) {
    if (!pages.has(l)) continue;
    const m = inbound.get(l) ?? new Map<string, string[]>();
    const k = kindOf(pg.path);
    m.set(k, [...(m.get(k) ?? []), pg.path]);
    inbound.set(l, m);
  }
}
const products = urls.filter((u) => u.startsWith("/product/"));
const categoryOf = (p: string) => p.split("/")[2].split("--")[0];
const categoryPages = new Set(urls.filter((u) => /^\/products\/[^/]+$/.test(u)).map((u) => u.split("/")[2]));

// ---------- 2. Uniqueness (8-word shingles shared across product pages) ----------
const SH = 8;
const shingles = (t: string) => {
  const w = t.toLowerCase().replace(/[^a-z0-9%+.\- ]/g, " ").split(/\s+/).filter(Boolean);
  const out = new Set<string>();
  for (let i = 0; i + SH <= w.length; i++) out.add(w.slice(i, i + SH).join(" "));
  return out;
};
const sets = new Map(products.map((p) => [p, shingles(pages.get(p)!.text)]));
const freq = new Map<string, number>();
for (const s of sets.values()) for (const x of s) freq.set(x, (freq.get(x) ?? 0) + 1);
const titles = new Map<string, string[]>();
const descs = new Map<string, string[]>();
for (const p of products) {
  const pg = pages.get(p)!;
  titles.set(pg.title, [...(titles.get(pg.title) ?? []), p]);
  descs.set(pg.desc, [...(descs.get(pg.desc) ?? []), p]);
}

const rows = products.map((p) => {
  const pg = pages.get(p)!;
  const s = sets.get(p)!;
  const uniqueSh = [...s].filter((x) => freq.get(x)! <= 2).length; // appears on this page (and at most one twin)
  const templateSh = [...s].filter((x) => freq.get(x)! >= 20).length; // boilerplate on 10%+ of products
  let nearest = "", nearestSim = 0;
  for (const [q, t] of sets) {
    if (q === p) continue;
    let inter = 0;
    for (const x of s) if (t.has(x)) inter++;
    const sim = inter / (s.size + t.size - inter || 1);
    if (sim > nearestSim) { nearestSim = sim; nearest = q; }
  }
  const inn = inbound.get(p) ?? new Map();
  const n = (k: string) => (inn.get(k) ?? []).length;
  const cat = categoryOf(p);
  const g = gsc.get(p);
  const uniquePct = Math.round((uniqueSh / (s.size || 1)) * 100);
  const uniqueWords = Math.round((uniqueSh / (s.size || 1)) * pg.words);
  return {
    url: p, h1: pg.h1, category: cat,
    words: pg.words, uniqueWords, uniquePct, templatePct: Math.round((templateSh / (s.size || 1)) * 100),
    nearest, nearestSimilarity: Math.round(nearestSim * 100),
    faqs: pg.faqs, specRows: pg.specRows,
    duplicateTitle: titles.get(pg.title)!.length > 1, duplicateDescription: descs.get(pg.desc)!.length > 1,
    inboundTotal: [...inn.values()].reduce((a, b) => a + b.length, 0),
    fromOwnCategory: (inn.get("category") ?? []).includes(`/products/${cat}`),
    hasCategoryPage: categoryPages.has(cat),
    fromCategory: n("category"), fromIndustry: n("industry"), fromGuide: n("guide"), fromIngredient: n("ingredient"),
    fromApplication: n("application"), fromLocation: n("location"), fromProduct: n("product"), fromHubsOrHome: n("hub") + n("home") + n("catalogue") + n("other"),
    industries: (inn.get("industry") ?? []).join(" "), guides: (inn.get("guide") ?? []).join(" "),
    gscImpressions: g?.impressions ?? 0, gscClicks: g?.clicks ?? 0, gscPosition: g ? Math.round(g.position * 10) / 10 : null,
  };
});

// Thin-content verdict: judged on what is unique to the page, not raw length.
const verdict = (r: (typeof rows)[number]) =>
  r.uniqueWords >= 250 && r.nearestSimilarity < 60 ? "Strong" : r.uniqueWords >= 120 && r.nearestSimilarity < 75 ? "Adequate" : "Thin";
const out = rows.map((r) => ({ ...r, verdict: verdict(r) }));

const count = (f: (r: (typeof out)[number]) => boolean) => out.filter(f).length;
const med = (xs: number[]) => { const s = [...xs].sort((a, b) => a - b); return s[Math.floor(s.length / 2)]; };
const summary = {
  date: today, origin: ORIGIN, sitemapUrls: urls.length, productPages: products.length, gscFile: gscFile ?? null,
  links: {
    linkedFromOwnCategoryPage: count((r) => r.fromOwnCategory),
    categoryWithoutOwnPage: [...new Set(out.filter((r) => !r.hasCategoryPage).map((r) => r.category))],
    notLinkedFromOwnCategory: count((r) => r.hasCategoryPage && !r.fromOwnCategory),
    linkedFromAnIndustryPage: count((r) => r.fromIndustry > 0),
    linkedFromAGuide: count((r) => r.fromGuide > 0),
    linkedFromAnIngredientPage: count((r) => r.fromIngredient > 0),
    linkedFromAnApplicationPage: count((r) => r.fromApplication > 0),
    withNoIndustryAndNoGuide: count((r) => r.fromIndustry === 0 && r.fromGuide === 0),
    orphans: out.filter((r) => r.inboundTotal === 0).map((r) => r.url),
    medianInboundPages: med(out.map((r) => r.inboundTotal)),
  },
  content: {
    medianWords: med(out.map((r) => r.words)), medianUniqueWords: med(out.map((r) => r.uniqueWords)), medianUniquePct: med(out.map((r) => r.uniquePct)),
    strong: count((r) => r.verdict === "Strong"), adequate: count((r) => r.verdict === "Adequate"), thin: count((r) => r.verdict === "Thin"),
    nearDuplicatesOver75: count((r) => r.nearestSimilarity >= 75),
    duplicateTitles: [...titles.entries()].filter(([, v]) => v.length > 1).map(([t, v]) => ({ title: t, pages: v })),
    duplicateDescriptions: [...descs.entries()].filter(([, v]) => v.length > 1).map(([t, v]) => ({ description: t, pages: v })),
    withFaqSchema: count((r) => r.faqs > 0), withSpecTable: count((r) => r.specRows > 0),
  },
  google: gscFile ? { productsWithImpressions: count((r) => r.gscImpressions > 0), productImpressions: out.reduce((a, r) => a + r.gscImpressions, 0), productClicks: out.reduce((a, r) => a + r.gscClicks, 0) } : null,
};

const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
const cols = Object.keys(out[0]) as (keyof (typeof out)[number])[];
writeFileSync(join(reports, `product-audit-${today}.csv`), [cols.join(","), ...out.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n"));
writeFileSync(join(reports, `product-audit-${today}.json`), JSON.stringify({ summary, products: out }, null, 1));
console.log(JSON.stringify(summary, (k, v) => (k === "duplicateDescriptions" || k === "duplicateTitles" ? (v as unknown[]).length : v), 1));
