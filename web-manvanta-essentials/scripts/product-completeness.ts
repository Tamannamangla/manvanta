/**
 * Lists every product with the buyer-facing data it is missing.
 * Run: bun scripts/product-completeness.ts  →  docs/product-data-completeness.csv
 * Reads the CMS snapshot baked into the site (refreshed on every build).
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { completeness } from "../src/data/productFields";
import type { CatalogueSnapshot } from "../src/data/products";
import type { DetailsSnapshot } from "../src/data/productDetails";

const root = join(import.meta.dir, "..");
const cat = JSON.parse(readFileSync(join(root, "src/data/cms-catalogue.json"), "utf8")) as CatalogueSnapshot;
const det = JSON.parse(readFileSync(join(root, "src/data/cms-details.json"), "utf8")) as DetailsSnapshot;
const names = new Map(cat.categories.map((c) => [c.slug, c.name]));

const esc = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
const head = ["Product", "URL", "Category", "Score %", "Missing count", "Missing", "INS", "Origin", "Grade", "Pack", "Purity", "Form", "Spec rows", "Photo", "Downloads"];
const rows = cat.items.map((i) => {
  const idx = det.products.k[i.key];
  const d = idx === undefined ? undefined : det.products.d[idx];
  const s = completeness(i, d);
  return {
    score: s.score,
    row: [
      [i.group && !i.name.toLowerCase().includes(i.group.toLowerCase().split(" ")[0]) ? `${i.group} ${i.name}` : i.name, i.purpose].filter(Boolean).join(" – "),
      `https://manvantaessentials.com/product/${i.id}`,
      names.get(i.category) ?? i.category,
      s.score,
      s.missing.length,
      s.missing.join("; "),
      i.ins ?? "",
      i.origin ?? "",
      i.grade ?? "Food grade",
      i.pack ?? "",
      i.purity ?? "",
      i.form ?? "",
      d?.specs?.reduce((n, t) => n + t.rows.length, 0) ?? 0,
      i.image || i.images?.length ? "yes" : "",
      i.downloads?.length ?? 0,
    ],
  };
});
rows.sort((a, b) => a.score - b.score);
writeFileSync(join(root, "docs/product-data-completeness.csv"), [head, ...rows.map((r) => r.row)].map((r) => r.map(esc).join(",")).join("\n") + "\n");

const tally = new Map<string, number>();
for (const i of cat.items) {
  const idx = det.products.k[i.key];
  for (const m of completeness(i, idx === undefined ? undefined : det.products.d[idx]).missing) tally.set(m, (tally.get(m) ?? 0) + 1);
}
const avg = Math.round(rows.reduce((n, r) => n + r.score, 0) / rows.length);
console.log(`${rows.length} products, average ${avg}% complete`);
for (const [k, n] of [...tally].sort((a, b) => b[1] - a[1])) console.log(`  missing ${k}: ${n}`);
