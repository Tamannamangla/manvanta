/**
 * Clicks through internal links in a real browser and fails on any crash, "Page not found",
 * or a page that still carries another page's structured data.
 * Usage: node scripts/check-navigation.mjs https://manvantaessentials.com
 */
import { chromium } from "/usr/local/lib/node_modules/playwright/index.mjs";
const BASE = process.argv[2] ?? "https://manvantaessentials.com";
const b = await chromium.launch(); let steps = 0, bad = 0, staleLd = 0;
for (const start of ["/ingredients/sucralose", "/guides", "/industries/dairy", "/tools", "/applications", "/locations/delhi"]) {
  const p = await (await b.newContext()).newPage(); const errs = [];
  p.on("pageerror", (e) => errs.push(e.message.slice(0, 100)));
  await p.goto(BASE + start, { waitUntil: "load" }); await p.waitForTimeout(2000);
  for (let i = 0; i < 10; i++) {
    const hrefs = await p.$$eval("main a[href^='/']", (as) => as.map((a) => a.getAttribute("href")).filter((h) => !/^\/(admin|api)/.test(h) && !h.includes("#")));
    if (!hrefs.length) break;
    const h = hrefs[(i * 7 + start.length) % hrefs.length];
    await p.locator(`main a[href="${h}"]`).first().click({ timeout: 5000 }).catch(() => {}); await p.waitForTimeout(1500); steps++;
    const st = await p.evaluate(() => ({ path: location.pathname, h1: document.querySelector("h1")?.textContent ?? "", ld: [...document.head.querySelectorAll("script[data-path]")].map((s) => s.dataset.path) }));
    if (/not found/i.test(st.h1) || errs.length) { bad++; console.log("BROKEN", h, "→", st.path, st.h1.slice(0, 30), errs.join("|")); errs.length = 0; }
    if (st.ld.some((x) => x !== st.path)) { staleLd++; console.log("STALE DATA on", st.path, st.ld.join(",")); }
  }
  await p.context().close();
}
console.log("clicks", steps, "broken", bad, "pages with another page's data", staleLd);
await b.close();
process.exit(bad || staleLd ? 1 : 0);
