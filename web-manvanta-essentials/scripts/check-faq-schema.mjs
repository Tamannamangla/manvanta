/**
 * Checks that every question and answer in a page's FAQPage structured data is also
 * visible on the page (and reports how many FAQs were found). Google requires the
 * structured data to match visible content.
 *
 * Usage: node scripts/check-faq-schema.mjs https://manvantaessentials.com [path ...]
 * With no paths, checks a built-in list: the pages whose FAQs were added or changed
 * in the Search Console round (1 December 2026) plus the two category pages.
 */
import { readFileSync } from "node:fs";

const base = process.argv[2]?.replace(/\/$/, "") || "https://manvantaessentials.com";
const argPaths = process.argv.slice(3);

const DEFAULT_PAGES = [
  "/product/emulsifiers--admul-emulsifier-sponge-5306-cake-gel-for-sponges",
  "/product/emulsifiers--gms-40-flakes-powder",
  "/product/emulsifiers--datem-powder-liquid",
  "/product/flavours--thermarome-heat-stable-encapsulated",
  "/product/dairy-ingredients--milk-protein-concentrate-mp85-uht-stable",
  "/product/dairy-ingredients--whey-protein-concentrate-wpcf-80",
  "/product/flavours--indian-ethnic-flavours",
  "/product/food-additives--colours-annatto-colour",
  "/product/gums--pectin-high-methoxyl-105-fruit-jelly",
  "/product/emulsifiers--sorbitan-monostearate-sms",
  "/product/emulsifiers--myverol-18-04-dmg-distilled-monoglycerides",
  "/product/sweeteners--syrups-liquid-glucose",
  "/guides/xanthan-gum-vs-guar-gum",
  "/locations/kolkata",
  "/locations/ahmedabad",
  "/locations/vadodara",
  "/locations/nagpur",
  "/products/emulsifiers",
  "/products/flavours",
];
const paths = argPaths.length ? argPaths : DEFAULT_PAGES;

const norm = (s) =>
  s
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&gt;/g, ">")
    .replace(/&lt;/g, "<")
    .replace(/&#39;|&apos;|&rsquo;/g, "'")
    .replace(/&quot;|&ldquo;|&rdquo;/g, '"')
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

let fail = 0;
for (const path of paths) {
  const res = await fetch(base + path);
  if (!res.ok) {
    console.log(`FAIL ${path}: HTTP ${res.status}`);
    fail++;
    continue;
  }
  const html = await res.text();
  const visible = norm(html);
  const faqs = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(m[1]);
      for (const node of Array.isArray(data) ? data : [data]) {
        const blocks = node["@graph"] ?? [node];
        for (const n of blocks) {
          if (n["@type"] === "FAQPage") for (const q of n.mainEntity ?? []) faqs.push(q);
        }
      }
    } catch {
      /* ignore malformed blocks */
    }
  }
  if (!faqs.length) {
    console.log(`OK   ${path}: no FAQPage schema (nothing to match)`);
    continue;
  }
  const problems = [];
  for (const q of faqs) {
    const question = norm(q.name ?? "");
    const answer = norm((q.acceptedAnswer?.text ?? "").replace(/<[^>]+>/g, " "));
    if (question && !visible.includes(question)) problems.push(`question not visible: "${question.slice(0, 80)}"`);
    if (answer) {
      const probe = answer.length > 90 ? answer.slice(0, 90) : answer;
      if (!visible.includes(probe)) problems.push(`answer not visible: "${probe.slice(0, 80)}…"`);
    } else problems.push("FAQ without an answer");
  }
  if (problems.length) {
    fail++;
    console.log(`FAIL ${path}: ${faqs.length} FAQs, ${problems.length} problem(s)`);
    for (const pr of problems) console.log(`     - ${pr}`);
  } else {
    console.log(`OK   ${path}: ${faqs.length} FAQs, all visible`);
  }
}
console.log(fail ? `\n${fail} page(s) failed.` : "\nAll pages passed.");
process.exit(fail ? 1 : 0);
