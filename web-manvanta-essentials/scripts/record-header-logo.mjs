// Records the header logo intro on the home page frame by frame (fake clock, 30 fps), then reloads to
// confirm it plays only once per visit. Usage: node scripts/record-header-logo.mjs <site> <outDir> [desktop|mobile]
import { chromium } from "/usr/local/lib/node_modules/playwright/index.mjs";

const [base, out, size = "desktop"] = process.argv.slice(2);
const mobile = size === "mobile";
const viewport = mobile ? { width: 390, height: 844 } : { width: 1280, height: 800 };
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport, deviceScaleFactor: 2 });
const page = await ctx.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
await page.clock.install({ time: new Date("2026-01-01T00:00:00Z") });
await page.clock.pauseAt(new Date("2026-01-01T00:00:01Z"));
await page.goto(`${base}/`, { waitUntil: "domcontentloaded" });
const hidden = await page.evaluate(() => document.documentElement.hasAttribute("data-logo-intro"));
const clip = { x: 0, y: 0, width: mobile ? 220 : 260, height: 72 };
// Wait (on the real clock) for the app to start and the canvas to appear.
await page.waitForSelector("header canvas", { state: "attached", timeout: 20000 });
await page.waitForTimeout(600);
for (let f = 0; f < 90; f++) {
  await page.screenshot({ path: `${out}/header-${size}-${String(f).padStart(3, "0")}.png`, clip });
  await page.clock.runFor(1000 / 30);
}
await page.clock.runFor(1500);
const after = await page.evaluate(() => ({
  attr: document.documentElement.hasAttribute("data-logo-intro"),
  img: getComputedStyle(document.querySelector("header img")).opacity,
}));
await page.screenshot({ path: `${out}/header-${size}-final.png`, clip });
await page.reload({ waitUntil: "networkidle" });
const second = await page.evaluate(() => ({
  attr: document.documentElement.hasAttribute("data-logo-intro"),
  canvas: !!document.querySelector("header canvas"),
}));
console.log(JSON.stringify({ size, hiddenAtStart: hidden, after, secondVisit: second, errors }));
await browser.close();
