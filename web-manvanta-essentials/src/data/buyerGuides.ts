/**
 * Buyer guides (/guides/<slug>): question-led comparison pages that answer what purchase and
 * R&D teams search for ("sodium benzoate vs potassium sorbate", "IP vs BP vs USP"). Each guide
 * opens with a short direct answer, then a comparison table, detail and FAQs, and links the real
 * catalogue grades. Facts are kept to well-established, general knowledge: no dosages or limits.
 * Relative imports only: seoPages.ts (and so vite.config.ts) loads this file.
 */
import { ALL_ITEMS } from "./products";
import type { CatItem } from "./landingKit";

export const GUIDES_UPDATED = "2026-11-14";
export const GUIDES_AUTHOR = "Manthan Mangla";

export interface BuyerGuide {
  slug: string;
  /** Short label for links and breadcrumbs. */
  name: string;
  topic: string;
  /** The question the page answers (H1). */
  h1: string;
  lead: string;
  title: string;
  description: string;
  keywords: string;
  /** Direct 40-60 word answer shown first: what search engines and AI assistants quote. */
  answer: string;
  table: { caption: string; head: string[]; rows: string[][] };
  sections: { title: string; paras: string[] }[];
  /** Catalogue grades to link: [family slug, name pattern]. Missing matches are simply skipped. */
  grades: [string, RegExp][];
  faqs: { q: string; a: string }[];
  related: string[];
}

const DOCS_FAQ = {
  q: "Can Manvanta Essentials share specifications before I order?",
  a: "Yes. Specifications, certificates of analysis and other technical documents are shared on request for every grade we supply. Prices are given by written quotation, usually within 24 hours.",
};

