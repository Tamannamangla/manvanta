import CATALOGUE from "./cms-catalogue.json";
import { SITE, onCmsUpdate } from "./cms";

/** What a customer is making — used to filter the whole catalog. */
export const USES = ["Bakery", "Beverages", "Confectionery", "Dairy", "Savoury", "Spreads", "Pharma"] as const;
export type Use = (typeof USES)[number];

/** An image or file kept in the admin's media library (or shipped in /public). */
export interface MediaRef {
  src: string;
  alt: string;
}

export interface Download {
  src: string;
  label: string;
}

export interface Item {
  /** Stable internal key (never changes, even when the address does). Links private supplier data. */
  key: string;
  /** Unique across the catalog: the URL slug (/product/<id>) and quote links (?product=) */
  id: string;
  /** Optional sub-family heading, e.g. "Carrageenan" or "Pectin" */
  group?: string;
  name: string;
  /** What this grade is made for, e.g. "Water jelly" */
  purpose?: string;
  origin?: string;
  uses: Use[];
  /** New to the range (marked * in the source sheet) */
  isNew?: boolean;
  /** Standard pack, e.g. "25 kg bag" */
  pack?: string;
  /** Quality grade shown on the product page; defaults to "Food grade" */
  grade?: string;
  /** INS (food additive) number, when certain */
  ins?: string;
  /** Purity or assay as the supplier's documents state it, e.g. "Min. 99%" */
  purity?: string;
  /** Physical form, e.g. "Powder", "Granules", "Liquid" */
  form?: string;
  /** Documents the owner can send on request (ticked by the owner only), e.g. COA, TDS */
  documents?: string[];
  /** Main photo; defaults to the family image */
  image?: string;
  /** Extra photos with alt text */
  images?: MediaRef[];
  /** Spec sheets, catalogues and certificates */
  downloads?: Download[];
  /** Other families this grade is also listed under (its own family decides the address) */
  also?: string[];
}

export interface Category {
  slug: string;
  name: string;
  image: string;
  /** Colour of the powder inside the 3D jar */
  powder: string;
  summary: string;
  items: Item[];
}

/*
 * The catalogue comes from the admin panel (CMS). src/data/cms-catalogue.json is the snapshot
 * baked into each build (refreshed from the admin database when the site is published), so pages
 * are ready-made for Google. After loading, src/lib/cmsLive.ts swaps in newer admin edits.
 * Supplier names are confidential and never part of this data: they live only on the private
 * admin server (web-manvanta-enquiry-api).
 */
export interface CatalogueSnapshot {
  version: string;
  categories: Omit<Category, "items">[];
  items: (Item & { category: string })[];
}

export const CATEGORIES: Category[] = [];
export const ALL_ITEMS: (Item & { category: Category })[] = [];
/** Every origin country in the catalog, A–Z. */
export const ORIGINS: string[] = [];
export const originsOf = (i: Pick<Item, "origin">): string[] => (i.origin ? i.origin.split(/,\s*/) : []);

/** Rebuilds the catalogue in place (same arrays, so every importer sees the new data). */
export function applyCatalogue(snap: CatalogueSnapshot) {
  const cats: Category[] = snap.categories.map((c) => ({ ...c, items: [] }));
  const bySlug = new Map(cats.map((c) => [c.slug, c]));
  const all: (Item & { category: Category })[] = [];
  for (const raw of snap.items) {
    const c = bySlug.get(raw.category);
    if (!c) continue;
    const { category: _c, ...item } = raw;
    c.items.push(item);
    all.push({ ...item, category: c });
  }
  for (const i of all) for (const slug of i.also ?? []) bySlug.get(slug)?.items.push(i);
  CATEGORIES.splice(0, CATEGORIES.length, ...cats);
  ALL_ITEMS.splice(0, ALL_ITEMS.length, ...all);
  ORIGINS.splice(0, ORIGINS.length, ...[...new Set(all.flatMap(originsOf))].sort());
}

applyCatalogue(CATALOGUE as unknown as CatalogueSnapshot);
onCmsUpdate((live) => live.catalogue && applyCatalogue(live.catalogue));

/** Old product links keep working by pointing to their family. */
const LEGACY: Record<string, string> = {
  "acid-casein": "dairy-ingredients",
  "whey-protein-concentrate": "dairy-ingredients",
  "alkalized-cocoa-powder": "cocoa-powder",
  carrageenan: "gums",
};

