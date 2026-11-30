/**
 * Browser test of the six /tools calculators: types real values, clicks every mode and
 * checks the figures shown, on desktop and on a phone-sized screen.
 * Usage: node scripts/e2e-calculators.mjs <base URL> [screenshot folder]
 */
import { chromium } from "/usr/local/lib/node_modules/playwright/index.mjs";

const BASE = (process.argv[2] ?? "https://manvantaessentials.com").replace(/\/$/, "");
const SHOTS = process.argv[3] ?? "test-results";
const results = [];
let current = "";
const check = (name, ok, detail = "") => {
  results.push({ tool: current, name, ok, detail });
  if (!ok) console.log(`  FAIL ${current}: ${name} ${detail}`);
};
const norm = (s) => s.replace(/\s+/g, " ").trim();

/** The result box as plain text: label lower-cased, number and unit separated by one space. */
async function result(page) {
  const box = page.locator("div[aria-live=polite].bg-primary").first();
  const label = (await box.locator("p").nth(0).textContent()) ?? "";
  const fig = box.locator("p").nth(1);
  const unit = (await fig.locator("span").count()) ? ((await fig.locator("span").textContent()) ?? "") : "";
  const value = ((await fig.textContent()) ?? "").slice(0, -unit.length || undefined);
  const rest = (await box.locator("div").count()) ? ((await box.locator("div").first().textContent()) ?? "") : "";
  return norm(`${label} ${value} ${unit} ${rest}`).toLowerCase();
}
async function fill(page, sel, v) {
  await page.fill(sel, v);
  await page.waitForTimeout(80);
}
const radio = (page, name) => page.getByRole("radio", { name, exact: true }).first();

