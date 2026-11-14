// Internal-link audit of the built site (dist/): reads raw HTML only, i.e. what crawlers see without JS.
import fs from "node:fs"; import path from "node:path";
const DIST = path.resolve("dist");
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const pageOf = (f) => { let p = "/" + path.relative(DIST, f).replace(/\.html$/, "").replace(/(^|\/)index$/, ""); return p === "/" ? "/" : p.replace(/\/$/, ""); };
const pages = {};
for (const f of walk(DIST).filter((f) => f.endsWith(".html") && !/google[0-9a-f]+\.html$/.test(f) && !f.endsWith("admin.html"))) {
  const html = fs.readFileSync(f, "utf8");
  const body = html.slice(html.indexOf("<body"));
  const hrefs = [...body.matchAll(/<a\b[^>]*\bhref="([^"#?]*)[^"]*"/g)].map((m) => m[1].replace(/^https:\/\/manvantaessentials\.com/, "")).filter((h) => h.startsWith("/")).map((h) => h === "/" ? "/" : h.replace(/\/$/, ""));
  pages[pageOf(f)] = new Set(hrefs);
}
const NEW = [...fs.readFileSync(path.join(DIST, "sitemap.xml"), "utf8").matchAll(/<loc>https:\/\/manvantaessentials\.com([^<]*)<\/loc>/g)].map((m) => m[1] || "/").filter((p) => p.startsWith("/guides") || /\/industries\/(indian-sweets|nutrition|plant-based|sugar-free)$/.test(p));
const inbound = (t) => Object.entries(pages).filter(([p, s]) => p !== t && s.has(t)).map(([p]) => p);
const out = { pages: Object.keys(pages).length, newPages: NEW.length, report: [] };
for (const t of NEW) {
  const inn = inbound(t);
  const groups = {}; for (const p of inn) { const k = p === "/" ? "home" : p.split("/")[1] + (p.split("/").length > 2 ? "/*" : ""); groups[k] = (groups[k] || 0) + 1; }
  const productLinks = [...(pages[t] || [])].filter((h) => h.startsWith("/product/")).length;
  out.report.push({ page: t, inboundPages: inn.length, from: groups, productLinksOut: productLinks, exists: !!pages[t] });
}
out.homeLinksGuides = pages["/"].has("/guides");
out.hubMissing = NEW.filter((p) => p.startsWith("/guides/") && !pages["/guides"].has(p));
out.orphans = out.report.filter((r) => r.inboundPages === 0).map((r) => r.page);
console.log(JSON.stringify(out, null, 1));
