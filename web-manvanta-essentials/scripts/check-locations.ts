/**
 * Checks the location pages against the owner's spec (7 Dec 2026):
 * city pages have at least 300 words of their own text, no paragraph is shared between pages,
 * titles are at most 65 characters, related links resolve, and states have 2-3 own FAQs.
 * Run: bun scripts/check-locations.ts
 */
import { CITIES } from "../src/data/locationCities";
import { STATES } from "../src/data/locationStates";
import { CITY_PAGES, LOCATIONS, STATE_PAGES } from "../src/data/locations";
import { relatedOf } from "../src/data/pageMeta";

const words = (s: string) => s.split(/\s+/).filter(Boolean).length;
const problems: string[] = [];

for (const c of CITIES) {
  // The page's own text: paragraphs, local FAQs and its list of industrial areas.
  const own = [c.about, ...c.local, ...c.faqs.flatMap((f) => [f.q, f.a]), c.areas.join(" ")];
  const n = own.reduce((a, p) => a + words(p), 0);
  const note = `${c.slug}: ${n} own words, ${c.faqs.length} local FAQs, ${c.near.length} nearby`;
  if (n < 300) problems.push(`${note} (needs 300+ words)`);
  else console.log(note);
  if (c.faqs.length < 2 || c.faqs.length > 3) problems.push(`${c.slug}: ${c.faqs.length} local FAQs (needs 2-3)`);
  if (c.slug !== "delhi" && (c.near.length < 3 || c.near.length > 5)) problems.push(`${c.slug}: ${c.near.length} nearby links (needs 3-5)`);
  if (!c.sources.length) problems.push(`${c.slug}: no sources`);
}
for (const s of STATES) {
  if (s.faqs.length < 2 || s.faqs.length > 3) problems.push(`${s.slug}: ${s.faqs.length} own FAQs (needs 2-3)`);
}

// No paragraph or FAQ answer appears on two pages.
const seen = new Map<string, string>();
const norm = (s: string) => s.toLowerCase().replace(/\s+/g, " ").trim();
for (const p of [...CITIES.map((c) => ({ slug: c.slug, texts: [c.about, ...c.local, ...c.faqs.map((f) => f.a)] })), ...STATES.map((s) => ({ slug: s.slug, texts: [...s.about, ...s.faqs.map((f) => f.a), ...s.foodIndustries.map((f) => f.text)] }))]) {
  for (const t of p.texts) {
    const k = norm(t);
    const other = seen.get(k);
    if (other && other !== p.slug) problems.push(`${p.slug}: paragraph also on ${other}: "${t.slice(0, 60)}…"`);
    seen.set(k, p.slug);
  }
}

for (const l of LOCATIONS) {
  if (l.title.length > 65) problems.push(`${l.slug}: title ${l.title.length} chars: ${l.title}`);
  if (l.description.length > 160 && l.description.split(". ")[0].length > 160) problems.push(`${l.slug}: description first sentence too long`);
  try {
    relatedOf(l);
  } catch (e) {
    problems.push(String(e));
  }
}

console.log(`\n${STATE_PAGES.length} state pages, ${CITY_PAGES.length} city pages`);
if (problems.length) {
  console.log(`\n${problems.length} problem(s):\n${problems.join("\n")}`);
  process.exit(1);
}
console.log("All location pages meet the spec.");
