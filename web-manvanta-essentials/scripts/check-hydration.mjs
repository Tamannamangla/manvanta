// Opens key pages in a headless browser and reports hydration mismatches, page errors and
// whether the built content was visible before the app's JavaScript ran.
// Usage: node scripts/check-hydration.mjs <base-url>   (needs Playwright installed globally)
import { chromium } from "/usr/local/lib/node_modules/playwright/index.mjs";

const B = process.argv[2] ?? "https://i9a5mvzrdkc2tsqpoq1m2-web-manvanta-essentials.rork.live";
const PATHS = [
  "/",
  "/products",
  "/products/gums",
  "/product/acids-preservatives--acids-ascorbic-acid",
  "/food-ingredients",
  "/industrial-chemicals",
  "/about",
  "/contact",
  "/why-manvanta",
];

const b = await chromium.launch();
for (const w of [390, 1440]) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
  for (const path of PATHS) {
    const p = await ctx.newPage();
    const msgs = [];
    p.on("console", (m) => (m.type() === "error" || m.text().includes("[hydration]")) && msgs.push(m.text().slice(0, 160)));
    p.on("pageerror", (e) => msgs.push("pageerror: " + e.message.slice(0, 160)));
    await p.goto(B + path, { waitUntil: "networkidle" });
    await p.waitForTimeout(800);
    const h1 = await p.locator("h1").first().innerText().catch(() => "-");
    console.log(`${w}px ${path} | h1: ${h1.replace(/\s+/g, " ").slice(0, 50)} | ${msgs.length ? msgs.join(" || ") : "ok"}`);
    await p.close();
  }
  await ctx.close();
}
// Content visible with JavaScript off (what paints before the app loads)
const ctx = await b.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
const p = await ctx.newPage();
await p.goto(B + "/");
console.log("no-JS hero visible:", await p.locator("#hero-title").isVisible(), "| hero img:", await p.locator("figure img").first().isVisible());
await b.close();
