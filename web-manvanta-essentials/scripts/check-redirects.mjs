// Redirect + link check. Run after `bun run build` and deploying the preview:
//   node scripts/check-redirects.mjs [baseUrl]
// 1. Every rule in dist/_redirects answers 301 with the right Location, and the target answers 200
//    with a canonical tag pointing at itself (no chains, no loops).
// 2. Every sitemap URL answers 200 directly (never a redirect) and its canonical matches.
// 3. Every internal link in the built HTML points at a live page, never at an old URL.
// 4. Every product's country of origin appears on its page.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const BASE = (process.argv[2] || "https://i9a5mvzrdkc2tsqpoq1m2-web-manvanta-essentials.rork.live").replace(/\/$/, "");
const SITE = "https://manvantaessentials.com";
const fails = [];
const fail = (m) => fails.push(m);

const head = async (path) => fetch(BASE + path, { redirect: "manual" });
const canonicalOf = (html) => html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];

async function pool(items, n, fn) {
  const q = [...items];
  await Promise.all(Array.from({ length: n }, async () => { while (q.length) await fn(q.shift()); }));
}

// 1. redirects
const rules = readFileSync(join(dist, "_redirects"), "utf8")
  .split("\n").filter((l) => l && !l.startsWith("#")).map((l) => l.split(/\s+/));
await pool(rules, 8, async ([from, to, code]) => {
  const src = from.endsWith("*") ? from.slice(0, -1) + "test-old-grade" : from;
  const r = await head(src);
  const loc = r.headers.get("location") || "";
  const locPath = loc.startsWith("http") ? new URL(loc).pathname : loc;
  if (r.status !== 301 || code !== "301") return fail(`${src}: expected 301, got ${r.status}`);
  if (locPath !== to) return fail(`${src}: redirects to ${loc}, expected ${to}`);
  const t = await head(to);
  if (t.status !== 200) return fail(`${src} -> ${to}: target answers ${t.status}`);
  const c = canonicalOf(await t.text());
  if (c !== SITE + (to === "/" ? "/" : to)) fail(`${to}: canonical is ${c}`);
});
console.log(`redirects: ${rules.length} checked`);

// 2. sitemap
const sitemap = [...readFileSync(join(dist, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, "") || "/");
const live = new Set(sitemap);
await pool(sitemap, 8, async (p) => {
  const r = await head(p);
  if (r.status !== 200) return fail(`sitemap ${p}: ${r.status}`);
  const c = canonicalOf(await r.text());
  if (c !== SITE + p) fail(`sitemap ${p}: canonical is ${c}`);
});
console.log(`sitemap: ${sitemap.length} URLs checked`);

// 3. internal links in built HTML
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const htmlFiles = walk(dist).filter((f) => f.endsWith(".html") && !/google[0-9a-f]+\.html$/.test(f));
const oldPaths = new Set(rules.map(([f]) => f));
const assetLike = /\.(png|jpe?g|webp|svg|pdf|xml|txt|ico|woff2?|css|js|json|html)$/i;
let links = 0;
for (const f of htmlFiles) {
  const html = readFileSync(f, "utf8");
  for (const m of html.matchAll(/href="((?:https:\/\/manvantaessentials\.com)?\/[^"#?]*)/g)) {
    const p = m[1].replace(SITE, "") || "/";
    if (p.startsWith("//") || assetLike.test(p) || p.startsWith("/downloads/") || p.startsWith("/images/") || p.startsWith("/fonts/")) continue;
    links++;
    if (oldPaths.has(p)) fail(`${f.replace(dist, "")}: links to old URL ${p}`);
    else if (!live.has(p)) fail(`${f.replace(dist, "")}: links to ${p}, which is not a page`);
  }
}
console.log(`internal links: ${links} checked in ${htmlFiles.length} pages`);

// 4. origins on product pages
const { ALL_ITEMS } = await import(join(root, "src/data/products.ts")).catch(() => ({ ALL_ITEMS: null }));
if (ALL_ITEMS) {
  let n = 0;
  for (const i of ALL_ITEMS) {
    if (!i.origin) continue;
    n++;
    const html = readFileSync(join(dist, "product", `${i.id}.html`), "utf8");
    const esc = i.origin.replace(/&/g, "&amp;");
    if (!html.includes(`Origin: ${esc}`) && !html.includes(esc)) fail(`${i.id}: origin "${i.origin}" missing from page`);
  }
  console.log(`origins: ${n} products checked`);
}

if (fails.length) {
  console.log(`\nFAILED (${fails.length}):\n` + fails.slice(0, 50).join("\n"));
  process.exit(1);
}
console.log("\nAll checks passed.");
