import { ALL_ITEMS, CATEGORIES, USES, type Use } from "./products";
import { getProductImage } from "./productImages";

export type CatalogItem = (typeof ALL_ITEMS)[number];

const find = (family: string, name: string): CatalogItem | undefined =>
  ALL_ITEMS.find((i) => i.category.slug === family && i.name === name);

const pickAll = (pairs: [string, string][]): CatalogItem[] =>
  pairs.map(([f, n]) => find(f, n)).filter((i): i is CatalogItem => !!i);

/** Homepage tiles never exceed ~800 px, so use the lighter 800 px copies. */
export const imageOf = (i: CatalogItem) =>
  getProductImage(i, i.category).replace("/images/products/", "/images/products-800/");

/** Rotating photographs in the hero. */
export const HERO_ITEMS = pickAll([
  ["cocoa-powder", "Reddish Brown SR8/SR5"],
  ["dairy-ingredients", "WPC 80%"],
  ["gums", "High Methoxyl 182"],
  ["starch", "Pure Set B950 / B965"],
  ["plant-proteins", "Pea Protein Isolate"],
]);

/** Hand-picked grades shown in the featured selection. */
export const FEATURED = pickAll([
  ["dairy-ingredients", "Lactomin 80-S HG (WPC 80%)"],
  ["cocoa-powder", "Reddish Brown SR8/SR5"],
  ["plant-proteins", "Pea Protein Isolate"],
  ["gums", "Ricogel 82192 / 82219 / 8858"],
  ["gums", "High Methoxyl 105"],
  ["starch", "Pure Gel B990 / B992 / B994 / B996 / B980"],
  ["dairy-ingredients", "Milk Protein Concentrate MP85"],
  ["flavours", "Thermarome"],
  ["gums", "Gellan Gum (Low / High Acyl)"],
  ["starch", "Mayofix Vegan"],
  ["gums", "Xanthan Gum Transparent"],
  ["starch", "Fybrin RS"],
  ["gums", "Ricogel 86175"],
  ["gums", "High Methoxyl 182"],
  ["dairy-ingredients", "Lactobake 80 (WPC 80%)"],
]);

export function featuredFor(use: Use | "All", max = 8): CatalogItem[] {
  if (use === "All") return FEATURED.slice(0, max);
  const picked = FEATURED.filter((i) => i.uses.includes(use));
  const fill = ALL_ITEMS.filter((i) => i.uses.includes(use) && !picked.includes(i));
  return [...picked, ...fill].slice(0, max);
}

/** One representative photo per product family. */
const FAMILY_ITEM: Record<string, string> = {
  "dairy-ingredients": "WPC 80%",
  "plant-proteins": "Pea Protein Isolate",
  "cocoa-powder": "Dark Brown S8/S9",
  flavours: "3D Flavours",
  gums: "Ricogel 83209",
  starch: "Pure Gel B990 / B992 / B994 / B996 / B980",
  sweeteners: "Sucralose",
  polyols: "Erythritol",
  "fatty-esters": "MCT Oil",
  emulsifiers: "Myverol 18-04 (DMG)",
  "bakery-ingredients": "Instant Dry Yeast",
  "acids-preservatives": "Citric Acid",
  "food-additives": "Non-Dairy Creamer 36% / 75%",
};

export const FAMILIES = CATEGORIES.map((c) => {
  const rep = c.items.find((i) => i.name === FAMILY_ITEM[c.slug]) ?? c.items[0];
  const origins = [...new Set(c.items.flatMap((i) => (i.origin ? i.origin.split(/,\s*/) : [])))];
  return { category: c, image: getProductImage(rep, c), origins, count: c.items.length };
});

/** Industries served, with a real product photo and what they typically make. */
const P = (f: string) => `/images/products-800/${f}.webp`;
const INDUSTRY_INFO: Record<Use, { image: string; makes: string }> = {
  Bakery: { image: P("p-foodstar"), makes: "Cakes, biscuits, breads, fillings and glazes" },
  Beverages: { image: P("p-pectin_juice"), makes: "Juices, dairy drinks, protein shakes and instant mixes" },
  Confectionery: { image: P("p-pure_set"), makes: "Gummies, jellies, chocolate, marshmallow and candy" },
  Dairy: { image: P("p-pectin_lassi"), makes: "Ice cream, flavoured milk, lassi, cheese and desserts" },
  Savoury: { image: P("p-xanthan_mesh"), makes: "Sauces, dressings, seasonings and snacks" },
  Spreads: { image: P("p-mayofix"), makes: "Spreads, mayonnaise, fillings and creams" },
  Pharma: { image: "/images/pharma_excipients.webp", makes: "Tablets, capsules, syrups and nutraceuticals" },
};

export const INDUSTRIES = USES.map((u) => ({
  use: u,
  ...INDUSTRY_INFO[u],
  count: ALL_ITEMS.filter((i) => i.uses.includes(u)).length,
}));

/**
 * Every country of origin, with the families and number of grades from it. Counted from the catalogue.
 * Manufacturer names are deliberately never shown on the site or in the catalogue.
 */
export const ORIGINS = (() => {
  const map = new Map<string, { families: Set<string>; grades: number }>();
  for (const i of ALL_ITEMS) {
    if (!i.origin) continue;
    for (const o of i.origin.split(/,\s*/)) {
      const e = map.get(o) ?? { families: new Set<string>(), grades: 0 };
      e.families.add(i.category.name);
      e.grades += 1;
      map.set(o, e);
    }
  }
  return [...map]
    .map(([country, e]) => ({ country, families: [...e.families], grades: e.grades }))
    .sort((a, b) => b.grades - a.grades || a.country.localeCompare(b.country));
})();

export const ORIGIN_COUNT = ORIGINS.length;

export const FACTS = [
  { value: ALL_ITEMS.length, label: "Grades in the catalogue" },
  { value: CATEGORIES.length, label: "Ingredient families" },
  { value: USES.length, label: "Industries served" },
  { value: ORIGIN_COUNT, label: "Countries of origin" },
];
