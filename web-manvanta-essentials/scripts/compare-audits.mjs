/**
 * Compares two perf-audit.mjs results for the same pages (before and after a change) and writes a
 * JSON and CSV report: score, LCP, TBT, FCP, speed index, script size, and how long Microsoft
 * Clarity's code kept the browser busy during the measurement.
 *
 *   node web-manvanta-essentials/scripts/compare-audits.mjs <before.json> <after.json> <out-prefix>
 *   (writes <out-prefix>.json and <out-prefix>.csv)
 */
import { readFileSync, writeFileSync } from "node:fs";

const [beforeFile, afterFile, out] = process.argv.slice(2);
if (!out) throw new Error("usage: compare-audits.mjs <before.json> <after.json> <out-prefix>");
const before = JSON.parse(readFileSync(beforeFile, "utf8"));
const after = JSON.parse(readFileSync(afterFile, "utf8"));

const clarityMs = (r) => Math.round((r?.bootup ?? []).filter((b) => /clarity\.ms/.test(b.url)).reduce((s, b) => s + (b.ms ?? 0), 0));
const thirdPartyMs = (r) =>
  Math.round((r?.bootup ?? []).filter((b) => !/manvantaessentials\.com|rork\.(app|live)/.test(b.url) && /^https?:/.test(b.url)).reduce((s, b) => s + (b.ms ?? 0), 0));
const pick = (r) => ({
  score: r.score,
  lcp: r.lcp,
  tbt: r.tbt,
  fcp: r.fcp,
  si: r.si,
  scriptKb: r.kb?.script,
  clarityMs: clarityMs(r),
  thirdPartyMs: thirdPartyMs(r),
});
const median = (xs) => {
  const s = [...xs].filter((x) => typeof x === "number").sort((a, b) => a - b);
  return s.length ? (s.length % 2 ? s[(s.length - 1) / 2] : Math.round((s[s.length / 2 - 1] + s[s.length / 2]) / 2)) : null;
};

const rows = Object.keys(before)
  .filter((u) => after[u] && before[u].score != null && after[u].score != null)
  .map((u) => ({ path: new URL(u).pathname, before: pick(before[u]), after: pick(after[u]) }));
const keys = ["score", "lcp", "tbt", "fcp", "si", "scriptKb", "clarityMs", "thirdPartyMs"];
const summary = Object.fromEntries(
  keys.map((k) => [k, { before: median(rows.map((r) => r.before[k])), after: median(rows.map((r) => r.after[k])) }]),
);
const groups = { categoryPages: (p) => p.startsWith("/products/") || p === "/products", productPages: (p) => p.startsWith("/product/"), otherPages: (p) => !p.startsWith("/product") };
const byGroup = Object.fromEntries(
  Object.entries(groups).map(([g, f]) => {
    const rs = rows.filter((r) => f(r.path));
    return [g, { pages: rs.length, ...Object.fromEntries(["score", "lcp", "tbt"].map((k) => [k, { before: median(rs.map((r) => r.before[k])), after: median(rs.map((r) => r.after[k])) }])) }];
  }),
);
const improved = (k, better) => rows.filter((r) => better(r.after[k], r.before[k])).length;
const counts = {
  scoreUp: improved("score", (a, b) => a > b),
  scoreDown: improved("score", (a, b) => a < b),
  lcpFaster: improved("lcp", (a, b) => a < b),
  tbtLower: improved("tbt", (a, b) => a < b),
};

writeFileSync(`${out}.json`, JSON.stringify({ pages: rows.length, summary, byGroup, counts, rows }, null, 1));
const csv = [
  ["path", ...keys.flatMap((k) => [`${k}_before`, `${k}_after`])].join(","),
  ...rows.map((r) => [r.path, ...keys.flatMap((k) => [r.before[k] ?? "", r.after[k] ?? ""])].join(",")),
].join("\n");
writeFileSync(`${out}.csv`, csv + "\n");
console.log(JSON.stringify({ pages: rows.length, summary, byGroup, counts }, null, 1));
