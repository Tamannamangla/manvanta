#!/usr/bin/env node
/**
 * Snapshot of what a LIVE site serves, for before/after checks around a publish.
 *   node scripts/live-snapshot.mjs save <baseUrl> <file.json>
 *       -> every sitemap URL (status, title, description, canonical, robots, h1), the sitemap URL
 *          list, robots.txt and every _redirects rule's live status + Location.
 *   node scripts/live-snapshot.mjs compare <before.json> <after.json>
 *       -> lists any difference; exits 1 if something changed.
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fetchSitemapXml } from "./sitemap-xml.mjs";

const [mode, a, b] = process.argv.slice(2);
const root = new URL("..", import.meta.url).pathname;

const pick = (html, re) => (html.match(re)?.[1] ?? "").replace(/\s+/g, " ").trim();

async function pool(items, n, fn) {
  const out = new Array(items.length);
  let i = 0;
  await Promise.all(
    Array.from({ length: n }, async () => {
      while (i < items.length) {
        const k = i++;
        out[k] = await fn(items[k]);
      }
    }),
  );
  return out;
}

async function get(url, redirect = "follow") {
  for (let t = 0; t < 3; t++) {
    try {
      return await fetch(url, { redirect, headers: { "user-agent": "manvanta-live-snapshot" } });
    } catch (e) {
      if (t === 2) throw e;
      await new Promise((r) => setTimeout(r, 800));
    }
  }
}

async function save(base, file) {
  base = base.replace(/\/$/, "");
  const sitemap = await fetchSitemapXml(base);
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const paths = urls.map((u) => new URL(u).pathname);
  const pages = {};
  await pool(paths, 12, async (p) => {
    const res = await get(base + p);
    const html = await res.text();
    pages[p] = {
      status: res.status,
      title: pick(html, /<title>([^<]*)<\/title>/),
      description: pick(html, /<meta name="description" content="([^"]*)"/),
      canonical: pick(html, /<link rel="canonical" href="([^"]*)"/),
      robots: pick(html, /<meta name="robots" content="([^"]*)"/),
      h1: pick(html, /<h1[^>]*>([\s\S]*?)<\/h1>/).replace(/<[^>]+>/g, ""),
    };
  });
  // Redirect rules come from the built file; their live answers are what we record.
  const rules = readFileSync(join(root, "dist", "_redirects"), "utf8")
    .split("\n")
    .filter((l) => l && !l.startsWith("#"))
    .map((l) => l.split(/\s+/))
    .map(([from]) => from.replace("*", "sample-old-grade"));
  const redirects = {};
  await pool(rules, 8, async (from) => {
    const res = await get(base + from, "manual");
    redirects[from] = { status: res.status, location: (res.headers.get("location") || "").replace(base, "") };
  });
  const robots = await (await get(`${base}/robots.txt`)).text();
  const snap = { base, takenAt: new Date().toISOString(), sitemap: paths, robots, pages, redirects };
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(snap, null, 1));
  const bad = Object.entries(pages).filter(([, v]) => v.status !== 200);
  console.log(`saved ${paths.length} pages, ${rules.length} redirects -> ${file}${bad.length ? `; non-200: ${bad.map(([k]) => k).join(", ")}` : ""}`);
}

function compare(f1, f2) {
  const x = JSON.parse(readFileSync(f1, "utf8"));
  const y = JSON.parse(readFileSync(f2, "utf8"));
  const diffs = [];
  if (x.sitemap.join() !== y.sitemap.join()) diffs.push(`sitemap list differs (${x.sitemap.length} -> ${y.sitemap.length})`);
  if (x.robots !== y.robots) diffs.push("robots.txt differs");
  for (const [p, v] of Object.entries(x.pages)) {
    const w = y.pages[p];
    if (!w) diffs.push(`${p}: missing`);
    else for (const k of Object.keys(v)) if (v[k] !== w[k]) diffs.push(`${p} ${k}: "${v[k]}" -> "${w[k]}"`);
  }
  for (const [p, v] of Object.entries(x.redirects)) {
    const w = y.redirects[p];
    if (!w || w.status !== v.status || w.location !== v.location) diffs.push(`redirect ${p}: ${JSON.stringify(v)} -> ${JSON.stringify(w)}`);
  }
  console.log(diffs.length ? diffs.slice(0, 60).join("\n") + `\n${diffs.length} difference(s)` : `identical: ${Object.keys(x.pages).length} pages, ${Object.keys(x.redirects).length} redirects, sitemap, robots.txt`);
  process.exit(diffs.length ? 1 : 0);
}

if (mode === "save") await save(a, b);
else if (mode === "compare") compare(a, b);
else console.log("usage: save <baseUrl> <file> | compare <before> <after>");
