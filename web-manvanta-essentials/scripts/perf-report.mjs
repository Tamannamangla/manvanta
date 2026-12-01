// Builds the page-level before/after performance report from perf-audit.mjs outputs.
// Usage: node scripts/perf-report.mjs <before.json> <after.json> [<after-override.json>...] <out-basename>
// Later "after" files win for the URLs they contain. Writes <out>.json and <out>.csv.
import { readFileSync, writeFileSync } from "node:fs";

const args = process.argv.slice(2);
const out = args.pop();
const [beforeFile, ...afterFiles] = args;
const before = JSON.parse(readFileSync(beforeFile, "utf8"));
const after = Object.assign({}, ...afterFiles.map((f) => JSON.parse(readFileSync(f, "utf8"))));

const CAUSES = [
  [/\/products(\/|$)/, "JavaScript: the 3D scene engine (984 KB) loaded on every visit and kept drawing even off-screen", "3D scene now loads only after the visitor interacts, and stops drawing when off-screen or the tab is hidden"],
  [/\/visiting-card$/, "Hero text hidden until JavaScript ran; 792 KB of PNG logo and seal images", "Hero text shown at once; logo and seal served as small WebP copies (print PDF unchanged)"],
  [/\/why-manvanta$/, "Image: 287 KB, 1536 px warehouse photo used as the hero on phones", "Phones get an 800 px copy (67 KB); desktop unchanged"],
  [/\/product\//, "Image: hero photo not sized for phones (1200 px); plus site-wide JavaScript and trackers", "Phones get the 800 px copy of the hero photo, fetched first with an early hint; zoom and full-size view unchanged"],
];
const kb = (r) => Math.round((r?.images ?? []).reduce((s, i) => s + (i.kb || 0), 0));

const rows = Object.keys(after).map((url) => {
  const b = before[url] ?? {}, a = after[url];
  const path = url.replace(/^https?:\/\/[^/]+/, "") || "/";
  const [, cause, fix] = CAUSES.find(([re]) => re.test(path)) ?? [null, "", ""];
  return {
    path,
    scoreBefore: b.score, scoreAfter: a.score,
    lcpBeforeMs: b.lcp, lcpAfterMs: a.lcp,
    tbtBeforeMs: b.tbt, tbtAfterMs: a.tbt,
    clsBefore: b.cls, clsAfter: a.cls,
    imageKbBefore: kb(b), imageKbAfter: kb(a),
    lcpElement: a.lcpElement?.selector ?? b.lcpElement?.selector ?? "",
    cause, fix,
  };
}).sort((x, y) => (x.scoreBefore ?? 0) - (y.scoreBefore ?? 0));

writeFileSync(`${out}.json`, JSON.stringify({ method: "Lighthouse mobile (lab). Before: 1 run per page. After: median of 3 runs on the live site.", rows }, null, 2));
const cols = Object.keys(rows[0]);
const esc = (v) => (v == null ? "" : /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
writeFileSync(`${out}.csv`, [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n") + "\n");

const avg = (xs) => Math.round(xs.reduce((s, x) => s + x, 0) / xs.length);
for (const [name, re] of [["category", /^\/products/], ["product", /^\/product\//], ["other", /^\/(visiting-card|why-manvanta)$/]]) {
  const g = rows.filter((r) => re.test(r.path) && r.scoreBefore != null);
  if (g.length) console.log(name, g.length, "score", avg(g.map((r) => r.scoreBefore)), "→", avg(g.map((r) => r.scoreAfter)), "LCP", avg(g.map((r) => r.lcpBeforeMs)), "→", avg(g.map((r) => r.lcpAfterMs)), "TBT", avg(g.map((r) => r.tbtBeforeMs)), "→", avg(g.map((r) => r.tbtAfterMs)));
}