async function run(page, size) {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));

  /* INS lookup */
  current = `INS lookup (${size})`;
  await page.goto(`${BASE}/tools/ins-number-lookup`, { waitUntil: "networkidle" });
  const count = async () => norm(await page.locator("p[aria-live=polite]").first().innerText());
  check("lists all INS additives by default", /^\d+ additives in our catalogue$/.test(await count()), await count());
  const rowsText = async () => norm(await page.locator("table tbody").innerText());
  await fill(page, "#ins-q", "211");
  check("211 finds sodium benzoate", /sodium benzoate/i.test(await rowsText()), await count());
  await fill(page, "#ins-q", "E415");
  check("E415 finds xanthan gum", /xanthan/i.test(await rowsText()), await count());
  await fill(page, "#ins-q", "INS 330");
  check("INS 330 finds citric acid", /citric/i.test(await rowsText()), await count());
  await fill(page, "#ins-q", "emulsifier");
  check("a word starting with e is searched as typed", !/^0 /.test(await count()), await count());
  await fill(page, "#ins-q", "erythritol");
  check("erythritol is found by name", /erythritol/i.test(await rowsText()), await count());
  await fill(page, "#ins-q", "zzzz");
  check("no match shows the empty message", /^0 additives match/.test(await count()) && (await page.getByText("Not in our catalogue yet").isVisible()));
  await fill(page, "#ins-q", "211");
  const href = await page.locator("table tbody a").first().getAttribute("href");
  await page.locator("table tbody a").first().click();
  await page.waitForURL(`**${href}`);
  check("result links open the product page", page.url().endsWith(href) && (await page.locator("h1").count()) === 1, page.url());
  if (size === "mobile") await page.goto(`${BASE}/tools/ins-number-lookup`, { waitUntil: "networkidle" });

  /* Sweetener */
  current = `Sweetener equivalence (${size})`;
  await page.goto(`${BASE}/tools/sweetener-equivalence-calculator`, { waitUntil: "networkidle" });
  await page.screenshot({ path: `${SHOTS}/${size}-sweetener.png`, fullPage: false });
  check("1 kg sugar → 1.667 g sucralose", /1\.667 g/i.test(await result(page)), await result(page));
  await page.selectOption("#sw-type", "stevia");
  check("1 kg sugar → 3.333–5 g stevia", /3\.333 g – 5 g/i.test(await result(page)), await result(page));
  await page.selectOption("#sw-type", "erythritol");
  check("1 kg sugar → 1.429–1.667 kg erythritol", /1\.429 kg – 1\.667 kg/i.test(await result(page)), await result(page));
  await page.selectOption("#sw-type", "sucralose");
  await radio(page, "g").click();
  await fill(page, "#sw-sugar", "100");
  check("100 g sugar → 0.167 g sucralose", /0\.167 g/i.test(await result(page)), await result(page));
  await fill(page, "#sw-sugar", "1,000");
  check("accepts 1,000 with a comma", /1\.667 g/i.test(await result(page)), await result(page));
  await fill(page, "#sw-sugar", "");
  check("empty input shows a dash", /–/i.test(await result(page)) && !/NaN|Infinity/i.test(await result(page)), await result(page));
  await fill(page, "#sw-sugar", "-5");
  check("negative input shows a dash", /for the same sweetness – relative/i.test(await result(page)), await result(page));
  check("links to the sucralose grade", (await page.locator('a[href="/product/sweeteners--sucralose"]').count()) === 1);

  /* Dosage */
  current = `Dosage (${size})`;
  await page.goto(`${BASE}/tools/dosage-calculator`, { waitUntil: "networkidle" });
  check("100 kg at 1,000 ppm → 100 g", /Weigh out 100 g That is 1 g per kg .*1,000 ppm, 0\.1%/i.test(await result(page)), await result(page));
  await radio(page, "%").click();
  await fill(page, "#ds-dose", "0.5");
  check("100 kg at 0.5% → 500 g", /Weigh out 500 g/i.test(await result(page)), await result(page));
  await fill(page, "#ds-dose", "150");
  check("150% is rejected", /Weigh out – .*between 0 and 100%/i.test(await result(page)), await result(page));
  await fill(page, "#ds-dose", "-1");
  check("negative dose is rejected", /Weigh out – /i.test(await result(page)), await result(page));
  await fill(page, "#ds-dose", "0.5");
  await fill(page, "#ds-batch", "0");
  check("zero batch asks for a batch size", /batch size above zero/i.test(await result(page)), await result(page));
  await fill(page, "#ds-batch", "250");
  check("250 kg at 0.5% → 1,250 g", /Weigh out 1,250 g/i.test(await result(page)), await result(page));
  await radio(page, "ppm of what I add").click();
  await fill(page, "#ds-batch", "100");
  await fill(page, "#ds-grams", "100");
  check("100 g in 100 kg → 1,000 ppm", /1,000 ppm That is 0\.1%, or 1,000 mg per kg/i.test(await result(page)), await result(page));
  await fill(page, "#ds-grams", "200000");
  check("more than the batch is rejected", /up to the batch weight/i.test(await result(page)), await result(page));
  await page.screenshot({ path: `${SHOTS}/${size}-dosage.png`, fullPage: false });

  /* Unit converter */
  current = `Unit converter (${size})`;
  await page.goto(`${BASE}/tools/unit-converter`, { waitUntil: "networkidle" });
  const vals = async () => Promise.all(["pct", "gkg", "ppm", "mgkg"].map((k) => page.inputValue(`#uc-${k}`)));
  check("default 1,000 ppm = 0.1% = 1 g/kg", JSON.stringify(await vals()) === JSON.stringify(["0.1", "1", "1000", "1000"]), JSON.stringify(await vals()));
  await fill(page, "#uc-pct", "1");
  check("1% = 10 g/kg = 10,000 ppm", JSON.stringify(await vals()) === JSON.stringify(["1", "10", "10000", "10000"]), JSON.stringify(await vals()));
  await fill(page, "#uc-gkg", "0.25");
  check("0.25 g/kg = 0.025% = 250 ppm", JSON.stringify(await vals()) === JSON.stringify(["0.025", "0.25", "250", "250"]), JSON.stringify(await vals()));
  await fill(page, "#uc-ppm", "abc");
  check("text input shows a warning", await page.getByRole("alert").isVisible());
  await fill(page, "#uc-ppm", "-3");
  check("negative input shows a warning", await page.getByRole("alert").isVisible());
  await fill(page, "#uc-ppm", "50");
  check("warning clears on a valid number", (await page.getByRole("alert").count()) === 0 && (await page.inputValue("#uc-pct")) === "0.005");

  /* Brix */
  current = `Brix dilution (${size})`;
  await page.goto(`${BASE}/tools/brix-dilution-calculator`, { waitUntil: "networkidle" });
  check("100 kg 65 °Bx → 12 °Bx needs 441.67 kg water", /Water to add 441\.67 kg You will have 541\.67 kg at 12 °Brix, with the same 65 kg of sugar/i.test(await result(page)), await result(page));
  await fill(page, "#bx-to", "70");
  check("target above start is rejected", /lower than the starting Brix/i.test(await result(page)), await result(page));
  await fill(page, "#bx-to", "12");
  await fill(page, "#bx-mass", "");
  check("empty mass asks for the syrup", /Enter how much syrup you have/i.test(await result(page)), await result(page));
  await fill(page, "#bx-mass", "100");
  await fill(page, "#bx-from", "120");
  check("Brix above 100 is rejected", /between 0 and 100/i.test(await result(page)), await result(page));
  await radio(page, "Make a syrup").click();
  check("100 kg at 12 °Bx → 12 kg sugar + 88 kg water", /Sugar to dissolve 12 kg Plus 88 kg of water/i.test(await result(page)), await result(page));
  await fill(page, "#bx-to", "100");
  check("100 °Bx syrup is rejected", /below 100/i.test(await result(page)), await result(page));
  await fill(page, "#bx-to", "65");
  check("100 kg at 65 °Bx → 65 kg sugar", /Sugar to dissolve 65 kg Plus 35 kg/i.test(await result(page)), await result(page));
  await page.screenshot({ path: `${SHOTS}/${size}-brix.png`, fullPage: false });

  /* Stabiliser selector */
  current = `Stabiliser selector (${size})`;
  await page.goto(`${BASE}/tools/stabiliser-selector`, { waitUntil: "networkidle" });
  const chips = page.locator('[role=radiogroup][aria-labelledby="ss-label"] [role=radio]');
  const n = await chips.count();
  check("shows all 11 product types", n === 11, String(n));
  for (let k = 0; k < n; k++) {
    const chip = chips.nth(k);
    const name = norm(await chip.innerText());
    await chip.click();
    await page.waitForTimeout(80);
    const sel = (await chip.getAttribute("aria-checked")) === "true";
    const picks = await page.locator("h3:has-text('What usually works') + ul li").count();
    const grades = await page.locator("h3:has-text('Grades we supply') + ul li").count();
    check(`${name}: selected, ${picks} suggestions, ${grades} grades`, sel && picks > 0 && grades > 0);
  }
  const gl = page.locator("h3:has-text('Grades we supply') + ul a").first();
  const ghref = await gl.getAttribute("href");
  await gl.click();
  await page.waitForURL(`**${ghref}`);
  check("grade link opens its product page", page.url().endsWith(ghref), page.url());
  await page.goto(`${BASE}/tools/stabiliser-selector`, { waitUntil: "networkidle" });
  await page.screenshot({ path: `${SHOTS}/${size}-stabiliser.png`, fullPage: false });

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  current = `Layout (${size})`;
  check("no sideways scrolling", !overflow);
  check("no JavaScript errors", errors.length === 0, errors.join("; "));
}

const { mkdirSync } = await import("node:fs");
mkdirSync(SHOTS, { recursive: true });
const browser = await chromium.launch();
for (const [size, opts] of [
  ["desktop", { viewport: { width: 1280, height: 800 } }],
  ["mobile", { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }],
]) {
  const ctx = await browser.newContext(opts);
  const page = await ctx.newPage();
  try {
    await run(page, size);
  } catch (e) {
    check("test run finished", false, String(e).split("\n")[0]);
  }
  await ctx.close();
}
await browser.close();

const failed = results.filter((r) => !r.ok);
const byTool = new Map();
for (const r of results) byTool.set(r.tool, [...(byTool.get(r.tool) ?? []), r]);
for (const [tool, rs] of byTool) console.log(`${tool}: ${rs.filter((r) => r.ok).length}/${rs.length} passed`);
console.log(failed.length ? `\n${failed.length} FAILED of ${results.length}` : `\nAll ${results.length} checks passed.`);
process.exit(failed.length ? 1 : 0);
