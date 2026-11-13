// End-to-end check of the admin server against a local copy (wrangler dev with DEV_AUTH_EMAIL).
// Usage: node scripts/cms-api-test.mjs http://localhost:8799
// Imports the baked catalogue, checks /cms/public returns it unchanged, then exercises products,
// SEO, redirects, suppliers, enquiries and media, and checks no supplier name reaches public data.
import fs from "node:fs";
import assert from "node:assert/strict";

const API = process.argv[2] || "http://localhost:8799";
const read = (f) => JSON.parse(fs.readFileSync(new URL(`../src/data/${f}`, import.meta.url), "utf8"));
const catalogue = read("cms-catalogue.json");
const details = read("cms-details.json");
const site = read("cms-site.json");

async function call(method, path, body, headers = {}) {
  const res = await fetch(API + path, {
    method,
    headers: body && !(body instanceof FormData) ? { "Content-Type": "application/json", ...headers } : headers,
    body: body instanceof FormData ? body : body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    data = text;
  }
  return { status: res.status, data, headers: res.headers };
}
const ok = (r, label) => {
  if (r.status !== 200) throw new Error(`${label}: ${r.status} ${JSON.stringify(r.data)}`);
  console.log(`  ok  ${label}`);
  return r.data;
};

const me = ok(await call("GET", "/admin/me"), "signed in as owner");
if (!me.imported) ok(await call("POST", "/admin/import", { catalogue, details, site }), "first-run import");
const again = await call("POST", "/admin/import", { catalogue, details, site });
assert.equal(again.status, 409);
console.log("  ok  second import refused");

const pub = ok(await call("GET", "/cms/public"), "public snapshot");
const noVersion = (o) => ({ ...o, version: "" });
assert.deepEqual(noVersion(pub.catalogue), noVersion(catalogue), "catalogue differs");
assert.deepEqual(pub.details, details, "details differ");
assert.deepEqual(noVersion(pub.site), noVersion(site), "site differs");
console.log("  ok  public snapshot is identical to the baked JSON (200 products, details, guides, site)");
const pubText = JSON.stringify(pub);

const state = ok(await call("GET", "/admin/state"), "admin state");
assert.equal(state.products.length, 200);
assert.ok(state.suppliers.length > 0, "suppliers seeded");
const linked = state.products.filter((p) => p.supplierIds.length).length;
console.log(`  ok  ${state.suppliers.length} private suppliers, linked to ${linked} products`);
for (const s of state.suppliers) {
  const re = new RegExp(`(?<![A-Za-z0-9])${s.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![A-Za-z0-9])`, s.name.length <= 4 ? "" : "i");
  assert.ok(!re.test(pubText), "supplier name leaked into the public snapshot");
}
console.log("  ok  no supplier name in public data");

// Products: create, guard, rename (301 + SEO move), unpublish, versions, restore, delete.
const v0 = (await call("GET", "/cms/version")).data.version;
const leak = await call("POST", "/admin/products", {
  id: "dairy-ingredients--qa-test",
  category: "dairy-ingredients",
  data: { name: `QA ${state.suppliers[0].name} powder`, uses: ["Dairy"], detail: { overview: ["Test"] } },
});
assert.equal(leak.status, 422);
console.log("  ok  supplier name in public text refused");
const created = ok(
  await call("POST", "/admin/products", {
    id: "dairy-ingredients--qa-test",
    category: "dairy-ingredients",
    data: { name: "QA Test Powder", origin: "India", uses: ["Dairy"], detail: { overview: ["A test grade."], specs: [{ rows: [["Protein", "80%"]] }] } },
    supplierIds: [state.suppliers[0].id],
  }),
  "add product",
);
const v1 = (await call("GET", "/cms/version")).data.version;
assert.notEqual(v0, v1);
let p2 = (await call("GET", "/cms/public")).data;
assert.ok(p2.catalogue.items.some((i) => i.id === "dairy-ingredients--qa-test"));
ok(await call("PUT", "/admin/seo", { path: "/product/dairy-ingredients--qa-test", data: { title: "QA title" } }), "set SEO");
ok(
  await call("PUT", `/admin/products/${created.key}`, {
    id: "dairy-ingredients--qa-test-renamed",
    category: "dairy-ingredients",
    published: true,
    data: { name: "QA Test Powder 2", origin: "India", uses: ["Dairy"], detail: { overview: ["A test grade."] } },
  }),
  "rename product",
);
p2 = (await call("GET", "/cms/public")).data;
assert.deepEqual(
  p2.site.redirects.find(([f]) => f === "/product/dairy-ingredients--qa-test"),
  ["/product/dairy-ingredients--qa-test", "/product/dairy-ingredients--qa-test-renamed"],
);
assert.equal(p2.site.seo["/product/dairy-ingredients--qa-test-renamed"].title, "QA title");
console.log("  ok  rename adds a 301 and keeps SEO");
const loop = await call("POST", "/admin/redirects", { from: "/product/dairy-ingredients--qa-test-renamed", to: "/product/dairy-ingredients--qa-test" });
assert.equal(loop.status, 400);
console.log("  ok  redirect loop refused");
const versions = ok(await call("GET", `/admin/versions?kind=product&ref=${created.key}`), "versions");
assert.ok(versions.length >= 1);
ok(await call("POST", `/admin/products/bulk`, { keys: [created.key], action: "unpublish" }), "unpublish");
p2 = (await call("GET", "/cms/public")).data;
assert.ok(!p2.catalogue.items.some((i) => i.key === created.key));
ok(await call("POST", `/admin/versions/${versions[0].id}/restore`), "restore previous version");
const delCat = await call("DELETE", "/admin/categories/dairy-ingredients");
assert.equal(delCat.status, 409);
console.log("  ok  deleting a non-empty category refused");
ok(await call("DELETE", `/admin/products/${created.key}`), "delete product");
for (const p of ["/product/dairy-ingredients--qa-test", "/product/dairy-ingredients--qa-test-renamed"]) {
  ok(await call("PUT", "/admin/seo", { path: p, data: {} }), `clear SEO ${p}`);
  ok(await call("DELETE", `/admin/redirects?from=${encodeURIComponent(p)}`), `remove redirect ${p}`);
}

// Settings
const badGa = await call("PUT", "/admin/settings", { ga4: "UA-123" });
assert.equal(badGa.status, 400);
ok(await call("PUT", "/admin/settings", site.settings), "settings");

// Enquiry: saved (email may fail locally), listed with source, status change, export.
const enq = await call(
  "POST",
  "/enquiry",
  {
    company: "QA Foods",
    name: "QA Tester",
    email: "qa@example.com",
    subject: "Regular supply enquiry",
    page: "https://manvanta-essentials.rork.app/product/dairy-ingredients--acid-casein",
    landing: "/product/dairy-ingredients--acid-casein?utm_source=google",
    referrer: "https://www.google.com/",
    utm: JSON.stringify({ utm_source: "google" }),
    lines: [{ id: "dairy-ingredients--acid-casein", label: "Acid Casein", origin: "Argentina", qty: "500" }],
    unit: "kg per month",
  },
  { Origin: "http://localhost:5173" },
);
console.log(`  ..  enquiry answered ${enq.status} ${JSON.stringify(enq.data)}`);
const list = ok(await call("GET", "/admin/enquiries?q=QA%20Foods"), "enquiry list");
assert.ok(list.rows.length >= 1);
const e = list.rows[0];
assert.equal(e.type, "Regular supply");
assert.equal(e.referrer, "https://www.google.com/");
const detail = ok(await call("PATCH", `/admin/enquiries/${e.id}`, { status: "contacted", note: "Called back" }), "enquiry status + note");
assert.equal(detail.enquiry.status, "contacted");
assert.ok(detail.suppliers["dairy-ingredients--acid-casein"], "admin sees the supplier");
const csv = Buffer.from(await fetch(`${API}/admin/enquiries/export.csv`).then((r) => r.arrayBuffer()));
assert.ok(csv.subarray(0, 3).equals(Buffer.from([0xef, 0xbb, 0xbf])) && csv.toString("utf8", 3).startsWith("ID,Date,Type"));
const xls = await fetch(`${API}/admin/enquiries/export.xls`).then((r) => r.text());
assert.ok(xls.includes("<Workbook"));
console.log("  ok  CSV and Excel export");
const dash = ok(await call("GET", "/admin/dashboard"), "dashboard");
assert.ok(dash.enquiries >= 1);

// Media: upload, serve, in-use warning, delete.
const fd = new FormData();
fd.append("file", new Blob([new Uint8Array([82, 73, 70, 70, 0, 0, 0, 0, 87, 69, 66, 80])], { type: "image/webp" }), "x.webp");
fd.append("name", "QA test image");
fd.append("alt", "QA test");
const up = ok(await call("POST", "/admin/media", fd), "upload image");
const served = await fetch(API + up.src);
assert.equal(served.status, 200);
assert.equal(served.headers.get("content-type"), "image/webp");
console.log("  ok  media served publicly");
const mediaDel = ok(await call("DELETE", `/admin/media/${up.id}`), "delete media");
assert.equal(mediaDel.ok, true);
assert.equal((await fetch(API + up.src)).status, 404);

// Clean up the QA enquiry rows are kept as history; mark it closed.
ok(await call("PATCH", `/admin/enquiries/${e.id}`, { status: "closed", note: "QA test, ignore" }), "close QA enquiry");
console.log("All admin API checks passed.");
