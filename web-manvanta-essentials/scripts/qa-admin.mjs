// Local admin panel walkthrough: the first-run import, every section, and the phone layout.
// Needs `vite preview --port 4179` and the API on :8799 started with DEV_AUTH_EMAIL (see the CMS notes).
// The browser gets a dummy token only so the UI shows the panel; the local API trusts DEV_AUTH_EMAIL instead.
// Usage: node scripts/qa-admin.mjs <screenshot folder>
import { chromium } from "/usr/local/lib/node_modules/playwright/index.mjs";
import { mkdirSync } from "node:fs";

const OUT = process.argv[2] || "qa-admin";
const SITE = "http://localhost:4179";
const API = "http://localhost:8799";
mkdirSync(OUT, { recursive: true });

const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
const fakeToken = `${b64({ alg: "none" })}.${b64({ sub: "qa", email: "manthanmangla@gmail.com", name: "Manthan Mangla", exp: Math.floor(Date.now() / 1000) + 86400 })}.x`;

const browser = await chromium.launch({ executablePath: "/usr/local/bin/chromium" });
const problems = [];
const results = [];

async function session(viewport) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  await ctx.addInitScript(
    ([api, token]) => {
      localStorage.setItem("mv-api", api);
      localStorage.setItem("rork:access_token", token);
    },
    [API, fakeToken],
  );
  const page = await ctx.newPage();
  page.on("console", (m) => m.type() === "error" && problems.push(`console: ${m.text()}`));
  page.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
  page.on("response", (r) => r.status() >= 500 && problems.push(`HTTP ${r.status()} ${r.url()}`));
  return { ctx, page };
}

async function shot(page, name, path, waitText) {
  if (path) await page.goto(SITE + path, { waitUntil: "networkidle" });
  if (waitText) await page.locator("main h1, h1").first().waitFor({ timeout: 15000 });
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: false });
  const h1 = await page.locator("h1").first().textContent().catch(() => "");
  results.push(`${name}: ${h1?.trim()}`);
}

// Desktop
{
  const { ctx, page } = await session({ width: 1440, height: 900 });
  await page.goto(SITE + "/admin", { waitUntil: "networkidle" });
  const first = page.getByRole("button", { name: "Copy the catalogue into the admin" });
  if (await first.isVisible().catch(() => false)) {
    await page.screenshot({ path: `${OUT}/00-first-run.png` });
    await first.click();
    await page.getByText("Dashboard").first().waitFor({ timeout: 30000 });
    results.push("first run: catalogue copied");
  }
  await shot(page, "01-dashboard", "/admin", "Dashboard");
  await shot(page, "02-products", "/admin/products", "Products");
  await page.getByText("Acid Casein", { exact: true }).first().click();
  await page.waitForURL(/\/admin\/products\/.+/);
  await page.waitForLoadState("networkidle");
  await shot(page, "03-product-edit", null);
  await shot(page, "04-categories", "/admin/categories", "Categories");
  await shot(page, "05-suppliers", "/admin/suppliers", "Suppliers");
  await shot(page, "06-landings", "/admin/landings", "Landing");
  await shot(page, "07-seo", "/admin/seo", "SEO");
  await shot(page, "08-enquiries", "/admin/enquiries", "Enquiries");
  await shot(page, "09-media", "/admin/media", "Media");
  await shot(page, "10-settings", "/admin/settings", "Settings");
  await shot(page, "11-admins", "/admin/admins", "Admins");
  await ctx.close();
}

// Phone
{
  const { ctx, page } = await session({ width: 390, height: 844 });
  await shot(page, "20-mobile-dashboard", "/admin", "Dashboard");
  await shot(page, "21-mobile-products", "/admin/products", "Products");
  const menu = page.getByRole("button", { name: /menu/i }).first();
  if (await menu.isVisible().catch(() => false)) {
    await menu.click();
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${OUT}/22-mobile-menu.png` });
    results.push("mobile menu: opened");
  } else problems.push("mobile: no menu button found");
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (overflow > 1) problems.push(`mobile: page is ${overflow}px wider than the screen`);
  await ctx.close();
}

// The public site must never load the admin bundle or the GA tag on /admin.
{
  const { ctx, page } = await session({ width: 1280, height: 800 });
  const scripts = [];
  page.on("request", (r) => scripts.push(r.url()));
  await page.goto(SITE + "/", { waitUntil: "networkidle" });
  if (scripts.some((u) => /AdminApp|admin-/.test(u))) problems.push("public home loaded admin code");
  scripts.length = 0;
  await page.goto(SITE + "/admin", { waitUntil: "networkidle" });
  await page.waitForTimeout(2000);
  if (scripts.some((u) => u.includes("googletagmanager"))) problems.push("GA loaded on /admin");
  await ctx.close();
}

await browser.close();
console.log(results.join("\n"));
console.log(problems.length ? `\nPROBLEMS (${problems.length}):\n` + [...new Set(problems)].join("\n") : "\nNo problems found.");
