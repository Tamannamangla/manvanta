/**
 * One-off migration: turns the catalogue that used to be written in code (src/data/seed/*) into the
 * JSON snapshots the website reads (src/data/cms-*.json). The admin panel's first sign-in imports
 * these same files into the database, so nothing is retyped.
 *   bun scripts/cms-export.ts          -> writes the JSON files
 *   bun scripts/cms-export.ts --check  -> verifies the JSON still matches the seed, field by field
 */
import { writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { SEED_CATEGORIES } from "../src/data/seed/catalogue";
import { seedProductDetail } from "../src/data/seed/productDetails";
import { seedProductImage } from "../src/data/seed/productImages";
import { seedInsOf } from "../src/data/seed/ins";
import { SEED_GUIDES } from "../src/data/seed/guides";
import type { ProductDetail } from "../src/data/productDetails";

const dir = join(import.meta.dir, "../src/data");
const VERSION = "seed-2026-11-13";

const clean = <T extends object>(o: T): T =>
  Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== "" && v !== false)) as T;

const catalogue = {
  version: VERSION,
  categories: SEED_CATEGORIES.map(({ slug, name, image, powder, summary }) => ({ slug, name, image, powder, summary })),
  items: SEED_CATEGORIES.flatMap((c) =>
    c.items.map((i) => {
      const img = seedProductImage(i, c);
      return clean({
        key: i.key,
        id: i.id,
        category: c.slug,
        group: i.group,
        name: i.name,
        purpose: i.purpose,
        origin: i.origin,
        uses: i.uses,
        isNew: i.isNew,
        pack: i.pack,
        grade: i.grade,
        ins: seedInsOf(i),
        image: img !== c.image ? img : undefined,
      });
    }),
  ),
};

const d: ProductDetail[] = [];
const seen = new Map<string, number>();
const k: Record<string, number> = {};
for (const c of SEED_CATEGORIES)
  for (const i of c.items) {
    const det = seedProductDetail(i, c);
    if (!det) continue;
    const s = JSON.stringify(det);
    if (!seen.has(s)) {
      seen.set(s, d.length);
      d.push(det);
    }
    k[i.key] = seen.get(s)!;
  }
const details = { products: { d, k }, guides: SEED_GUIDES };

const site = { version: VERSION, seo: {}, landings: {}, redirects: [], settings: { ga4: "G-E6S23LDNYL" } };

if (process.argv.includes("--check")) {
  const cur = {
    catalogue: JSON.parse(readFileSync(join(dir, "cms-catalogue.json"), "utf8")),
    details: JSON.parse(readFileSync(join(dir, "cms-details.json"), "utf8")),
  };
  let issues = 0;
  const curItems = new Map(cur.catalogue.items.map((i: { key: string }) => [i.key, i]));
  for (const want of catalogue.items) {
    const got = curItems.get(want.key) as Record<string, unknown> | undefined;
    if (!got) {
      console.error(`missing product ${want.key}`);
      issues++;
      continue;
    }
    for (const [f, v] of Object.entries(want))
      if (JSON.stringify(got[f]) !== JSON.stringify(v)) {
        console.error(`${want.key}.${f} differs`);
        issues++;
      }
    const wd = seedProductDetail(
      SEED_CATEGORIES.flatMap((c) => c.items).find((i) => i.key === want.key)!,
      SEED_CATEGORIES.find((c) => c.slug === want.category)!,
    );
    const gi = cur.details.products.k[want.key];
    if (JSON.stringify(wd) !== JSON.stringify(gi === undefined ? undefined : cur.details.products.d[gi])) {
      console.error(`${want.key} details differ`);
      issues++;
    }
  }
  for (const c of catalogue.categories) {
    const got = cur.catalogue.categories.find((x: { slug: string }) => x.slug === c.slug);
    if (JSON.stringify(got) !== JSON.stringify(c)) {
      console.error(`category ${c.slug} differs`);
      issues++;
    }
    if (JSON.stringify(cur.details.guides[c.slug]) !== JSON.stringify(SEED_GUIDES[c.slug])) {
      console.error(`guide ${c.slug} differs`);
      issues++;
    }
  }
  console.log(
    `[cms-export] compared ${catalogue.items.length} products, ${catalogue.categories.length} categories, ${Object.keys(SEED_GUIDES).length} guides: ${issues ? `${issues} differences` : "identical"}`,
  );
  process.exit(issues ? 1 : 0);
}

writeFileSync(join(dir, "cms-catalogue.json"), JSON.stringify(catalogue));
writeFileSync(join(dir, "cms-details.json"), JSON.stringify(details));
writeFileSync(join(dir, "cms-site.json"), JSON.stringify(site, null, 1));
console.log(
  `[cms-export] ${catalogue.items.length} products, ${catalogue.categories.length} categories, ${d.length} unique detail texts for ${Object.keys(k).length} products, ${Object.keys(SEED_GUIDES).length} guides`,
);
