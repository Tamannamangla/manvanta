/**
 * Titles, descriptions and keywords for every public page. Kept apart from seoPages.ts
 * (the build-time page writer) so the pages load only this small file, not the whole
 * pre-rendering code and every guide.
 * Relative imports only: vite.config.ts loads this file without path aliases.
 */
import { ALL_ITEMS, CATEGORIES, CONTACT, itemLabel, type Category, type Item } from "./products";
import type { BuyerGuide } from "./buyerGuides";
import { LANDINGS, type Landing } from "./landings";
import { BRAND_KEYWORDS, FAMILY_SEO, insOf } from "./keywords";
import type { Tool } from "./tools";
export const SITE_URL = "https://manvantaessentials.com";

export interface PageMeta {
  title: string;
  description: string;
  path: string;
  /** Search phrases this page should be found for. */
  keywords?: string;
  noindex?: boolean;
}

const FAMILY_LIST = CATEGORIES.map((c) => c.name.toLowerCase()).join(", ");

const BASE_KEYWORDS = [
  "Manvanta Essentials",
  "food ingredients supplier India",
  "food ingredients supplier Delhi",
  "wholesale food ingredients",
  "B2B food ingredients supplier",
  "food chemicals supplier India",
  "food grade ingredients",
  "food ingredient distributor",
  "bulk food ingredients India",
  "food raw material supplier India",
  "food additives wholesaler",
];

