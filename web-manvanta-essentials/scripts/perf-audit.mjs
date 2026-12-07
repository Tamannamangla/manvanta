/**
 * Lab performance audit with Lighthouse (mobile, simulated slow 4G and 4x CPU slowdown, the same
 * profile PageSpeed Insights uses). Records, per URL: score, Core Web Vitals, the LCP element and
 * its time breakdown, and what the page downloads (JS, images, fonts, third parties).
 *
 *   LH_DIR=<folder with lighthouse + chrome-launcher installed> \
 *     node web-manvanta-essentials/scripts/perf-audit.mjs <out.json> [--sitemap <origin> | <url> ...] [--runs N]
 *
 * Runs pages one at a time in one Chrome so CPU contention does not skew the scores. With --runs N
 * each URL is measured N times and the run with the median score is kept. Results are written after
 * every page, so a long run can be read while it is going.
 */
import { writeFileSync, existsSync, readFileSync } from "node:fs";
import { fetchSitemapXml } from "./sitemap-xml.mjs";

const LH = process.env.LH_DIR;
if (!LH) throw new Error("Set LH_DIR to the folder where lighthouse and chrome-launcher are installed");
const { default: lighthouse } = await import(`${LH}/node_modules/lighthouse/core/index.js`);
const chromeLauncher = await import(`${LH}/node_modules/chrome-launcher/dist/index.js`);

const args = process.argv.slice(2);
const out = args.shift();
let runs = 1;
let urls = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--runs") runs = Number(args[++i]);
  else if (args[i] === "--sitemap") {
    const xml = await fetchSitemapXml(args[++i]);
    urls.push(...[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
  } else if (args[i] === "--from") urls.push(...JSON.parse(readFileSync(args[++i], "utf8")));
  else urls.push(args[i]);
}

const results = existsSync(out) ? JSON.parse(readFileSync(out, "utf8")) : {};
const ms = (a) => (a?.numericValue == null ? null : Math.round(a.numericValue));
const kb = (b) => Math.round(b / 1024);

function summarise(lhr) {
  const a = lhr.audits;
  const lcp = a["lcp-breakdown-insight"]?.details?.items ?? [];
  const parts = Object.fromEntries((lcp.find((x) => x.type === "table")?.items ?? []).map((p) => [p.subpart, Math.round(p.duration)]));
  const node = lcp.find((x) => x.type === "node");
  const reqs = a["network-requests"]?.details?.items ?? [];
  const bytes = {};
  for (const r of reqs) bytes[r.resourceType] = (bytes[r.resourceType] ?? 0) + (r.transferSize ?? 0);
  const third = (a["third-parties-insight"]?.details?.items?.[0]?.items ?? a["third-party-summary"]?.details?.items ?? []).map((t) => ({
    entity: typeof t.entity === "string" ? t.entity : t.entity?.text ?? t.entity?.name,
    kb: kb(t.transferSize ?? 0),
    mainThreadMs: Math.round(t.mainThreadTime ?? 0),
  }));
  const boot = (a["bootup-time"]?.details?.items ?? []).slice(0, 6).map((s) => ({ url: s.url, ms: Math.round(s.total), scriptMs: Math.round(s.scripting) }));
  const work = Object.fromEntries((a["mainthread-work-breakdown"]?.details?.items ?? []).map((w) => [w.group, Math.round(w.duration)]));
  const savings = (k) => Math.round(a[k]?.metricSavings?.LCP ?? a[k]?.details?.overallSavingsMs ?? 0);
  const imgs = (a["image-delivery-insight"]?.details?.items ?? []).map((i) => ({ url: i.url, kb: kb(i.totalBytes ?? 0), wastedKb: kb(i.wastedBytes ?? 0) }));
  return {
    score: Math.round((lhr.categories.performance.score ?? 0) * 100),
    fcp: ms(a["first-contentful-paint"]),
    lcp: ms(a["largest-contentful-paint"]),
    tbt: ms(a["total-blocking-time"]),
    cls: a["cumulative-layout-shift"]?.numericValue ?? null,
    si: ms(a["speed-index"]),
    ttfb: ms(a["server-response-time"]),
    lcpParts: parts,
    lcpElement: node ? { selector: node.selector, snippet: node.snippet, label: node.nodeLabel } : null,
    kb: { total: kb(reqs.reduce((s, r) => s + (r.transferSize ?? 0), 0)), script: kb(bytes.Script ?? 0), image: kb(bytes.Image ?? 0), font: kb(bytes.Font ?? 0), css: kb(bytes.Stylesheet ?? 0), document: kb(bytes.Document ?? 0) },
    requests: reqs.length,
    mainThread: work,
    bootup: boot,
    thirdParties: third,
    images: imgs,
    renderBlockingMs: savings("render-blocking-insight"),
    unusedJsKb: kb(a["unused-javascript"]?.details?.overallSavingsBytes ?? 0),
    domElements: a["dom-size-insight"]?.details?.items?.[0]?.items?.[0]?.value?.value ?? a["dom-size-insight"]?.numericValue ?? null,
    fontDisplayMs: savings("font-display-insight"),
  };
}

const chrome = await chromeLauncher.launch({ chromePath: process.env.CHROME_PATH ?? "/usr/local/bin/chromium", chromeFlags: ["--headless=new", "--no-sandbox", "--disable-gpu"] });
try {
  let n = 0;
  for (const url of urls) {
    n++;
    if (results[url] && !process.env.FORCE) continue;
    const all = [];
    for (let r = 0; r < runs; r++) {
      try {
        const res = await lighthouse(url, { port: chrome.port, output: "json", logLevel: "error", onlyCategories: ["performance"] });
        all.push(summarise(res.lhr));
      } catch (e) {
        console.error(`fail ${url}: ${e.message}`);
      }
    }
    if (!all.length) continue;
    all.sort((x, y) => x.score - y.score);
    results[url] = { ...all[Math.floor(all.length / 2)], runs: all.map((x) => x.score) };
    writeFileSync(out, JSON.stringify(results, null, 1));
    console.log(`${n}/${urls.length} ${results[url].score} lcp=${results[url].lcp} tbt=${results[url].tbt} ttfb=${results[url].ttfb} ${url.replace(/^https?:\/\/[^/]+/, "")}`);
  }
} finally {
  await chrome.kill();
}
