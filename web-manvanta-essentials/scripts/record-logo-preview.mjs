// Renders the private logo-animation preview frame by frame (fake clock, 30 fps) so it can be turned
// into a review video with ffmpeg. Usage: node scripts/record-logo-preview.mjs <site> <outDir> [desktop|mobile]
import { chromium } from "/usr/local/lib/node_modules/playwright/index.mjs";

const [base, out, size = "desktop"] = process.argv.slice(2);
const viewport = size === "mobile" ? { width: 390, height: 844 } : { width: 1280, height: 800 };
const browser = await chromium.launch();
for (const id of ["powder", "parts"]) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: size === "mobile" ? 2 : 1 });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.clock.install({ time: new Date("2026-01-01T00:00:00Z") });
  await page.goto(`${base}/preview/logo-animation`);
  await page.waitForLoadState("networkidle");
  // Freeze time, then let the first plays finish.
  await page.clock.pauseAt(new Date("2026-01-01T00:00:05Z"));
  await page.clock.runFor(3500);
  const sec = page.getByTestId(`option-${id}`);
  const stage = sec.locator("div.bg-\\[\\#F5F8FB\\]");
  await stage.waitFor();
  await stage.scrollIntoViewIfNeeded();
  await sec.getByRole("button", { name: "Replay" }).click();
  await page.clock.runFor(1000 / 30);
  const frames = 30 * 3.2;
  for (let f = 0; f < frames; f++) {
    await stage.screenshot({ path: `${out}/${size}-${id}-${String(f).padStart(3, "0")}.png` });
    await page.clock.runFor(1000 / 30);
  }
  // Hold the finished logo for a second.
  console.log(size, id, "frames:", frames, "errors:", errors.length ? errors : "none");
  await ctx.close();
}
await browser.close();