export const PAGE_META = {
  home: {
    title: "Manvanta Essentials | Food Ingredients & Chemical Supplier in Delhi, India",
    description:
      "Manvanta Essentials: Delhi-based wholesale food ingredient supplier and food chemical dealer across India. Proteins, cocoa, gums, starch, sweeteners.",
    path: "/",
    keywords: [
      ...BRAND_KEYWORDS,
      ...BASE_KEYWORDS.slice(1),
      "food raw material supplier",
      "food ingredients wholesaler",
      "chemical supplier Delhi",
      "chemical dealers in Delhi",
      "food additives supplier Delhi",
      "dairy ingredients supplier India",
      "cocoa powder wholesale supplier",
      "gums and stabilisers supplier",
      "sweeteners and polyols supplier",
      "emulsifiers supplier India",
      "bakery ingredients supplier Delhi",
      "food additives supplier India",
      "maltodextrin supplier India",
      "milk powder supplier Delhi",
      "food ingredients quotation",
      "industrial chemicals supplier India",
      "specialty materials supplier India",
      "food ingredients manufacturer supplier Delhi NCR",
      "stabilisers and emulsifiers supplier",
      "whey protein supplier India",
      "preservatives supplier India",
      "food grade chemicals wholesale",
      "snacks and namkeen ingredients",
      "sauce and ketchup ingredients",
      "protein powder raw material",
      "plant based food ingredients",
    ].join(", "),
  },
  products: {
    title: "Food Ingredients Catalogue | Manvanta Essentials, India",
    description: `Browse ${ALL_ITEMS.length} wholesale food ingredient grades in ${CATEGORIES.length} families, from dairy proteins and cocoa to gums, emulsifiers and food additives. B2B supply across India.`,
    path: "/products",
    keywords: [
      ...BASE_KEYWORDS,
      "food ingredients catalogue",
      "food ingredients list",
      FAMILY_LIST,
      "food ingredient price list India",
    ].join(", "),
  },
  why: {
    title: "Why Manvanta | Reliable Food Ingredient Supplier in India",
    description:
      "Why manufacturers choose Manvanta Essentials: food-grade ingredients, clear quotation-based pricing, technical documents on request and supply across India.",
    path: "/why-manvanta",
    keywords: [
      ...BASE_KEYWORDS,
      "reliable food ingredient supplier",
      "pure food grade ingredients",
      "transparent pricing food ingredients",
      "food ingredient technical documents",
    ].join(", "),
  },
  about: {
    title: "About Us | Manvanta Essentials, Food Ingredients Supplier Delhi",
    description:
      "About Manvanta Essentials: Delhi-based wholesale supplier of food ingredients, food chemicals and powders to businesses across India, founded by Manthan Mangla.",
    path: "/about",
    keywords: [...BRAND_KEYWORDS, "about Manvanta Essentials", "Manthan Mangla", "food ingredient company Delhi", ...BASE_KEYWORDS.slice(1, 4)].join(", "),
  },
  privacy: {
    title: "Privacy Policy | Manvanta Essentials",
    description:
      "How Manvanta Essentials handles enquiry details: what we collect, what we never do with it, and your rights under India's DPDP Act, 2023.",
    path: "/privacy-policy",
    keywords: "Manvanta Essentials privacy policy",
  },
  terms: {
    title: "Terms of Business | Manvanta Essentials",
    description:
      "How Manvanta Essentials works with business customers: quotations, orders, documents, delivery and payment, in plain language.",
    path: "/terms-of-business",
    keywords: "Manvanta Essentials terms of business",
  },
  industries: {
    title: "Industries We Supply | Food Ingredients for Bakery, Dairy & More",
    description:
      "Food ingredients and food-grade chemicals by industry: bakery, dairy, ice cream, beverages, confectionery, snacks, sauces, nutrition, plant-based and pharma.",
    path: "/industries",
    keywords: [
      "food ingredients by industry",
      "bakery ingredients supplier India",
      "dairy processing ingredients",
      "ice cream ingredients supplier",
      "beverage ingredients supplier",
      "confectionery raw material supplier",
      "chocolate ingredients supplier",
      "food processing chemicals supplier",
      "pharmaceutical raw material supplier",
      "namkeen and snacks ingredients supplier",
      "sauce and dressing ingredients supplier",
      "protein and nutrition ingredients supplier",
      "plant-based food ingredients supplier",
      "Manvanta Essentials",
    ].join(", "),
  },
  ingredients: {
    title: "Food Ingredients by Name | All Grades, Documents & FAQs | Manvanta",
    description:
      "Ingredient pages for buyers in India: xanthan gum, carrageenan, pectin, whey protein, milk powder, caseinates, soy protein, HPMC, modified starch and more.",
    path: "/ingredients",
    keywords: [
      "food ingredients supplier India",
      "xanthan gum supplier India",
      "carrageenan supplier India",
      "pectin supplier India",
      "whey protein supplier India",
      "milk powder supplier India",
      "soy protein isolate supplier",
      "modified starch supplier India",
      "food preservatives supplier",
      "Manvanta Essentials",
    ].join(", "),
  },
  guides: {
    title: "Food Ingredient Buyer Guides | Comparisons & Answers | Manvanta",
    description:
      "Practical answers for food manufacturers: sodium benzoate vs potassium sorbate, xanthan vs guar, WPC vs WPI, IP vs BP vs USP, native vs modified starch.",
    path: "/guides",
    keywords: [
      "food ingredient buyer guide",
      "food ingredients comparison",
      "food additive guide India",
      "sodium benzoate vs potassium sorbate",
      "xanthan gum vs guar gum",
      "WPC 80 vs WPI",
      "IP vs BP vs USP",
      "native vs modified starch",
      "how to read a COA",
      "Manvanta Essentials",
    ].join(", "),
  },
  applications: {
    title: "Food Ingredient Applications | How & Where They Work | Manvanta",
    description:
      "Where and how food ingredients work: bread improvers, egg replacement, gluten-free baking, sugar-free mithai, pickle preservation, protein drinks and more.",
    path: "/applications",
    keywords: [
      "food ingredient applications",
      "bread improver ingredients",
      "egg replacer for cake",
      "gluten free baking ingredients",
      "sugar free mithai ingredients",
      "preservative for pickles",
      "compound chocolate ingredients",
      "plant based meat ingredients",
      "protein drink ingredients",
      "beverage stabiliser",
      "Manvanta Essentials",
    ].join(", "),
  },
  tools: {
    title: "Free Food Formulation Tools & Calculators | Manvanta",
    description:
      "Free tools for food manufacturers: INS number lookup, sweetener equivalence, ppm dosage, unit converter, Brix syrup calculator and a stabiliser selector.",
    path: "/tools",
    keywords: [
      "food formulation tools",
      "food additive calculator",
      "INS number lookup",
      "sweetener equivalence calculator",
      "ppm calculator",
      "brix calculator",
      "stabiliser selector",
      "Manvanta Essentials",
    ].join(", "),
  },
  technicalFaq: {
    title: "Food Ingredient Technical FAQ | COA, FSSAI, Dosing | Manvanta",
    description:
      "Short technical answers on food ingredients: COA vs TDS, FSSAI additive limits and labels, ppm dosing, Brix, gum mesh, maltodextrin DE, storage and shelf life.",
    path: "/technical-faq",
    keywords: [
      "food ingredient technical FAQ",
      "food additive questions",
      "COA vs TDS",
      "FSSAI additive limits",
      "ppm to grams",
      "maltodextrin DE meaning",
      "Manvanta Essentials",
    ].join(", "),
  },
  glossary: {
    title: "Food Ingredient Glossary | Terms from COA to Viscosity | Manvanta",
    description:
      "Plain definitions of food ingredient terms: COA, TDS, INS number, DE, Brix, ppm, hydrocolloid, humectant, mesh size, CBS and CBE, polyol and more.",
    path: "/glossary",
    keywords: [
      "food ingredient glossary",
      "food additive terms",
      "food technology glossary",
      "what is a hydrocolloid",
      "what is DE maltodextrin",
      "Manvanta Essentials",
    ].join(", "),
  },
  locations: {
    title: "Food Ingredients & Chemical Supplier Across India | Locations",
    description:
      "Food ingredients and food-grade chemicals supplied from Delhi to manufacturers across India: Delhi NCR, Haryana, Punjab, Mumbai, Ahmedabad, Hyderabad and more.",
    path: "/locations",
    keywords: [
      "food ingredients supplier India",
      "food ingredients supplier Delhi NCR",
      "chemical supplier Delhi",
      "food ingredients supplier Mumbai",
      "food ingredients supplier Ahmedabad",
      "food ingredients supplier Hyderabad",
      "food ingredients supplier Bangalore",
      "food ingredients supplier Ludhiana",
      "food ingredients supplier Jaipur",
      "Manvanta Essentials",
    ].join(", "),
  },
  contact: {
    title: "Contact Us & Request a Quotation | Manvanta Essentials",
    description: `Contact Manvanta Essentials for a quotation, technical documents or regular supply. Call ${CONTACT.phone} or email ${CONTACT.email}.`,
    path: "/contact",
    keywords: [
      ...BASE_KEYWORDS,
      "food ingredients quotation",
      "request quotation food ingredients",
      "bulk order food ingredients",
      "food ingredient supplier contact number",
    ].join(", "),
  },
  card: {
    title: `${CONTACT.name} | Visiting Card | Manvanta Essentials`,
    description: `Contact ${CONTACT.name}, Manvanta Essentials: phone, email, address and website. Save the contact or download the visiting card.`,
    path: "/visiting-card",
    keywords: ["Manvanta Essentials contact", CONTACT.name, "food ingredients supplier contact", "visiting card"].join(", "),
  },
} satisfies Record<string, PageMeta>;

