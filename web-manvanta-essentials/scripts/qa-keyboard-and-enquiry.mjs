// QA: keyboard navigation on /why-manvanta Standards, then one real test enquiry via the homepage form.
// Usage: node scripts/qa-keyboard-and-enquiry.mjs <baseUrl> [--send]
const { chromium } = await import("/usr/local/lib/node_modules/playwright/index.mjs");
const base = process.argv[2] ?? "https://i9a5mvzrdkc2tsqpoq1m2-web-manvanta-essentials.rork.live";
const send = process.argv.includes("--send");

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
await ctx.addInitScript(() => sessionStorage.setItem("rorkQA", "1"));
const page = await ctx.newPage();

// ---- Keyboard test ----
await page.goto(`${base}/why-manvanta`, { waitUntil: "networkidle" });
const activeId = () => page.evaluate(() => document.activeElement?.id || document.activeElement?.textContent?.trim().slice(0, 30));
const selected = () => page.locator('[role="tab"][aria-selected="true"]').getAttribute("id");
await page.locator("#std-tab-0").focus();
await page.keyboard.press("ArrowDown");
console.log("after ArrowDown:", await activeId(), "selected:", await selected());
await page.keyboard.press("End");
console.log("after End:", await activeId(), "selected:", await selected());
await page.keyboard.press("ArrowDown");
console.log("after ArrowDown (wrap):", await activeId(), "selected:", await selected());
await page.keyboard.press("Tab");
console.log("Tab ->", await activeId(), "(panel expected std-panel)");
await page.keyboard.press("Tab");
console.log("Tab ->", await activeId(), "label:", await page.evaluate(() => document.activeElement?.getAttribute("aria-label")));
await page.keyboard.press("Enter");
console.log("Enter on Previous -> selected:", await selected());
await page.keyboard.press("Tab");
const nextLabel = await page.evaluate(() => document.activeElement?.getAttribute("aria-label"));
await page.keyboard.press("ArrowRight");
console.log("Next focused:", nextLabel, "| ArrowRight -> selected:", await selected());
const ring = await page.evaluate(() => getComputedStyle(document.activeElement).boxShadow);
console.log("focus ring box-shadow on Next:", ring);
await page.screenshot({ path: `${process.env.TMPDIR}/qa-focus.png` });

// ---- Enquiry ----
if (send) {
  await page.goto(`${base}/#enquiry`, { waitUntil: "networkidle" });
  page.on("response", async (r) => {
    if (r.url().includes("formsubmit.co")) console.log("formsubmit:", r.status(), (await r.text().catch(() => "")).slice(0, 300));
  });
  await page.locator("#enq-company").scrollIntoViewIfNeeded();
  await page.fill("#enq-company", "Tamanna's Manufacturer");
  await page.fill("#enq-name", "Tamanna");
  await page.fill("#enq-email", "manglastamanna@gmail.com");
  await page.fill("#enq-phone", "8168428500");
  const opts = await page.locator("#enq-city option").allTextContents();
  const city = opts.find((o) => /Delhi/i.test(o)) ?? opts[1];
  await page.selectOption("#enq-city", { label: city });
  await page.fill(
    "#enq-message",
    "TEST ENQUIRY (please ignore). We make flavoured milk and are looking for a stabiliser blend, about 500 kg per month. Please share the spec sheet and a quotation.",
  );
  await page.click('#enquiry button[type="submit"]');
  await page.waitForSelector('#enquiry [role="status"]', { timeout: 30000 }).then(
    async () => console.log("STATUS:", (await page.locator('#enquiry [role="status"]').innerText()).replace(/\s+/g, " ")),
    async () => console.log("No success status. Visible error?", await page.locator("#enquiry").innerText().then((t) => t.slice(-400))),
  );
}
await browser.close();
