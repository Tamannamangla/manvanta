/**
 * Reads Microsoft Clarity's own counts for the last 1–3 days (sessions, users, pages per session,
 * scroll depth, rage and dead clicks) through Clarity's Data Export API, to confirm Clarity is still
 * recording. Clarity allows 10 calls a day per project, so run it at most once or twice a day.
 *
 *   rork env run -- node web-manvanta-essentials/scripts/clarity-insights.mjs [days 1-3] [dimension]
 *   dimension: optional, e.g. Device, Browser, OS, Source, Medium, URL
 *
 * The token is read from CLARITY_API_TOKEN and never printed.
 */
const days = Math.min(3, Math.max(1, Number(process.argv[2] ?? 1)));
const dimension = process.argv[3];
const token = process.env.CLARITY_API_TOKEN;
if (!token) throw new Error("CLARITY_API_TOKEN is not set; run with `rork env run --`");

const url = new URL("https://www.clarity.ms/export-data/api/v1/project-live-insights");
url.searchParams.set("numOfDays", String(days));
if (dimension) url.searchParams.set("dimension1", dimension);
const res = await fetch(url, { headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" } });
const text = await res.text();
if (!res.ok) {
  console.error(`Clarity API answered ${res.status}: ${text.slice(0, 300)}`);
  process.exit(1);
}
const data = JSON.parse(text);
const out = {};
for (const metric of data) {
  out[metric.metricName] = metric.information;
}
console.log(JSON.stringify({ days, dimension: dimension ?? null, metrics: out }, null, 1));
