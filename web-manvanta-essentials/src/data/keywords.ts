/**
 * Search keywords: brand variants, keyword-led titles for each product family, and
 * INS (food additive) numbers for grades where the number is certain.
 * Relative imports only (loaded by vite.config.ts through seoPages.ts).
 */
import { CONTACT, type Category, type Item } from "./products";

/** Ways people type the brand name. */
export const BRAND_KEYWORDS = [
  "Manvanta Essentials",
  "ManvantaEssentials",
  "Manvanta",
  "manvantaessentials.com",
  "Manvanta Essentials India",
  "Manvanta Essentials Delhi",
  "Manvanta Essential",
  "manvantaessential",
  "manvantaessentials",
  "Manvanta chemicals",
  "Manvanta chemical supplier",
  "Manvanta food ingredients",
  "Manvanta Delhi",
  "Manvanta India",
];

/**
 * Visible brand questions on the About page (with FAQPage schema). This is the one honest,
 * visible place the common misspellings appear, so Google can tie them to the company.
 */
export const BRAND_FAQS = [
  {
    q: "Is Manvanta Essential the same as Manvanta Essentials?",
    a: "Yes. Manvanta Essentials, at manvantaessentials.com, is often typed as Manvanta Essential, manvantaessential, manvantaessentials or simply Manvanta. Spellings such as Manvantha, Manwanta, Manavanta, Menvanta or Manvantaa Essentials, and Manvanta Esentials, refer to the same Delhi-based company.",
  },
  {
    q: "I searched for Manvanta chemicals or Manvanta food ingredients. Is this the right company?",
    a: "If you are looking for the Delhi-based B2B supplier of food ingredients and food-grade chemicals, yes: that is Manvanta Essentials at manvantaessentials.com. People also search for it as Manvanta chemical supplier, Manvanta Delhi or Manvanta India. It is a supplier, trader and dealer, not a manufacturer.",
  },
  {
    q: "What does Manvanta Essentials do?",
    a: "Manvanta Essentials is a B2B food ingredient supplier, wholesaler and food chemical dealer. It supplies proteins, cocoa, gums, starch, sweeteners, food acids, preservatives and other food-grade chemicals to manufacturers across India, in bulk or regular lots.",
  },
  {
    q: "Is Manvanta Essentials a manufacturer, wholesaler or dealer?",
    a: "Manvanta Essentials is a supplier, wholesaler and dealer, not a manufacturer. It sources each grade from producers in India and abroad, and the country of origin is shown on every grade in the catalogue.",
  },
  {
    q: "Where is Manvanta Essentials based?",
    a: `In ${CONTACT.address}. It supplies businesses across India only and does not export.`,
  },
  {
    q: "How do I contact Manvanta Essentials?",
    a: `Call or WhatsApp ${CONTACT.phone}, email ${CONTACT.email}, or use the enquiry form at manvantaessentials.com/contact. The founder, ${CONTACT.name}, handles quotations, technical documents and regular supply.`,
  },
];

export interface FamilySeo {
  title: string;
  /** Short line shown above the family heading. */
  eyebrow: string;
  keywords: string[];
  /** Optional visible note under the summary. */
  note?: string;
}

