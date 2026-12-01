/**
 * Sector landing pages (Food Ingredients, Industrial & Food Chemicals, Specialty Materials),
 * plus the combined list of every landing page.
 * Built only from the real catalogue (grades, groups, uses), so they stay in sync with it.
 * Relative imports only: seoPages.ts (and so vite.config.ts) loads this file.
 */
import { ALL_ITEMS } from "./products";
import { COMMON_FAQS, COMMON_POINTS, fam, section, type Landing } from "./landingKit";
import { INDUSTRIES } from "./industries";
import { SITE, onCmsUpdate, type LandingOverride } from "./cms";
import { LOCATIONS } from "./locations";
import { INGREDIENTS } from "./ingredients";

export type { Landing, LandingSection, LandingKind } from "./landingKit";

const make = (l: Omit<Landing, "kind">): Landing => ({ kind: "sector", ...l });

export const SECTORS: Landing[] = [
  make({
    slug: "food-ingredients",
    name: "Food Ingredients",
    eyebrow: "Sector · Food ingredients",
    h1: "Food ingredients supplier and wholesaler in India",
    lead: "Dairy and plant proteins, cocoa, starches, sweeteners, flavours, bakery ingredients and fats for food manufacturers, from one Delhi-based B2B supplier.",
    title: "Food Ingredients Supplier & Wholesaler in India | Manvanta Essentials",
    description:
      "Wholesale food ingredients for manufacturers across India: milk powders, whey and plant proteins, cocoa, starch, sweeteners, flavours and bakery ingredients.",
    keywords:
      "food ingredients supplier India, food ingredients supplier Delhi, food raw material supplier, food ingredients wholesaler, food ingredient wholesaler India, food ingredients wholesaler Delhi, food ingredient dealer, food ingredients distributor, bulk food ingredients supplier, wholesale food ingredients, B2B food ingredients, food processing ingredients supplier, food additives supplier India, food grade ingredients, dairy ingredients supplier, milk powder supplier, whey protein supplier India, cocoa powder supplier, starch supplier India, sweeteners supplier India, Manvanta Essentials",
    intro: [
      "Manvanta Essentials supplies food-grade ingredients to bakeries, dairies, beverage, confectionery, snack and nutrition manufacturers across India. Every grade in our catalogue shows its country of origin and typical applications, and detailed specifications are available on request.",
      "As a food raw material supplier, wholesaler and distributor for businesses, we handle bulk and regular orders as well as single grades for a trial. Send us your requirement and we will come back with a written quotation and the documents your quality team needs.",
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
      {
        q: "Are you a food ingredient wholesaler or a manufacturer?",
        a: "Manvanta Essentials is a B2B food ingredient supplier and wholesaler, not a manufacturer. We source each grade from producers in India and abroad, show its country of origin, and supply it in bulk or regular lots.",
      },
      ...COMMON_FAQS,
    ],
  }),
  make({
    slug: "industrial-chemicals",
    name: "Industrial & Food Chemicals",
    eyebrow: "Sector · Industrial & food chemicals",
    h1: "Industrial and food chemicals supplier and dealer in India",
    lead: "Food acids, preservatives, antioxidants, phosphates, minerals, processing aids and leavening chemicals for food, pharma and manufacturing businesses.",
    title: "Chemical Dealer & Food Chemicals Supplier India | Manvanta Essentials",
    description:
      "Food-grade chemicals for manufacturers across India: citric and lactic acid, preservatives, phosphates, glycerine, propylene glycol and leavening agents.",
    keywords:
      "industrial chemicals supplier India, food chemicals supplier India, food grade chemicals, chemical supplier Delhi, chemical dealer India, chemical dealers in Delhi, food chemical dealer, chemical wholesaler India, chemical wholesaler Delhi, chemical distributor India, chemical trader India, chemical traders in Delhi, chemical trading company Delhi, reliable chemical supplier, reliable chemical suppliers India, trusted chemical supplier, chemical supplier near me, chemical brand India, bulk chemical supplier, specialty chemical supplier, industrial raw material supplier, food processing chemicals supplier, citric acid supplier, lactic acid supplier, sodium benzoate supplier, potassium sorbate supplier, calcium propionate supplier, STPP supplier, glycerine supplier, propylene glycol supplier, sodium bicarbonate supplier, Manvanta Essentials",
    intro: [
      "Alongside food ingredients, Manvanta Essentials supplies the chemicals that food, pharma and processing plants use every day: acids for flavour and pH control, preservatives and antioxidants for shelf life, phosphates and minerals, processing aids and leavening agents.",
      "From our base in Delhi we work as a chemical dealer and distributor for food and pharma plants, in bulk or regular lots. The grades listed are food grade. Tell us your application and quantity and we will confirm a suitable grade, share its specification and send a quotation.",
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
      {
        q: "Are you a chemical dealer or a manufacturer?",
        a: "Manvanta Essentials is a chemical dealer, wholesaler and supplier based in Delhi, not a manufacturer. We source food-grade chemicals from producers in India and abroad, show the country of origin for each grade, and supply in bulk or regular lots across India.",
      },
      {
        q: "What makes Manvanta Essentials a reliable chemical supplier?",
        a: "Every grade shows its country of origin, specifications and certificates of analysis are shared on request, prices are given by written quotation, usually within 24 hours, and one contact handles quotations, documents and regular supply. Our buyer guide 'How to choose a reliable chemical supplier' lists what to check with any supplier.",
      },
      {
        q: "Do you work as a chemical trader for small and regular orders?",
        a: "Yes. As a chemical trader and dealer we supply bulk orders and regular smaller lots, so businesses can buy several food-grade chemicals from one supplier. Tell us the grades and quantities and we will quote.",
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

export { INDUSTRIES, LOCATIONS, INGREDIENTS };

/** Every landing page: sectors, industries, locations and ingredients. */
export const LANDINGS: Landing[] = [...SECTORS, ...INDUSTRIES, ...LOCATIONS, ...INGREDIENTS];

export const getLanding = (slug: string | undefined) => LANDINGS.find((l) => l.slug === slug);

/** Sector hubs (/food-ingredients, /industrial-chemicals...) that list these grades, most overlap first. */
export const sectorsForItems = (ids: Iterable<string>): Landing[] => {
  const want = new Set(ids);
  return SECTORS.map((s) => ({ s, n: new Set(s.sections.flatMap((x) => x.items.map((i) => i.id).filter((id) => want.has(id)))).size }))
    .filter((x) => x.n > 0)
    .sort((a, b) => b.n - a.n)
    .map((x) => x.s);
};

/* Text edited in the admin (headline, intro, FAQs) replaces the written defaults. */
type Editable = Pick<Landing, "eyebrow" | "h1" | "lead" | "intro" | "faqs">;
const DEFAULTS = new Map<string, Editable>(
  LANDINGS.map((l) => [l.slug, { eyebrow: l.eyebrow, h1: l.h1, lead: l.lead, intro: [...l.intro], faqs: [...l.faqs] }]),
);

/** The written defaults for a landing page, before admin edits (shown in the admin). */
export const landingDefaults = (slug: string) => DEFAULTS.get(slug);

function applyOverrides() {
  for (const l of LANDINGS) {
    const base = DEFAULTS.get(l.slug)!;
    const o: LandingOverride = SITE.landings[`/${l.slug}`] ?? {};
    l.eyebrow = o.eyebrow || base.eyebrow;
    l.h1 = o.h1 || base.h1;
    l.lead = o.lead || base.lead;
    l.intro = o.intro?.length ? o.intro : base.intro;
    l.faqs = o.faqs?.length ? o.faqs : base.faqs;
  }
}
applyOverrides();
onCmsUpdate(applyOverrides);
