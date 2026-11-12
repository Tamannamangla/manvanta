// QA: screenshot the visiting card page and footer, and download the card PDF and catalogue PDF.
// Usage: node scripts/qa-address.mjs <baseUrl> <outDir>
const { chromium } = await import("/usr/local/lib/node_modules/playwright/index.mjs");
const [base, out] = process.argv.slice(2);
const browser = await chromium.launch();
const ctx = await browser.newContext({ acceptDownloads: true, viewport: { width: 1280, height: 900 } });
await ctx.addInitScript(() => sessionStorage.setItem("rorkQA", "1"));
const page = await ctx.newPage();
await page.goto(base + "/visiting-card", { waitUntil: "networkidle" });
await page.waitForTimeout(1200);
await page.screenshot({ path: `${out}/card-web.png` });
const pdfBtn = page.getByRole("button", { name: /pdf|download/i }).first();
const [d1] = await Promise.all([page.waitForEvent("download", { timeout: 60000 }), pdfBtn.click()]);
await d1.saveAs(`${out}/card.pdf`);
await page.goto(base + "/", { waitUntil: "networkidle" });
await page.locator("footer").screenshot({ path: `${out}/footer.png` });
await page.goto(base + "/products", { waitUntil: "networkidle" });
const btn = page.getByRole("button", { name: /catalogue/i }).or(page.getByRole("link", { name: /catalogue/i })).first();
const [d2] = await Promise.all([page.waitForEvent("download", { timeout: 60000 }), btn.click()]);
await d2.saveAs(`${out}/catalogue.pdf`);
await browser.close();