export const BUYER_GUIDES: BuyerGuide[] = [
  {
    slug: "sodium-benzoate-vs-potassium-sorbate",
    name: "Sodium benzoate vs potassium sorbate",
    topic: "Preservatives",
    h1: "Sodium benzoate vs potassium sorbate: which preservative should you use?",
    lead: "The two most common food preservatives in India, compared by pH, target microbes and typical products.",
    title: "Sodium Benzoate vs Potassium Sorbate | Food Preservative Guide",
    description:
      "Sodium benzoate (INS 211) vs potassium sorbate (INS 202): how they differ by pH, mould and yeast control and typical foods, with grades supplied across India.",
    keywords:
      "sodium benzoate vs potassium sorbate, difference between sodium benzoate and potassium sorbate, INS 211, INS 202, food preservative for beverages, preservative for sauces, preservative for jam, sodium benzoate supplier India, potassium sorbate supplier India, food preservatives supplier Delhi",
    answer:
      "Sodium benzoate (INS 211) works best in strongly acidic foods such as soft drinks, squashes, pickles and sauces. Potassium sorbate (INS 202) stays effective at a higher, less acidic pH and is mainly used against moulds and yeasts in cheese, bakery fillings, jams and beverages. Many products use both together.",
    table: {
      caption: "Sodium benzoate and potassium sorbate compared",
      head: ["", "Sodium benzoate", "Potassium sorbate"],
      rows: [
        ["INS number", "211", "202"],
        ["Active form", "Benzoic acid", "Sorbic acid"],
        ["Works best in", "Strongly acidic foods", "Acidic to mildly acidic foods"],
        ["Main targets", "Yeasts, moulds and some bacteria", "Moulds and yeasts"],
        ["Typical products", "Soft drinks, squashes, pickles, ketchup, sauces", "Cheese, jams, bakery fillings, cakes, beverages"],
        ["Solubility", "Highly soluble in water", "Highly soluble in water"],
      ],
    },
    sections: [
      {
        title: "Why pH decides the choice",
        paras: [
          "Both preservatives work through their undissociated acid form, and the share of that form rises as pH falls. Benzoic acid needs a lower pH than sorbic acid to be effective, which is why sodium benzoate is the usual choice for acidic drinks and sauces while potassium sorbate is preferred where the product is less acidic.",
          "Measure the pH of your finished product first. It narrows the choice faster than any other test.",
        ],
      },
      {
        title: "Using them together",
        paras: [
          "Beverages, squashes and sauces often combine sodium benzoate and potassium sorbate so that yeasts and moulds are both covered. Your R&D team should validate any combination with shelf-life trials.",
          "Yeast-raised bread usually uses calcium propionate instead, because sorbates also act against baker's yeast.",
        ],
      },
      {
        title: "Regulations in India",
        paras: [
          "Permitted foods and maximum levels for each preservative are set by FSSAI under the Food Safety and Standards (Food Products Standards and Food Additives) Regulations. Check the current schedule for your product category before finalising a formulation.",
        ],
      },
    ],
    grades: [
      ["acids-preservatives", /Benzoate|Sorbate|Sorbic|Propionate/],
      ["acids-preservatives", /Citric/],
    ],
    faqs: [
      {
        q: "Is sodium benzoate or potassium sorbate better for soft drinks?",
        a: "Sodium benzoate is the common choice for acidic soft drinks and squashes, often combined with potassium sorbate. Confirm permitted levels for your product under FSSAI rules.",
      },
      {
        q: "Can potassium sorbate be used in bread?",
        a: "It is generally avoided in yeast-raised dough because it also slows baker's yeast. Bread makers usually use calcium propionate; sorbates are used in cakes, fillings and toppings.",
      },
      {
        q: "What are the INS numbers of sodium benzoate and potassium sorbate?",
        a: "Sodium benzoate is INS 211 and potassium sorbate is INS 202.",
      },
      {
        q: "What does INS 211 and INS 202 on a label mean?",
        a: "The product contains both sodium benzoate (INS 211) and potassium sorbate (INS 202). The pair is common in soft drinks, squashes, sauces and jams: benzoate covers the acidic range and sorbate adds protection against moulds and yeasts.",
      },
      DOCS_FAQ,
    ],
    related: ["ip-vs-bp-vs-usp-grade", "how-to-read-a-coa", "baking-soda-vs-baking-powder"],
  },

  {
    slug: "ip-vs-bp-vs-usp-grade",
    name: "IP vs BP vs USP grade",
    topic: "Grades and documents",
    h1: "IP vs BP vs USP grade: what is the difference?",
    lead: "What the three pharmacopoeia grades mean, how they differ from food grade, and which one to ask for.",
    title: "IP vs BP vs USP Grade Explained | Pharma Raw Materials India",
    description:
      "IP vs BP vs USP in one table: Indian, British and US Pharmacopoeia standards, the difference in medicines, and pharma grade vs food grade, explained simply.",
    keywords:
      "IP vs BP vs USP, what is IP grade, what is USP grade, BP grade meaning, pharmacopoeia grade, food grade vs pharma grade, IP grade sugar, USP sucralose, sorbitol IP, pharma raw material supplier India",
    answer:
      "IP, BP and USP are pharmacopoeia grades: the material meets the monograph of the Indian Pharmacopoeia (IP), the British Pharmacopoeia (BP) or the United States Pharmacopeia (USP). They are used for medicines and many nutraceuticals. Food grade meets food regulations instead. Buy the grade your formulation, regulator or customer specifies.",
    table: {
      caption: "Pharmacopoeia and food grades compared",
      head: ["Grade", "Standard", "Published by", "Typically used for"],
      rows: [
        ["IP", "Indian Pharmacopoeia", "Indian Pharmacopoeia Commission", "Medicines made and sold in India"],
        ["BP", "British Pharmacopoeia", "British Pharmacopoeia Commission", "Formulations or customers that specify BP"],
        ["USP", "United States Pharmacopeia", "United States Pharmacopeial Convention", "Formulations or customers that specify USP"],
        ["Food grade", "Food regulations (FSSAI in India)", "Food regulator", "Food and beverage manufacturing"],
      ],
    },
    sections: [
      {
        title: "What a pharmacopoeia grade guarantees",
        paras: [
          "A pharmacopoeia monograph sets identity tests, assay limits and impurity limits for a substance, along with the test methods. A material sold as IP, BP or USP grade should meet every requirement of that monograph, and its certificate of analysis should say which edition it was tested against.",
        ],
      },
      {
        title: "Choosing between IP, BP and USP",
        paras: [
          "Drug makers in India normally work to the Indian Pharmacopoeia. BP or USP is chosen when a product licence, a contract manufacturing customer or a formulation dossier names that standard. Your quality team should confirm the grade before ordering.",
          "Food-grade material is not a substitute for a pharmacopoeia grade in medicines, even when the substance is chemically the same.",
        ],
      },
    ],
    grades: [
      ["sweeteners", /Sucralose|Sugar Sucrose|Castor|Icing|Pulverized/],
      ["polyols", /Sorbitol/],
      ["food-additives", /Dicalcium|Calcium Carbonate|Glycerine|Propylene/],
      ["starch", /Maltodextrin/],
    ],
    faqs: [
      {
        q: "Is USP grade better than IP grade?",
        a: "Neither is simply better. They are different standards. Use the one your product licence, regulator or customer specifies.",
      },
      {
        q: "What is the difference between IP and USP in medicine?",
        a: "IP means the ingredient meets the Indian Pharmacopoeia monograph; USP means it meets the United States Pharmacopeia monograph. Tests and limits can differ between the two books, so the grade written in the product licence or dossier is the one to buy.",
      },
      {
        q: "What is the difference between pharma grade and food grade?",
        a: "Pharma grade (IP, BP or USP) is tested against a pharmacopoeia monograph for use in medicines. Food grade meets food regulations, set by FSSAI in India. The same substance can be sold in both grades; food grade does not replace pharma grade in medicines.",
      },
      {
        q: "Which of your products are available in pharmacopoeia grades?",
        a: "Sugars, sucralose and sorbitol are offered in IP, BP or USP grades as stated on each product page. Grades not marked IP, BP or USP are food grade.",
      },
      {
        q: "Can food-grade ingredients be used in nutraceuticals?",
        a: "Many nutraceuticals regulated as foods in India use food-grade ingredients, but some formulations call for pharmacopoeia grades. Your regulatory team should confirm what applies to your product.",
      },
      DOCS_FAQ,
    ],
    related: ["how-to-read-a-coa", "sorbitol-vs-maltitol-vs-erythritol", "sodium-benzoate-vs-potassium-sorbate"],
  },

  {
    slug: "natural-vs-alkalized-cocoa-powder",
    name: "Natural vs alkalized cocoa powder",
    topic: "Cocoa",
    h1: "Natural vs alkalized cocoa powder: which one do you need?",
    lead: "How natural and alkalized (Dutch-processed) cocoa differ in colour, flavour, pH and use.",
    title: "Natural vs Alkalized Cocoa Powder | Dutch Cocoa Guide India",
    description:
      "Natural vs alkalized (Dutch-processed) cocoa powder compared: colour, flavour, pH, dispersibility and best uses in bakery, beverages, dairy and confectionery.",
    keywords:
      "natural vs alkalized cocoa powder, natural vs dutch processed cocoa, alkalized cocoa powder supplier India, black cocoa powder, dark brown cocoa powder, cocoa powder for bakery, cocoa powder for beverages, cocoa powder wholesale India, cocoa powder supplier Delhi",
    answer:
      "Natural cocoa powder is untreated, lighter brown, more acidic and sharper in flavour. Alkalized (Dutch-processed) cocoa is treated with an alkali, which raises its pH, darkens the colour from brown to near black and gives a milder taste that disperses better in drinks. Choose by the colour, flavour and pH your product needs.",
    table: {
      caption: "Natural and alkalized cocoa powder compared",
      head: ["", "Natural cocoa", "Alkalized cocoa"],
      rows: [
        ["Processing", "No alkali treatment", "Treated with an alkali"],
        ["pH", "Acidic", "Neutral to alkaline"],
        ["Colour", "Light brown", "Brown, reddish brown, dark brown or black"],
        ["Flavour", "Sharper, fruity", "Milder, rounder"],
        ["In liquids", "Disperses less easily", "Disperses more easily"],
        ["Typical uses", "Baking with baking soda, compound coatings", "Beverages, dairy, biscuits, cakes, fillings"],
      ],
    },
    sections: [
      {
        title: "Colour comes from the degree of alkalization",
        paras: [
          "The stronger the alkalization, the darker the powder: from brown through reddish brown and dark brown to black cocoa. Biscuit makers often use dark or black grades for a deep colour, while beverage and dairy makers use brown or dark brown grades that mix well into milk.",
        ],
      },
      {
        title: "pH and leavening",
        paras: [
          "Because natural cocoa is acidic, it reacts with baking soda in a recipe. Alkalized cocoa does not supply that acid, so recipes made with it usually rely on baking powder. Changing from one type to the other can change both rise and colour, so run a trial bake.",
        ],
      },
    ],
    grades: [["cocoa-powder", /./]],
    faqs: [
      {
        q: "Is Dutch-processed cocoa the same as alkalized cocoa?",
        a: "Yes. Dutch-processed is the common name for cocoa powder that has been treated with an alkali.",
      },
      {
        q: "Which cocoa powder is best for chocolate milk?",
        a: "Alkalized cocoa is usually preferred because it disperses better and tastes milder. A stabiliser such as carrageenan helps keep it suspended.",
      },
      {
        q: "What is black cocoa powder?",
        a: "A heavily alkalized cocoa powder with a very dark colour, used mainly for colour in biscuits and cakes.",
      },
      DOCS_FAQ,
    ],
    related: ["xanthan-gum-vs-guar-gum", "carrageenan-kappa-iota-lambda", "baking-soda-vs-baking-powder"],
  },

  {
    slug: "xanthan-gum-vs-guar-gum",
    name: "Xanthan gum vs guar gum",
    topic: "Gums and stabilisers",
    h1: "Xanthan gum vs guar gum: which thickener should you use?",
    lead: "Two of the most used food thickeners, compared by source, stability and the products they suit.",
    title: "Xanthan Gum vs Guar Gum | Food Thickener Comparison India",
    description:
      "Xanthan gum (INS 415) vs guar gum (INS 412): source, acid and heat stability, texture and best uses in sauces, dressings, dairy, ice cream and bakery.",
    keywords:
      "xanthan gum vs guar gum, difference between xanthan and guar gum, INS 415, INS 412, food thickener supplier India, xanthan gum supplier India, guar gum food grade supplier, stabiliser for sauces, stabiliser for ice cream, gums supplier Delhi",
    answer:
      "Xanthan gum (INS 415) is made by fermentation and stays stable across a wide range of acidity, heat and salt, so it suits sauces, dressings and drinks that need suspended particles. Guar gum (INS 412) comes from the guar seed, builds high viscosity in cold water at lower cost, and is widely used in dairy, ice cream and bakery.",
    table: {
      caption: "Xanthan gum and guar gum compared",
      head: ["", "Xanthan gum", "Guar gum"],
      rows: [
        ["INS number", "415", "412"],
        ["Source", "Microbial fermentation", "Guar seed"],
        ["Acid and heat stability", "Very good", "Moderate"],
        ["Suspends particles", "Yes, even at low viscosity", "Less effective"],
        ["Typical products", "Sauces, dressings, ketchup, beverages, gluten-free bakery", "Ice cream, dairy desserts, bakery, sauces"],
      ],
    },
    sections: [
      {
        title: "Texture and stability",
        paras: [
          "Xanthan solutions are strongly shear-thinning: thick at rest, thin when poured or pumped, which keeps herbs and spices suspended in a dressing that still pours. They hold viscosity in acidic products and through heating.",
          "Guar gum hydrates in cold water and gives high viscosity, which is why ice cream and dairy makers use it to control ice crystals and body. It is less stable over long periods in strongly acidic products.",
        ],
      },
      {
        title: "Combining gums",
        paras: [
          "Gums are often blended. Xanthan with locust bean gum forms a gel that neither forms alone, and guar is frequently combined with other stabilisers in ice cream. Trial blends in your own process before scaling up.",
        ],
      },
    ],
    grades: [["gums", /Xanthan|Guar Gum|Locust|CMC/]],
    faqs: [
      {
        q: "Can I replace xanthan gum with guar gum?",
        a: "Sometimes, but not one for one. Guar gives a different texture and is less stable in acidic or heated products, so a replacement needs trials.",
      },
      {
        q: "Which is better for sauces and dressings?",
        a: "Xanthan gum is the usual choice because it suspends particles and stays stable in acidic, salted products.",
      },
      {
        q: "What mesh sizes of xanthan gum do you supply?",
        a: "Xanthan gum is listed in 80 and 200 mesh, plus a transparent grade. Each grade's page shows its origin.",
      },
      DOCS_FAQ,
    ],
    related: ["carrageenan-kappa-iota-lambda", "high-vs-low-methoxyl-pectin", "native-vs-modified-starch"],
  },

  {
    slug: "carrageenan-kappa-iota-lambda",
    name: "Kappa vs iota vs lambda carrageenan",
    topic: "Gums and stabilisers",
    h1: "Kappa, iota and lambda carrageenan: what is the difference?",
    lead: "How the three main types of carrageenan behave, and how to choose a grade for dairy, desserts and confectionery.",
    title: "Kappa vs Iota vs Lambda Carrageenan | Carrageenan Guide India",
    description:
      "Kappa, iota and lambda carrageenan (INS 407) explained: firm, elastic and non-gelling types, and which suits chocolate milk, ice cream, desserts and jellies.",
    keywords:
      "kappa vs iota vs lambda carrageenan, types of carrageenan, carrageenan for chocolate milk, carrageenan for ice cream, carrageenan for jelly, INS 407, carrageenan supplier India, carrageenan powder price India, dairy stabiliser supplier",
    answer:
      "Carrageenan (INS 407) is a seaweed extract with three main types. Kappa forms firm, brittle gels with potassium. Iota forms soft, elastic gels with calcium. Lambda does not gel and only thickens. Food grades are usually blends chosen for one application, such as chocolate milk, ice cream, dessert jelly or cheese.",
    table: {
      caption: "Carrageenan types compared",
      head: ["", "Kappa", "Iota", "Lambda"],
      rows: [
        ["Gel", "Firm and brittle", "Soft and elastic", "Does not gel"],
        ["Gels with", "Potassium ions", "Calcium ions", "Not applicable"],
        ["Typical uses", "Water jelly, dessert gels, processed cheese", "Dairy desserts, creamy gels", "Thickening dairy drinks and sauces"],
      ],
    },
    sections: [
      {
        title: "Why dairy makers use carrageenan",
        paras: [
          "Carrageenan reacts with milk proteins, so very small amounts keep cocoa suspended in chocolate milk and give body to flavoured milk, desserts and ice cream. This is why application-specific blends exist for each dairy product.",
        ],
      },
      {
        title: "Buying by application",
        paras: [
          "Rather than buying a single type, most manufacturers buy a grade designed for their product. Tell us the product and process (for example UHT chocolate milk or ice cream mix) and we suggest the matching grade.",
        ],
      },
    ],
    grades: [["gums", /Carrageenan/]],
    faqs: [
      {
        q: "Which carrageenan is used in chocolate milk?",
        a: "Grades designed for chocolate milk, which hold cocoa particles in suspension. We list specific grades for chocolate milk and for flavoured milk.",
      },
      {
        q: "Is carrageenan vegetarian?",
        a: "Yes. Carrageenan is extracted from red seaweed.",
      },
      {
        q: "What is the INS number of carrageenan?",
        a: "Carrageenan is INS 407.",
      },
      DOCS_FAQ,
    ],
    related: ["xanthan-gum-vs-guar-gum", "high-vs-low-methoxyl-pectin", "natural-vs-alkalized-cocoa-powder"],
  },

  {
    slug: "high-vs-low-methoxyl-pectin",
    name: "High vs low methoxyl pectin",
    topic: "Gums and stabilisers",
    h1: "High methoxyl vs low methoxyl pectin: which one do you need?",
    lead: "How HM and LM pectin set, and which suits jams, jellies, juices, dairy drinks and low-sugar products.",
    title: "High vs Low Methoxyl Pectin | HM & LM Pectin Guide India",
    description:
      "High methoxyl (HM) vs low methoxyl (LM) pectin (INS 440): how each sets, sugar and calcium needs, and uses in jams, jellies, juices, lassi and low-sugar products.",
    keywords:
      "high methoxyl vs low methoxyl pectin, HM pectin vs LM pectin, pectin for jam, pectin for lassi, pectin for low sugar jam, INS 440, pectin supplier India, pectin price India, fruit jelly pectin",
    answer:
      "High methoxyl (HM) pectin sets only with high sugar and an acidic pH, so it is used in classic jams, fruit jellies and acidified dairy drinks such as lassi. Low methoxyl (LM) pectin sets with calcium instead of sugar, so it suits low-sugar jams, fruit crushes, glazes and fillings. Both are INS 440.",
    table: {
      caption: "HM and LM pectin compared",
      head: ["", "High methoxyl (HM)", "Low methoxyl (LM)"],
      rows: [
        ["Sets with", "High sugar and acid", "Calcium"],
        ["Sugar needed", "High", "Low or none"],
        ["Typical uses", "Jams, fruit jellies, juices, lassi and buttermilk", "Low-sugar jams, crushes, cake glazes, fillings"],
        ["INS number", "440", "440"],
      ],
    },
    sections: [
      {
        title: "Setting speed",
        paras: [
          "HM pectins are graded by how quickly they set. Rapid-set grades suit jams that are filled hot into jars, while slow-set grades give clear jellies and leave time for depositing. Buffered grades help control the set in confectionery jellies.",
        ],
      },
      {
        title: "Pectin in dairy drinks",
        paras: [
          "In acidified milk drinks such as lassi and buttermilk, HM pectin protects milk proteins from clumping, keeping the drink smooth through its shelf life.",
        ],
      },
    ],
    grades: [["gums", /Pectin/]],
    faqs: [
      {
        q: "Which pectin is used for low-sugar jam?",
        a: "Low methoxyl (LM) pectin, because it sets with calcium rather than sugar.",
      },
      {
        q: "Why is pectin added to lassi?",
        a: "High methoxyl pectin stabilises the milk proteins in acidified drinks, preventing clumps and whey separation.",
      },
      {
        q: "What is the INS number of pectin?",
        a: "Pectin is INS 440.",
      },
      DOCS_FAQ,
    ],
    related: ["carrageenan-kappa-iota-lambda", "xanthan-gum-vs-guar-gum", "sodium-benzoate-vs-potassium-sorbate"],
  },

  {
    slug: "wpc-80-vs-wpi-90",
    name: "WPC 80 vs WPI 90",
    topic: "Proteins",
    h1: "WPC 80 vs WPI 90: which whey protein should you buy?",
    lead: "Whey protein concentrate and isolate compared for protein drinks, bars, bakery and nutrition products.",
    title: "WPC 80 vs WPI 90 | Whey Protein Concentrate vs Isolate India",
    description:
      "WPC 80 vs WPI 90 whey protein compared: protein, lactose and fat content, taste, cost and best uses in protein powders, drinks, bars and bakery. B2B supply in India.",
    keywords:
      "WPC 80 vs WPI, whey protein concentrate vs isolate, WPC 80 supplier India, WPI 90 supplier India, whey protein bulk supplier, whey protein raw material, whey protein for protein bars, whey protein hydrolysate supplier, dairy proteins supplier Delhi",
    answer:
      "WPC 80 is whey protein concentrate with about 80% protein; it keeps some lactose and fat, tastes creamier and costs less. WPI 90 is whey protein isolate with at least 90% protein and very little lactose or fat, suited to clear drinks and high-protein, low-carbohydrate products. Hydrolysate (WPH) is pre-digested for specialised nutrition.",
    table: {
      caption: "Whey protein grades compared",
      head: ["", "WPC 34/35", "WPC 80", "WPI 90", "WPH"],
      rows: [
        ["Protein (dry basis)", "About 35%", "About 80%", "90% or more", "Varies by grade"],
        ["Lactose and fat", "Higher", "Moderate", "Very low", "Low"],
        ["Typical uses", "Dairy, bakery, confectionery", "Protein powders, bars, drinks, bakery", "Clear drinks, isolates, low-carb products", "Specialised nutrition"],
        ["Relative cost", "Lowest", "Medium", "Higher", "Highest"],
      ],
    },
    sections: [
      {
        title: "Instant, native and functional grades",
        paras: [
          "Instant grades are treated to mix easily in a shaker. Native grades are filtered directly from milk rather than from cheese whey. Functional grades such as high-gelling WPC are designed for texture in dairy and bakery products. Choose by how the protein will be processed, not by protein content alone.",
        ],
      },
      {
        title: "Plant alternatives",
        paras: [
          "For vegan or dairy-free products, pea protein isolate, isolated soy protein and brown rice protein are common alternatives, often blended to balance taste and texture.",
        ],
      },
    ],
    grades: [
      ["dairy-ingredients", /WPC|WPI|Whey Protein|Hydrolysate/],
      ["plant-proteins", /Pea Protein Isolate|Isolated Soy/],
    ],
    faqs: [
      {
        q: "What does WPC 80 mean?",
        a: "Whey protein concentrate with about 80% protein on a dry basis.",
      },
      {
        q: "Is WPI better for lactose-sensitive consumers?",
        a: "WPI contains very little lactose, which is why it is often chosen for such products. Product claims must still meet FSSAI labelling rules.",
      },
      {
        q: "Do you supply whey protein in bulk?",
        a: "Yes. WPC 34/35, WPC 80, WPI 90 (instant and native) and whey protein hydrolysate are supplied to manufacturers across India by quotation.",
      },
      DOCS_FAQ,
    ],
    related: ["sorbitol-vs-maltitol-vs-erythritol", "how-to-read-a-coa", "gms-vs-dmg-emulsifier"],
  },

  {
    slug: "native-vs-modified-starch",
    name: "Native vs modified starch",
    topic: "Starch",
    h1: "Native vs modified starch: which should you use?",
    lead: "When a plain starch is enough, and when a modified or cold-water swelling starch is worth it.",
    title: "Native vs Modified Starch | Food Starch Guide India",
    description:
      "Native vs modified food starch: how they behave under heat, acid, shear and freezing, cold-water swelling starch, and best uses in sauces, fillings, dairy and bakery.",
    keywords:
      "native vs modified starch, modified starch supplier India, food starch supplier, cold water swelling starch, instant starch for bakery filling, maize starch supplier, tapioca starch supplier, potato starch supplier India, starch for sauces, maltodextrin supplier India",
    answer:
      "Native starch is starch as extracted from maize, wheat, tapioca or potato, low in cost and fine for simple thickening. Modified starch is treated physically, chemically or with enzymes so it holds texture through heat, acid, shear, freezing and long shelf life. Cold-water swelling starch thickens without cooking.",
    table: {
      caption: "Native and modified starch compared",
      head: ["", "Native starch", "Modified starch"],
      rows: [
        ["Processing", "Extracted and dried only", "Physically, chemically or enzymatically treated"],
        ["Heat, acid and shear", "Breaks down more easily", "Designed to withstand them"],
        ["Freeze-thaw and storage", "May weep water (retrogradation)", "More stable"],
        ["Cost", "Lower", "Higher"],
        ["Typical uses", "Gravies, namkeen, batters, dusting", "Sauces, fillings, dairy desserts, retort and frozen foods"],
      ],
    },
    sections: [
      {
        title: "Choosing by process",
        paras: [
          "Start with your process. Products that are acidic, pumped, retorted, frozen or stored for months usually need a modified starch. Products cooked and eaten fresh are often fine with a native starch.",
          "Cold-water swelling starches suit instant fillings, creams and premixes because they thicken without heating. Thin-boiling starches give firm gels in confectionery.",
        ],
      },
      {
        title: "Labelling",
        paras: [
          "Modified starches carry INS numbers on the label, while native starches are usually declared simply as starch. Check FSSAI labelling rules for your product.",
        ],
      },
    ],
    grades: [["starch", /./]],
    faqs: [
      {
        q: "What is cold water swelling starch?",
        a: "A starch that thickens in cold water or milk without cooking, used in instant fillings, creams and premixes.",
      },
      {
        q: "Which starch is best for sauces?",
        a: "Sauces that are acidic, heated hard or stored for long usually need a modified starch for stable texture. Simple, freshly cooked sauces can use maize or tapioca starch.",
      },
      {
        q: "Is maltodextrin a starch?",
        a: "Maltodextrin is made from starch by partial breakdown. It is used as a carrier, bulking agent and for body in powders and drinks.",
      },
      DOCS_FAQ,
    ],
    related: ["xanthan-gum-vs-guar-gum", "high-vs-low-methoxyl-pectin", "gms-vs-dmg-emulsifier"],
  },

  {
    slug: "sorbitol-vs-maltitol-vs-erythritol",
    name: "Sorbitol vs maltitol vs erythritol",
    topic: "Sweeteners and polyols",
    h1: "Sorbitol vs maltitol vs erythritol: choosing a polyol",
    lead: "How the common sugar alcohols compare in sweetness and use, for sugar-free and reduced-sugar products.",
    title: "Sorbitol vs Maltitol vs Erythritol vs Xylitol | Polyol Guide",
    description:
      "Polyols compared: sorbitol (INS 420), maltitol (INS 965), erythritol (INS 968), xylitol (INS 967) and isomalt (INS 953) for sugar-free foods and pharma.",
    keywords:
      "sorbitol vs maltitol vs erythritol, polyols for sugar free products, sugar alcohol supplier India, erythritol supplier India, maltitol supplier India, sorbitol 70% supplier, xylitol supplier India, isomalt supplier, sugar free sweetener raw material",
    answer:
      "Maltitol (INS 965) is closest to sugar in sweetness and suits sugar-free chocolate and confectionery. Erythritol (INS 968) is less sweet and almost calorie-free. Xylitol (INS 967) is as sweet as sugar with a cooling taste. Sorbitol (INS 420) is less sweet and widely used as a humectant in foods, syrups and toothpaste.",
    table: {
      caption: "Common polyols compared (sweetness relative to sugar)",
      head: ["Polyol", "INS", "Sweetness vs sugar", "Typical uses"],
      rows: [
        ["Maltitol", "965", "About 75-90%", "Sugar-free chocolate, confectionery, bakery"],
        ["Xylitol", "967", "About 100%", "Chewing gum, mints, confectionery"],
        ["Erythritol", "968", "About 60-70%", "Reduced-sugar drinks, tabletop blends, bakery"],
        ["Sorbitol", "420", "About 60%", "Humectant in foods, syrups, oral care"],
        ["Isomalt", "953", "About 45-65%", "Hard-boiled sweets, sugar decorations"],
      ],
    },
    sections: [
      {
        title: "Beyond sweetness",
        paras: [
          "Polyols also replace the bulk and texture of sugar. Erythritol and xylitol give a cooling sensation, maltitol behaves much like sugar in chocolate, and isomalt resists moisture in hard candy. High-intensity sweeteners such as sucralose or stevia are often combined with a polyol to bring sweetness back to sugar's level.",
        ],
      },
      {
        title: "Labelling",
        paras: [
          "Excessive consumption of polyols may have a laxative effect, and sugar-free claims must follow FSSAI labelling and claims regulations. Check the current rules for your product before printing labels.",
        ],
      },
    ],
    grades: [
      ["polyols", /./],
      ["sweeteners", /Isomalt|Sucralose|Stevia/],
    ],
    faqs: [
      {
        q: "Which polyol is best for sugar-free chocolate?",
        a: "Maltitol is the most common choice because its sweetness and behaviour are closest to sugar.",
      },
      {
        q: "Do you supply sorbitol 70% solution?",
        a: "Yes. Sorbitol is supplied as powder and 70% solution, in food grade and IP grade.",
      },
      {
        q: "Is erythritol zero calorie?",
        a: "Erythritol provides almost no energy. Labelling of energy values must follow FSSAI rules.",
      },
      DOCS_FAQ,
    ],
    related: ["ip-vs-bp-vs-usp-grade", "wpc-80-vs-wpi-90", "natural-vs-alkalized-cocoa-powder"],
  },

  {
    slug: "gms-vs-dmg-emulsifier",
    name: "GMS vs DMG",
    topic: "Emulsifiers",
    h1: "GMS vs DMG: what is the difference between these emulsifiers?",
    lead: "Glycerol monostearate and distilled monoglycerides compared for bread, cakes, ice cream and fats.",
    title: "GMS vs DMG Emulsifier | Glycerol Monostearate vs Distilled Monoglycerides",
    description:
      "GMS 40 vs DMG (distilled monoglycerides), both INS 471: monoglyceride content, uses in bread, cakes, ice cream and margarine, and how to choose for your bakery.",
    keywords:
      "GMS vs DMG, glycerol monostearate vs distilled monoglycerides, GMS 40 supplier India, distilled monoglyceride supplier, INS 471 emulsifier, bread softener emulsifier, cake emulsifier supplier, ice cream emulsifier supplier, bakery emulsifier supplier Delhi",
    answer:
      "GMS 40 and distilled monoglycerides (DMG) are both mono- and diglycerides of fatty acids, INS 471. GMS 40 contains about 40% monoglyceride, while DMG is distilled to about 90% or more, so it works more strongly per kilogram. Both soften bread crumb, aerate cakes and improve texture in ice cream and fats.",
    table: {
      caption: "GMS 40 and DMG compared",
      head: ["", "GMS 40", "DMG (distilled)"],
      rows: [
        ["INS number", "471", "471"],
        ["Monoglyceride content", "About 40%", "About 90% or more"],
        ["Strength per kg", "Lower", "Higher"],
        ["Typical uses", "Cakes, biscuits, ice cream, general bakery", "Bread softness and shelf life, margarine, ice cream"],
      ],
    },
    sections: [
      {
        title: "Other bakery emulsifiers",
        paras: [
          "DATEM and SSL strengthen dough and increase loaf volume, lecithin improves fat dispersion and release, PGMS and SMS help aeration in cakes and toppings, and cake gels make sponge batters quicker and more consistent. Many bakeries combine two or more.",
        ],
      },
      {
        title: "Choosing a grade",
        paras: [
          "Choose by product and process: dough strength, crumb softness and aeration need different emulsifiers. Send us your product and we suggest the grades to trial.",
        ],
      },
    ],
    grades: [["emulsifiers", /./]],
    faqs: [
      {
        q: "Are GMS and DMG the same thing?",
        a: "Both are INS 471, but DMG is distilled to a much higher monoglyceride content than GMS 40, so it is stronger per kilogram.",
      },
      {
        q: "Which emulsifier keeps bread soft for longer?",
        a: "Distilled monoglycerides are widely used to slow crumb firming in bread, often together with DATEM or SSL for volume.",
      },
      {
        q: "Do you supply cake gel?",
        a: "Yes. A sponge cake gel is listed with our emulsifiers.",
      },
      DOCS_FAQ,
    ],
    related: ["baking-soda-vs-baking-powder", "native-vs-modified-starch", "wpc-80-vs-wpi-90"],
  },

  {
    slug: "baking-soda-vs-baking-powder",
    name: "Baking soda vs baking powder",
    topic: "Bakery",
    h1: "Baking soda vs baking powder vs ammonium bicarbonate: which leavening agent?",
    lead: "How the common chemical leavening agents work and where industrial bakers use each one.",
    title: "Baking Soda vs Baking Powder vs Ammonium Bicarbonate | Leavening Guide",
    description:
      "Leavening agents compared: sodium bicarbonate (INS 500(ii)), baking powder, ammonium bicarbonate (INS 503(ii)), SAPP and MCP for cakes, biscuits and bakery in India.",
    keywords:
      "baking soda vs baking powder, ammonium bicarbonate for biscuits, leavening agents for bakery, sodium bicarbonate supplier India, baking powder supplier India, SAPP supplier India, MCP leavening, bakery raw material supplier Delhi, biscuit ingredients supplier",
    answer:
      "Baking soda (sodium bicarbonate, INS 500(ii)) needs an acid in the recipe to release gas. Baking powder already contains baking soda plus acid salts such as SAPP or MCP, so it rises on its own. Ammonium bicarbonate (INS 503(ii)) leaves no residue only in thin, dry products, which is why biscuit makers use it.",
    table: {
      caption: "Chemical leavening agents compared",
      head: ["", "Baking soda", "Baking powder", "Ammonium bicarbonate"],
      rows: [
        ["Chemical", "Sodium bicarbonate", "Soda plus acid salts and starch", "Ammonium bicarbonate"],
        ["INS number", "500(ii)", "Mixture", "503(ii)"],
        ["Needs an acid in the recipe", "Yes", "No", "No"],
        ["Best for", "Recipes with acidic ingredients, biscuits", "Cakes, muffins, batters", "Thin, dry biscuits and crackers"],
      ],
    },
    sections: [
      {
        title: "Acid salts set the timing",
        paras: [
          "In baking powder, the acid salt decides when the gas is released. MCP (monocalcium phosphate) acts quickly at mixing, while SAPP (sodium acid pyrophosphate) grades release more gas later, during baking. Industrial bakers choose blends to match mixing time and oven profile.",
        ],
      },
      {
        title: "Why ammonium bicarbonate suits biscuits",
        paras: [
          "Ammonium bicarbonate breaks down completely into gases when heated. In thin, dry products the ammonia escapes during baking; in thick or moist products it can remain and give an off-taste, so it is not used in cakes.",
        ],
      },
    ],
    grades: [["bakery-ingredients", /Leavening/]],
    faqs: [
      {
        q: "Can I use baking soda instead of baking powder?",
        a: "Only if the recipe contains enough acid. Otherwise the product rises poorly and may taste soapy.",
      },
      {
        q: "Why do biscuit makers use ammonium bicarbonate?",
        a: "It gives a light, crisp texture and leaves no residue in thin, dry biscuits because the ammonia escapes during baking.",
      },
      {
        q: "Do you supply SAPP and MCP?",
        a: "Yes. SAPP 28, SAPP 40 and monocalcium phosphate are listed with our leavening agents.",
      },
      DOCS_FAQ,
    ],
    related: ["gms-vs-dmg-emulsifier", "natural-vs-alkalized-cocoa-powder", "sodium-benzoate-vs-potassium-sorbate"],
  },

  {
    slug: "how-to-read-a-coa",
    name: "How to read a COA",
    topic: "Grades and documents",
    h1: "How to read a certificate of analysis (COA) for food ingredients",
    lead: "What a COA, specification sheet, TDS and SDS each tell you, and what to check before approving a batch.",
    title: "How to Read a COA (Certificate of Analysis) | Food Ingredients",
    description:
      "How to read a certificate of analysis (COA) for food ingredients: batch details, parameters, limits and results, and how a COA differs from a specification, TDS and SDS.",
    keywords:
      "how to read a COA, certificate of analysis food ingredients, COA vs specification, technical data sheet food ingredient, SDS food ingredient, MSDS, food ingredient documents, supplier approval documents, food ingredients supplier with COA India",
    answer:
      "A certificate of analysis (COA) reports test results for one specific batch. Check that its product name, grade and batch number match the label, that every parameter in your agreed specification is listed, and that each result falls within its limit. A specification sheet sets the limits; a COA proves one batch met them.",
    table: {
      caption: "Common ingredient documents",
      head: ["Document", "What it covers", "When you need it"],
      rows: [
        ["Specification sheet", "The agreed limits for a grade", "Before approving a grade"],
        ["COA (certificate of analysis)", "Test results for one batch", "With each batch delivered"],
        ["TDS (technical data sheet)", "Typical properties and uses", "During product development"],
        ["SDS / MSDS (safety data sheet)", "Safe handling, storage and hazards", "For stores and safety teams"],
      ],
    },
    sections: [
      {
        title: "What to check on every COA",
        paras: [
          "Product name and grade, batch or lot number, manufacturing and expiry or retest dates, each parameter with its method, limit and result, and the name or signature of the person who released it.",
          "Compare the parameters against your specification. A COA that omits a parameter you rely on, such as microbiology for a ready-to-eat application, should be queried before the batch is used.",
        ],
      },
      {
        title: "Supplier approval",
        paras: [
          "Most quality teams approve a grade once, using its specification and a sample COA, and then check a COA with every batch. Keep the documents together so audits are straightforward.",
        ],
      },
    ],
    // Grades whose COA buyers most often check: acidulants and preservatives (assay, heavy metals),
    // pharmacopoeia-grade additives (IP/BP/USP limits) and proteins (protein and microbiology).
    grades: [
      ["acids-preservatives", /Citric|Benzoate|Sorbate/],
      ["food-additives", /Dicalcium|Glycerine|Propylene/],
      ["dairy-ingredients", /WPC|WPI/],
    ],
    faqs: [
      {
        q: "What is the difference between a COA and a specification?",
        a: "A specification sets the limits a grade must meet. A COA reports the actual results for one batch.",
      },
      {
        q: "Should I get a COA with every delivery?",
        a: "Yes. Each batch has its own COA, and it should match the batch number on the bags or drums delivered.",
      },
      {
        q: "Which documents does Manvanta Essentials provide?",
        a: "Specifications, certificates of analysis and other technical documents are shared on request for every grade, before and with each order.",
      },
    ],
    related: ["ip-vs-bp-vs-usp-grade", "sodium-benzoate-vs-potassium-sorbate", "wpc-80-vs-wpi-90"],
  },

  {
    slug: "how-to-choose-a-reliable-chemical-supplier",
    name: "How to choose a reliable chemical supplier",
    topic: "Buying chemicals",
    h1: "How to choose a reliable chemical supplier in India: manufacturer, trader or distributor?",
    lead: "A practical checklist for purchase and quality teams buying food-grade and industrial chemicals, and how manufacturers, traders, dealers and distributors differ.",
    title: "How to Choose a Reliable Chemical Supplier in India | Checklist",
    description:
      "How to choose a reliable chemical supplier, trader or distributor in India: documents to ask for, checks before approval, and manufacturer vs trader vs distributor compared.",
    keywords:
      "reliable chemical supplier, reliable chemical suppliers India, best chemical supplier in India, how to choose a chemical supplier, trusted chemical supplier Delhi, chemical manufacturer vs trader, chemical trader vs distributor, chemical trader India, chemical trading company Delhi, chemical traders in Delhi, chemical distributor India, chemical dealer India, food grade chemical supplier, chemical supplier checklist, chemical supplier approval, chemical brand India, Manvanta Essentials",
    answer:
      "A reliable chemical supplier shares a specification before you order, sends a certificate of analysis (COA) with every batch, states the grade and country of origin, gives written quotations and delivers consistent batches on agreed dates. Manufacturers make the chemical; traders, dealers and distributors source it from producers and add stock, smaller lots and local service.",
    table: {
      caption: "Chemical manufacturer, trader and distributor compared",
      head: ["", "Manufacturer", "Trader or dealer", "Distributor"],
      rows: [
        ["What they do", "Produce the chemical", "Buy from producers and resell", "Hold stock and supply a region or brand"],
        ["Typical order size", "Large, often full loads", "Bulk or regular smaller lots", "Bulk or regular lots"],
        ["Range", "Their own products", "Many products from several producers", "Usually set brands or product lines"],
        ["Best for", "Very high, steady volumes", "Several grades from one contact", "Steady supply of specific brands"],
        ["Documents", "Specification and COA", "Specification and COA from the producer", "Specification and COA from the producer"],
      ],
    },
    sections: [
      {
        title: "Checklist: signs of a reliable chemical supplier",
        paras: [
          "Documents first: a specification sheet before you approve a grade, a certificate of analysis (COA) with every batch, and a safety data sheet (SDS) for your stores and safety team.",
          "Clear identity of the material: the exact grade (food grade, IP, BP or USP where relevant), the country of origin and batch numbers that match the COA.",
          "Business details you can verify: a registered business with GST details on its invoices and, for food-grade material, the licences required for food supply. Ask for these during supplier approval.",
          "Written quotations that state the grade, pack size, price basis and delivery terms, and honest answers when a grade is not available.",
          "Consistency over time: the same grade, from the same source, batch after batch, with advance notice if the source ever changes.",
        ],
      },
      {
        title: "Manufacturer or trader: which should you buy from?",
        paras: [
          "Buying directly from a manufacturer makes sense when you need very large, steady volumes of one chemical. Most food, pharma and processing businesses buy many different grades in smaller lots, and a trader, dealer or distributor lets them buy those from one contact with one set of documents.",
          "What matters most is not the label but traceability: whoever you buy from should tell you where the material is made and pass on the producer's specification and COA for each batch.",
        ],
      },
      {
        title: "How Manvanta Essentials works",
        paras: [
          "Manvanta Essentials is a Delhi-based B2B chemical and food ingredient supplier, trader and dealer, not a manufacturer. We source food-grade chemicals and ingredients from producers in India and abroad, show the country of origin on every grade, share specifications and COAs on request, and give written quotations, usually within 24 hours. We supply businesses across India only.",
        ],
      },
    ],
    grades: [
      ["acids-preservatives", /Citric|Lactic|Benzoate|Sorbate|Propionate/],
      ["food-additives", /Glycerine|Propylene|STPP|Tricalcium|Dicalcium/],
      ["bakery-ingredients", /Bicarbonate|SAPP/],
    ],
    faqs: [
      {
        q: "How do I find a reliable chemical supplier in India?",
        a: "Ask for a specification before ordering and a COA with every batch, check the grade and country of origin, confirm the supplier's registered business details, and start with a trial order. A reliable supplier answers all of these in writing.",
      },
      {
        q: "What is the difference between a chemical manufacturer and a chemical trader?",
        a: "A manufacturer produces the chemical. A trader or dealer buys from manufacturers and resells, usually offering many products, smaller lots and one point of contact.",
      },
      {
        q: "Is Manvanta Essentials a chemical manufacturer or trader?",
        a: "Manvanta Essentials is a chemical and food ingredient supplier, trader and dealer based in Delhi, not a manufacturer. It sources from producers in India and abroad and shows the country of origin on every grade.",
      },
      {
        q: "Is Manvanta Essentials a chemist or pharmacy?",
        a: "No. Manvanta Essentials does not run a chemist shop or sell medicines. It supplies food-grade chemicals and food ingredients in bulk to businesses such as food, pharma and processing manufacturers across India.",
      },
      {
        q: "Which documents should a chemical supplier provide?",
        a: "A specification sheet, a certificate of analysis for each batch, and a safety data sheet. Food-grade and pharmacopoeia-grade (IP, BP, USP) material should also state its grade clearly on the documents.",
      },
      DOCS_FAQ,
    ],
    related: ["how-to-read-a-coa", "ip-vs-bp-vs-usp-grade", "food-grade-vs-industrial-grade-chemicals"],
  },

  {
    slug: "buying-imported-food-ingredients-in-india",
    name: "Buying imported food ingredients in India",
    topic: "Buying chemicals",
    h1: "Buying imported food ingredients and chemicals in India: importer, trader or distributor?",
    lead: "How imported food ingredients and food-grade chemicals reach Indian manufacturers, who you can buy them from, and what to check before you approve a grade.",
    title: "Buying Imported Food Ingredients in India | Importer vs Trader",
    description:
      "How to buy imported food ingredients and food-grade chemicals in India: importer vs trader vs distributor, country of origin, FSSAI import clearance, labels and COAs.",
    keywords:
      "imported food ingredients India, food ingredient importer India, food chemical importer India, chemical importer Delhi, imported food chemicals supplier, importer vs trader, food ingredients trader India, buy imported food ingredients in bulk, country of origin food ingredients, FSSAI import clearance, Manvanta Essentials",
    answer:
      "Imported food ingredients reach Indian manufacturers through importers, who bring the material in and clear it with FSSAI at the port, and through traders and distributors, who buy from importers and producers and supply smaller lots. Whoever you buy from should state the country of origin, the grade and pass on the producer's specification and batch COA.",
    table: {
      caption: "Importer, trader and distributor compared for imported food ingredients",
      head: ["", "Importer", "Trader or dealer", "Distributor"],
      rows: [
        ["What they do", "Bring material into India and clear it at the port", "Buy from importers and producers and resell", "Hold stock of set brands or lines for a region"],
        ["Typical order size", "Container loads or large lots", "Bulk or regular smaller lots", "Bulk or regular lots"],
        ["Range", "Products they import", "Many products from several sources", "Usually set brands"],
        ["Best for", "Very large, steady volumes", "Several grades from one contact", "Steady supply of one brand"],
        ["What to ask for", "Specification, COA, origin", "Specification, COA, origin", "Specification, COA, origin"],
      ],
    },
    sections: [
      {
        title: "What to check on any imported grade",
        paras: [
          "Country of origin: it should be stated clearly on the quotation and the documents, and stay the same from batch to batch unless you are told in advance.",
          "Documents: the producer's specification sheet before you approve the grade, and a certificate of analysis (COA) for each batch with a batch number that matches the bag.",
          "Labels: imported food sold in India carries the importer's name and address and FSSAI licence details on the pack, alongside the producer's own label.",
          "Packing: original sealed packing keeps the batch details and the producer's label intact, so the material can be traced back.",
        ],
      },
      {
        title: "Imported or Indian-made: which should you choose?",
        paras: [
          "Some ingredients are made in India in good quality and volume; for others, specific grades come mainly from producers abroad. The right choice depends on the specification your product needs, not the label on the bag.",
          "Start from your technical parameters, compare the grades that meet them, and run a trial batch before approving a source for regular supply.",
        ],
      },
      {
        title: "How Manvanta Essentials works",
        paras: [
          "Manvanta Essentials is a Delhi-based B2B supplier, trader and dealer of food ingredients and food-grade chemicals, not a manufacturer. Our catalogue includes both imported and Indian-made grades, and the country of origin is stated for every product. We share the specification sheet and batch COA with every dispatch and supply businesses across India only.",
        ],
      },
    ],
    grades: [
      ["gums", /Locust|Xanthan|Pectin/],
      ["dairy-ingredients", /WPC|WPI/],
      ["cocoa-powder", /./],
    ],
    faqs: [
      {
        q: "What is the difference between a food ingredient importer and a trader?",
        a: "An importer brings the material into India and clears it with FSSAI at the port, usually in large lots. A trader or dealer buys from importers and producers and supplies many products in smaller, regular lots through one contact.",
      },
      {
        q: "How do I know where an imported ingredient was made?",
        a: "Ask for the country of origin in writing. It should appear on the quotation, the producer's specification and COA, and the producer's label on the original sealed pack.",
      },
      {
        q: "Does Manvanta Essentials supply imported food ingredients?",
        a: "Yes. Manvanta Essentials supplies imported and Indian-made food ingredients and food-grade chemicals to businesses across India, and states the country of origin for every grade in its catalogue.",
      },
      {
        q: "Is Manvanta Essentials an importer or a manufacturer?",
        a: "Manvanta Essentials is a supplier, trader and dealer based in Delhi, not a manufacturer. It sources from producers in India and abroad.",
      },
      DOCS_FAQ,
    ],
    related: ["how-to-choose-a-reliable-chemical-supplier", "how-to-read-a-coa", "food-grade-vs-industrial-grade-chemicals"],
  },

  {
    slug: "food-grade-vs-industrial-grade-chemicals",
    name: "Food grade vs industrial grade chemicals",
    topic: "Buying chemicals",
    h1: "Food grade vs industrial grade chemicals: what is the difference?",
    lead: "Why the same chemical name can come in very different grades, and how to make sure you buy the one that is fit for food or pharma use.",
    title: "Food Grade vs Industrial Grade Chemicals | Buyer Guide India",
    description:
      "Food grade vs industrial grade vs pharma (IP/BP/USP) chemicals: purity, impurity limits, documents and when each grade is allowed, explained for buyers in India.",
    keywords:
      "food grade vs industrial grade, food grade chemicals, difference between food grade and industrial grade, food grade chemical supplier India, food grade chemicals supplier Delhi, technical grade vs food grade, pharma grade chemicals, food chemicals supplier, chemical supplier for food industry, Manvanta Essentials",
    answer:
      "A food-grade chemical is made and tested to meet a food standard, with limits on heavy metals and other impurities, so it can be added to food under FSSAI rules. Industrial or technical grade is made for non-food uses and may carry impurities that are not acceptable in food. Pharma grades (IP, BP, USP) follow a pharmacopoeia monograph.",
    table: {
      caption: "Chemical grades compared",
      head: ["", "Food grade", "Pharma grade (IP / BP / USP)", "Industrial or technical grade"],
      rows: [
        ["Made for", "Food and beverages", "Medicines, supplements and excipients", "Non-food processes and products"],
        ["Standard", "Food additive specifications (FSSAI, JECFA, FCC)", "Indian, British or US pharmacopoeia monograph", "Supplier or industry specification"],
        ["Impurity limits", "Set for heavy metals and other contaminants", "Set by the monograph", "Not designed for food safety"],
        ["Can go into food?", "Yes, within FSSAI rules", "Where the grade also meets the food standard", "No"],
        ["Documents", "Specification and COA stating food grade", "Specification and COA stating the pharmacopoeia", "Specification and SDS"],
      ],
    },
    sections: [
      {
        title: "Same name, different material",
        paras: [
          "Many chemicals, such as citric acid, phosphates, glycerine or propylene glycol, are produced in more than one grade. The molecule is the same, but the raw materials, process, testing and impurity limits are not. Only a grade made and certified for food or pharma use should go into those products.",
          "A lower price for an unnamed or industrial grade is a common warning sign. Always confirm the grade on the quotation, the label and the certificate of analysis.",
        ],
      },
      {
        title: "What to check before you approve a grade",
        paras: [
          "The specification states the grade (for example food grade, or IP / BP / USP) and the standard it meets.",
          "The certificate of analysis for each batch reports the tested values against that specification, including the impurity tests the standard requires.",
          "The label, batch number and country of origin on the bag match the COA and the invoice.",
        ],
      },
      {
        title: "What Manvanta Essentials supplies",
        paras: [
          "Manvanta Essentials is a trader and supplier of food-grade and, where listed, pharmacopoeia-grade materials. We do not sell industrial or technical grades for food use. Each grade page in the catalogue shows its grade and country of origin, and specifications and COAs are shared on request.",
        ],
      },
    ],
    grades: [
      ["acids-preservatives", /Acids/],
      ["food-additives", /Phosphates|Glycerine|Propylene|Silica/],
      ["polyols", /Sorbitol/],
    ],
    faqs: [
      {
        q: "Can industrial grade chemicals be used in food?",
        a: "No. Only food-grade material that meets the applicable food standard may be used in food, within the limits FSSAI sets for each additive and product.",
      },
      {
        q: "Is pharma grade the same as food grade?",
        a: "Not automatically. Pharma grades meet a pharmacopoeia monograph (IP, BP or USP). Many also meet food specifications, but confirm this on the specification sheet before using one in food.",
      },
      {
        q: "How do I know a chemical is food grade?",
        a: "The specification, the label and the certificate of analysis should all state food grade and the standard it meets, with matching batch numbers.",
      },
      {
        q: "Does Manvanta Essentials sell industrial grade chemicals?",
        a: "Our catalogue is food-grade and, where listed, pharmacopoeia-grade materials and food ingredients. We do not supply industrial or technical grades for food use.",
      },
      DOCS_FAQ,
    ],
    related: ["ip-vs-bp-vs-usp-grade", "how-to-read-a-coa", "how-to-choose-a-reliable-chemical-supplier"],
  },

  {
    slug: "food-preservatives-list-ins-numbers",
    name: "Food preservatives and antioxidants list",
    topic: "Preservatives",
    h1: "Food preservatives and antioxidants: list with INS numbers and uses",
    lead: "The preservatives and antioxidants most used by Indian food manufacturers, with their INS numbers, how they work and the products they usually go into.",
    title: "Food Preservatives List with INS Numbers | Uses & Supplier India",
    description:
      "INS 200 is sorbic acid, INS 202 potassium sorbate, INS 211 sodium benzoate: a full list of food preservatives and antioxidants with INS numbers and typical uses.",
    keywords:
      "food preservatives list, list of preservatives with INS number, food preservatives INS numbers, INS 200, INS 200 preservative, INS preservatives, preservatives used in food industry, food antioxidants list, INS 202, INS 211, INS 282, INS 223, INS 319, food preservative supplier India, preservative supplier Delhi, food chemicals supplier",
    answer:
      "The common food preservatives in India are sorbic acid (INS 200) and potassium sorbate (INS 202) against moulds and yeasts, sodium benzoate (INS 211) for acidic foods, calcium and sodium propionate (INS 282, 281) for bread, and sodium metabisulphite (INS 223). TBHQ (INS 319) and BHA (INS 320) slow fat rancidity; ascorbic acid (INS 300) is an antioxidant.",
    table: {
      caption: "Common preservatives and antioxidants with INS numbers",
      head: ["Additive", "INS", "Type", "Typical products"],
      rows: [
        ["Sorbic acid", "200", "Preservative (moulds, yeasts)", "Cheese, bakery, spreads"],
        ["Potassium sorbate", "202", "Preservative (moulds, yeasts)", "Beverages, jams, cakes, fillings, cheese"],
        ["Sodium benzoate", "211", "Preservative for acidic foods", "Soft drinks, squashes, sauces, pickles"],
        ["Sodium propionate", "281", "Preservative (moulds)", "Bread and bakery"],
        ["Calcium propionate", "282", "Preservative (moulds, rope)", "Bread, buns, pav"],
        ["Sodium metabisulphite (SMBS)", "223", "Preservative, antioxidant and dough conditioner", "Biscuits, fruit products, beverages"],
        ["TBHQ", "319", "Antioxidant for fats and oils", "Oils, fried snacks, namkeen"],
        ["BHA", "320", "Antioxidant for fats and oils", "Fats, bakery, snacks"],
        ["Ascorbic acid", "300", "Antioxidant and flour treatment agent", "Beverages, bread"],
      ],
    },
    sections: [
      {
        title: "Preservatives vs antioxidants",
        paras: [
          "Preservatives slow the growth of moulds, yeasts and bacteria. Antioxidants slow the oxidation of fats and oils that causes rancid smells and flavours. Many products need both: a namkeen may need an antioxidant for its frying oil, a beverage a preservative against yeasts.",
        ],
      },
      {
        title: "Choosing the right preservative",
        paras: [
          "pH matters most. Benzoates need strongly acidic products, sorbates work at a somewhat higher pH, and propionates are preferred in yeast-raised bread because they affect baker's yeast less than sorbates.",
          "Water activity, packaging and storage also change how much protection a product needs. Validate any choice with shelf-life trials.",
        ],
      },
      {
        title: "Regulations in India",
        paras: [
          "Which preservatives and antioxidants are permitted, in which foods and up to what level, is set by FSSAI. INS numbers identify each additive and are used on Indian food labels. Check the current FSSAI schedule for your product category before finalising a formulation.",
        ],
      },
    ],
    grades: [
      ["acids-preservatives", /Preservatives|Antioxidants|Ascorbic/],
    ],
    faqs: [
      {
        q: "What is INS 200?",
        a: "INS 200 is sorbic acid, a preservative that slows moulds and yeasts. It is used in cheese, bakery products and spreads. Its potassium salt, potassium sorbate, is INS 202.",
      },
      {
        q: "What is the INS number of potassium sorbate?",
        a: "Potassium sorbate is INS 202. Sorbic acid is INS 200.",
      },
      {
        q: "What do INS 200 and INS 202 together mean on a label?",
        a: "The product contains sorbic acid (INS 200) and potassium sorbate (INS 202), the same preservative in two forms. Products with INS 211 and INS 202 contain sodium benzoate and potassium sorbate, a common pair in drinks and sauces.",
      },
      {
        q: "Which preservative is used in bread?",
        a: "Calcium propionate (INS 282) is the usual choice for yeast-raised bread and buns; sodium propionate (INS 281) is also used.",
      },
      {
        q: "Which antioxidant is used in namkeen and fried snacks?",
        a: "TBHQ (INS 319) and BHA (INS 320) are common antioxidants for frying oils and fats. Permitted use and levels are set by FSSAI.",
      },
      {
        q: "Do you supply all of these preservatives?",
        a: "Yes, each additive in the table is in our catalogue as a food grade, with its country of origin on the grade page.",
      },
      DOCS_FAQ,
    ],
    related: ["sodium-benzoate-vs-potassium-sorbate", "food-acids-compared", "food-grade-vs-industrial-grade-chemicals"],
  },

  {
    slug: "food-acids-compared",
    name: "Citric vs malic vs lactic acid",
    topic: "Acids",
    h1: "Citric, malic, lactic, acetic and ascorbic acid: which food acid should you use?",
    lead: "The five most used food acids compared by taste, form and typical products, with their INS numbers.",
    title: "Citric vs Malic vs Lactic Acid | Food Acids Compared",
    description:
      "Citric acid (INS 330) vs malic (296), lactic (270), acetic (260) and ascorbic acid (300): taste, form and uses in beverages, confectionery, dairy, sauces and bakery.",
    keywords:
      "citric acid vs malic acid, citric acid vs lactic acid, food acids, acidity regulator, acidulant, INS 330, INS 296, INS 270, INS 260, INS 300, citric acid supplier India, malic acid supplier, lactic acid supplier, food acid supplier Delhi",
    answer:
      "Citric acid (INS 330) gives a sharp, clean sourness and is the default acidulant for beverages and sweets. Malic acid (INS 296) tastes smoother and longer-lasting, suiting sour candy and fruit drinks. Lactic acid (INS 270) is mild and suits dairy and brines; acetic acid (INS 260) gives vinegar notes to pickles and sauces; ascorbic acid (INS 300) is vitamin C and an antioxidant.",
    table: {
      caption: "Common food acids compared",
      head: ["", "INS", "Taste", "Typical products"],
      rows: [
        ["Citric acid", "330", "Sharp, quick, fruity sourness", "Soft drinks, squashes, jams, sweets, sauces"],
        ["Malic acid", "296", "Smooth, lingering sourness", "Sour candy, fruit drinks, chewing gum"],
        ["Lactic acid", "270", "Mild, rounded sourness", "Dairy products, brines, bakery, confectionery"],
        ["Acetic acid", "260", "Pungent, vinegar-like", "Pickles, sauces, ketchup, savoury"],
        ["Ascorbic acid", "300", "Light sourness; mainly used for function", "Beverages (vitamin C, antioxidant), bread dough"],
      ],
    },
    sections: [
      {
        title: "Taste profile decides most choices",
        paras: [
          "Citric acid's sourness peaks quickly, which suits citrus flavours and refreshing drinks. Malic acid builds more slowly and lasts longer, which is why it is popular in sour sweets and apple or mixed-fruit drinks. Many formulations blend the two.",
          "Lactic acid is softer and less sharp, so it fits dairy, cheese-style and savoury products where a harsh acid note would stand out.",
        ],
      },
      {
        title: "Function beyond sourness",
        paras: [
          "Food acids also set pH, which helps preservatives such as sodium benzoate and potassium sorbate work. Ascorbic acid is used for its vitamin C activity, to slow browning and as a flour treatment agent in bread.",
        ],
      },
      {
        title: "Forms and handling",
        paras: [
          "Citric, malic and ascorbic acid are usually supplied as crystals or powder. Lactic acid is commonly supplied as a liquid solution and acetic acid as a liquid, so storage and dosing equipment differ. Check the form and strength on the specification before ordering.",
        ],
      },
    ],
    grades: [
      ["acids-preservatives", /Acids/],
    ],
    faqs: [
      {
        q: "What is the difference between citric acid and malic acid?",
        a: "Both are fruit acids. Citric acid (INS 330) gives a sharp sourness that fades quickly; malic acid (INS 296) gives a smoother sourness that lasts longer. They are often used together.",
      },
      {
        q: "Is lactic acid the same as citric acid?",
        a: "No. Lactic acid (INS 270) has a milder taste and suits dairy and savoury products; citric acid (INS 330) is sharper and suits beverages and sweets.",
      },
      {
        q: "Is ascorbic acid a preservative?",
        a: "Ascorbic acid (INS 300) is vitamin C and is used mainly as an antioxidant and flour treatment agent rather than as an antimicrobial preservative.",
      },
      {
        q: "Do you supply food acids in bulk across India?",
        a: "Yes. Citric, malic, lactic, acetic and ascorbic acid are in our catalogue as food grades, with the country of origin on each grade page. We supply businesses across India only.",
      },
      DOCS_FAQ,
    ],
    related: ["sodium-benzoate-vs-potassium-sorbate", "food-preservatives-list-ins-numbers", "how-to-read-a-coa"],
  },

  {
    slug: "stpp-vs-tcp-vs-dcp",
    name: "STPP vs TCP vs DCP",
    topic: "Phosphates and minerals",
    h1: "STPP vs TCP vs DCP: food phosphates and calcium salts compared",
    lead: "What sodium tripolyphosphate, tricalcium phosphate, dicalcium phosphate, calcium carbonate and calcium sulphate each do, and where they are used.",
    title: "STPP vs TCP vs DCP | Food Phosphates & Calcium Salts Guide",
    description:
      "STPP (INS 451(i)) vs TCP (341(iii)) vs DCP (341(ii)), calcium carbonate (170(i)) and calcium sulphate (516): functions, typical uses and food grades supplied across India.",
    keywords:
      "STPP vs TCP, TCP vs DCP, sodium tripolyphosphate uses, tricalcium phosphate uses, dicalcium phosphate uses, food grade phosphates, food phosphate supplier India, STPP supplier India, TCP supplier Delhi, calcium carbonate food grade supplier, calcium sulphate food grade",
    answer:
      "STPP (INS 451(i)) is a sodium phosphate that helps seafood and processed foods hold moisture. TCP (INS 341(iii)) is mainly an anti-caking agent and calcium source in powders. DCP (INS 341(ii)) adds calcium and is used in bakery and tablets. Calcium carbonate (INS 170(i)) and calcium sulphate (INS 516) are other common calcium sources.",
    table: {
      caption: "Food phosphates and calcium salts compared",
      head: ["", "INS", "Main functions", "Typical products"],
      rows: [
        ["Sodium tripolyphosphate (STPP)", "451(i)", "Moisture retention, texture", "Seafood, processed foods, savoury"],
        ["Tricalcium phosphate (TCP)", "341(iii)", "Anti-caking, calcium source", "Beverage and dairy powders, salt, seasonings"],
        ["Dicalcium phosphate (DCP)", "341(ii)", "Calcium source, tablet filler", "Bakery, tablets and supplements"],
        ["Calcium carbonate", "170(i)", "Calcium source, filler", "Fortified foods, bakery, tablets"],
        ["Calcium sulphate", "516", "Calcium source, coagulant, dough conditioner", "Bakery, tofu"],
      ],
    },
    sections: [
      {
        title: "Sodium phosphates vs calcium salts",
        paras: [
          "STPP is a sodium phosphate: its job is functional, mainly binding water and improving texture. TCP, DCP, calcium carbonate and calcium sulphate are calcium salts: they add calcium and help powders flow or tablets bind, and add little taste.",
        ],
      },
      {
        title: "Food grade, pharma use and documents",
        paras: [
          "Phosphates and calcium salts are also made in feed and industrial grades. For food and supplements, ask for a food-grade specification with heavy-metal limits, and a certificate of analysis for each batch.",
        ],
      },
      {
        title: "Regulations in India",
        paras: [
          "FSSAI sets which phosphates may be used in which foods and up to what level, often as a combined phosphate limit. Check the current schedule for your product category.",
        ],
      },
    ],
    grades: [
      ["food-additives", /Phosphates/],
    ],
    faqs: [
      {
        q: "What is STPP used for in food?",
        a: "Sodium tripolyphosphate (INS 451(i)) is used mainly to help seafood and processed foods retain moisture and keep their texture, within FSSAI limits.",
      },
      {
        q: "What is the difference between TCP and DCP?",
        a: "Both are calcium phosphates. TCP (INS 341(iii)) is used mainly as an anti-caking agent and calcium source in powders; DCP (INS 341(ii)) is used as a calcium source in bakery and as a filler in tablets.",
      },
      {
        q: "Is calcium carbonate a food additive?",
        a: "Yes. Food-grade calcium carbonate is INS 170(i) and is used as a calcium source and filler in foods and tablets.",
      },
      DOCS_FAQ,
    ],
    related: ["food-grade-vs-industrial-grade-chemicals", "how-to-read-a-coa", "food-acids-compared"],
  },
];

