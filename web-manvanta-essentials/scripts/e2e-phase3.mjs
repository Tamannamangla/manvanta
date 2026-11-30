/**
 * Phase 3 browser test, on desktop (1280×800) and phone (390×844):
 *  1. Catalogue → filter by grade and INS → compare 3 grades → add to quote list → send the list.
 *  2. Product page → Request COA / TDS → send.
 *  3. Both requests appear in the admin enquiries list with their own type, and on the dashboard.
 *  4. Ingredient pages: one h1 in the server HTML, schema, sitemap entry, canonical.
 *
 * The site under test is the deployed preview. Its calls to the enquiry server are routed to a local
 * copy (wrangler dev on :8799 with DEV_AUTH_EMAIL and DEV_SKIP_EMAIL=1), so no email goes out and no
 * live data is written; the admin signs in as the owner on that local copy only.
 * Usage: node scripts/e2e-phase3.mjs [site URL] [local API] [screenshot folder]
 */
import { chromium } from "/usr/local/lib/node_modules/playwright/index.mjs";
import { mkdirSync } from "node:fs";

const BASE = (process.argv[2] ?? "https://i9a5mvzrdkc2tsqpoq1m2-web-manvanta-essentials.rork.live").replace(/\/$/, "");
const LOCAL_API = process.argv[3] ?? "http://localhost:8799";
const SHOTS = process.argv[4] ?? "test-results/phase3";
const REMOTE_APIS = ["https://i9a5mvzrdkc2tsqpoq1m2-web-manvanta-enquiry-api.rork.live", "https://manvanta-enquiry-api.rork.app"];
mkdirSync(SHOTS, { recursive: true });

const results = [];
let current = "";
const check = (name, ok, detail = "") => {
  results.push({ flow: current, name, ok, detail });
  console.log(`  ${ok ? "ok  " : "FAIL"} ${current}: ${name}${detail ? ` — ${detail}` : ""}`);
};
const shot = (page, name) => page.screenshot({ path: `${SHOTS}/${name}.png` });

const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
const fakeToken = `${b64({ alg: "none" })}.${b64({ sub: "qa", email: "manthanmangla@gmail.com", name: "QA", exp: Math.floor(Date.now() / 1000) + 3600 })}.x`;

const browser = await chromium.launch();

async function session(viewport, { admin = false } = {}) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  await ctx.addInitScript(
    ([token, admin]) => {
      sessionStorage.setItem("rorkQA", "1");
      if (admin) localStorage.setItem("rork:access_token", token);
    },
    [fakeToken, admin],
  );
  const sent = [];
  for (const remote of REMOTE_APIS)
    await ctx.route(`${remote}/**`, async (route) => {
      const req = route.request();
      if (req.method() === "POST" && req.url().endsWith("/enquiry")) sent.push(req.postData() ?? "");
      const response = await route.fetch({ url: req.url().replace(remote, LOCAL_API) });
      await route.fulfill({ response });
    });
  // FormSubmit is the fallback relay: block it so a failure never sends a real email.
  await ctx.route("https://formsubmit.co/**", (route) => route.abort());
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  return { ctx, page, sent, errors };
}

/** Waits until the result line names the filter and exiting rows have animated away. */
async function settle(page, text) {
  await page.waitForFunction((t) => document.querySelector("p[aria-live=polite]")?.textContent?.includes(t), text, { timeout: 10000 });
  await page.waitForTimeout(600);
  await page.waitForFunction(() => document.querySelectorAll("section[aria-labelledby^='fam-']").length <= 2, null, { timeout: 10000 }).catch(() => {});
}

const visible = (page, sel) => page.locator(`${sel}:visible`);

