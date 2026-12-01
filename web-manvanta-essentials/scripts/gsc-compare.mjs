/**
 * Compares two Search Console query-page imports and reports how the tracked pages
 * and their target keywords moved. Run after each new GSC pull (14-day and 28-day checks).
 *
 * Usage:
 *   node scripts/gsc-compare.mjs <baseline.json> <new.json> [--tracked reports/gsc-tracked-baseline-2026-12-01.json]
 *
 * Both data files are { rows: [{ query, page, clicks, impressions, position }] } in the
 * format reports/gsc-query-page-*.json already uses (page may be absolute or relative).
 */
import { readFileSync } from "node:fs";

const args = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const ti = process.argv.indexOf("--tracked");
const trackedFile = ti === -1 ? "reports/gsc-tracked-baseline-2026-12-01.json" : process.argv[ti + 1];
if (args.length < 2) {
  console.error("Usage: node scripts/gsc-compare.mjs <baseline.json> <new.json> [--tracked reports/gsc-tracked-baseline-2026-12-01.json]");
  process.exit(2);
}

const normPage = (p) => (p || "").replace(/^https?:\/\/[^/]+/, "");
const load = (f) => {
  const j = JSON.parse(readFileSync(f, "utf8"));
  const rows = j.rows ?? j;
  const m = new Map();
  for (const r of rows) {
    const page = normPage(r.page);
    m.set(page + "\u0000" + r.query, { page, query: r.query, clicks: r.clicks, impressions: r.impressions, position: r.position });
    const agg = m.get(page + "\u0000\u0000");
    const t = { clicks: (agg?.clicks ?? 0) + r.clicks, impressions: (agg?.impressions ?? 0) + r.impressions, w: (agg?.w ?? 0) + r.position * r.impressions };
    m.set(page + "\u0000\u0000", { page, ...t });
  }
  return m;
};

const base = load(args[0]);
const next = load(args[1]);
const tracked = JSON.parse(readFileSync(trackedFile, "utf8"));
const fmt = (r) => (r ? `${r.impressions} imp / ${r.clicks} clk / pos ${r.position ? (r.w / r.impressions).toFixed(1) : "—"}` : "0 imp / 0 clk");

console.log(`Baseline: ${tracked.window ?? "see file"}   (files: ${args[0]} vs ${args[1]})\n`);

let moved = 0;
for (const [page, t] of Object.entries(tracked.pages)) {
  const b = base.get(page + "\u0000\u0000");
  const n = next.get(page + "\u0000\u0000");
  console.log(`\n## ${page}`);
  console.log(`  page:  ${fmt(b)}  →  ${fmt(n)}`);
  for (const q of t.queries) {
    const qb = base.get(page + "\u0000" + q.q);
    const qn = next.get(page + "\u0000" + q.q);
    const pb = qb ? qb.position.toFixed(1) : "—";
    const pn = qn ? qn.position.toFixed(1) : "—";
    const ib = qb?.impressions ?? 0;
    const inm = qn?.impressions ?? 0;
    if (ib !== inm || pb !== pn) moved++;
    console.log(`  "${q.q}": ${ib} imp, pos ${pb}  →  ${inm} imp, pos ${pn}`);
  }
}
console.log(`\n${moved} keyword row(s) changed. Judge success by clicks and enquiries, not impressions alone.`);
