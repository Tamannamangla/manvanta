// Redirect + link check. Run after publishing the TanStack Start site:
//   bun scripts/check-redirects.mjs [baseUrl]
// Redirect rules and catalogue come from the source (src/data), the sitemap from the live site.
// 1. Every redirect rule answers 301 with the right Location, and the target answers 200
//    with a canonical tag pointing at itself (no chains, no loops).
// 2. Every sitemap URL answers 200 directly (never a redirect) and its canonical matches.
// 3. Every internal link on a sitemap page points at a live page, never at an old URL.
// 4. Every product's country of origin appears on its page.
import { fileURLToPath } from "node:url";
import { join, dirname } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const BASE = (process.argv[2] || "https://manvantaessentials.com").replace(/\/$/, "");
const SITE = "https://manvantaessentials.com";
const fails = [];
const fail = (m) => fails.push(m);

const head = async (path) => fetch(BASE + path, { redirect: "manual" });
const canonicalOf = (html) => html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];

async function pool(items, n, fn) {
  const q = [...items];
  await Promise.all(Array.from({ length: n }, async () => { while (q.length) await fn(q.shift()); }));
}

// 1. redirects (source of truth: src/data, same rules the site's server serves)
const { redirectRules } = await import(join(root, "src/data/redirectRules.ts"));
const rules = redirectRules();
await pool(rules, 8, async ([from, to]) => {
  const src = from.endsWith("*") ? from.slice(0, -1) + "test-old-grade" : from;
  const r = await head(src);
  const loc = r.headers.get("location") || "";
  const locPath = loc.startsWith("http") ? new URL(loc).pathname : loc;
  if (r.status !== 301) return fail(`${src}: expected 301, got ${r.status}`);
  if (locPath !== to) return fail(`${src}: redirects to ${loc}, expected ${to}`);
  const t = await head(to);
  if (t.status !== 200) return fail(`${src} -> ${to}: target answers ${t.status}`);
  const c = canonicalOf(await t.text());
  if (c !== SITE + (to === "/" ? "/" : to)) fail(`${to}: canonical is ${c}`);
});
console.log(`redirects: ${rules.length} checked`);

// 2. sitemap (served by the site's server)
const { fetchSitemapXml } = await import(join(root, "scripts/sitemap-xml.mjs"));
const smXml = await fetchSitemapXml(BASE).catch((e) => {
  console.log(`FAILED: ${e.message}`);
  process.exit(1);
});
const sitemap = [...smXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, "") || "/");
const live = new Set(sitemap);
const pages = new Map();
await pool(sitemap, 8, async (p) => {
  const r = await fetch(BASE + p, { redirect: "manual" });
  if (r.status !== 200) return fail(`sitemap ${p}: ${r.status}`);
  const html = await r.text();
  pages.set(p, html);
  const c = canonicalOf(html);
  if (c !== SITE + p) fail(`sitemap ${p}: canonical is ${c}`);
});
console.log(`sitemap: ${sitemap.length} URLs checked`);

// 3. internal links on every sitemap page
const oldPaths = new Set(rules.map(([f]) => f.replace(/\*$/, "")));
const assetLike = /\.(png|jpe?g|webp|svg|pdf|xml|txt|ico|woff2?|css|js|json|html)$/i;
let links = 0;
for (const [p, html] of pages) {
  for (const m of html.matchAll(/href="((?:https:\/\/manvantaessentials\.com)?\/[^"#?]*)/g)) {
    const target = m[1].replace(SITE, "") || "/";
    if (target.startsWith("//") || assetLike.test(target) || target.startsWith("/downloads/") || target.startsWith("/images/") || target.startsWith("/fonts/")) continue;
    links++;
    if ([...oldPaths].some((o) => target === o || target.startsWith(o) && o.endsWith("/product/") === false && o.endsWith("/") === false && target.startsWith(o + "--")))
      fail(`${p}: links to old URL ${target}`);
    else if (!live.has(target)) fail(`${p}: links to ${target}, which is not a page`);
  }
}
console.log(`internal links: ${links} checked in ${pages.size} pages`);

// 4. origins on product pages
const { ALL_ITEMS } = await import(join(root, "src/data/products.ts"));
{
  let n = 0;
  await pool(ALL_ITEMS.filter((i) => i.origin), 8, async (i) => {
    n++;
    const html = pages.get(`/product/${i.id}`) ?? (await fetch(BASE + `/product/${i.id}`).then((r) => r.text()));
    const esc = i.origin.replace(/&/g, "&amp;");
    if (!html.includes(`Origin: ${esc}`) && !html.includes(esc)) fail(`${i.id}: origin "${i.origin}" missing from page`);
  });
  console.log(`origins: ${n} products checked`);
}

if (fails.length) {
  console.log(`\nFAILED (${fails.length}):\n` + fails.slice(0, 50).join("\n"));
  process.exit(1);
}
console.log("\nAll checks passed.");