/** Families taken out of the range; their old links go to the full catalogue. */
const RETIRED = ["speciality", "pharma-excipients", "allulose", "adsorbent-resin", "citrocoat-ep"];
export const isRetired = (slugOrId: string | undefined) =>
  !!slugOrId && RETIRED.some((r) => slugOrId === r || slugOrId.startsWith(`${r}--`));

export const getCategory = (slug: string | undefined) =>
  CATEGORIES.find((c) => c.slug === (slug && LEGACY[slug] ? LEGACY[slug] : slug));

/**
 * Grades that were merged or renamed: old id → the family slug + current name, so
 * old product and quote links still open the right page.
 */
const MERGED: [oldId: string, family: string, name: string][] = [
  ["dairy-ingredients--whey-protein-concentrate-wpc-35", "dairy-ingredients", "WPC 34 / 35%"],
  ["dairy-ingredients--whey-protein-concentrate-wpc-34", "dairy-ingredients", "WPC 34 / 35%"],
  ["dairy-ingredients--whey-protein-concentrate-iwpc-80-instant", "dairy-ingredients", "WPC 80%"],
  ["plant-proteins--isolated-soy-protein-90d", "plant-proteins", "Isolated Soy Protein"],
  ["plant-proteins--isolated-soy-protein-90g", "plant-proteins", "Isolated Soy Protein"],
  ["plant-proteins--vital-wheat-gluten", "plant-proteins", "Vital Wheat Gluten"],
  ["cocoa-powder--natural-cocoa-powder", "cocoa-powder", "Natural Light Brown"],
  ["cocoa-powder--alkalized-black-s12", "cocoa-powder", "Black S12 / EN 90H"],
  ["gums--gellan-gum-tayagel", "gums", "Gellan Gum (Low / High Acyl)"],
  ["gums--sodium-cmc-sodium-cmc-500-8000-cps", "gums", "Sodium CMC 500 – 50,000 CPS"],
  ["gums--xanthan-gum-xanthan-gum-200-mesh", "gums", "Xanthan Gum 80 & 200 mesh"],
  ["sweeteners--sucralose-usp36", "sweeteners", "Sucralose"],
  ["sweeteners--sugar-confectionery-sugar", "sweeteners", "Confectionery / Icing Sugar"],
  ["polyols--sorbitol", "polyols", "Sorbitol"],
  ["polyols--sorbitol-70-solution", "polyols", "Sorbitol"],
];

/**
 * Product URLs that were renamed: old id → new id. HOW TO RENAME A PRODUCT URL:
 * change the row's name/purpose (which changes its id), then add `"old-id": "new-id"` here.
 * The build then writes a permanent 301 redirect for the old URL, and the sitemap,
 * canonical tags and every internal link use the new id automatically. The build fails if
 * a target doesn't exist or an old id is still a live page. Never remove entries: Google
 * and old quote links may still use them. Chains (a → b, then b → c) are resolved.
 */
const RENAMED: Record<string, string> = {};

const findMerged = (id: string) => {
  const m = MERGED.find(([old]) => old === id);
  return m ? ALL_ITEMS.find((i) => i.category.slug === m[1] && i.name === m[2]) : undefined;
};

/** Product addresses changed in the admin: "/product/old" -> "/product/new". */
const cmsProductRedirect = (id: string) => {
  const to = SITE.redirects.find(([from]) => from === `/product/${id}`)?.[1];
  return to?.startsWith("/product/") ? to.slice("/product/".length) : undefined;
};

export const getItem = (id: string | null | undefined) => {
  if (!id) return undefined;
  const seen = new Set<string>();
  let cur = id;
  while (!seen.has(cur)) {
    seen.add(cur);
    const hit = ALL_ITEMS.find((i) => i.id === cur) ?? findMerged(cur);
    if (hit) return hit;
    const next = RENAMED[cur] ?? cmsProductRedirect(cur);
    if (!next) return undefined;
    cur = next;
  }
  return undefined;
};

/**
 * Every old URL and where it now lives, used to write permanent (301) redirects at build time.
 * Targets are always the final, current URL (no redirect chains).
 */
