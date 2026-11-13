/**
 * Search keywords: brand variants, keyword-led titles for each product family, and
 * INS (food additive) numbers for grades where the number is certain.
 * Relative imports only (loaded by vite.config.ts through seoPages.ts).
 */
import type { Category, Item } from "./products";

/** Ways people type the brand name. */
export const BRAND_KEYWORDS = [
  "Manvanta Essentials",
  "ManvantaEssentials",
  "Manvanta",
  "manvantaessentials.com",
  "Manvanta Essentials India",
  "Manvanta Essentials Delhi",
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
    keywords: ["food flavours supplier India", "flavouring ingredients supplier", "encapsulated flavours", "heat stable flavours", "vanillin supplier", "MSG supplier", "I+G supplier", "yeast extract supplier", "seasoning supplier"],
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
    keywords: ["food emulsifier supplier India", "GMS supplier", "distilled monoglyceride supplier", "soya lecithin supplier", "DATEM supplier", "SSL supplier", "PGPR supplier", "cake gel supplier", "ice cream stabiliser supplier"],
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
const INS: [RegExp, string][] = [
  [/^Gellan Gum/, "418"],
  [/^Gum Acacia/, "414"],
  [/^Locust Bean Gum/, "410"],
  [/^Guar Gum/, "412"],
  [/^Agar Agar/, "406"],
  [/^Pectin /, "440"],
  [/^Sodium CMC /, "466"],
  [/^Xanthan Gum /, "415"],
  [/^Cellulose Ethers Methylcellulose A4/, "461"],
  [/^Cellulose Ethers HPMC/, "464"],
  [/^Isomalt$/, "953"],
  [/^Sucralose$/, "955"],
  [/^Stevia Tasteprint Reb A$/, "960"],
  [/^Erythritol$/, "968"],
  [/^Maltitol$/, "965"],
  [/^Xylitol$/, "967"],
  [/^Sorbitol$/, "420"],
  [/\(DMG\)$/, "471"],
  [/\(PGMS\)$/, "477"],
  [/^GMS 40$/, "471"],
  [/^Soya Lecithin$/, "322"],
  [/^DATEM$/, "472e"],
  [/\(SSL\)$/, "481(i)"],
  [/^PGPR$/, "476"],
  [/\(SMS\)$/, "491"],
  [/\(MSG\)$/, "621"],
  [/^I \+ G$/, "635"],
  [/^Leavening Sodium Bicarbonate$/, "500(ii)"],
  [/^Leavening Ammonium Bicarbonate$/, "503(ii)"],
  [/^Leavening Ammonium Chloride$/, "510"],
  [/^Leavening SAPP/, "450(i)"],
  [/\(MCP\)$/, "341(i)"],
  [/\(SALP\)$/, "541"],
  [/^Flour Treatment Benzoyl Peroxide/, "928"],
  [/^Acids Acetic Acid$/, "260"],
  [/^Acids Lactic Acid$/, "270"],
  [/^Acids Citric Acid$/, "330"],
  [/^Acids Malic Acid$/, "296"],
  [/^Acids Ascorbic Acid$/, "300"],
  [/^Preservatives Calcium Propionate$/, "282"],
  [/^Preservatives Sodium Propionate$/, "281"],
  [/^Preservatives Sorbic Acid$/, "200"],
  [/^Preservatives Potassium Sorbate$/, "202"],
  [/^Preservatives Sodium Benzoate$/, "211"],
  [/\(SMBS\)$/, "223"],
  [/^Antioxidants TBHQ \/ BHA$/, "319 / 320"],
  [/\(STPP\)$/, "451(i)"],
  [/\(TCP\)$/, "341(iii)"],
  [/\(DCP\)$/, "341(ii)"],
  [/^Phosphates & Minerals Calcium Carbonate$/, "170(i)"],
  [/^Phosphates & Minerals Calcium Sulphate$/, "516"],
  [/^Processing Aids Silica Powder$/, "551"],
  [/^Processing Aids Glycerine$/, "422"],
  [/^Processing Aids Propylene Glycol$/, "1520"],
  [/^Processing Aids Potassium Carbonate$/, "501(i)"],
  [/^Colours Annatto Colour$/, "160b"],
  [/^Colours Beta Carotene$/, "160a"],
];

/** INS number for a grade, e.g. "415", or undefined when not certain. */
export const insOf = (i: Pick<Item, "group" | "name">): string | undefined => {
  const key = `${i.group ? `${i.group} ` : ""}${i.name}`;
  return INS.find(([re]) => re.test(key))?.[1];
};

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
