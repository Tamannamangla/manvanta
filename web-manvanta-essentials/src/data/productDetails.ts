import type { Category, Item } from "./products";
import { PROTEINS_SWEETENERS } from "./details/proteinsSweeteners";
import { STARCH_FLAVOURS } from "./details/starchFlavours";
import { GUMS } from "./details/gums";
import { NEW_GROUPS, NEW_RANGE } from "./details/newRange";
import { FLIP_CATEGORIES, FLIP_GROUPS, FLIP_RANGE } from "./details/flipbookRange";

export interface SpecTable {
  title?: string;
  rows: [label: string, value: string][];
}

export interface ProductDetail {
  /** One or more short paragraphs */
  overview: string[];
  /** Functional benefits in finished products */
  benefits?: string[];
  /** Where it is typically used */
  applications?: string[];
  /** Grades or forms available */
  grades?: string[];
  /** Typical values. Final values always follow the supplier's spec sheet. */
  specs?: SpecTable[];
}

/* ------------------------------------------------------------------ */
/* Shared texts, reused by several grades                              */
/* ------------------------------------------------------------------ */

const WPC: ProductDetail = {
  overview: [
    "Whey protein concentrate is made from the whey released during cheese making from cow's milk. It carries the four main whey protein fractions (beta-lactoglobulin, alpha-lactalbumin, serum albumin and immunoglobulins), giving it one of the highest biological values of any food protein.",
    "Regular WPC is the standard form: less processed, slower to disperse and often preferred for baking and food processing. Instant WPC is agglomerated with lecithin so it disperses quickly in liquids, ideal for beverages and shakes.",
  ],
  benefits: [
    "Rich in essential amino acids",
    "Low in lactose and fat",
    "Forms adhesive gels at low temperatures",
    "Acts as an egg replacer and protein fortifier in bakery",
    "Hydrates quickly for good mouthfeel in beverages",
    "Prevents settling of particles and whey-off",
    "Improves emulsion stability and creaminess",
  ],
  applications: ["Bakery", "Beverages & shakes", "Dairy desserts", "Nutrition products", "Confectionery"],
};

const CARRAGEENAN: ProductDetail = {
  overview: [
    "Carrageenan is a hydrocolloid extracted with water or aqueous alkali from red seaweeds. It exists in three major forms, kappa, iota and lambda, which differ in their sulfate content and give anything from firm, brittle gels to soft, elastic gels and pure thickening.",
    "Each grade is a ready-made blend designed for one application, so it works at the right dose without further formulation.",
  ],
  benefits: [
    "Ice cream: fine ice crystals, melt resistance and a smooth, creamy mouthfeel",
    "Dessert jelly: elastic, thermoreversible gels with quick setting",
    "Beverages: body and mouthfeel, suspends particles and prevents whey-off",
    "Sauces & dressings: thickens, controls flow, suspends herbs and spices",
    "Cheese: better sliceability, structure and minimal syneresis",
    "Confectionery: structure, stability and even fruit distribution",
  ],
  specs: [
    {
      rows: [
        ["Source", "Red seaweed (Rhodophyceae)"],
        ["Types", "Kappa, iota, lambda"],
        ["pH (1.5% solution)", "6 – 11"],
        ["Packing", "25 kg bags"],
      ],
    },
  ],
};

const PECTIN: ProductDetail = {
  overview: [
    "Pectin is a naturally occurring polysaccharide found in the cell walls of fruits, especially citrus and apples. It is used as a gelling agent, thickener and stabiliser.",
    "Pectins are classified by their degree of methylation (DM). Above 50% they are high methoxyl (HM) pectins, which set in high-sugar, acidic systems such as jams and jellies. Below 50% they are low methoxyl (LM) pectins, which gel with calcium and suit low-sugar products, glazes and crushes.",
  ],
  benefits: [
    "Gelling, thickening and stabilising",
    "Supports sugar reduction (LM grades)",
    "Improves texture and flavour release",
    "Dissolves well without lumping",
    "Can replace several other ingredients at a lower cost",
    "A source of soluble dietary fibre",
  ],
  applications: ["Jams & fruit jelly", "Juices & acidified milk drinks", "Bakery glazes & fillings", "Fruit crushes"],
};