async function flowQuoteList(size, viewport) {
  current = `Compare → quote list (${size})`;
  const { ctx, page, sent, errors } = await session(viewport);
  await page.goto(`${BASE}/products`, { waitUntil: "networkidle" });

  // Grade filter
  const grade = page.locator("#catalog-grade");
  check("grade filter shown", await grade.isVisible());
  await grade.selectOption("USP");
  await page.waitForTimeout(400);
  const showing = (await page.locator("p[aria-live=polite]").first().innerText()).replace(/\s+/g, " ");
  check("grade filter narrows the list", /Showing \d+ of 200 products in USP grade/.test(showing), showing);
  check("grade in URL", page.url().includes("grade=usp"), page.url());
  await shot(page, `${size}-01-catalogue-grade-filter`);

  // INS filter: xanthan (415), then CMC (466)
  await page.getByRole("button", { name: "Clear filters" }).click();
  await page.waitForFunction(() => !location.search.includes("grade"));
  await page.waitForTimeout(400);
  await page.locator("#catalog-ins").selectOption("415");
  await settle(page, "INS 415");
  const toggles = visible(page, 'button[aria-pressed][data-testid^="compare-"]');
  const n415 = await toggles.count();
  check("INS 415 shows the xanthan grades", n415 === 2, `${n415} rows`);
  const ids = [];
  for (let k = 0; k < n415; k++) {
    const t = toggles.nth(k);
    ids.push((await t.getAttribute("data-testid")).replace("compare-", ""));
    await t.click();
  }
  await page.locator("#catalog-ins").selectOption("466");
  await settle(page, "INS 466");
  const cmc = toggles.first();
  ids.push((await cmc.getAttribute("data-testid")).replace("compare-", ""));
  await cmc.click();
  check("compare tray counts 3", (await page.getByTestId("compare-tray").innerText()).includes("3"));
  await shot(page, `${size}-02-catalogue-ins-filter-compare-tray`);

  // A fourth grade is refused politely
  await page.locator("#catalog-ins").selectOption("440");
  await settle(page, "INS 440");
  await toggles.first().click();
  check(
    "4th grade refused with a message",
    await page.getByText("You can compare up to 3 grades").waitFor({ timeout: 5000 }).then(() => true, () => false),
  );

  // Compare dialog
  await page.getByTestId("compare-open").click();
  const dialog = page.getByTestId("compare-dialog");
  await dialog.waitFor();
  const table = (await page.getByTestId("compare-table").innerText()).replace(/\s+/g, " ");
  check("compare table has the 3 grades side by side", /Xanthan/i.test(table) && /CMC/i.test(table), table.slice(0, 160));
  check("compare table rows: Family, INS, Origin", ["Family", "INS number", "Origin"].every((r) => table.includes(r)));
  check("no invented 'Food grade' default", !/Food grade/i.test(table) || /Ask us/.test(table));
  await shot(page, `${size}-03-compare-dialog`);
  // Add all three to the quote list from the comparison
  for (const id of ids) await dialog.getByTestId(`add-to-quote-${id}`).click();
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);

  // Quote list button in header → sheet
  const qlb = visible(page, '[data-testid="quote-list-button"]').first();
  check("header quote list button shows 3", ((await qlb.getAttribute("aria-label")) ?? "").includes("3 products"));
  await qlb.click();
  const sheet = page.getByTestId("quote-list-sheet");
  await sheet.waitFor();
  check("sheet lists 3 products", (await sheet.getByTestId("quote-list-line").count()) === 3);
  const lines = sheet.getByTestId("quote-list-line");
  await lines.nth(0).locator("input").nth(0).fill("80 mesh");
  await lines.nth(0).locator("input").nth(1).fill("500");
  await lines.nth(1).locator("input").nth(1).fill("200");
  await page.waitForTimeout(800); // let the slide-in animation finish
  const fits = await sheet.evaluate((el) => {
    const r = el.getBoundingClientRect();
    return r.left >= -1 && r.right <= window.innerWidth + 1 && el.scrollWidth <= el.clientWidth + 1;
  });
  check("quote list sheet fits the viewport", fits);
  await shot(page, `${size}-04-quote-list-sheet`);

  // Validation: no contact → error, nothing sent
  await sheet.getByRole("button", { name: /Send quote request/ }).click();
  await page.waitForTimeout(300);
  check("blocks a request without name/contact", sent.length === 0 && (await sheet.locator("[role=alert]").count()) > 0);

  await sheet.locator("#ql-company").fill(`QA Test Foods (${size}) — please ignore`);
  await sheet.locator("#ql-name").fill("QA Tester");
  await sheet.locator("#ql-email").fill("qa-test@example.com");
  await sheet.locator("#ql-city").fill("Delhi");
  await sheet.locator("#ql-notes").fill("TEST QUOTE LIST (automated check, please ignore).");
  await sheet.getByRole("button", { name: /Send quote request/ }).click();
  await sheet.getByTestId("quote-list-sent").waitFor({ timeout: 20000 }).catch(() => {});
  const done = await sheet.getByTestId("quote-list-sent").isVisible();
  check("quote list sent, confirmation shown", done);
  const body = sent.at(-1) ?? "";
  check(
    "one request, subject 'Quote list request', all 3 grades",
    sent.length === 1 && /Quote list request/.test(body) && ids.every((id) => body.includes(id)),
    `${sent.length} sent`,
  );
  check("grade note travels with the line", body.includes("80 mesh"));
  await shot(page, `${size}-05-quote-list-sent`);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);
  check("list cleared after sending", (await visible(page, '[data-testid="quote-list-button"]').count()) === 0);
  check("no page errors", errors.length === 0, errors.join(" | "));
  await ctx.close();
  return ids[0];
}