export const getBuyerGuide = (slug: string) => BUYER_GUIDES.find((g) => g.slug === slug);

/** Catalogue grades linked from a guide (live from the catalogue; renamed grades simply drop out). */
export const guideGrades = (g: BuyerGuide): CatItem[] => {
  const seen = new Set<string>();
  const out: CatItem[] = [];
  for (const [fam, re] of g.grades) {
    for (const i of ALL_ITEMS) {
      if (i.category.slug === fam && re.test(`${i.group ?? ""} ${i.name}`) && !seen.has(i.id)) {
        seen.add(i.id);
        out.push(i);
      }
    }
  }
  return out;
};

/** Product families a guide covers (from its grade patterns). */
export const guideFamilies = (g: BuyerGuide) => new Set(g.grades.map(([fam]) => fam));

/** Guides covering any of these families, best overlap first (internal links on family, industry pages). */
export const guidesForFamilies = (families: Iterable<string>, limit = 4): BuyerGuide[] => {
  const want = new Set(families);
  return BUYER_GUIDES.map((g) => ({ g, score: [...guideFamilies(g)].filter((f) => want.has(f)).length }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.g);
};

/** Guides that discuss this exact grade first, then guides for its family (product pages). */
export const guidesForItem = (i: { name: string; group?: string; category: { slug: string } }, limit = 3): BuyerGuide[] => {
  const text = `${i.group ?? ""} ${i.name}`;
  const exact = BUYER_GUIDES.filter((g) => g.grades.some(([fam, re]) => fam === i.category.slug && re.test(text)));
  const rest = guidesForFamilies([i.category.slug], limit).filter((g) => !exact.includes(g));
  return [...exact, ...rest].slice(0, limit);
};

export const relatedGuides = (g: BuyerGuide): BuyerGuide[] =>
  g.related.map((s) => {
    const r = getBuyerGuide(s);
    if (!r) throw new Error(`Unknown related guide ${s} on ${g.slug}`);
    return r;
  });

export const GUIDE_TOPICS = [...new Set(BUYER_GUIDES.map((g) => g.topic))];

/**
 * Short or alternative guide addresses people (and tools) guess, sent to the real guide with a
 * permanent 301 so they never land on the noindexed "Page not found" screen.
 */
export const GUIDE_ALIASES: Record<string, string> = {
  "xanthan-vs-guar-gum": "xanthan-gum-vs-guar-gum",
  "xanthan-vs-guar": "xanthan-gum-vs-guar-gum",
  "guar-gum-vs-xanthan-gum": "xanthan-gum-vs-guar-gum",
  "sodium-benzoate-vs-sorbate": "sodium-benzoate-vs-potassium-sorbate",
  "benzoate-vs-sorbate": "sodium-benzoate-vs-potassium-sorbate",
  "potassium-sorbate-vs-sodium-benzoate": "sodium-benzoate-vs-potassium-sorbate",
  "ip-bp-usp-grade": "ip-vs-bp-vs-usp-grade",
  "ip-vs-bp-vs-usp": "ip-vs-bp-vs-usp-grade",
  "natural-vs-alkalised-cocoa-powder": "natural-vs-alkalized-cocoa-powder",
  "natural-vs-alkalized-cocoa": "natural-vs-alkalized-cocoa-powder",
  "carrageenan-types": "carrageenan-kappa-iota-lambda",
  "hm-vs-lm-pectin": "high-vs-low-methoxyl-pectin",
  "wpc-vs-wpi": "wpc-80-vs-wpi-90",
  "wpc80-vs-wpi90": "wpc-80-vs-wpi-90",
  "modified-vs-native-starch": "native-vs-modified-starch",
  "sorbitol-vs-maltitol": "sorbitol-vs-maltitol-vs-erythritol",
  "gms-vs-dmg": "gms-vs-dmg-emulsifier",
  "baking-powder-vs-baking-soda": "baking-soda-vs-baking-powder",
  "how-to-read-coa": "how-to-read-a-coa",
  "read-a-coa": "how-to-read-a-coa",
  "reliable-chemical-supplier": "how-to-choose-a-reliable-chemical-supplier",
  "chemical-supplier-checklist": "how-to-choose-a-reliable-chemical-supplier",
  "chemical-manufacturer-vs-trader": "how-to-choose-a-reliable-chemical-supplier",
  "food-grade-vs-industrial-grade": "food-grade-vs-industrial-grade-chemicals",
  "food-grade-chemicals": "food-grade-vs-industrial-grade-chemicals",
  "industrial-grade-vs-food-grade": "food-grade-vs-industrial-grade-chemicals",
  "food-preservatives-list": "food-preservatives-list-ins-numbers",
  "preservatives-ins-numbers": "food-preservatives-list-ins-numbers",
  "citric-acid-vs-malic-acid": "food-acids-compared",
  "citric-vs-malic-vs-lactic-acid": "food-acids-compared",
  "citric-acid-vs-lactic-acid": "food-acids-compared",
  "tcp-vs-dcp": "stpp-vs-tcp-vs-dcp",
  "food-phosphates": "stpp-vs-tcp-vs-dcp",
  "imported-food-ingredients": "buying-imported-food-ingredients-in-india",
  "food-ingredient-importer-vs-trader": "buying-imported-food-ingredients-in-india",
};

export const guideAliasRules = (): [string, string][] =>
  Object.entries(GUIDE_ALIASES).map(([from, to]) => {
    if (!getBuyerGuide(to)) throw new Error(`Guide alias ${from} points to unknown guide ${to}`);
    return [`/guides/${from}`, `/guides/${to}`];
  });