const ALKALIZED_COCOA: ProductDetail = {
  overview: [
    "Alkalized (Dutch-processed) cocoa powder is treated with an alkali to neutralise its natural acidity. This gives a darker colour, a milder, smoother chocolate flavour and better dispersion in liquids.",
    "The degree of alkalization sets the shade, from brown and reddish brown to dark brown and black, so you can match the colour your product needs.",
  ],
  benefits: [
    "Deep, consistent colour",
    "Mild, rounded chocolate flavour",
    "Disperses easily in milk and beverages",
  ],
  applications: ["Bakery & biscuits", "Chocolate drinks", "Ice cream & dairy desserts", "Confectionery & coatings", "Spreads"],
  specs: [
    {
      rows: [
        ["Fat content", "10 – 12% or 20 – 22%"],
        ["Moisture", "4.5% max"],
        ["Process", "Alkalized (Dutch-processed)"],
      ],
    },
  ],
};

const XANTHAN_BASE =
  "Xanthan gum is a polysaccharide produced by fermentation. Small amounts give high viscosity that stays stable across temperature, pH and salt, with strong shear-thinning, so products pour and pump easily but hold their body at rest.";

const GELLAN_BASE =
  "Gellan gum is a fermentation-derived gelling agent that works at very low concentrations. High acyl grades form soft, elastic gels and fluid gels for suspension; low acyl grades form firm, brittle, clear gels.";

/* ------------------------------------------------------------------ */
/* Product-specific details                                            */
/* ------------------------------------------------------------------ */

type Key = string; // `${category slug}::${item name}`