async function flowDocuments(size, viewport, productId) {
  current = `Document request (${size})`;
  const { ctx, page, sent, errors } = await session(viewport);
  await page.goto(`${BASE}/product/${productId}`, { waitUntil: "networkidle" });
  const actions = page.getByTestId("product-buyer-actions");
  check("product page buyer actions", await actions.isVisible());
  await actions.scrollIntoViewIfNeeded();
  await shot(page, `${size}-06-product-actions`);
  await actions.getByRole("button", { name: /Request COA/ }).click();
  const form = page.getByRole("form", { name: "Request documents" });
  await form.waitFor();
  // COA and TDS start ticked; untick both to check that at least one is required
  check("COA and TDS ticked by default", (await form.getByRole("checkbox").nth(0).isChecked()) && (await form.getByRole("checkbox").nth(1).isChecked()));
  await form.getByRole("checkbox").nth(0).uncheck();
  await form.getByRole("checkbox").nth(1).uncheck();
  await form.locator('input[id$="-name"]').fill("QA Tester");
  await form.locator('input[id$="-email"]').fill("qa-test@example.com");
  await form.getByRole("button", { name: "Request documents" }).click();
  await page.waitForTimeout(300);
  check("asks to tick a document first", sent.length === 0 && (await form.locator("[role=alert]").count()) > 0);
  await form.getByRole("checkbox").nth(0).check();
  await form.getByRole("checkbox").nth(1).check();
  await form.locator('input[id$="-company"]').fill(`QA Test Foods (${size}) — please ignore`);
  await form.locator("textarea").fill("TEST DOCUMENT REQUEST (automated check, please ignore).");
  await shot(page, `${size}-07-document-request-form`);
  await form.getByRole("button", { name: "Request documents" }).click();
  await page.getByTestId("doc-request-sent").waitFor({ timeout: 20000 }).catch(() => {});
  check("document request sent, confirmation shown", await page.getByTestId("doc-request-sent").isVisible());
  const body = sent.at(-1) ?? "";
  check("subject 'Document request: COA, TDS'", /Document request: COA, TDS/.test(body), body.slice(0, 160));
  await shot(page, `${size}-08-document-request-sent`);

  // Contact page variant
  await page.goto(`${BASE}/contact?type=documents&product=${productId}`, { waitUntil: "networkidle" });
  check("contact page shows the documents form", await page.locator("#documents").isVisible());
  check("no page errors", errors.length === 0, errors.join(" | "));
  await ctx.close();
}

