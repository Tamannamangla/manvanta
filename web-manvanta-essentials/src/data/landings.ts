/**
 * Sector landing pages: Food Ingredients, Industrial & Food Chemicals, Specialty Materials.
 * Built only from the real catalogue (grades, groups, uses), so they stay in sync with it.
 * Relative imports only: seoPages.ts (and so vite.config.ts) loads this file.
 */
import { ALL_ITEMS, CATEGORIES, type Category, type Item } from "./products";

export type LandingSlug = "food-ingredients" | "industrial-chemicals" | "specialty-materials";
type CatItem = Item & { category: Category };

export interface LandingSection {
  title: string;
  text: string;
  /** Family page that holds these grades. */
  family: Category;
  items: CatItem[];
}

export interface Landing {
  slug: LandingSlug;
  /** Short label for links and breadcrumbs. */
  name: string;
  eyebrow: string;
  h1: string;
  lead: string;
  title: string;
  description: string;
  keywords: string;
  intro: string[];
  sections: LandingSection[];
  industries: { name: string; text: string }[];
  points: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
}

const fam = (slug: string) => {
  const c = CATEGORIES.find((x) => x.slug === slug);
  if (!c) throw new Error(`Unknown family ${slug}`);
  return c;
};
const itemsOf = (slug: string, groups?: string[]): CatItem[] =>
  ALL_ITEMS.filter((i) => i.category.slug === slug && (!groups || (i.group && groups.includes(i.group))));

const section = (title: string, text: string, slug: string, groups?: string[]): LandingSection => ({
  title,
  text,
  family: fam(slug),
  items: itemsOf(slug, groups),
});

const COMMON_POINTS = [
  {
    title: "Documents with every grade",
    text: "Specifications, certificates of analysis and other technical documents are shared on request, before and with each order.",
  },
  {
    title: "Origin shown for every grade",
    text: "Each grade lists its country of origin, so your quality and purchase teams know exactly what they are approving.",
  },
  {
    title: "Clear, quotation-based pricing",
    text: "Send your grades and quantities and we reply with a written quotation, usually within 24 hours.",
  },
  {
    title: "One point of contact",
    text: "Quotations, documents and regular supply schedules are handled by one person who knows your account.",
  },
];

const COMMON_FAQS = [
  {
    q: "Do you supply outside India?",
    a: "No. Manvanta Essentials supplies businesses within India only, and does not export.",
  },
  {
    q: "How do I get a price?",
    a: "Prices are given by quotation. Send the grades and quantities you need through the enquiry form, by email to manthanmangla@gmail.com or by phone on +91 79883 57585, and we reply within 24 hours.",
  },
  {
    q: "Can I get specifications and a COA before ordering?",
    a: "Yes. Detailed specifications and documentation are available on request for every grade in the catalogue.",
  },
];

const make = (l: Landing): Landing => l;

