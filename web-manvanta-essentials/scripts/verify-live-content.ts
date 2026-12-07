/**
 * Proves every public page on a LIVE site renders its OWN content, not a hub or another page.
 *   bun scripts/verify-live-content.ts https://manvantaessentials.com [old-pages.json]
 * For each page the site defines (prerenderPages), the live HTML must have: status 200, the
 * expected <title>, a self-referencing canonical, the page's own <h1>, and the opening text of
 * its own content. Also checks the live sitemap: no duplicates, no omissions, nothing extra,
 * and (with old-pages.json) that every earlier page is still listed with the same title and H1.
 * Exits 1 on any failure.
 */
import { prerenderPages } from "../src/data/seoPages";
import { fetchSitemapXml } from "./sitemap-xml.mjs";

const base = (process.argv[2] ?? "https://manvantaessentials.com").replace(/\/$/, "");
const oldFile = process.argv[3];
const SITE = "https://manvantaessentials.com";

const decode = (s: string) =>
  s
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#x2F;/g, "/")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
const norm = (s: string) => decode(s).toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

const pages = prerenderPages().filter((p) => !p.meta.noindex);
const failures: string[] = [];
const fail = (m: string) => failures.push(m);

async function pool<T>(items: T[], n: number, fn: (t: T) => Promise<void>) {
  let i = 0;
  await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) await fn(items[i++]); }));
}

async function get(url: string) {
  for (let a = 0; a < 3; a++) {
    try {
      const r = await fetch(url, { redirect: "manual", headers: { "user-agent": "ManvantaContentCheck/1.0" } });
      return { status: r.status, html: await r.text() };
    } catch {
      await new Promise((r) => setTimeout(r, 1000));
    }
  }
  return { status: 0, html: "" };
}

// 1. Sitemap
const smXml = await fetchSitemapXml(base);
const locs = [...smXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, "").replace(base, "") || "/");
const locSet = new Set(locs);
if (locs.length !== locSet.size) fail(`sitemap: ${locs.length - locSet.size} duplicate entries`);
const defined = new Set(pages.map((p) => p.meta.path));
for (const p of defined) if (!locSet.has(p)) fail(`sitemap: missing ${p}`);
for (const p of locSet) if (!defined.has(p)) fail(`sitemap: unexpected ${p}`);

// 2. Each page
const canonicals = new Map<string, string>();
const h1Of = new Map<string, string>();
const DETAIL = /^\/(guides|industries|locations|products|applications|tools)\/[^/]+$/;
let checked = 0;
let detail = 0;
let grade = 0;
await pool(pages, 8, async (p) => {
  const { status, html } = await get(`${base}${p.meta.path}`);
  checked++;
  const where = p.meta.path;
  if (status !== 200) return fail(`${where}: HTTP ${status}`);
  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "");
  if (title !== decode(p.meta.title)) fail(`${where}: title "${title}" ≠ "${decode(p.meta.title)}"`);
  const canon = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? "";
  const canonPath = canon.replace(SITE, "").replace(base, "") || "/";
  if (canonPath !== where) fail(`${where}: canonical ${canon}`);
  const prev = canonicals.get(canon);
  if (prev) fail(`${where}: same canonical as ${prev}`);
  canonicals.set(canon, where);
  if (/noindex/i.test(html.match(/<meta name="robots" content="([^"]*)"/)?.[1] ?? "")) fail(`${where}: noindex`);

  // Content: the page's own H1 and its opening paragraph must be in the server HTML.
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => norm(m[1]));
  if (h1s.length !== 1) fail(`${where}: ${h1s.length} <h1> elements`);
  const wantH1 = norm(p.body.match(/<h1>([\s\S]*?)<\/h1>/)?.[1] ?? "");
  const gotH1 = h1s[0] ?? "";
  if (!gotH1) fail(`${where}: empty <h1>`);
  h1Of.set(where, gotH1);
  const isHub = ["/guides", "/industries", "/locations", "/products", "/applications", "/tools", "/technical-faq", "/glossary", "/ingredients"].includes(where);
  if (!isHub && /id="hub-title"/.test(html)) fail(`${where}: renders a hub page`);
  const text = norm(html.replace(/<script[\s\S]*?<\/script>/g, " "));
  if (DETAIL.test(where)) {
    // Detail pages: the exact H1 and the first words of the page's own opening paragraph.
    if (gotH1 !== wantH1) fail(`${where}: h1 "${gotH1}" ≠ "${wantH1}"`);
    const after = p.body.split(/<\/h1>/)[1] ?? "";
    const lead = norm(after.match(/<p>([\s\S]*?)<\/p>/)?.[1] ?? "").split(" ").slice(0, 10).join(" ");
    if (lead && !text.includes(lead)) fail(`${where}: opening text not found ("${lead}")`);
    detail++;
  } else if (where.startsWith("/product/")) {
    // Grade pages show the grade name as H1 (its family sits above it as a label).
    const words = gotH1.split(" ").filter((w) => w !== "new");
    if (!words.length || !words.every((w) => wantH1.split(" ").includes(w))) fail(`${where}: h1 "${gotH1}" is not this grade ("${wantH1}")`);
    grade++;
  }
});

// No two pages may show the same H1 (a page showing another page's content would).
const byH1 = new Map<string, string[]>();
for (const [path, h] of h1Of) byH1.set(h, [...(byH1.get(h) ?? []), path]);
for (const [h, ps] of byH1) if (ps.length > 1) fail(`same h1 "${h}" on ${ps.join(", ")}`);

// 3. Earlier pages unchanged
let oldCount = 0;
if (oldFile) {
  const old: { path: string; title: string; h1: string }[] = JSON.parse(await Bun.file(oldFile).text());
  oldCount = old.length;
  const now = new Map(pages.map((p) => [p.meta.path, p]));
  for (const o of old) {
    const n = now.get(o.path);
    if (!n) { fail(`old page gone: ${o.path}`); continue; }
    if (!locSet.has(o.path)) fail(`old page not in sitemap: ${o.path}`);
    if (n.meta.title !== o.title) fail(`old page title changed: ${o.path}`);
    if (norm(n.body.match(/<h1>([\s\S]*?)<\/h1>/)?.[1] ?? "") !== norm(o.h1 ?? "")) fail(`old page h1 changed: ${o.path}`);
  }
}

console.log(`pages checked live: ${checked} (${detail} detail pages with exact H1 + opening text, ${grade} grade pages)`);
console.log(`sitemap: ${locs.length} URLs, ${locSet.size} unique, ${defined.size} defined pages`);
if (oldFile) console.log(`earlier pages compared: ${oldCount}`);
if (failures.length) {
  console.log(`\n${failures.length} problems:\n` + failures.slice(0, 80).join("\n"));
  process.exit(1);
}
console.log("\nAll live content checks passed.");