/** Google shows about 155-160 characters of a description; longer ones are cut mid-sentence. */
export const DESC_MAX = 160;

/** The first candidate that fits, else the shortest one. */
const fit = (...candidates: string[]) =>
  candidates.find((c) => c.length <= DESC_MAX) ?? candidates.reduce((a, b) => (b.length < a.length ? b : a));

/** Keeps whole sentences up to the limit, so a long description is shortened without being cut mid-phrase. */
export function fitSentences(text: string): string {
  if (text.length <= DESC_MAX) return text;
  const sentences = text.match(/[^.!?]+[.!?]+(\s|$)/g)?.map((s) => s.trim()) ?? [text];
  let out = "";
  for (const s of sentences) {
    const next = out ? `${out} ${s}` : s;
    if (next.length > DESC_MAX) break;
    out = next;
  }
  if (out) return out;
  // One very long sentence: end it at the last clause break that fits.
  const head = text.slice(0, DESC_MAX);
  const cut = Math.max(head.lastIndexOf(": "), head.lastIndexOf("; "), head.lastIndexOf(", "));
  return cut > 80 ? `${head.slice(0, cut).replace(/[\s,;:&-]+$/, "")}.` : text;
}

export const landingMeta = (l: Landing): PageMeta => ({
  title: l.title,
  description: fitSentences(l.description),
  path: `/${l.slug}`,
  keywords: l.keywords,
});