export const LANDINGS: Landing[] = [
  make({
    slug: "food-ingredients",
    name: "Food Ingredients",
    eyebrow: "Sector · Food ingredients",
    h1: "Food ingredients supplier in India",
    lead: "Dairy and plant proteins, cocoa, starches, sweeteners, flavours, bakery ingredients and fats for food manufacturers, from one Delhi-based B2B supplier.",
    title: "Food Ingredients Supplier in India | Manvanta Essentials",
    description:
      "Wholesale food ingredients for manufacturers across India: milk powders, whey and plant proteins, cocoa, starch, sweeteners, flavours and bakery ingredients.",
    keywords:
      "food ingredients supplier India, wholesale food ingredients, food ingredients supplier Delhi, B2B food ingredients, dairy ingredients supplier, milk powder supplier, whey protein supplier India, cocoa powder supplier, starch supplier India, bakery ingredients supplier, sweeteners supplier India, Manvanta Essentials",
    intro: [
      "Manvanta Essentials supplies food-grade ingredients to bakeries, dairies, beverage, confectionery, snack and nutrition manufacturers across India. Every grade in our catalogue shows its country of origin and typical applications, and detailed specifications are available on request.",
      "Whether you need a single grade for a trial or a regular monthly supply, send us your requirement and we will come back with a written quotation and the documents your quality team needs.",
    ],
    sections: [
      section("Dairy ingredients", "Milk powders, caseins, whey and milk proteins, milk fats and cultures for nutrition, bakery, beverages and dairy products.", "dairy-ingredients"),
      section("Plant proteins", "Rice, soy, pea, wheat and yeast proteins, soy flours and textured soy for plant-based and high-protein recipes.", "plant-proteins"),
      section("Cocoa powder and cocoa butter", "Natural and alkalized cocoa powders from light brown to deep black, plus natural cocoa butter.", "cocoa-powder"),
      section("Starch", "Native and modified starches for thickening, binding and texture in sauces, dairy, bakery and snacks.", "starch"),
      section("Sweeteners", "Sugars, syrups, high-intensity sweeteners and speciality sugars for sweetness, body and sugar reduction.", "sweeteners"),
      section("Flavours and savoury enhancers", "Heat-stable and encapsulated flavours, Indian, fruit and sweet profiles, MSG, yeast extract and seasonings.", "flavours"),
      section("Bakery ingredients", "Yeast, leavening agents, fibres, multigrain mixes, inclusions and dry mixes for bread, cakes, biscuits and rusk.", "bakery-ingredients"),
      section("Oils and fats", "MCT oil, bakery shortenings and margarines for puff, cookies and cakes.", "fatty-esters"),
    ],
    industries: [
      { name: "Bakery and biscuits", text: "Proteins, starches, emulsifiers, yeast, leavening and fats for bread, cakes, cookies and rusk." },
      { name: "Dairy and ice cream", text: "Milk powders, caseins, stabilisers and sweeteners for yoghurt, cheese, ice cream and dairy drinks." },
      { name: "Beverages", text: "Proteins, sweeteners, flavours and stabilisers for ready-to-drink, powdered and dairy beverages." },
      { name: "Confectionery and chocolate", text: "Cocoa, milk solids, sweeteners and flavours for chocolate, compound and sugar confectionery." },
      { name: "Savoury and snacks", text: "Starches, proteins, flavour enhancers and seasonings for namkeen, sauces, soups and ready meals." },
      { name: "Nutrition and plant-based", text: "Dairy and plant proteins and specialty sweeteners for sports nutrition and plant-based foods." },
    ],
    points: COMMON_POINTS,
    faqs: [
      {
        q: "Which food ingredients does Manvanta Essentials supply?",
        a: "Dairy ingredients, plant proteins, cocoa powder and cocoa butter, starch, sweeteners, flavours, bakery ingredients and oils and fats, alongside gums, emulsifiers, polyols, food acids, preservatives and food additives.",
      },
      {
        q: "Are your ingredients food grade?",
        a: "Yes. Grades are food grade unless the catalogue states another grade, such as IP, BP or USP for certain sugars and polyols.",
      },
      ...COMMON_FAQS,
    ],
  }),
  make({
    slug: "industrial-chemicals",
    name: "Industrial & Food Chemicals",
    eyebrow: "Sector · Industrial & food chemicals",
    h1: "Industrial and food chemicals supplier in India",
    lead: "Food acids, preservatives, antioxidants, phosphates, minerals, processing aids and leavening chemicals for food, pharma and manufacturing businesses.",
    title: "Industrial & Food Chemicals Supplier India | Manvanta Essentials",
    description:
      "Food-grade chemicals for manufacturers across India: citric and lactic acid, preservatives, phosphates, glycerine, propylene glycol and leavening agents.",
    keywords:
      "industrial chemicals supplier India, food chemicals supplier India, food grade chemicals, chemical supplier Delhi, citric acid supplier, lactic acid supplier, sodium benzoate supplier, potassium sorbate supplier, calcium propionate supplier, STPP supplier, glycerine supplier, propylene glycol supplier, sodium bicarbonate supplier, Manvanta Essentials",
    intro: [
      "Alongside food ingredients, Manvanta Essentials supplies the chemicals that food, pharma and processing plants use every day: acids for flavour and pH control, preservatives and antioxidants for shelf life, phosphates and minerals, processing aids and leavening agents.",
      "The grades listed are food grade. Tell us your application and quantity and we will confirm a suitable grade, share its specification and send a quotation.",
    ],
    sections: [
      section("Food acids", "Acetic, lactic, citric, malic and ascorbic acid for acidity, flavour and pH control.", "acids-preservatives", ["Acids"]),
      section("Preservatives and antioxidants", "Propionates, sorbates, benzoate, metabisulphite and antioxidants for longer shelf life.", "acids-preservatives", ["Preservatives", "Antioxidants"]),
      section("Phosphates and minerals", "STPP, tricalcium and dicalcium phosphate, calcium carbonate and calcium sulphate.", "food-additives", ["Phosphates & Minerals"]),
      section("Processing aids and solvents", "Silica, glycerine, propylene glycol and potassium carbonate for processing, carrying and anti-caking.", "food-additives", ["Processing Aids"]),
      section("Leavening and flour-treatment chemicals", "Sodium and ammonium bicarbonate, SAPP, MCP, SALP, ammonium chloride and flour treatment.", "bakery-ingredients", ["Leavening", "Flour Treatment"]),
    ],
    industries: [
      { name: "Food processing", text: "Acids, preservatives and phosphates for sauces, pickles, beverages, savoury and dairy products." },
      { name: "Bakery", text: "Leavening agents, propionates and flour treatment for bread, cakes and biscuits." },
      { name: "Beverages", text: "Citric, malic and ascorbic acid, sodium benzoate and potassium sorbate for soft drinks and juices." },
      { name: "Pharma and nutraceuticals", text: "Dicalcium phosphate, calcium carbonate, glycerine and propylene glycol used in tablets, syrups and supplements." },
    ],
    points: COMMON_POINTS,
    faqs: [
      {
        q: "Which chemicals does Manvanta Essentials supply?",
        a: "Food acids (acetic, lactic, citric, malic, ascorbic), preservatives and antioxidants (propionates, sorbic acid, potassium sorbate, sodium benzoate, SMBS, TBHQ/BHA), phosphates and minerals, processing aids such as glycerine and propylene glycol, and leavening chemicals.",
      },
      {
        q: "Are these chemicals food grade?",
        a: "The grades in our catalogue are food grade. Share your application and we will confirm whether a listed grade suits it.",
      },
      ...COMMON_FAQS,
    ],
  }),
  make({
    slug: "specialty-materials",
    name: "Specialty Materials",
    eyebrow: "Sector · Specialty materials",
    h1: "Specialty materials: hydrocolloids, emulsifiers and polyols",
    lead: "Gums and hydrocolloids, emulsifiers, polyols and pharmacopoeia-grade sugars that give products their texture, stability and shelf life.",
    title: "Specialty Materials Supplier in India | Manvanta Essentials",
    description:
      "Gums, emulsifiers and polyols for manufacturers across India: carrageenan, xanthan, guar, pectin, CMC, GMS, lecithin, sorbitol and IP/BP/USP grades.",
    keywords:
      "specialty materials supplier India, hydrocolloids supplier India, gums and stabilisers supplier, carrageenan supplier India, xanthan gum supplier, guar gum supplier, pectin supplier, CMC supplier, emulsifiers supplier India, GMS supplier, lecithin supplier, sorbitol supplier India, polyols supplier, USP grade sugar, Manvanta Essentials",
    intro: [
      "Specialty materials are used in small amounts but decide how a product sets, pours, holds together and lasts on the shelf. Manvanta Essentials supplies gums and hydrocolloids, emulsifiers and polyols to food, dairy, bakery, confectionery and pharma manufacturers across India.",
      "Because these materials are chosen by function, we help you compare grades by gel strength, viscosity, application and origin, and share specifications before you order.",
    ],
    sections: [
      section("Gums and hydrocolloids", "Carrageenan, gellan, acacia, locust bean, guar, agar, pectin, CMC, xanthan and cellulose ethers for gelling, thickening and stabilising.", "gums"),
      section("Emulsifiers", "Distilled monoglycerides, GMS, PGMS, lecithin, DATEM, SSL, PGPR, SMS, cake gel and ice cream systems.", "emulsifiers"),
      section("Polyols", "Erythritol, maltitol, xylitol and sorbitol for sugar-free confectionery, moisture retention and pharma syrups.", "polyols"),
      {
        title: "Pharmacopoeia grades (IP / BP / USP)",
        text: "Sugars, sweeteners and polyols offered in IP, BP or USP grades for pharma and nutraceutical use.",
        family: fam("sweeteners"),
        items: ALL_ITEMS.filter((i) => /\b(IP|BP|USP)\b/.test(i.grade ?? "")),
      },
    ],
    industries: [
      { name: "Dairy and desserts", text: "Carrageenan, LBG, gellan and stabiliser systems for yoghurt, puddings, ice cream and flavoured milk." },
      { name: "Bakery", text: "DMG, GMS, SSL, DATEM and cake gels for softer crumb, volume and shelf life." },
      { name: "Confectionery", text: "Pectin, agar, PGPR and polyols for jellies, gummies and chocolate." },
      { name: "Sauces and dressings", text: "Xanthan, guar and modified cellulose for viscosity and stability." },
      { name: "Pharma and nutraceuticals", text: "Sorbitol and IP/BP/USP sugars for syrups, tablets and supplements." },
    ],
    points: COMMON_POINTS,
    faqs: [
      {
        q: "Which hydrocolloids do you supply?",
        a: "Carrageenan, gellan, acacia, locust bean gum, guar, agar, pectin, CMC, xanthan and cellulose ethers, in grades for water jelly, dairy, confectionery, bakery, savoury and beverage applications.",
      },
      {
        q: "Do you supply pharma-grade materials?",
        a: "Some sugars, sweeteners and polyols are offered in IP, BP or USP grades. Each grade's page shows its grade.",
      },
      ...COMMON_FAQS,
    ],
  }),
];

export const getLanding = (slug: string | undefined) => LANDINGS.find((l) => l.slug === slug);