async function flowAdmin(size, viewport) {
  current = `Admin (${size})`;
  const { ctx, page, errors } = await session(viewport, { admin: true });
  await page.goto(`${BASE}/admin/enquiries`, { waitUntil: "networkidle" });
  // A fresh local copy of the admin database asks for its one-time setup first.
  const setup = page.getByRole("button", { name: "Copy the catalogue into the admin" });
  if (await setup.isVisible().catch(() => false)) {
    await setup.click();
    await setup.waitFor({ state: "detached", timeout: 120000 });
    await page.goto(`${BASE}/admin/enquiries`, { waitUntil: "networkidle" });
  }
  await page.getByText("QA Test Foods").first().waitFor({ timeout: 15000 }).catch(() => {});
  const text = (await page.locator("body").innerText()).replace(/\s+/g, " ");
  check("quote lists listed as 'Quote list'", text.includes("Quote list"));
  check("document requests listed as 'Document request'", text.includes("Document request"));
  check("test enquiries visible", text.includes("QA Test Foods"));
  await shot(page, `${size}-09-admin-enquiries`);
  await page.goto(`${BASE}/admin/enquiries?type=${encodeURIComponent("Document request")}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  const rows = (await page.locator("body").innerText()).replace(/\s+/g, " ");
  check("type filter keeps only document requests", rows.includes("Document request") && !/Quote list request/.test(rows));
  await shot(page, `${size}-10-admin-filter-documents`);
  await page.goto(`${BASE}/admin`, { waitUntil: "networkidle" });
  await page.getByText("Enquiries by type").waitFor({ timeout: 15000 }).catch(() => {});
  await page.getByText("Enquiries by type").scrollIntoViewIfNeeded().catch(() => {});
  const panel = (await page.locator("body").innerText()).replace(/\s+/g, " ");
  check("dashboard 'Enquiries by type' panel", /Enquiries by type/.test(panel) && /Quote list/.test(panel) && /Document request/.test(panel));
  await shot(page, `${size}-11-admin-dashboard-by-type`);
  check("no page errors", errors.length === 0, errors.join(" | "));
  await ctx.close();
}

async function prerenderChecks() {
  current = "Ingredient pages (server HTML)";
  const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
  const slugs = [
    "xanthan-gum", "carrageenan", "pectin", "whey-protein", "milk-powder", "casein-and-caseinates", "soy-protein",
    "methylcellulose-and-hpmc", "modified-starch", "food-preservatives", "food-phosphates", "sugar",
  ];
  for (const path of ["/ingredients", ...slugs.map((s) => `/ingredients/${s}`)]) {
    const html = await (await fetch(BASE + path)).text();
    const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
    const ld = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join(" ");
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1] ?? "";
    const ok =
      h1 === 1 &&
      !/noindex/.test(html.match(/<meta name="robots" content="([^"]+)"/)?.[1] ?? "") &&
      canonical.endsWith(path) &&
      sitemap.includes(`${path}</loc>`) &&
      (path === "/ingredients" || (/BreadcrumbList/.test(ld) && /FAQPage/.test(ld))) &&
      (path === "/ingredients" ? /href="\/contact/ : /contact\?type=documents|Request COA/).test(html);
    check(path, ok, `h1=${h1} canonical=${canonical.replace(/^https?:\/\/[^/]+/, "")} sitemap=${sitemap.includes(`${path}</loc>`)}`);
  }
  // Filtered catalogue views must not be separate indexable pages
  const f = await (await fetch(`${BASE}/products?ins=415&grade=usp`)).text();
  const can = f.match(/<link rel="canonical" href="([^"]+)"/)?.[1] ?? "";
  check("filtered catalogue canonical is /products", /\/products$/.test(can), can);
  check("filtered URLs not in sitemap", !/products\?/.test(sitemap));
}

const desktop = { width: 1280, height: 800 };
const mobile = { width: 390, height: 844 };
const pid = await flowQuoteList("desktop", desktop);
await flowDocuments("desktop", desktop, pid);
await flowQuoteList("mobile", mobile);
await flowDocuments("mobile", mobile, pid);
await flowAdmin("desktop", desktop);
await flowAdmin("mobile", mobile);
await prerenderChecks();
await browser.close();

const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
if (failed.length) process.exit(1);
