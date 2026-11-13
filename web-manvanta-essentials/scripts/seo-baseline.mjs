#!/usr/bin/env node
/**
 * SEO safety net for the CMS migration.
 *   node scripts/seo-baseline.mjs save      -> records every page's URL, title, description,
 *                                              keywords, canonical, robots, h1, sitemap and
 *                                              redirects into scripts/seo-baseline.json
 *   node scripts/seo-baseline.mjs compare   -> checks the current dist/ against that record
 *   node scripts/seo-baseline.mjs html DIR  -> also compares full page markup with an old dist
 *                                              (asset hashes ignored)
 */
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const dist = join(root, "dist");
const file = join(root, "scripts", "seo-baseline.json");

const walk = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const pick = (html, re) => (html.match(re)?.[1] ?? "").trim();
const pathOf = (f, base) => {
  const r = "/" + relative(base, f).replace(/\.html$/, "");
  return r === "/index" ? "/" : r;
};

function collect(base) {
  const pages = {};
  for (const f of walk(base).filter((f) => f.endsWith(".html"))) {
    const p = pathOf(f, base);
    if (p === "/admin" || p === "/404") continue;
    const html = readFileSync(f, "utf8");
    pages[p] = {
      title: pick(html, /<title>([^<]*)<\/title>/),
      description: pick(html, /<meta name="description" content="([^"]*)"/),
      keywords: pick(html, /<meta name="keywords" content="([^"]*)"/),
      canonical: pick(html, /<link rel="canonical" href="([^"]*)"/),
      robots: pick(html, /<meta name="robots" content="([^"]*)"/),
      h1: pick(html, /<h1[^>]*>([\s\S]*?)<\/h1>/).replace(/<[^>]+>/g, ""),
    };
  }
  const sitemap = [...readFileSync(join(base, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).sort();
  const redirects = readFileSync(join(base, "_redirects"), "utf8")
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("#"))
    .sort();
  return { pages, sitemap, redirects };
}

const mode = process.argv[2] ?? "compare";
const now = collect(dist);

if (mode === "save") {
  writeFileSync(file, JSON.stringify({ savedAt: new Date().toISOString(), ...now }, null, 1));
  console.log(`[baseline] saved ${Object.keys(now.pages).length} pages, ${now.sitemap.length} sitemap URLs, ${now.redirects.length} redirects`);
  process.exit(0);
}

const base = JSON.parse(readFileSync(file, "utf8"));
const problems = [];
for (const [p, meta] of Object.entries(base.pages)) {
  const cur = now.pages[p];
  if (!cur) {
    problems.push(`missing page ${p}`);
    continue;
  }
  for (const k of Object.keys(meta)) if (meta[k] !== cur[k]) problems.push(`${p} ${k}: "${meta[k]}" -> "${cur[k]}"`);
}
for (const u of base.sitemap) if (!now.sitemap.includes(u)) problems.push(`sitemap lost ${u}`);
for (const r of base.redirects) if (!now.redirects.includes(r)) problems.push(`redirect lost ${r}`);

if (mode === "html") {
  const old = process.argv[3];
  if (!old || !existsSync(old)) throw new Error("Pass the old dist folder");
  const norm = (s) =>
    s
      .replace(/<script>\(function\(\)\{var done=0[\s\S]*?<\/script>/g, "")
      .replace(/<meta name="prerender-path"[^>]*>/g, "")
      // Added on purpose with the admin: GA4 tag (public pages only) and the live-update guard.
      .replace(/<script>if\(location\.pathname\.indexOf\("\/admin"\)[\s\S]*?<\/script>/g, "")
      .replace(/<script>\(function\(\)\{var p=location\.pathname[\s\S]*?<\/script>/g, "")
      .replace(/<style>\.cms-swap #root\{visibility:hidden\}<\/style>/g, "")
      .replace(/\/assets\/[^"')\s]+/g, "/assets/X")
      .replace(/\s+/g, " ");
  let same = 0;
  for (const f of walk(old).filter((f) => f.endsWith(".html"))) {
    const rel = relative(old, f);
    const cur = join(dist, rel);
    if (!existsSync(cur)) continue;
    if (norm(readFileSync(f, "utf8")) === norm(readFileSync(cur, "utf8"))) same++;
    else problems.push(`markup differs: /${rel}`);
  }
  console.log(`[baseline] ${same} pages have identical markup`);
}

const added = Object.keys(now.pages).filter((p) => !base.pages[p]);
if (added.length) console.log(`[baseline] new pages: ${added.join(", ")}`);
if (problems.length) {
  console.error(`[baseline] ${problems.length} differences:\n` + problems.slice(0, 60).join("\n"));
  process.exit(1);
}
console.log(`[baseline] OK: ${Object.keys(base.pages).length} pages, ${base.sitemap.length} sitemap URLs and ${base.redirects.length} redirects unchanged`);