export const FAMILY_SEO: Record<string, FamilySeo> = {
  "dairy-ingredients": {
    title: "Dairy Ingredients Supplier in India | Milk Powder, Whey & Casein",
    eyebrow: "Dairy ingredients supplier · Delhi and all India",
    keywords: ["dairy ingredients supplier India", "milk powder supplier", "skimmed milk powder supplier", "whey protein supplier India", "WPC 80 supplier", "casein supplier", "sodium caseinate supplier", "dairy whitener supplier", "anhydrous milk fat supplier", "yoghurt culture supplier"],
  },
  "plant-proteins": {
    title: "Plant Protein Supplier in India | Soy, Pea, Rice & Wheat Protein",
    eyebrow: "Plant protein supplier · Soy, pea, rice and wheat",
    keywords: ["plant protein supplier India", "soy protein isolate supplier", "pea protein isolate supplier", "rice protein supplier", "vital wheat gluten supplier", "TVP supplier", "soy flour supplier", "textured soy protein"],
  },
  "cocoa-powder": {
    title: "Cocoa Powder Supplier in Delhi & India | Natural & Alkalized",
    eyebrow: "Cocoa powder supplier · Delhi and all India",
    keywords: ["cocoa powder supplier", "cocoa powder supplier Delhi", "cocoa powder wholesale", "alkalized cocoa powder", "natural cocoa powder", "black cocoa powder", "dark cocoa powder supplier", "cocoa butter supplier India"],
  },
  flavours: {
    title: "Food Flavours Supplier in India | Flavouring Ingredients & MSG",
    eyebrow: "Food flavours and flavour enhancers supplier",
    keywords: ["food flavours supplier India", "flavouring ingredients supplier", "encapsulated flavours", "heat stable flavours", "vanillin supplier", "MSG supplier", "I+G supplier", "yeast extract supplier", "seasoning supplier", "taste enhancer supplier", "Indian ethnic flavours"],
    note: "For baked goods, Thermarome heat-stable encapsulated flavours hold up to about 250 °C. For mithai, dairy and beverages, Indian ethnic flavours cover kesar, elaichi, rose, paan, mango and masala. For savoury products, the taste enhancers are MSG and yeast extract.",
  },
  gums: {
    title: "Gums & Stabilisers Supplier India | Xanthan, Guar, Carrageenan",
    eyebrow: "Food gums, stabilisers and thickeners supplier",
    keywords: ["food gums supplier", "stabiliser supplier India", "food thickener supplier", "hydrocolloids supplier", "xanthan gum supplier", "guar gum supplier", "carrageenan supplier India", "pectin supplier", "CMC supplier", "gellan gum supplier", "agar agar supplier", "HPMC supplier"],
  },
  starch: {
    title: "Starch Supplier in India | Native & Modified Starch Dealer",
    eyebrow: "Native and modified starch supplier",
    keywords: ["starch supplier India", "modified starch supplier", "modified starch INS 1442", "INS 1442 supplier", "corn starch supplier", "maize starch supplier", "tapioca starch supplier", "potato starch supplier", "maltodextrin supplier India", "cold water swelling starch"],
    note: "Modified starches are identified by INS numbers, such as hydroxypropyl distarch phosphate (INS 1442) for many stabilised, cross-linked grades. The INS number of each grade is confirmed on its specification.",
  },
  sweeteners: {
    title: "Sweetener Supplier in India | Sugar, Syrups, Sucralose & Stevia",
    eyebrow: "Sweeteners, sugars and syrups supplier",
    keywords: ["sweetener supplier India", "sucralose supplier", "stevia supplier India", "liquid glucose supplier", "dextrose supplier", "icing sugar supplier", "IP grade sugar", "USP sucrose", "fructose supplier", "isomalt supplier"],
  },
  polyols: {
    title: "Polyols Supplier in India | Sorbitol, Maltitol, Xylitol, Erythritol",
    eyebrow: "Polyols and sugar alcohols supplier",
    keywords: ["polyols supplier India", "sorbitol supplier", "sorbitol 70% solution", "maltitol supplier", "xylitol supplier", "erythritol supplier India", "sugar alcohol supplier"],
  },
  "fatty-esters": {
    title: "Bakery Fats & MCT Oil Supplier India | Shortening & Margarine",
    eyebrow: "Bakery fats, shortening and MCT oil supplier",
    keywords: ["bakery shortening supplier", "margarine supplier India", "puff margarine supplier", "MCT oil supplier India", "trans fat free shortening"],
  },
  emulsifiers: {
    title: "Food Emulsifier Supplier in India | GMS, DMG, Lecithin, SSL",
    eyebrow: "Food emulsifiers supplier · Bakery, dairy and confectionery",
    keywords: ["food emulsifier supplier India", "GMS supplier", "distilled monoglyceride supplier", "soya lecithin supplier", "DATEM supplier", "SSL supplier", "PGPR supplier", "cake gel supplier", "ice cream stabiliser supplier", "cake emulsifier supplier", "baking emulsifier in India", "E471 emulsifier in India", "sponge cake emulsifier"],
    note: "Baking emulsifiers by job: cake gels such as Admul Sponge 5306 for sponge and cake volume; GMS 40 and distilled monoglycerides (both INS 471, also known as E471) for softness and slower staling; DATEM (INS 472e) and SSL for dough strength in bread. We are a supplier and trader of these grades, with origin and documents confirmed in every quotation.",
  },
  "bakery-ingredients": {
    title: "Yeast, Leavening & Bakery Additives Supplier in India",
    eyebrow: "Yeast, leavening agents and bakery additives",
    keywords: ["yeast supplier India", "instant dry yeast supplier", "baking powder supplier", "sodium bicarbonate supplier", "ammonium bicarbonate supplier", "SAPP supplier", "bakery additives supplier", "egg powder supplier", "custard powder supplier"],
  },
  "acids-preservatives": {
    title: "Food Preservatives & Acids Supplier India | Citric, Benzoate",
    eyebrow: "Food acids, preservatives and antioxidants supplier",
    keywords: ["food preservatives supplier India", "food acid supplier", "citric acid supplier", "lactic acid supplier", "sodium benzoate supplier", "potassium sorbate supplier", "calcium propionate supplier", "TBHQ supplier", "food grade chemicals"],
  },
  "food-additives": {
    title: "Food Additives Supplier in India | Phosphates, Minerals, Colours",
    eyebrow: "Food additives and food-grade chemicals supplier",
    keywords: ["food additives supplier India", "food additives supplier Delhi", "STPP supplier", "tricalcium phosphate supplier", "dicalcium phosphate supplier", "calcium carbonate supplier", "glycerine supplier", "propylene glycol supplier", "silica anti-caking agent", "vitamin premix supplier", "non-dairy creamer supplier"],
  },
};

/**
 * INS numbers (Codex International Numbering System), matched on group + name.
 * Only single-substance grades with a certain number; blends and premixes are left out.
 */
/** INS number for a grade, e.g. "415", or undefined when not certain. Set per product in the admin. */
export const insOf = (i: Pick<Item, "ins">): string | undefined => i.ins || undefined;


/** "Xanthan Gum 80 & 200 mesh (INS 415), …" for a family, or "" when none. */
export const familyInsLine = (c: Category): string => {
  const seen = new Map<string, string>();
  for (const i of c.items) {
    const n = insOf(i);
    if (!n || [...seen.values()].includes(n)) continue;
    const label = i.group && /^(Pectin|Xanthan Gum)$/.test(i.group) ? i.group : i.name.replace(/ (A4\w*|F50|K4M|28 \/ SAPP 40)$/, "");
    seen.set(label, n);
  }
  return [...seen].map(([name, n]) => `${name} (INS ${n})`).join(", ");
};