export function redirectRules(): [from: string, to: string][] {
  const rules: [string, string][] = [];
  for (const [old, slug] of Object.entries(LEGACY)) rules.push([`/products/${old}`, `/products/${slug}`]);
  for (const r of RETIRED) {
    rules.push([`/products/${r}`, "/products"]);
    rules.push([`/product/${r}--*`, "/products"]);
  }
  for (const old of [...MERGED.map(([o]) => o), ...Object.keys(RENAMED)]) {
    const item = getItem(old);
    if (!item) throw new Error(`Redirect for old product id "${old}" points to a product that no longer exists`);
    if (item.id !== old) rules.push([`/product/${old}`, `/product/${item.id}`]);
  }
  // Redirects added in the admin (product address changes, removed pages). Built-in rules win.
  for (const [from, to] of SITE.redirects) if (!rules.some(([f]) => f === from)) rules.push([from, to]);
  return rules;
}

/** Built-in redirects, shown read-only in the admin so they are never removed by mistake. */
export const builtInRedirectCount = () => redirectRules().length - SITE.redirects.length;

/** Full display name, e.g. "Carrageenan Ricogel 83209 (Water jelly)". */
export const itemLabel = (i: Item) =>
  `${i.group && !i.name.toLowerCase().includes(i.group.toLowerCase().split(" ")[0]) ? `${i.group} ` : ""}${i.name}${
    i.purpose ? ` (${i.purpose})` : ""
  }`;

export const CONTACT = {
  name: "Manthan Mangla",
  brand: "Manvanta Essentials",
  email: "manthan@manvantaessentials.com",
  phone: "+91 79883 57585",
  phoneHref: "tel:+917988357585",
  address: "Kh. No. 152/1, Ground Floor, Budhpur, Bijapur, Delhi 110036",
  /** The same address split for two-line layouts (cards, footer, PDFs). */
  addressLines: ["Kh. No. 152/1, Ground Floor", "Budhpur, Bijapur, Delhi 110036"] as const,
  /** Structured parts for the saved contact (vCard). */
  addressParts: { street: "Kh. No. 152/1, Ground Floor, Budhpur, Bijapur", city: "Delhi", region: "Delhi", postcode: "110036" },
  /** Google Business Profile on Google Maps (place 0x390d013cffb51209:0x44971b0e00dfc462). */
  mapsHref: "https://www.google.com/maps/place/Manvanta+Essentials/data=!4m2!3m1!1s0x390d013cffb51209:0x44971b0e00dfc462",
  /** IndiaMART seller page. */
  indiamartHref: "https://www.indiamart.com/manvanta-essentials/",
  /** Google Business Profile review link: opens the star-rating form directly. */
  googleReviewHref: "https://g.page/r/CWLE3wAOG5dEECE/review",
  /** The official website, used on the catalogue, visiting card, QR codes and banner. */
  website: "manvantaessentials.com",
  websiteHref: "https://manvantaessentials.com",
  /** The public LinkedIn company page, shown in the footer and contact page. */
  linkedinLabel: "LinkedIn",
  linkedinHref: "https://www.linkedin.com/company/manvantaessentials/",
  reply: "We reply within 24 hours",
};

/** Ordering terms in the owner's own words (7 Dec 2026). Shown on every product page, the contact page and llms.txt. */
export const ORDER_TERMS = {
  quantity: "Best pricing on purchase orders of 100 kg or more. Smaller quantities can be arranged on request.",
  dispatch: "Dispatch timing as per your requirement. Confirmed with your quotation.",
  delivery: "Delivery time depends on your location. We confirm it with your quotation.",
} as const;

/** Business details edited in the admin's Settings. */
function applyContact() {
  const c = SITE.settings.contact;
  if (!c) return;
  if (c.phone) {
    CONTACT.phone = c.phone;
    CONTACT.phoneHref = `tel:${c.phone.replace(/[^+\d]/g, "")}`;
  }
  if (c.email) CONTACT.email = c.email;
  if (c.reply) CONTACT.reply = c.reply;
  if (c.addressLine1 && c.addressLine2) {
    CONTACT.addressLines = [c.addressLine1, c.addressLine2] as unknown as typeof CONTACT.addressLines;
    CONTACT.address = `${c.addressLine1}, ${c.addressLine2}`;
  }
}
applyContact();
onCmsUpdate(applyContact);

export const INDIAN_CITIES = [
  "Mumbai",
  "Delhi NCR",
  "Bengaluru",
  "Hyderabad",
  "Chennai",
  "Kolkata",
  "Pune",
  "Ahmedabad",
  "Jaipur",
  "Lucknow",
  "Indore",
  "Chandigarh",
  "Other",
];
