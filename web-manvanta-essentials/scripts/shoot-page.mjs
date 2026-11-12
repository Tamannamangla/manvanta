// Full-page screenshot for visual review: scrolls through so scroll reveals fire, then captures.
// Usage: node scripts/shoot-page.mjs <url> <out.png> [width]
const [url, out, width = "1280"] = process.argv.slice(2);
const { chromium } = await import(process.env.RORK_PLAYWRIGHT_MODULE ?? "/usr/local/lib/node_modules/playwright/index.mjs");
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: Number(width), height: 900 } });
await context.addInitScript(() => { try { sessionStorage.setItem("rorkQA", "1"); } catch {} });
const page = await context.newPage();
await page.goto(url, { waitUntil: "networkidle" });
// Re-read the height each step: lazy images grow the page while scrolling
for (let y = 0; y < (await page.evaluate(() => document.body.scrollHeight)); y += 500) {
  await page.evaluate((v) => window.scrollTo(0, v), y);
  await page.waitForTimeout(150);
}
// Then visit each section, so every scroll reveal has fired
const count = await page.evaluate(() => document.querySelectorAll("section, footer").length);
for (let n = 0; n < count; n++) {
  await page.evaluate((i) => document.querySelectorAll("section, footer")[i].scrollIntoView(), n);
  await page.waitForTimeout(300);
}
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(1500);
await page.screenshot({ path: out, fullPage: true });
await browser.close();