export const guideMeta = (g: BuyerGuide): PageMeta => ({
  title: g.title,
  description: fitSentences(g.description),
  path: `/guides/${g.slug}`,
  keywords: g.keywords,
});

export const applicationMeta = (a: BuyerGuide): PageMeta => ({
  title: a.title,
  description: fitSentences(a.description),
  path: `/applications/${a.slug}`,
  keywords: a.keywords,
});

export const toolMeta = (t: Tool): PageMeta => ({
  title: t.title,
  description: fitSentences(t.description),
  path: `/tools/${t.slug}`,
  keywords: t.keywords,
});

export const familyMeta = (c: Category): PageMeta => ({
  title: FAMILY_SEO[c.slug] ? `${FAMILY_SEO[c.slug].title} | Manvanta Essentials` : `${c.name} Supplier in India | Manvanta Essentials`,
  description: fit(
    `${c.summary} ${c.items.length} food-grade grades, wholesale supply across India with technical documents on request. Request a quotation from Manvanta Essentials.`,
    `${c.summary} ${c.items.length} grades, wholesale supply across India from Manvanta Essentials. Quotation on request.`,
    `${c.summary} ${c.items.length} grades, supplied across India by Manvanta Essentials.`,
    `${c.summary} Wholesale supply across India.`,
    fitSentences(c.summary),
  ),
  path: `/products/${c.slug}`,
  keywords: [
    ...(FAMILY_SEO[c.slug]?.keywords ?? []),
    `${c.name} supplier in India`,
    `${c.name} wholesale price`,
    `buy ${c.name.toLowerCase()} India`,
    `food grade ${c.name.toLowerCase()}`,
    `${c.name} for food manufacturing`,
    ...BASE_KEYWORDS,
  ].join(", "),
});

/**
 * Product name for titles and meta descriptions: the grade's own name, without the category
 * prefix, so nothing reads "Acids Citric Acid" or "Fibres Wheat Fibre". A short noun is added
 * where the bare name is too generic ("Natural Light Brown" → "Natural Light Brown Cocoa Powder").
 */
const TITLE_NOUN: Record<string, string> = {
  "cocoa-powder": "Cocoa Powder",
  flavours: "Flavour",
};

export const titleName = (i: Item & { category: Category }) => {
  const noun = TITLE_NOUN[i.category.slug];
  const has = `${i.name} ${i.purpose ?? ""}`.toLowerCase().includes(noun ? noun.split(" ")[0].toLowerCase() : "");
  const withNoun = noun && !has ? ` ${noun}` : "";
  return `${i.name}${withNoun}${i.purpose ? ` (${i.purpose})` : ""}`;
};

/**
 * `detail` is the product's own overview and applications (src/data/productDetails.ts). Callers pass it
 * in so this small file never loads the product text itself.
 */
export const itemMeta = (
  i: Item & { category: Category },
  detail?: { overview?: string[]; applications?: string[] },
): PageMeta => {
  const ins = insOf(i);
  const name = titleName(i);
  const noun = TITLE_NOUN[i.category.slug];
  const hasNoun = `${i.name} ${i.purpose ?? ""}`.toLowerCase().includes(noun ? noun.split(" ")[0].toLowerCase() : "");
  const bare = `${i.name}${noun && !hasNoun ? ` ${noun}` : ""}`;
  const tag = ins ? `INS ${ins}` : i.grade && !/^food grade$/i.test(i.grade) ? i.grade : undefined;
  const withTag = tag ? `${name} (${tag})` : name;
  const title =
    [
      `${withTag} Supplier in India | Manvanta`,
      `${withTag} Supplier in India`,
      `${name} Supplier in India`,
      `${bare} Supplier in India`,
    ].find((t) => t.length <= 65) ?? `${bare} Supplier in India`;
  return {
  title,
  description: itemDescription(i, ins, detail),
  path: `/product/${i.id}`,
  keywords: [
    `${itemLabel(i)} supplier India`,
    `${itemLabel(i)} price`,
    `buy ${itemLabel(i)} wholesale`,
    `${itemLabel(i)} food grade`,
    `industries using ${itemLabel(i)}`,
    `${itemLabel(i)} uses`,
    ...(ins ? [`INS ${ins}`, `E${ins.split(" / ")[0].replace(/\(.*\)/, "")} supplier`] : []),
    `${i.category.name} supplier India`,
    ...BASE_KEYWORDS.slice(0, 3),
  ].join(", "),
  };
};