const BY_NAME: Record<Key, ProductDetail> = {
  ...PROTEINS_SWEETENERS,
  ...STARCH_FLAVOURS,
  ...GUMS,
  ...NEW_RANGE,
  ...FLIP_RANGE,
  "dairy-ingredients::Acid Casein": {
    overview: [
      "Acid casein is the main protein of milk, precipitated from skimmed milk with acid, then washed and dried. It is a high-protein, low-fat ingredient valued for its binding, emulsifying and water-holding properties.",
    ],
    benefits: ["Very high protein content", "Good emulsifying and binding", "Low fat", "Base for caseinates and processed cheese"],
    applications: ["Processed & analogue cheese", "Dairy products", "Spreads", "Nutrition products"],
    specs: [
      {
        rows: [
          ["Protein (dry basis)", "90% min"],
          ["Moisture", "12% max"],
          ["Fat", "2% max"],
        ],
      },
    ],
  },
  "dairy-ingredients::Lactomin 80-S HG (WPC 80%)": {
    overview: [
      "Lactomin 80-S HG is a high-gelling whey protein concentrate with 80% protein. It forms firm heat-set gels and holds water well, which makes it a strong texturiser and protein booster.",
      WPC.overview[0],
    ],
    benefits: ["High gel strength after heating", "Improves texture and yield", "Protein fortification", "Low in lactose and fat"],
    applications: ["Dairy desserts & yoghurt", "Bakery", "Beverages", "Spreads"],
    specs: [
      {
        rows: [
          ["Protein (dry basis)", "80% min"],
          ["Fat", "7% max"],
          ["Ash", "4% max"],
          ["Moisture", "5% max"],
        ],
      },
    ],
  },
  "dairy-ingredients::Lactobake 80 (WPC 80%)": {
    overview: [
      "Lactobake 80 is a whey protein concentrate with 80% protein developed for bakery. It is used to replace part or all of the egg in cakes, muffins and sponge goods while keeping volume and a soft crumb.",
    ],
    benefits: ["Egg replacement in bakery", "Good aeration and volume", "Stable, soft crumb", "Reduces recipe cost"],
    applications: ["Cakes & muffins", "Sponge goods", "Fillings & spreads"],
    specs: [
      {
        rows: [
          ["Protein (dry basis)", "80% min"],
          ["Fat", "7% max"],
          ["Ash", "4% max"],
          ["Moisture", "5% max"],
        ],
      },
    ],
  },
  "dairy-ingredients::Sweet Whey Powder": {
    overview: [
      "Sweet whey powder is spray-dried from the fresh, sweet whey released when cheese is made with rennet. It brings dairy flavour, lactose and milk solids at a lower cost than milk powder.",
    ],
    benefits: ["Adds dairy flavour and browning", "Partial replacement for milk powder", "Improves crust colour in bakery", "Good flowability"],
    applications: ["Bakery & biscuits", "Confectionery", "Dairy products", "Savoury seasonings", "Spreads"],
    specs: [
      {
        rows: [
          ["Protein", "11% min"],
          ["Lactose", "61 – 80%"],
          ["pH", "6.0 – 6.8"],
          ["Shelf life", "1 year"],
        ],
      },
    ],
  },
  "dairy-ingredients::WPC 34 / 35%": {
    ...WPC,
    grades: ["WPC 34% (USA)", "WPC 35% (Argentina)"],
    specs: [
      {
        title: "WPC 34 – 35%",
        rows: [
          ["Protein", "34 – 35% min"],
          ["pH", "6.2 – 6.8"],
          ["Fat", "6%"],
        ],
      },
    ],
  },
  "dairy-ingredients::WPC 80%": {
    ...WPC,
    grades: ["WPC 80% Regular", "WPC 80% Instant"],
    specs: [
      {
        title: "WPC 80% Instant",
        rows: [
          ["Protein", "> 80%"],
          ["pH", "6.0 – 6.6"],
          ["Fat", "8%"],
        ],
      },
      {
        title: "WPC 80% Regular",
        rows: [
          ["Protein", "> 80%"],
          ["pH", "6.0 – 7.0"],
          ["Fat", "7.5%"],
        ],
      },
    ],
  },
  "dairy-ingredients::WPI 90% Instant": {
    overview: [
      "Whey protein isolate is the most refined form of whey protein, with over 90% protein and very little lactose or fat. The instantised grade disperses quickly in water or milk with minimal stirring.",
    ],
    benefits: ["Over 90% protein", "Very low lactose and fat", "Instant dispersion", "Clean, neutral dairy taste"],
    applications: ["Protein beverages & shakes", "Nutrition bars", "Bakery", "Dairy products"],
    specs: [
      {
        rows: [
          ["Protein", "> 91%"],
          ["Lactose", "≤ 2%"],
          ["Fat", "≤ 2%"],
          ["Moisture", "≤ 6%"],
          ["Ash", "≤ 3.5%"],
          ["pH", "6.0 – 6.5"],
        ],
      },
    ],
  },

  "plant-proteins::Isolated Soy Protein": {
    overview: [
      "Isolated soy protein is a highly refined plant protein made from non-GMO soybeans, with about 90% protein. It offers good emulsifying, gelling and water-binding properties for plant-based and high-protein foods.",
      "Dispersible (D), gelling (G) and instant grades are available, imported from China and made in India.",
    ],
    grades: ["GS5100D", "GS5100L", "GS5200D", "GS5300A", "90D (dispersible)", "90G (gelling)", "Instant (India)"],
    benefits: ["About 90% protein", "Non-GMO soybeans", "Good emulsifying and gelling", "Binds water and fat"],
    applications: ["Plant-based dairy alternatives", "Protein beverages", "Bakery", "Meat alternatives"],
    specs: [
      {
        rows: [
          ["Protein (dry basis)", "≈ 90%"],
          ["Moisture", "< 7%"],
        ],
      },
    ],
  },

  "cocoa-powder::Natural Light Brown": {
    overview: [
      "Natural cocoa powder is made by pressing roasted cocoa beans to remove most of the cocoa butter and grinding the cake, with no alkali treatment. It keeps the natural acidity and a bright, fruity chocolate flavour, with a light brown colour.",
      "Supplied from Turkey and the USA, and as the EN 10 natural grade from Malaysia and Indonesia.",
    ],
    grades: ["Natural light brown (Turkey)", "Natural cocoa powder (USA)", "EN 10 natural (Malaysia, Indonesia)"],
    benefits: ["Intense, fruity chocolate flavour", "Natural light brown colour", "Reacts with baking soda for leavening"],
    applications: ["Bakery & biscuits", "Beverages", "Confectionery", "Dairy", "Spreads"],
    specs: [
      {
        rows: [
          ["pH", "5.2 – 6.0"],
          ["Fat content", "10 – 12%"],
          ["Moisture", "4.5% max"],
        ],
      },
    ],
  },

  "gums::Gellan Gum (Low / High Acyl)": {
    overview: [
      GELLAN_BASE,
      "High acyl grades build a smooth fluid gel at just 0.02 – 0.05% that keeps cocoa, pulp or particles in suspension; a dairy-tailored high acyl grade is also available. Low acyl grades suit clear jellies and confectionery.",
    ],
    grades: ["High acyl", "High acyl, dairy grade", "Low acyl"],
    benefits: [
      "Works at very low doses",
      "Excellent suspension of particles",
      "Clear, firm gels (low acyl)",
      "Soft, elastic gels with little syneresis (high acyl)",
      "HTST and UHT processible",
    ],
    applications: ["Plant-based & dairy drinks", "Fruit drinks with pulp", "Jellies & desserts", "Icings & frostings", "Confectionery"],
    specs: [
      {
        title: "High acyl",
        rows: [
          ["Gel strength", "650 g/cm² min"],
          ["pH", "4.5 – 7.0"],
          ["Shelf life", "24 months"],
        ],
      },
      {
        title: "Low acyl",
        rows: [
          ["Gel strength", "850 g/cm² min"],
          ["pH", "5.0 – 8.0"],
          ["Shelf life", "24 months"],
        ],
      },
    ],
  },
  "gums::Gum Acacia / Arabic Gum": {
    overview: [
      "Gum acacia (gum arabic) is a natural exudate from acacia trees. It is an excellent emulsifier and film former with very low viscosity, used for beverage emulsions, flavour encapsulation and confectionery coatings.",
      "We offer instant (agglomerated) grades that dissolve quickly without lumps, and spray-dried grades for encapsulation.",
    ],
    grades: ["instantGUM™ (agglomerated)", "SPRAYGUM™ (spray-dried)"],
    benefits: ["Natural emulsifier and stabiliser", "Low viscosity at high doses", "Encapsulates flavours and colours", "Soluble fibre source", "Film forming for coatings and glazes"],
    applications: ["Beverage emulsions", "Flavour encapsulation", "Confectionery & panning", "Bakery glazes"],
    specs: [
      {
        title: "instantGUM™",
        rows: [
          ["pH", "4.1 – 4.8"],
          ["Viscosity", "60 – 130 mPa·s"],
        ],
      },
      {
        title: "SPRAYGUM™",
        rows: [["pH", "4.1 – 5.0"]],
      },
    ],
  },
  "gums::Xanthan Gum 80 & 200 mesh": {
    overview: [XANTHAN_BASE, "Available in 80 and 200 mesh grades, including food-grade and transparent versions."],
    grades: ["PM200", "F80", "FT (transparent)"],
    benefits: ["High viscosity at low dose", "Stable to heat, acid and salt", "Suspends particles and stabilises emulsions", "Freeze-thaw stable"],
    applications: ["Sauces & dressings", "Beverages", "Bakery & gluten-free", "Dairy"],
    specs: [
      {
        rows: [
          ["Viscosity (1% KCl)", "1200 – 1600 cps"],
          ["Transparency (FT)", "85% min"],
          ["Shelf life", "24 months"],
        ],
      },
    ],
  },
  "gums::Xanthan Gum Transparent": {
    overview: [XANTHAN_BASE, "Transparent xanthan gives a clear solution, ideal for clear beverages, syrups and glossy sauces."],
    benefits: ["Clear, transparent solutions", "High viscosity at low dose", "Stable to heat, acid and salt", "Suspends particles"],
    applications: ["Clear beverages & syrups", "Sauces & dressings", "Bakery", "Dairy"],
    specs: [
      {
        rows: [
          ["Transmittance", "90% min"],
          ["Viscosity", "1300 – 1700 mPa·s"],
          ["pH", "6.0 – 8.0"],
        ],
      },
    ],
  },

  "sweeteners::Fructose": {
    overview: [
      "Crystalline fructose is the natural sugar found in fruit, refined to over 99.5% purity. It is about 17% sweeter than sucrose, so less is needed, and it enhances fruit flavours.",
    ],
    benefits: ["Sweeter than sucrose (117 vs 100)", "Low glycaemic index (about 15)", "Enhances fruit flavours", "Dissolves quickly"],
    applications: ["Beverages", "Bakery", "Dairy", "Spreads & fruit preparations"],
    specs: [
      {
        rows: [
          ["Fructose", "> 99.5%"],
          ["Relative sweetness", "117 (sucrose = 100)"],
          ["pH", "5 – 7"],
        ],
      },
    ],
  },
  "sweeteners::Sucralose": {
    overview: [
      "Sucralose is a high-potency sweetener made from sucrose and about 600 times sweeter, with zero calories. Its sugar-like taste holds through baking, pasteurisation, a wide pH range and a long shelf life.",
      "Food-grade micronised sucralose comes from the USA; a USP 36 grade from China also serves pharma and nutraceutical products such as syrups, chewables and sachets.",
    ],
    grades: ["Micronised, food grade (USA)", "USP 36 (China)"],
    benefits: [
      "About 600× the sweetness of sugar",
      "Zero calorie",
      "Heat stable for baking and pasteurisation",
      "Sweetness without changing flavour or texture",
      "Stable over a long shelf life",
    ],
    applications: ["Beverages", "Dairy", "Bakery", "Spreads", "Syrups & chewable tablets"],
    specs: [
      {
        rows: [
          ["Assay", "98 – 102%"],
          ["Water", "≤ 2%"],
          ["Form", "Micronized powder"],
        ],
      },
    ],
  },

  "polyols::Erythritol": {
    overview: [
      "Erythritol is a sugar alcohol made by fermentation and found naturally in some fruits and fermented foods. It has about 70% of the sweetness of sugar with practically zero calories, so it is widely used in sugar-free products.",
    ],
    benefits: ["Practically zero calories", "Clean, sugar-like sweetness", "Bakes like sugar in many recipes", "Low glycaemic index"],
    applications: ["Bakery", "Beverages", "Confectionery", "Dairy", "Spreads"],
    specs: [{ rows: [["Assay", "99.5 – 100.5%"]] }],
  },
  "polyols::Maltitol": {
    overview: [
      "Maltitol is a sugar alcohol made from starch. It delivers 75 – 90% of the sweetness of sucrose with about half the calories, and its taste and texture are very close to sugar, which makes it ideal for sugar-free chocolate and candy.",
    ],
    grades: ["C", "C300", "CM50", "C60"],
    benefits: ["Close to sugar in taste and texture", "About half the calories of sugar", "Does not brown or crystallise easily", "Suitable for sugar-free chocolate"],
    applications: ["Sugar-free chocolate", "Hard & chewy candy", "Beverages"],
    specs: [{ rows: [["Assay", "98% min"]] }],
  },
  "polyols::Xylitol": {
    overview: [
      "Xylitol is a sugar alcohol found in small amounts in many fruits and vegetables. It matches the sweetness of sugar, has a pleasant cooling effect and is a favourite for chewing gum, mints and reduced-sugar products.",
    ],
    benefits: ["Sweetness similar to sugar", "Cooling effect in mints and gum", "Fewer calories than sugar", "Does not count as net carbs"],
    applications: ["Chewing gum & mints", "Bakery", "Beverages", "Savoury", "Spreads"],
    specs: [
      {
        rows: [
          ["Assay", "98.5 – 101%"],
          ["pH", "5 – 7"],
        ],
      },
    ],
  },

  "fatty-esters::MCT Oil": {
    overview: [
      "MCT oil is made of medium-chain triglycerides, typically from coconut or palm kernel oil. Its shorter carbon chains make it a light, neutral-tasting oil that is digested and absorbed quickly.",
    ],
    benefits: ["Neutral taste and odour", "Light, low-viscosity oil", "Quickly absorbed energy source", "Good oxidative stability", "Carrier for flavours and colours"],
    applications: ["Nutrition & keto products", "Confectionery release & glazing", "Flavour carrier", "Spreads"],
    specs: [{ rows: [["Saponification value", "330 – 360 mg KOH/g"]] }],
  },

};


