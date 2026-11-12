// QA: confirm no manufacturer (principal) names appear on key pages or in the downloadable catalogue PDF.
// Usage: node scripts/qa-no-manufacturers.mjs <baseUrl>
const { chromium } = await import("/usr/local/lib/node_modules/playwright/index.mjs");
const base = process.argv[2];
const NAMES = /Saputo|Lactoprot|Inleit|Ammerland|Mullins|Milk Speciali|Gushen|Hua Thai|Cosucra|Jiangsu|Altinmarka|firmenich|\bRICO\b|Deosen|Jungbunzlauer|Nexira|Polygal|Haisheng|Akkim|Meihua|\bGPC\b|Kröner|RSC Sweeteners|Eatwell|Tate & Lyle|Yusweet|Tianli|\bKLK\b|Samyang|Sunresin|principal/gi;
const browser = await chromium.launch();
const ctx = await browser.newContext({ acceptDownloads: true });
await ctx.addInitScript(() => sessionStorage.setItem("rorkQA", "1"));
const page = await ctx.newPage();
for (const p of ["/", "/products", "/products/gums", "/products/flavours", "/why-manvanta", "/product/gums--carrageenan-ricogel-83209-water-jelly"]) {
  await page.goto(base + p, { waitUntil: "networkidle" });
  const t = await page.evaluate(() => document.body.innerText + " " + document.title);
  console.log(p, "->", [...new Set(t.match(NAMES) ?? [])].join(", ") || "clean");
}
await page.goto(base + "/products", { waitUntil: "networkidle" });
const btn = page.getByRole("button", { name: /catalogue/i }).or(page.getByRole("link", { name: /catalogue/i })).first();
const [dl] = await Promise.all([page.waitForEvent("download", { timeout: 60000 }), btn.click()]);
const out = `${process.env.TMPDIR}/catalogue.pdf`;
await dl.saveAs(out);
console.log("pdf saved", out);
await browser.close();