/** Product, key facts, then who we are, in as much detail as fits the limit. */
function itemDescription(
  i: Item & { category: Category },
  ins: string | undefined,
  detail?: { overview?: string[]; applications?: string[] },
): string {
  const label = titleName(i);
  const cat = i.category.name.toLowerCase();
  const grade = (i.grade ?? "Food grade").toLowerCase();
  const facts = [ins ? `INS ${ins}` : "", grade, i.origin ? `origin ${i.origin}` : ""].filter(Boolean).join(", ");
  const lean = [ins ? `INS ${ins}` : "", grade].filter(Boolean).join(", ");
  // Search results show what the product does first (its own overview), then the buying facts,
  // so a buyer scanning the results sees why this page answers their search.
  const sentence = detail?.overview?.[0]?.match(/^[^.!?]+[.!?]/)?.[0]?.trim();
  // Several grades can share one overview: unless it already names this grade, the grade's name leads.
  const base = i.name.replace(/\s*\(.*$/, "").toLowerCase();
  const first = sentence && (sentence.toLowerCase().includes(base) ? sentence : `${label}${ins ? ` (INS ${ins})` : ""}: ${sentence}`);
  const apps = (detail?.applications ?? [])
    .slice(0, 3)
    .map((a) => a.toLowerCase())
    .join(", ")
    .replace(/, ([^,]*)$/, " and $1");
  const insP = ins ? ` (INS ${ins})` : "";
  const Grade = grade[0].toUpperCase() + grade.slice(1);
  const useful = [
    ...(first
      ? [
          `${first} Wholesale ${grade} supply across India from Delhi. Documents and quotation on request.`,
          `${first} Wholesale supply across India, with documents on request.`,
          `${first} Wholesale supply across India.`,
        ]
      : []),
    ...(apps
      ? [
          `${label}${insP} for ${apps}. ${Grade}${i.origin ? `, origin ${i.origin}` : ""}. Wholesale supply across India; documents and quotation on request.`,
          `${label}${insP} for ${apps}. Wholesale supply across India from Manvanta Essentials, Delhi.`,
          `${label}${insP} for ${apps}. Wholesale supply across India.`,
        ]
      : []),
  ].filter((c) => c.length >= 90 && c.length <= DESC_MAX);
  return fit(
    ...useful,
    `Buy ${label} (${facts}) from Manvanta Essentials, a Delhi-based wholesale supplier of ${cat} to manufacturers across India. Quotation and documents on request.`,
    `Buy ${label} (${facts}) from Manvanta Essentials, a Delhi-based wholesale ${cat} supplier serving manufacturers across India.`,
    `Buy ${label} (${facts}) wholesale from Manvanta Essentials, Delhi. B2B supply across India.`,
    `Buy ${label} (${lean}) wholesale from Manvanta Essentials, Delhi. B2B supply across India.`,
    `${label} (${lean}): wholesale supply across India from Manvanta Essentials, Delhi.`,
  );
}

/** Related landing pages for the end of a landing page: its own list, else others of the same kind. */
export const relatedOf = (l: Landing): Landing[] =>
  l.related
    ? l.related.map((s) => {
        const r = LANDINGS.find((x) => x.slug === s);
        if (!r) throw new Error(`Unknown related page ${s} on ${l.slug}`);
        return r;
      })
    : LANDINGS.filter((x) => x.kind === l.kind && x.slug !== l.slug);