/* Details for a whole sub-family, used when a grade has no specific entry */
const BY_GROUP: Record<Key, ProductDetail> = {
  ...NEW_GROUPS,
  ...FLIP_GROUPS,
  "dairy-ingredients::Whey Protein Concentrate": WPC,
  "dairy-ingredients::Whey Protein Hydrolysate": {
    overview: [
      "Whey protein hydrolysate (WPH) is whey protein that has been partly broken down by enzymes into smaller peptides. It disperses and dissolves easily, for specialised nutrition products and clear protein drinks.",
    ],
    benefits: ["High protein content", "Dissolves easily in water", "Low viscosity in drinks"],
    applications: ["Sports & nutrition drinks", "Protein powders", "Dairy products"],
  },
  "gums::Carrageenan": CARRAGEENAN,
  "gums::Pectin": PECTIN,
  "gums::Xanthan Gum": {
    overview: [XANTHAN_BASE],
    benefits: ["High viscosity at low dose", "Stable to heat, acid and salt", "Suspends particles and stabilises emulsions", "Freeze-thaw stable"],
    applications: ["Sauces & dressings", "Beverages", "Bakery & gluten-free", "Dairy"],
  },
  "gums::Sodium CMC": {
    overview: [
      "Sodium carboxymethyl cellulose (CMC) is a cellulose-based thickener and stabiliser. It dissolves in hot or cold water and is available across a wide viscosity range, from 500 to 50,000 cps, to match each recipe.",
    ],
    benefits: ["Thickens hot and cold", "Controls water and ice crystals", "Stabilises protein drinks", "Improves softness and shelf life in bakery"],
    applications: ["Beverages & juices", "Ice cream", "Bakery", "Sauces", "Confectionery"],
  },
  "cocoa-powder::Alkalized": ALKALIZED_COCOA,
  "starch::Modified Starch": {
    overview: [
      "These modified food starches are engineered for specific processing needs: instant thickening without cooking, firm gels for confectionery, film forming for coatings, or stability through freezing, heating and acid.",
    ],
    benefits: ["Consistent texture batch after batch", "Process tolerance (heat, shear, acid)", "Freeze-thaw stability", "Targeted functionality per grade"],
    applications: ["Bakery fillings", "Dairy desserts", "Sauces & soups", "Confectionery", "Coatings"],
  },
  "starch::Wheat": {
    overview: [
      "Wheat starches and functional systems from Germany give clean-label texture in bakery, fillings, sauces and dressings, including egg and emulsifier replacement.",
    ],
    benefits: ["Clean-label texture", "Egg and emulsifier replacement options", "Smooth, stable sauces and fillings"],
    applications: ["Cakes & sponge goods", "Fillings", "Sauces & dressings", "Vegan mayonnaise"],
  },
  "starch::Resistant Starch": {
    overview: [
      "Fybrin RS is a resistant starch that adds dietary fibre with little effect on taste or texture, so you can raise the fibre content of everyday products.",
    ],
    benefits: ["Adds dietary fibre", "Neutral taste and colour", "Minimal impact on texture"],
    applications: ["Bakery", "Beverages", "Dairy"],
  },
  "starch::Unmodified": {
    overview: [
      "Pure Dent speciality corn starches are unmodified, label-friendly starches for thickening, binding and dusting in bakery and dairy products.",
    ],
    benefits: ["Label-friendly", "Thickening and binding", "Neutral taste"],
    applications: ["Bakery", "Dairy"],
  },
  "gums::Acacia & Locust Bean": {
    overview: [
      "Locust bean gum (carob bean gum) is a natural galactomannan from carob seeds. It thickens and, together with carrageenan or xanthan, builds elastic gels; in ice cream it controls ice crystals and melt.",
    ],
    benefits: ["Smooth, creamy texture", "Controls ice crystals in ice cream", "Synergy with carrageenan and xanthan"],
    applications: ["Ice cream", "Dairy desserts", "Cream cheese"],
  },
};

const BY_CATEGORY: Record<string, ProductDetail> = {
  ...FLIP_CATEGORIES,
  flavours: {
    overview: [
      "Flavour systems, available as liquids, oil-soluble flavours and powders, including encapsulated forms that survive baking, extrusion and long storage.",
      "Speak to us about the flavour profile, dosage and process conditions, and we will match the right flavour and arrange samples.",
    ],
    applications: ["Bakery", "Beverages", "Confectionery", "Dairy", "Savoury", "Spreads"],
  },
};

/** Look up the details for one catalogue grade, most specific first. */
export function getProductDetail(item: Item, category: Category): ProductDetail | undefined {
  return (
    BY_NAME[`${category.slug}::${item.name}`] ??
    (item.group ? BY_GROUP[`${category.slug}::${item.group}`] : undefined) ??
    BY_CATEGORY[category.slug]
  );
}
