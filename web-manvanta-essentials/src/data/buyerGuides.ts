/**
 * Buyer guides (/guides/<slug>): question-led comparison pages that answer what purchase and
 * R&D teams search for ("sodium benzoate vs potassium sorbate", "IP vs BP vs USP"). Each guide
 * opens with a short direct answer, then a comparison table, detail and FAQs, and links the real
 * catalogue grades. Facts are kept to well-established, general knowledge: no dosages or limits.
 * Relative imports only: seoPages.ts (and so vite.config.ts) loads this file.
 */
import { ALL_ITEMS } from "./products";
import type { CatItem } from "./landingKit";
import { RESOURCE_GUIDES } from "./resourceGuides";
import { SMP_GUIDES } from "./smpGuides";

export const GUIDES_UPDATED = "2026-12-05";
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
  /** Official sources (regulators, standards bodies) linked under the detail. */
  sources?: { label: string; url: string }[];
  /** Step-by-step method, shown as a numbered list and marked up as HowTo. */
  howTo?: { name: string; steps: { name: string; text: string }[] };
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
      "INS 211 is sodium benzoate and INS 202 potassium sorbate. How they differ by pH, mould and yeast control and typical foods, and why many products use both.",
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
    title: "IP vs BP vs USP Grade: Comparison Table + Pharma vs Food Grade",
    description:
      "IP, BP and USP grades compared in one table: what each pharmacopoeia standard guarantees, how pharma grade differs from food grade, and which one to buy.",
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
        q: "Guar gum or xanthan gum: which is better?",
        a: "Neither is better for every product. Xanthan gum is better for sauces, dressings and acidic or heated products, where it suspends particles and stays stable. Guar gum costs less and thickens strongly in cold systems such as ice cream, dairy and bakery. Many recipes use the two together.",
      },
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
        title: "Inscosity B656 / B658 / B672",
        paras: [
          "Inscosity is our range of pregelatinised, cold-water-swelling modified starches from the USA. They thicken instantly in cold water or milk with no cooking, which suits instant fillings, creams and premixes. Tell us your product and we will confirm which of the three grades to trial.",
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
      {
        title: "Myverol 18-04 and Myverol P-06",
        paras: [
          "Myverol is the brand name of our monoglycerides from Malaysia. Myverol 18-04 is a distilled monoglyceride (DMG, INS 471) with a monoglyceride content of about 90%, so it works at a lower dose than GMS 40, especially for anti-staling in bread and cakes. Myverol P-06 is propylene glycol monostearate (PGMS), used for aeration in cakes and toppings. Both are packed in 25 kg bags.",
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
    title: "Preservatives List with INS Numbers: INS 200, 202, 211, 282",
    description:
      "The food preservatives list for India: INS 200, 202, 211, 282 and more, with what each preservative does, typical products and how to choose the right one.",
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
      "Citric (INS 330) vs lactic (270) vs malic acid (296), plus acetic and ascorbic: how each tastes and where it is used in drinks, sweets, dairy and sauces, in one table.",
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
    title: "TCP vs DCP: Food Phosphates & Calcium Salts (STPP, TCP, DCP)",
    description:
      "TCP vs DCP vs STPP explained: what tricalcium phosphate, dicalcium phosphate and sodium tripolyphosphate each do, with INS numbers, uses and food grades.",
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

  // ---- Manufacturer guides: written for owners and production heads of small and large units ----

  {
    slug: "namkeen-preservatives-and-antioxidants",
    name: "Preservatives and antioxidants for namkeen",
    topic: "Manufacturer guides",
    h1: "Which preservative is used in namkeen? Shelf life and rancidity for snack makers",
    lead: "Why namkeen, bhujia and chips go stale, which antioxidants and processing aids snack makers use, and what else keeps every pack tasting fresh.",
    title: "Preservative for Namkeen & Snacks | TBHQ, Shelf Life Guide",
    description:
      "Which preservative or antioxidant namkeen and snack makers use: why rancidity is the real problem, TBHQ (INS 319) and BHA (320), citric acid, anti-caking agents and packaging.",
    keywords:
      "preservative for namkeen, namkeen preservative, antioxidant for namkeen, TBHQ for namkeen, TBHQ for frying oil, how to increase shelf life of namkeen, namkeen rancidity, snacks shelf life, namkeen ke liye preservative, namkeen raw material supplier, bhujia ingredients, chips seasoning anti-caking, namkeen manufacturing raw materials India, snack ingredients supplier Delhi",
    answer:
      "Most namkeen does not need a classic preservative such as sodium benzoate, because it is dry and microbes struggle to grow. The real problem is rancidity: the fat taken up during frying oxidises and the snack tastes stale. Snack makers slow it with an antioxidant such as TBHQ (INS 319) or BHA (INS 320), well-kept frying oil and barrier, nitrogen-flushed packaging.",
    table: {
      caption: "Common namkeen shelf-life problems and what helps",
      head: ["Problem", "Usual cause", "What helps"],
      rows: [
        ["Stale, rancid smell", "Oxidation of the frying oil and fat in the snack", "Antioxidants (TBHQ, BHA), citric acid, fresh oil, low-oxygen packs"],
        ["Soft or soggy texture", "Moisture picked up after frying", "Cooling before packing, good seals, moisture-barrier film"],
        ["Seasoning lumps and caking", "Humidity and fine powders sticking together", "Anti-caking agents such as silica (INS 551) or TCP (INS 341(iii))"],
        ["Taste changes batch to batch", "Home-mixed seasonings and varying salt", "Ready seasoning blends, MSG, I+G, yeast extract"],
        ["Colour fading", "Light and oxygen", "Annatto (INS 160b) or other permitted colours, light-proof packs"],
        ["Mould on moist items", "Higher-moisture farsan, fillings and chutneys", "A permitted preservative such as a sorbate, where FSSAI allows it"],
      ],
    },
    sections: [
      {
        title: "Rancidity, not microbes, decides namkeen shelf life",
        paras: [
          "Fried namkeen, bhujia, mixtures and chips are low in moisture, so bacteria and moulds find it hard to grow. What changes over the weeks is the fat: oxygen, light, heat and traces of metal break it down and give the stale, cardboard or rancid smell that customers notice first.",
          "That is why snack makers talk about antioxidants rather than preservatives. A preservative such as sodium benzoate or potassium sorbate targets microbes and does little against rancidity.",
        ],
      },
      {
        title: "Antioxidants in frying oil and finished snacks",
        paras: [
          "TBHQ (INS 319) and BHA (INS 320) are the antioxidants most often used for frying oils and fats in snacks. TBHQ is known for holding up well at frying temperatures. Citric acid is often used alongside them because it binds the metal traces that speed up oxidation.",
          "An antioxidant only slows oxidation; it cannot rescue oil that has already broken down. Filtering oil, topping it up with fresh oil and not overheating it matter just as much.",
        ],
      },
      {
        title: "Packaging and handling",
        paras: [
          "Metallised or other barrier films, nitrogen flushing and tight seals keep oxygen, light and moisture away from the snack. Cooling the product fully before packing stops condensation inside the pack.",
          "Store seasonings and antioxidants sealed, in a cool and dry place, and use them in the order they arrive.",
        ],
      },
      {
        title: "Regulations in India",
        paras: [
          "FSSAI sets which antioxidants and preservatives are permitted in oils, fats and savoury snacks, and up to what level. Additives must be declared on the label by class and INS number, for example \"Antioxidant (INS 319)\". Check the current schedule for your product before finalising a formulation.",
        ],
      },
    ],
    grades: [
      ["acids-preservatives", /TBHQ|Citric|Ascorbic/],
      ["food-additives", /Silica|Tricalcium|Annatto/],
      ["flavours", /Seasoning|Monosodium|I \+ G|Yeast Extract|Ethnic/],
    ],
    faqs: [
      {
        q: "Namkeen ke liye kaun sa preservative use hota hai?",
        a: "For most dry, fried namkeen the main need is an antioxidant, not a preservative: TBHQ (INS 319) or BHA (INS 320) in the frying oil slows rancidity. Classic preservatives such as sodium benzoate are mainly for moist or acidic products. Permitted use and levels are set by FSSAI.",
      },
      {
        q: "How can I increase the shelf life of namkeen?",
        a: "Keep frying oil fresh and filtered, use a permitted antioxidant such as TBHQ, cool the product before packing, and pack in moisture- and oxygen-barrier film, ideally nitrogen-flushed. Validate the shelf life with your own storage trials.",
      },
      {
        q: "Why does my namkeen smell rancid after a few weeks?",
        a: "The fat in the snack is oxidising. Common causes are reused or overheated oil, no antioxidant, light or oxygen getting into the pack, and warm storage.",
      },
      {
        q: "Is TBHQ allowed in India?",
        a: "Yes. TBHQ (INS 319) is a permitted antioxidant in India for the foods and levels listed by FSSAI. Check the schedule for your product category.",
      },
      DOCS_FAQ,
    ],
    related: ["food-preservatives-list-ins-numbers", "sauce-and-ketchup-ingredients", "raw-materials-for-small-food-manufacturers"],
  },

  {
    slug: "sauce-and-ketchup-ingredients",
    name: "Ingredients for sauce and ketchup makers",
    topic: "Manufacturer guides",
    h1: "What ingredients do sauce and ketchup manufacturers need?",
    lead: "The thickeners, acids, preservatives and flavour enhancers behind tomato ketchup, chilli and soy sauces, chutneys and pickles, and how each one is chosen.",
    title: "Sauce & Ketchup Manufacturing Ingredients | Thickener, Preservative",
    description:
      "Ingredients for sauce and ketchup manufacturing: xanthan gum, guar and modified starch for body, acetic and citric acid, sodium benzoate (INS 211), MSG and caramel colour.",
    keywords:
      "ketchup manufacturing ingredients, sauce manufacturing raw materials, preservative for ketchup, preservative for sauce, thickener for sauce, xanthan gum for ketchup, modified starch for sauces, acetic acid for sauce, ketchup mein kaun sa preservative, sauce water separation, chilli sauce ingredients, soy sauce ingredients, pickle preservative, chutney thickener, sauce ingredients supplier India",
    answer:
      "Besides the tomato, chilli or fruit base, a sauce or ketchup line needs four groups of ingredients: a thickener (xanthan gum, guar gum or modified starch) for body and cling, an acid (acetic or citric) for taste and safety, a preservative suited to that acidity, usually sodium benzoate (INS 211), and, for some styles, flavour enhancers or caramel colour.",
    table: {
      caption: "Sauce and ketchup ingredients by job",
      head: ["Job", "Common ingredients", "INS"],
      rows: [
        ["Thickening and cling", "Xanthan gum, guar gum, sodium CMC", "415, 412, 466"],
        ["Body and gloss", "Modified starches", "14xx series"],
        ["Acidity and tang", "Acetic, citric and lactic acid", "260, 330, 270"],
        ["Preservation", "Sodium benzoate, potassium sorbate", "211, 202"],
        ["Savoury taste", "MSG, I+G, yeast extract, soy sauce powder", "621, 635, –, –"],
        ["Colour", "Caramel (burnt sugar)", "150 series"],
      ],
    },
    sections: [
      {
        title: "Getting viscosity that holds",
        paras: [
          "Xanthan gum keeps its thickness through heat, acid and salt, which is why it is the usual choice for sauces that are hot-filled and stored for months. Guar gum is a cost-effective partner that adds body. Modified starches give a glossy, spoonable texture and are made to resist acid, heat and the shear of pumps and fillers better than native starch.",
          "Many ketchups and sauces combine a gum with a starch. Trial the pair in your own recipe and process, because cooking time, acidity and pumping all change the final viscosity.",
        ],
      },
      {
        title: "Acidity and preservation go together",
        paras: [
          "The lower the pH, the better sodium benzoate works, so the acid you choose and how much of it you use also decide how well the sauce keeps. Acetic acid (vinegar) gives the familiar ketchup and pickle sharpness, citric acid a cleaner, fruitier tang.",
          "Potassium sorbate is often added alongside benzoate to cover moulds and yeasts. Confirm any combination with shelf-life trials.",
        ],
      },
      {
        title: "Why sauces release water",
        paras: [
          "Water separating on top of a sauce or ketchup usually means the thickener system is not strong enough for the product's acidity, process or storage time, or the starch has broken down. Adding or raising xanthan gum, or moving to a more resistant modified starch, are the usual fixes to test.",
        ],
      },
      {
        title: "Regulations in India",
        paras: [
          "FSSAI has product standards for items such as tomato ketchup and sauces, and lists the additives and levels permitted in each. Declare additives on the label by class and INS number, and check the current regulations for your product.",
        ],
      },
    ],
    grades: [
      ["gums", /Xanthan|Guar|CMC/],
      ["starch", /Inscosity|Mayofix/],
      ["acids-preservatives", /Acetic|Citric|Lactic|Benzoate|Sorbate/],
      ["flavours", /Monosodium|I \+ G|Yeast Extract|Soy Sauce/],
      ["sweeteners", /Burnt Sugar/],
    ],
    faqs: [
      {
        q: "Ketchup mein kaun sa preservative dalte hain?",
        a: "Tomato ketchup and acidic sauces usually use sodium benzoate (INS 211), sometimes together with potassium sorbate (INS 202). Permitted levels are set by FSSAI for each product.",
      },
      {
        q: "Which thickener is best for ketchup and sauces?",
        a: "Xanthan gum is the most widely used because it stays stable through heat, acid and salt. Modified starch adds body and gloss, and guar gum adds thickness at lower cost. Many recipes combine a gum and a starch.",
      },
      {
        q: "Why is water separating from my sauce?",
        a: "The thickener system is usually too weak for the product's acidity, processing or storage time. Testing more xanthan gum or a more acid- and heat-resistant modified starch normally solves it.",
      },
      {
        q: "Which acid is used in pickles and sauces?",
        a: "Acetic acid (INS 260) for the classic vinegar sharpness, citric acid (INS 330) for a fruitier tang, and lactic acid (INS 270) for a milder sourness.",
      },
      DOCS_FAQ,
    ],
    related: ["sodium-benzoate-vs-potassium-sorbate", "xanthan-gum-vs-guar-gum", "native-vs-modified-starch"],
  },

  {
    slug: "bakery-raw-materials-list",
    name: "Bakery raw materials list",
    topic: "Manufacturer guides",
    h1: "Bakery raw materials list: what bread, cake, biscuit and rusk makers buy",
    lead: "A practical list of the raw materials bakeries buy beyond flour, sugar and fat, grouped by product, with what each one does.",
    title: "Bakery Raw Materials List | Bread, Cake & Biscuit Ingredients",
    description:
      "Bakery raw materials list for bread, cake, biscuit and rusk makers: yeast, baking powder, ammonium bicarbonate, GMS, DATEM, SSL, cake gel, calcium propionate, cocoa and more.",
    keywords:
      "bakery raw materials list, bakery raw material supplier, bakery ingredients list, bread ingredients list, cake ingredients supplier, biscuit raw materials, rusk ingredients, bread improver ingredients, bakery emulsifier, preservative for bread, calcium propionate for bread, bakery raw material dealers, bakery ka raw material, bakery ingredients wholesaler India, bakery raw material supplier Delhi",
    answer:
      "Beyond flour, sugar and fat, a bakery buys yeast or chemical leaveners (baking soda, baking powder, ammonium bicarbonate), emulsifiers (GMS, DMG, DATEM, SSL or a cake gel), a preservative such as calcium propionate for bread, milk solids, cocoa, flavours and colours. What you need depends on whether you make bread, cakes, biscuits or rusk.",
    table: {
      caption: "Bakery raw materials by product (beyond flour, sugar and fat)",
      head: ["Product", "Key raw materials"],
      rows: [
        ["Bread, buns and pav", "Instant or compressed yeast, DATEM or SSL, DMG or GMS, vital wheat gluten, calcium propionate"],
        ["Cakes and sponges", "Cake gel or sponge emulsifier, GMS, baking powder, sorbitol, egg powder, flavours"],
        ["Biscuits and cookies", "Sodium and ammonium bicarbonate, shortening, milk powder, cocoa, flavours"],
        ["Rusk and toast", "Yeast, emulsifiers, wheat fibre or multigrain mix, flavours"],
        ["Creams and fillings", "Shortening, icing sugar, cocoa, starch, potassium sorbate, flavours"],
      ],
    },
    sections: [
      {
        title: "Leavening: yeast or chemical",
        paras: [
          "Bread, buns, pav and rusk rise with yeast. Instant dry yeast keeps for months sealed and is easy to store; compressed yeast is preferred by some bakers for flavour and must be kept refrigerated.",
          "Cakes and biscuits rise with chemical leaveners: baking powder for cakes and muffins, and sodium and ammonium bicarbonate for biscuits and cookies, where ammonium bicarbonate gives a light, crisp bite.",
        ],
      },
      {
        title: "Emulsifiers and improvers",
        paras: [
          "In bread, DATEM and SSL strengthen dough for better volume, while DMG and GMS keep the crumb soft for longer. In cakes, a cake gel or sponge emulsifier helps batter whip quickly and hold air for a fine, even crumb.",
        ],
      },
      {
        title: "Preservatives in bakery",
        paras: [
          "Calcium propionate is the usual mould inhibitor for bread because it does not stop baker's yeast. Sorbates are used in cakes, fillings and toppings instead, as they also slow yeast in dough.",
        ],
      },
      {
        title: "Buying tips for growing bakeries",
        paras: [
          "Ask for samples and run them on your own line before switching grades, and keep one approved grade per ingredient so your products taste the same every day. Ask for a specification and a certificate of analysis with each lot, and check the country of origin.",
          "FSSAI sets which additives are permitted in bread, biscuits and cakes and at what level, and every additive must be declared on the label by class and INS number.",
        ],
      },
    ],
    grades: [
      ["bakery-ingredients", /Yeast|Baking Powder|Bicarbonate|SAPP|Monocalcium|Egg Powder|Fibre|Multigrain/],
      ["emulsifiers", /GMS|DATEM|SSL|Stearoyl|Sponge|DMG|Lecithin/],
      ["acids-preservatives", /Propionate|Sorbate/],
      ["fatty-esters", /Shortening|Margarine/],
      ["plant-proteins", /Vital Wheat Gluten/],
      ["dairy-ingredients", /Butter \(Salted/],
      ["sweeteners", /Malt Extract|Demerara/],
      ["flavours", /Thermarome/],
    ],
    faqs: [
      {
        q: "Bakery ka raw material kahan se kharidein?",
        a: "Buy from a supplier who states the country of origin and shares a specification and certificate of analysis for each grade. Manvanta Essentials supplies bakery raw materials (yeast, leaveners, emulsifiers, preservatives, fats, cocoa and more) to bakeries across India from Delhi.",
      },
      {
        q: "Which preservative is used in bread?",
        a: "Calcium propionate (INS 282) is the usual choice for bread because it inhibits mould without stopping baker's yeast. Permitted levels are set by FSSAI.",
      },
      {
        q: "Which emulsifier is used in bread?",
        a: "DATEM (INS 472e) and SSL (INS 481(i)) strengthen the dough for volume; DMG and GMS (INS 471) keep the crumb soft. Many bread improvers combine a strengthener with a softener.",
      },
      {
        q: "Instant dry yeast or compressed yeast: which is better?",
        a: "Both raise bread well. Instant dry yeast is easier to store and keeps longer; compressed yeast must stay refrigerated and is used soon after delivery. Many large bakeries use instant dry yeast for convenience.",
      },
      DOCS_FAQ,
    ],
    related: ["gms-vs-dmg-emulsifier", "datem-emulsifier-guide", "cake-gel-emulsifier-guide"],
  },

  {
    slug: "ice-cream-stabilisers-and-emulsifiers",
    name: "Ice cream stabilisers and emulsifiers",
    topic: "Manufacturer guides",
    h1: "Ice cream stabilisers and emulsifiers: a guide for ice cream and kulfi makers",
    lead: "What stabilisers and emulsifiers do in ice cream, frozen desserts and kulfi, why ice cream turns icy, and when a ready blended system makes sense.",
    title: "Ice Cream Stabiliser & Emulsifier Guide | For Ice Cream Makers",
    description:
      "Ice cream stabilisers (guar, locust bean gum, carrageenan, CMC) and emulsifiers (INS 471): what they do, why ice cream gets icy, and ice cream vs frozen dessert in India.",
    keywords:
      "ice cream stabiliser, ice cream stabilizer, ice cream emulsifier, stabiliser for ice cream, ice cream stabiliser supplier India, ice cream raw materials, kulfi stabiliser, frozen dessert ingredients, why ice cream is icy, guar gum for ice cream, locust bean gum ice cream, carrageenan ice cream, GMS for ice cream, ice cream vs frozen dessert India, ice cream ingredients supplier Delhi",
    answer:
      "Stabilisers such as guar gum, locust bean gum, carrageenan and sodium CMC bind water, slow the growth of ice crystals and give body and melt resistance. Emulsifiers such as mono- and diglycerides (INS 471) help the fat structure form during freezing, for a drier, smoother scoop. Many makers buy a ready blended stabiliser and emulsifier system.",
    table: {
      caption: "Ice cream stabilisers and emulsifiers compared",
      head: ["Ingredient", "INS", "Main role in ice cream"],
      rows: [
        ["Guar gum", "412", "Thickens the mix, slows ice crystal growth"],
        ["Locust bean gum", "410", "Smooth body and good resistance to heat shock"],
        ["Carrageenan", "407", "Stops whey separating from the mix"],
        ["Sodium CMC", "466", "Body and chew, controls ice crystals"],
        ["Mono- and diglycerides (GMS, DMG)", "471", "Fat structure, dryness, smoother texture"],
        ["Milk solids and sugars", "–", "Body, sweetness and a softer frozen texture"],
      ],
    },
    sections: [
      {
        title: "Why ice cream turns icy and hard",
        paras: [
          "Every time ice cream warms slightly and refreezes, during transport, in a shop freezer or when the door is opened, small ice crystals melt and regrow larger. Over time the texture turns coarse and icy. Stabilisers hold water and slow this regrowth; they cannot stop it if the cold chain is poor.",
          "Too little milk solids or sugar, or a mix that is not aged before freezing, can also give a hard, icy product.",
        ],
      },
      {
        title: "Single gums or a ready system",
        paras: [
          "Most ice cream stabilisers are blends, because each gum does a different job. A ready blended stabiliser and emulsifier system saves weighing several ingredients and keeps batches consistent; single gums give more control for makers who formulate their own.",
        ],
      },
      {
        title: "Ice cream, frozen dessert and kulfi in India",
        paras: [
          "Under FSSAI rules, ice cream is made with milk fat. A product made partly or wholly with vegetable fat is a frozen dessert or frozen confection and must be labelled that way. Kulfi has its own traditional style, built on concentrated milk solids and Indian flavours such as cardamom.",
          "Check the current FSSAI standards for your product category, including permitted stabilisers and emulsifiers.",
        ],
      },
    ],
    grades: [
      ["emulsifiers", /Ice Cream|GMS|DMG/],
      ["gums", /Guar|Locust|CMC/],
      ["dairy-ingredients", /Skimmed|Whole Milk|Anhydrous|Mawa/],
      ["sweeteners", /Glucose Powder|Liquid Glucose/],
      ["food-additives", /Non-Dairy/],
      ["flavours", /Cardamom/],
    ],
    faqs: [
      {
        q: "Which stabiliser is best for ice cream?",
        a: "There is no single best gum: most ice creams use a blend of guar gum, locust bean gum, carrageenan or CMC with an emulsifier such as INS 471. A ready blended system is the simplest start; test it in your own mix.",
      },
      {
        q: "Why is my ice cream icy?",
        a: "Usually because of temperature swings in storage and transport, which grow ice crystals, or because the mix is low in stabiliser, milk solids or sugar. Improve the cold chain first, then review the stabiliser.",
      },
      {
        q: "What is the difference between ice cream and frozen dessert in India?",
        a: "Ice cream is made with milk fat. A product made with vegetable fat is a frozen dessert or frozen confection and must be labelled that way under FSSAI rules.",
      },
      {
        q: "Do you supply ingredients for kulfi?",
        a: "Yes. The catalogue includes milk powders, milk and mawa compound, cardamom flavour, sweeteners and stabilisers used by kulfi makers.",
      },
      DOCS_FAQ,
    ],
    related: ["carrageenan-kappa-iota-lambda", "gms-vs-dmg-emulsifier", "xanthan-gum-vs-guar-gum"],
  },

  {
    slug: "cosmetic-raw-materials-guide",
    name: "Raw materials for cosmetics makers",
    topic: "Manufacturer guides",
    h1: "Glycerine, sorbitol, xanthan and more: raw materials for cosmetics and personal care makers",
    lead: "Which common food and pharmacopoeia-grade materials cosmetic, toothpaste and personal care makers buy, what each one does, and what to check before you approve a grade.",
    title: "Cosmetic Raw Materials Supplier India | Glycerine, Sorbitol, Xanthan",
    description:
      "Raw materials for cosmetics and personal care makers in India: glycerine, sorbitol, propylene glycol, xanthan gum, HPMC, citric and lactic acid, cocoa butter, MCT oil and more.",
    keywords:
      "cosmetic raw materials supplier India, cosmetic raw material supplier Delhi, glycerine for cosmetics, sorbitol for toothpaste, propylene glycol for cosmetics, xanthan gum for cosmetics, HPMC for shampoo, citric acid for cosmetics, lactic acid for skin care, cocoa butter for lip balm, MCT oil for cosmetics, personal care raw materials, soap making raw materials, toothpaste raw materials, cosmetic chemicals supplier",
    answer:
      "Many cosmetic and personal care products use the same basic materials as food and pharma: glycerine, sorbitol and propylene glycol as humectants, xanthan gum and HPMC as thickeners, citric and lactic acid to adjust pH, cocoa butter and MCT oil as emollients, and calcium carbonate in toothpaste. Check each grade's specification against your product's requirements.",
    table: {
      caption: "Common raw materials for cosmetics and personal care",
      head: ["Material", "Main role", "Typical products"],
      rows: [
        ["Glycerine", "Humectant (holds moisture)", "Creams, lotions, soaps, toothpaste"],
        ["Sorbitol", "Humectant, sweetness", "Toothpaste, mouthwash, creams"],
        ["Propylene glycol", "Humectant, solvent", "Lotions, hair products, fragrance bases"],
        ["Xanthan gum, HPMC, sodium CMC", "Thickeners and stabilisers", "Gels, face washes, shampoos, toothpaste"],
        ["Citric and lactic acid", "pH adjustment", "Skin care, shampoos, washes"],
        ["Sodium benzoate, potassium sorbate", "Preservatives at low pH", "Rinse-off and water-based products"],
        ["Cocoa butter, MCT oil", "Emollients", "Lip balms, body butters, oils"],
        ["Calcium carbonate", "Mild abrasive, filler", "Toothpaste and powders"],
        ["Tapioca and maize starch", "Absorbent, soft feel", "Dry shampoo, body powders"],
      ],
    },
    sections: [
      {
        title: "Food and pharmacopoeia grades for cosmetics",
        paras: [
          "Manvanta Essentials supplies these materials in the grade stated on each product page: food grade, or IP, BP or USP grade where marked. We do not sell a separately labelled \"cosmetic grade\". Food and pharmacopoeia specifications usually set tighter limits on purity and contaminants than technical or industrial grades.",
          "Your quality team should approve each grade from its specification and certificate of analysis for the product it goes into.",
        ],
      },
      {
        title: "Choosing a thickener",
        paras: [
          "Xanthan gum gives clear to slightly hazy gels that stay stable across a wide pH range and with salt. HPMC and methylcellulose give smooth, clear thickening and some film-forming, and sodium CMC is a long-standing toothpaste binder. Test them in your own base, because surfactants and salts change how each one thickens.",
        ],
      },
      {
        title: "Regulations in India",
        paras: [
          "Cosmetics in India are regulated under the Drugs and Cosmetics Act, 1940 and the Cosmetics Rules, 2020, overseen by CDSCO, and many ingredients and products have BIS standards. Check the rules and standards for your product before you finalise a formulation.",
        ],
      },
    ],
    grades: [
      ["food-additives", /Glycerine|Propylene|Calcium Carbonate/],
      ["polyols", /Sorbitol/],
      ["gums", /Xanthan|HPMC|Methylcellulose|CMC/],
      ["acids-preservatives", /Citric|Lactic|Benzoate|Sorbate/],
      ["cocoa-powder", /Cocoa Butter/],
      ["fatty-esters", /MCT/],
      ["starch", /Tapioca|Maize Starch/],
    ],
    faqs: [
      {
        q: "Can food-grade glycerine be used in cosmetics?",
        a: "Food-grade and IP-grade glycerine are widely used in creams, lotions, soaps and toothpaste. Your quality team should confirm the specification meets your product's requirements and the relevant standards.",
      },
      {
        q: "Do you supply cosmetic-grade chemicals?",
        a: "We supply food-grade and, where marked, IP, BP or USP-grade materials that cosmetic makers commonly use, such as glycerine, sorbitol, propylene glycol, xanthan gum and citric acid. We do not sell a separately labelled cosmetic grade.",
      },
      {
        q: "Which thickener is used in gels and face washes?",
        a: "Xanthan gum, HPMC and sodium CMC are common choices. Xanthan is stable across a wide pH range; HPMC gives smooth, clear thickening. Test each in your own base.",
      },
      {
        q: "Do you supply cocoa butter for lip balm and body butter?",
        a: "Yes. Natural cocoa butter is in the catalogue, with its country of origin on the product page.",
      },
      DOCS_FAQ,
    ],
    related: ["ip-vs-bp-vs-usp-grade", "food-grade-vs-industrial-grade-chemicals", "how-to-read-a-coa"],
  },

  {
    slug: "ins-200-sorbic-acid",
    name: "INS 200 (sorbic acid)",
    topic: "Preservatives",
    h1: "What is INS 200? Sorbic acid explained, and how it differs from INS 202",
    lead: "What the preservative INS 200 is, where it is used, and how it compares with potassium sorbate (INS 202) and sodium benzoate (INS 211).",
    title: "INS 200 Preservative: Sorbic Acid Uses, Limits & INS 200 vs 202",
    description:
      "INS 200 is sorbic acid, a preservative that stops moulds and yeasts in cheese, bakery, jams and sauces. Compare INS 200 vs 202 and 211 with FSSAI limits.",
    keywords:
      "INS 200, INS 200 preservative, ins200, sorbic acid, sorbic acid uses, INS 200 vs INS 202, INS 200 and 202, sorbic acid vs potassium sorbate, preservative 200, E200, sorbic acid supplier India, sorbic acid food grade, INS 200 in food",
    answer:
      "INS 200 is sorbic acid, a preservative that slows the growth of moulds and yeasts. INS 202 is potassium sorbate, its potassium salt, which dissolves far more easily in water and is therefore more common in liquid products. Both work best in acidic to mildly acidic foods such as cheese, bakery fillings, jams, sauces and beverages.",
    table: {
      caption: "INS 200, INS 202 and INS 211 compared",
      head: ["", "Sorbic acid (INS 200)", "Potassium sorbate (INS 202)", "Sodium benzoate (INS 211)"],
      rows: [
        ["What it is", "The acid itself", "Potassium salt of sorbic acid", "Sodium salt of benzoic acid"],
        ["Solubility in water", "Poor", "High", "High"],
        ["Main targets", "Moulds and yeasts", "Moulds and yeasts", "Yeasts, moulds, some bacteria"],
        ["Typical use", "Dry mixes, fat-based products, cheese and bakery surfaces", "Beverages, syrups, jams, fillings, sauces", "Acidic drinks, squashes, ketchup, pickles"],
        ["Label example", "Preservative (200)", "Preservative (202)", "Preservative (211)"],
      ],
    },
    sections: [
      {
        title: "Sorbic acid or potassium sorbate?",
        paras: [
          "Both give the same active preservative in the food. Sorbic acid dissolves poorly in water, so it suits dry blends, fat-rich products and surface treatment. Potassium sorbate dissolves readily, so it is the usual pick for drinks, syrups, jams and fillings.",
          "Like other sorbates, sorbic acid slows baker's yeast, so yeast-raised bread usually uses calcium propionate instead.",
        ],
      },
      {
        title: "INS 200 is not vitamin C",
        paras: [
          "Sorbic acid is often confused with ascorbic acid because the names sound alike. Ascorbic acid is vitamin C (INS 300) and is used as an antioxidant and nutrient, not as a mould inhibitor.",
        ],
      },
      {
        title: "Regulations and storage",
        paras: [
          "FSSAI lists the foods in which sorbic acid and its salts are permitted and the maximum levels, usually as a combined sorbate limit. Check the current schedule for your product. Keep sorbic acid sealed, cool, dry and away from light.",
        ],
      },
    ],
    grades: [
      ["acids-preservatives", /Sorbic|Sorbate|Benzoate|Propionate|Ascorbic/],
    ],
    faqs: [
      {
        q: "What is INS 200 in food?",
        a: "INS 200 is sorbic acid, a preservative that protects foods such as cheese, bakery products, jams, sauces and beverages against moulds and yeasts.",
      },
      {
        q: "What is the difference between INS 200 and INS 202?",
        a: "INS 200 is sorbic acid; INS 202 is potassium sorbate, its potassium salt. They protect in the same way, but potassium sorbate dissolves easily in water and sorbic acid does not.",
      },
      {
        q: "Is INS 200 safe?",
        a: "Sorbic acid is a permitted preservative in India for the foods and levels FSSAI lists, and it is included in the Codex Alimentarius food additive standards.",
      },
      {
        q: "Is sorbic acid the same as ascorbic acid?",
        a: "No. Sorbic acid (INS 200) is a preservative; ascorbic acid (INS 300) is vitamin C, used as an antioxidant and nutrient.",
      },
      DOCS_FAQ,
    ],
    related: ["sodium-benzoate-vs-potassium-sorbate", "food-preservatives-list-ins-numbers", "food-acids-compared"],
  },

  {
    slug: "datem-emulsifier-guide",
    name: "DATEM emulsifier",
    topic: "Emulsifiers",
    h1: "What is DATEM (INS 472e)? Uses in bread, and how it compares with SSL and GMS",
    lead: "What DATEM does in bread, buns and pav, when bakers choose it over SSL or GMS, and what to check when you buy it.",
    title: "DATEM Emulsifier (INS 472e) | Uses in Bread, DATEM vs SSL",
    description:
      "DATEM (INS 472e) is a dough strengthener for bread, buns and pav. How it works, DATEM vs SSL vs GMS, and DATEM grades supplied to bakeries across India.",
    keywords:
      "DATEM, DATEM emulsifier, DATEM INS 472e, DATEM uses in bread, DATEM vs SSL, DATEM supplier India, DATEM manufacturers in India, DATEM powder, DATEM liquid, dough strengthener, bread improver emulsifier, E472e, diacetyl tartaric acid esters of mono and diglycerides",
    answer:
      "DATEM (diacetyl tartaric acid esters of mono- and diglycerides, INS 472e) is a dough strengthener. It reinforces the gluten network so bread, buns and pav hold gas, rise higher and keep their shape. SSL (INS 481(i)) also strengthens dough and softens crumb, while GMS and DMG (INS 471) mainly keep the crumb soft for longer.",
    table: {
      caption: "DATEM, SSL and GMS/DMG compared",
      head: ["", "DATEM", "SSL", "GMS / DMG"],
      rows: [
        ["INS", "472e", "481(i)", "471"],
        ["Main job", "Dough strength and volume", "Dough strength and softer crumb", "Crumb softness, slower staling"],
        ["Best for", "Bread, buns, pav, high-fibre and frozen dough", "Bread and buns", "Bread, cakes, biscuits"],
        ["Often combined with", "DMG or GMS", "DMG or GMS", "DATEM or SSL"],
      ],
    },
    sections: [
      {
        title: "How DATEM works",
        paras: [
          "DATEM interacts with gluten proteins and strengthens the dough, so it tolerates mixing, proving and handling better and keeps more of the gas produced by yeast. The result is higher volume, a finer crumb and a loaf that holds its shape, which is especially useful for weaker flours, high-fibre breads and frozen doughs.",
        ],
      },
      {
        title: "DATEM or SSL?",
        paras: [
          "Both strengthen dough. DATEM is usually chosen when volume and dough tolerance matter most; SSL adds noticeable crumb softness as well. Many bread improvers combine a strengthener (DATEM or SSL) with a softener (DMG or GMS). Trial them on your own flour and process.",
        ],
      },
      {
        title: "Buying DATEM in India",
        paras: [
          "DATEM is sold in India as imported and locally made grades. Ask for the specification, a certificate of analysis for the lot and the country of origin, and check whether the fat source suits your vegetarian or other labelling needs. FSSAI sets where DATEM may be used and at what level.",
        ],
      },
    ],
    grades: [
      ["emulsifiers", /DATEM|Stearoyl|SSL|GMS|DMG/],
      ["plant-proteins", /Vital Wheat Gluten/],
    ],
    faqs: [
      {
        q: "What is DATEM used for?",
        a: "DATEM (INS 472e) is used mainly in bread, buns and pav to strengthen dough, so it holds more gas and gives higher volume and a finer crumb.",
      },
      {
        q: "What is the difference between DATEM and SSL?",
        a: "Both strengthen dough. DATEM is chosen mainly for volume and dough tolerance; SSL (INS 481(i)) also gives a softer crumb. They are often combined with DMG or GMS.",
      },
      {
        q: "Is DATEM vegetarian?",
        a: "It depends on the fat source used to make the mono- and diglycerides. Ask your supplier for the specification and source declaration of the exact grade.",
      },
      {
        q: "Do you supply DATEM in India?",
        a: "Yes. DATEM is in the catalogue, with its country of origin shown on the product page and specifications shared on request.",
      },
      DOCS_FAQ,
    ],
    related: ["gms-vs-dmg-emulsifier", "bakery-raw-materials-list", "cake-gel-emulsifier-guide"],
  },

  {
    slug: "cake-gel-emulsifier-guide",
    name: "Cake gel and sponge emulsifiers",
    topic: "Emulsifiers",
    h1: "Cake gel emulsifier: what it does, and how it differs from GMS",
    lead: "What a cake gel or sponge emulsifier does in batter, when to use it instead of GMS, and what it can and cannot do for eggless cakes.",
    title: "Cake Gel vs Sponge Emulsifier: Activated Cake Emulsifier Guide",
    description:
      "Cake gel (sponge or activated cake emulsifier) vs GMS: how each works in cake batter, all-in-one mixing, eggless cakes, and which cake emulsifier to buy.",
    keywords:
      "cake gel emulsifier, cake gel, sponge emulsifier, activated cake emulsifier, emulsifier for cake, cake emulsifier supplier, cake emulsifier in India, cake gel vs GMS, GMS for cake, emulsifier for eggless cake, sponge cake improver, baking emulsifier in India, Admul sponge emulsifier",
    answer:
      "A cake gel, also called a sponge or activated cake emulsifier, is a ready emulsifier paste that helps batter whip quickly and hold air. It gives sponges a fine, even crumb and makes all-in-one mixing easier. GMS (glycerol monostearate, INS 471) is a single emulsifier, usually a powder, mainly used for softness and texture.",
    table: {
      caption: "Cake gel and GMS compared",
      head: ["", "Cake gel / sponge emulsifier", "GMS"],
      rows: [
        ["Form", "Paste or gel", "Powder or flakes"],
        ["Main job", "Fast whipping, stable air bubbles, fine crumb", "Softness, texture, slower staling"],
        ["Mixing", "All-in-one batter mixing", "Usually added with the fat or creamed"],
        ["Typical products", "Sponges, Swiss rolls, muffins, eggless cakes", "Cakes, bread, biscuits, ice cream"],
      ],
    },
    sections: [
      {
        title: "How a cake gel works",
        paras: [
          "A cake gel typically combines emulsifiers such as mono- and diglycerides (INS 471), polyglycerol esters (INS 475) or propylene glycol esters (INS 477) in a water and sorbitol base. The emulsifiers sit at the surface of air bubbles and keep them small and stable, so all ingredients can be whipped together in one step and the batter keeps its volume in the oven.",
        ],
      },
      {
        title: "Cake gels in eggless cakes",
        paras: [
          "Eggless cakes lose the foaming and structure that egg protein gives. A cake gel helps the batter hold air, but it does not replace egg protein, so eggless recipes also adjust leavening, milk solids and sometimes starch or protein. Trial the full recipe, not just the emulsifier.",
        ],
      },
      {
        title: "Choosing and storing",
        paras: [
          "Cake gels differ in strength and in how fast they whip, so compare samples on your own mixer and recipe. Keep tubs closed and follow the storage advice on the specification, because a gel that dries out or separates whips poorly.",
        ],
      },
    ],
    grades: [
      ["emulsifiers", /Sponge|GMS|PGMS|DMG/],
      ["bakery-ingredients", /Baking Powder|Egg Powder/],
      ["polyols", /Sorbitol/],
    ],
    faqs: [
      {
        q: "What is a sponge emulsifier?",
        a: "It is another name for a cake gel: a ready emulsifier paste that helps cake batter whip quickly and hold air for a light, fine-textured sponge.",
      },
      {
        q: "Can I use GMS instead of cake gel?",
        a: "GMS improves softness and texture, but on its own it does not give the fast, stable whipping of a cake gel. Many bakeries use a cake gel for sponges and GMS in other cakes and bread.",
      },
      {
        q: "Is a cake gel needed for eggless cakes?",
        a: "It is not essential, but it helps eggless batter hold air. Eggless recipes usually also adjust leavening and milk solids, so trial the whole recipe.",
      },
      {
        q: "Do you supply Admul sponge emulsifier?",
        a: "Yes. Admul Emulsifier Sponge 5306 is in the catalogue, along with GMS 40, PGMS and DMG.",
      },
      DOCS_FAQ,
    ],
    related: ["gms-vs-dmg-emulsifier", "bakery-raw-materials-list", "baking-soda-vs-baking-powder"],
  },

  {
    slug: "raw-materials-for-small-food-manufacturers",
    name: "Buying raw materials as a small food manufacturer",
    topic: "Manufacturer guides",
    h1: "How small food manufacturers in India can buy raw materials with confidence",
    lead: "A step-by-step checklist for new and growing food businesses, from FSSAI registration to samples, documents and labels, so every batch is safe and consistent.",
    title: "Raw Materials for Small Food Manufacturers in India | Checklist",
    description:
      "How small and new food manufacturers in India should buy raw materials: FSSAI registration, food-grade ingredients, origin, specifications, COA, samples, batch records and labels.",
    keywords:
      "raw materials for food manufacturing, food business raw material supplier, small food manufacturer India, starting a food manufacturing business, food processing unit raw materials, food ingredients for startups, food grade raw material supplier, FSSAI licence for food manufacturing, where to buy food ingredients in bulk, food raw material wholesaler India, food chemicals for small business, MSME food manufacturer ingredients",
    answer:
      "Start with an FSSAI registration or licence, then buy only food-grade ingredients from a supplier who states the country of origin and shares a specification and certificate of analysis (COA) for each lot. Test samples in your own recipe before you commit, record the batch numbers you use, and declare every additive on your label by its class and INS number.",
    table: {
      caption: "A buying checklist for small food manufacturers",
      head: ["Step", "What to do", "Why it matters"],
      rows: [
        ["1. FSSAI", "Get the registration or licence that fits your business", "Needed to make and sell food; suppliers and buyers may ask for it"],
        ["2. Grade", "Buy food grade (or IP/BP/USP where needed), never technical grade", "Technical grades are not made for food"],
        ["3. Documents", "Ask for the specification and a COA for each lot", "Proves what you received matches what you approved"],
        ["4. Origin", "Know the country of origin of each grade", "Affects quality, consistency and labelling"],
        ["5. Samples", "Trial samples in your own recipe and process", "Grades with the same name can behave differently"],
        ["6. Records", "Note the batch number of every ingredient you use", "Lets you trace and fix any problem quickly"],
        ["7. Label", "Declare additives by class and INS number", "Required by FSSAI labelling rules"],
      ],
    },
    sections: [
      {
        title: "Food grade, every time",
        paras: [
          "The same chemical name can be sold in food, pharmacopoeia and technical grades. Only food grade (or IP, BP or USP where your product needs it) is made and tested for use in food. A cheaper technical grade can carry impurities your product and your customers should never see.",
        ],
      },
      {
        title: "Fewer suppliers, more consistency",
        paras: [
          "Small units often buy from many shops and get a slightly different ingredient each time, which shows up as a product that tastes or behaves differently. Approving one grade per ingredient, and buying it from a supplier who can supply it again and again, keeps every batch the same.",
          "A trader or dealer that covers several ingredient families can also give one quotation, one invoice and one contact for documents.",
        ],
      },
      {
        title: "Ask before you buy",
        paras: [
          "Good questions to ask any supplier: Which grade is this, and who made it? What is the country of origin? Can I see the specification and a recent COA? Will the next lot be the same grade? A reliable supplier answers all of them in writing.",
        ],
      },
    ],
    grades: [
      ["acids-preservatives", /Citric|Benzoate|Potassium Sorbate|Calcium Propionate/],
      ["gums", /Xanthan Gum 80/],
      ["flavours", /Monosodium/],
    ],
    faqs: [
      {
        q: "Do I need an FSSAI licence to start food manufacturing?",
        a: "Yes. Every food business in India needs an FSSAI registration or licence; the type depends on the size and nature of the business. Check the current FSSAI rules for your case.",
      },
      {
        q: "How do I know an ingredient is food grade?",
        a: "The specification and certificate of analysis should state the grade and the standard it meets. If a supplier cannot show either, do not use the material in food.",
      },
      {
        q: "What documents should I ask a raw material supplier for?",
        a: "The product specification, a certificate of analysis for the lot you receive, the country of origin and, where relevant, other quality or regulatory documents for the grade.",
      },
      {
        q: "Does Manvanta Essentials supply small manufacturers?",
        a: "Yes. We supply food and other manufacturers of all sizes across India, from Delhi. Send the grades you need and we reply with a written quotation, usually within 24 hours.",
      },
      DOCS_FAQ,
    ],
    related: ["how-to-choose-a-reliable-chemical-supplier", "how-to-read-a-coa", "food-grade-vs-industrial-grade-chemicals"],
  },
  {
    slug: "cmc-vs-xanthan-gum",
    name: "CMC vs xanthan gum",
    topic: "Gums and stabilisers",
    h1: "CMC vs xanthan gum: which thickener should you use?",
    lead: "Sodium carboxymethyl cellulose and xanthan gum compared by source, texture, stability and the products each suits.",
    title: "CMC vs Xanthan Gum | Thickener Comparison for Food Makers",
    description:
      "Sodium CMC (INS 466) vs xanthan gum (INS 415): source, texture, heat, acid and salt stability, and typical foods, with both grades supplied across India.",
    keywords:
      "CMC vs xanthan gum, difference between CMC and xanthan gum, sodium CMC vs xanthan, carboxymethyl cellulose vs xanthan gum, INS 466, INS 415, CMC for ice cream, xanthan gum for sauces, thickener for beverages, CMC supplier India, xanthan gum supplier India, food thickener supplier Delhi",
    answer:
      "Sodium CMC (INS 466) is a cellulose-based thickener chosen for clear, smooth body and water binding in beverages, ice cream, bakery and noodles, and it comes in many viscosity grades. Xanthan gum (INS 415) is made by fermentation and gives strong, shear-thinning body that stays stable through heat, acid and salt, which makes it the usual pick for sauces, dressings and gluten-free baking.",
    table: {
      caption: "Sodium CMC and xanthan gum compared",
      head: ["", "Sodium CMC", "Xanthan gum"],
      rows: [
        ["INS number", "466", "415"],
        ["Source", "Cellulose, chemically modified", "Bacterial fermentation of sugars"],
        ["Texture", "Smooth, can be slightly slimy at high viscosity", "Strongly shear-thinning: thick at rest, pours easily"],
        ["Grades", "Wide range of viscosity grades", "Usually chosen by mesh size and clarity"],
        ["Acid and salt", "Can lose viscosity in strongly acidic or salty systems", "Very stable"],
        ["Suspending particles", "Moderate", "Excellent"],
        ["Typical products", "Beverages, ice cream, noodles, bakery, squashes", "Sauces, dressings, gravies, gluten-free baking, beverages"],
      ],
    },
    sections: [
      {
        title: "How they behave differently",
        paras: [
          "Xanthan gum forms a weak network at rest, so it holds particles, herbs and oil droplets in suspension, then thins when poured or pumped. That is why it is common in sauces and dressings. CMC thickens more like a smooth syrup, binds water well and gives clear solutions, which suits drinks, squashes and frozen desserts.",
          "CMC is sold by viscosity range, so a buyer can pick a light or heavy grade for the job. Xanthan is usually chosen by mesh size (how fast it disperses) and clarity.",
        ],
      },
      {
        title: "When to choose which",
        paras: [
          "Pick xanthan for acidic or salty products, products that are heated hard, and anything that must keep particles suspended. Pick CMC for clear drinks, ice cream, noodles and bakery, where smooth body and water binding matter and the system is not strongly acidic.",
          "The two are often blended with each other or with guar gum, and the right combination is best found by trials in your own recipe.",
        ],
      },
      {
        title: "Regulations in India",
        paras: [
          "Both are permitted food additives in India for listed food categories. Check the current FSSAI food additive regulations for your product before finalising a formulation.",
        ],
      },
    ],
    grades: [
      ["gums", /Sodium CMC|Xanthan/],
    ],
    faqs: [
      {
        q: "Can I replace xanthan gum with CMC?",
        a: "Sometimes. In clear drinks, ice cream or bakery, CMC can do a similar job. In acidic sauces, dressings or products that must suspend particles, xanthan usually performs better. Test the swap in your own recipe.",
      },
      {
        q: "Which is better for ice cream, CMC or xanthan?",
        a: "CMC is a long-standing choice in ice cream and frozen desserts, usually in a blend with other stabilisers. Xanthan is also used. Our ice cream stabiliser guide covers the common blends.",
      },
      {
        q: "What viscosity of CMC do I need?",
        a: "It depends on the product and dose. Our catalogue lists sodium CMC from 500 to 50,000 cps; tell us your application and we will suggest grades to sample.",
      },
      {
        q: "What are the INS numbers of CMC and xanthan gum?",
        a: "Sodium carboxymethyl cellulose is INS 466 and xanthan gum is INS 415.",
      },
      DOCS_FAQ,
    ],
    related: ["xanthan-gum-vs-guar-gum", "ice-cream-stabilisers-and-emulsifiers", "sauce-and-ketchup-ingredients"],
  },
  {
    slug: "smp-vs-wmp-vs-dairy-whitener",
    name: "SMP vs WMP vs dairy whitener",
    topic: "Proteins",
    h1: "SMP vs WMP vs dairy whitener: which milk powder do you need?",
    lead: "Skimmed milk powder, whole milk powder and dairy whitener compared by fat, sugar, taste and where each is used.",
    title: "SMP vs WMP vs Dairy Whitener | Milk Powder Buyer Guide India",
    description:
      "Skimmed milk powder vs whole milk powder vs dairy whitener: fat, added sugar, flavour, shelf life and typical uses in bakery, sweets, beverages and dairy.",
    keywords:
      "SMP vs WMP, skimmed milk powder vs whole milk powder, dairy whitener vs milk powder, difference between dairy whitener and milk powder, SMP for bakery, WMP for chocolate, milk powder for mithai, dairy whitener for tea, milk powder supplier India, SMP supplier Delhi, WMP supplier India",
    answer:
      "Skimmed milk powder (SMP) is milk with almost all the fat removed, so it brings milk protein and lactose with a long shelf life. Whole milk powder (WMP) keeps the milk fat, giving a richer taste for chocolate, sweets and recombined milk. Dairy whitener is a milk powder that usually contains added sugar and is made to whiten tea and coffee.",
    table: {
      caption: "SMP, WMP and dairy whitener compared",
      head: ["", "SMP", "WMP", "Dairy whitener"],
      rows: [
        ["Milk fat", "Very low", "Full milk fat", "Partly skimmed, varies by product"],
        ["Added sugar", "No", "No", "Usually yes"],
        ["Taste", "Clean, milky", "Rich, creamy", "Sweet, creamy"],
        ["Shelf life", "Longest", "Shorter, as fat can oxidise", "Depends on product"],
        ["Typical uses", "Bakery, beverages, yoghurt, protein fortification", "Chocolate, mithai, ice cream, recombined milk", "Tea, coffee, vending, home use"],
      ],
    },
    sections: [
      {
        title: "Fat is the main difference",
        paras: [
          "SMP carries milk solids without the fat, so it stores longer and lets a manufacturer add fat separately, for example as butter oil or vegetable fat. WMP carries the milk fat already, which gives a fuller taste in chocolate, sweets and ice cream but can turn stale sooner if stored badly.",
        ],
      },
      {
        title: "Why dairy whitener is different",
        paras: [
          "Dairy whitener is made for tea and coffee: it usually contains added sugar and is designed to dissolve and whiten. In manufacturing it is rarely a direct swap for SMP or WMP, because the sugar changes the recipe and the label.",
          "FSSAI sets separate composition standards for each type of milk powder under regulation 2.1.10. For skimmed milk powder the limits include milk fat of 1.5% at most, moisture of 5.0% at most and milk protein of at least 34% of milk solids-not-fat. Our guide to checking SMP quality lists all of them.",
        ],
      },
      {
        title: "Choosing for your product",
        paras: [
          "Bakery, beverages and yoghurt usually use SMP. Chocolate, mithai and premium ice cream often use WMP for flavour. Tea premixes and vending may use dairy whitener. Fat-filled milk powder is a lower-cost option where milk fat is replaced with vegetable fat, and it must be labelled accordingly.",
        ],
      },
    ],
    grades: [
      ["dairy-ingredients", /Skimmed Milk|Whole Milk|Dairy Whitener|Fat-Filled/],
    ],
    faqs: [
      {
        q: "Can I use dairy whitener instead of milk powder in baking?",
        a: "It is not a direct swap, because dairy whitener usually contains added sugar. Reformulate the sugar and check your label if you use it.",
      },
      {
        q: "Which milk powder is best for mithai?",
        a: "Whole milk powder is often chosen for richer sweets such as barfi and gulab jamun mixes, while SMP is used where fat comes from ghee or butter oil. Trials in your recipe decide.",
      },
      {
        q: "Why does SMP last longer than WMP?",
        a: "SMP has very little fat, and fat is what oxidises and goes stale in storage. Store both cool, dry and sealed.",
      },
      {
        q: "Do you show the origin of your milk powders?",
        a: "Yes. Where a grade's country of origin is known it is listed on its product page; otherwise it is confirmed with your quotation.",
      },
      DOCS_FAQ,
    ],
    related: ["skimmed-milk-powder-uses", "how-to-check-smp-quality", "smp-low-heat-medium-heat-high-heat", "wpc-35-vs-wpc-80"],
  },
  {
    slug: "wpc-35-vs-wpc-80",
    name: "WPC 35 vs WPC 80",
    topic: "Proteins",
    h1: "WPC 35 vs WPC 80: which whey protein concentrate should you buy?",
    lead: "Two whey protein concentrates compared by protein, lactose, cost and the products each suits.",
    title: "WPC 35 vs WPC 80 | Whey Protein Concentrate Comparison",
    description:
      "WPC 35 vs WPC 80: protein and lactose content, taste, functionality, cost per unit of protein and typical uses in dairy, bakery and protein products.",
    keywords:
      "WPC 35 vs WPC 80, WPC 34 vs WPC 80, whey protein concentrate 35 vs 80, difference between WPC 35 and WPC 80, WPC 35 uses, WPC 80 uses, whey protein for yoghurt, whey protein for protein bars, SMP replacer, WPC supplier India, whey protein concentrate supplier Delhi",
    answer:
      "The number is the approximate protein content: WPC 35 has about 35% protein and a lot of lactose, so it works much like a skimmed milk powder replacer in dairy, bakery and confectionery. WPC 80 has about 80% protein and far less lactose, so it is used to raise protein in protein powders, bars, drinks and high-protein foods.",
    table: {
      caption: "WPC 35 and WPC 80 compared",
      head: ["", "WPC 35", "WPC 80"],
      rows: [
        ["Protein", "About 35%", "About 80%"],
        ["Lactose", "High", "Low"],
        ["Main role", "Milk solids, body and browning", "Protein enrichment"],
        ["Taste", "Milky, slightly sweet", "Clean, mild dairy"],
        ["Typical products", "Yoghurt, ice cream, bakery, confectionery, SMP replacement", "Protein powders, bars, drinks, high-protein foods"],
      ],
    },
    sections: [
      {
        title: "Protein versus milk solids",
        paras: [
          "WPC 35 is used where a recipe needs dairy solids, body and Maillard browning at a sensible cost, often to partly replace SMP. WPC 80 is used where the label needs a protein claim or a higher protein figure, because it adds much more protein per kilo.",
          "Compare offers on cost per unit of protein, not per kilo, when protein is the goal.",
        ],
      },
      {
        title: "Lactose matters",
        paras: [
          "The extra lactose in WPC 35 adds sweetness and browning, which helps in bakery but can be unwanted in protein products or in foods for people avoiding lactose. WPC 80 has much less lactose; whey protein isolate (WPI 90) has less again.",
        ],
      },
      {
        title: "Next step up: WPI",
        paras: [
          "If you need even more protein and less fat and lactose, see our WPC 80 vs WPI 90 guide.",
        ],
      },
    ],
    grades: [
      ["dairy-ingredients", /WPC 34|WPC 80|WPCF 80/],
    ],
    faqs: [
      {
        q: "Can WPC 35 replace skimmed milk powder?",
        a: "It is widely used to partly replace SMP in dairy, bakery and confectionery. Taste, texture and labelling should be checked in trials.",
      },
      {
        q: "Is WPC 80 used in bakery?",
        a: "Yes, for protein-enriched breads, cookies and bars. Bakery-specific WPC 80 grades are also available; see the grades listed on this page.",
      },
      {
        q: "Is WPC 34 the same as WPC 35?",
        a: "They describe the same type of product, a whey protein concentrate with roughly a third of its weight as protein. Check the specification for the exact figure.",
      },
      {
        q: "How should WPC be stored?",
        a: "Cool, dry and sealed, away from strong smells. Milk proteins pick up moisture and odours easily.",
      },
      DOCS_FAQ,
    ],
    related: ["wpc-80-vs-wpi-90", "smp-vs-wmp-vs-dairy-whitener", "raw-materials-for-small-food-manufacturers"],
  },
  {
    slug: "sucralose-vs-stevia-vs-erythritol",
    name: "Sucralose vs stevia vs erythritol",
    topic: "Sweeteners and polyols",
    h1: "Sucralose vs stevia vs erythritol: which sugar replacer should you use?",
    lead: "Three popular sugar replacers compared by sweetness, taste, bulk, heat stability and label appeal.",
    title: "Sucralose vs Stevia vs Erythritol | Sugar Replacer Guide India",
    description:
      "Sucralose (INS 955) vs stevia (INS 960) vs erythritol (INS 968): relative sweetness, taste, bulk, baking stability and typical uses, with grades supplied across India.",
    keywords:
      "sucralose vs stevia, stevia vs erythritol, sucralose vs erythritol, best sugar substitute for baking, sugar free sweetener for mithai, INS 955, INS 960, INS 968, high intensity sweetener supplier India, sucralose supplier Delhi, stevia supplier India, erythritol supplier India",
    answer:
      "Sucralose (INS 955) and stevia (steviol glycosides, INS 960) are high-intensity sweeteners used in tiny amounts, so they add sweetness but no bulk. Erythritol (INS 968) is a polyol that is less sweet than sugar but replaces its bulk and texture. Many sugar-free products combine erythritol with sucralose or stevia to get both sweetness and body.",
    table: {
      caption: "Sucralose, stevia and erythritol compared",
      head: ["", "Sucralose", "Stevia (Reb A)", "Erythritol"],
      rows: [
        ["INS number", "955", "960", "968"],
        ["Type", "High-intensity sweetener", "High-intensity sweetener from the stevia plant", "Polyol (sugar alcohol)"],
        ["Sweetness vs sugar", "Roughly 600 times", "Roughly 200 to 300 times", "Less sweet than sugar"],
        ["Adds bulk", "No", "No", "Yes"],
        ["Taste notes", "Close to sugar", "Can be bitter or liquorice-like at higher use", "Clean, with a cooling effect"],
        ["Label appeal", "Artificial sweetener", "Plant-derived", "Polyol"],
      ],
    },
    sections: [
      {
        title: "Sweetness versus bulk",
        paras: [
          "Sugar does more than sweeten: it gives body, texture, browning and shelf life. Sucralose and stevia only replace the sweetness, so a recipe that removes a lot of sugar needs a bulking agent such as erythritol, maltitol, polydextrose or fibre to fill the gap.",
          "Erythritol replaces bulk well, but on its own it is not sweet enough and can give a cooling effect, which is why it is so often paired with a high-intensity sweetener.",
        ],
      },
      {
        title: "Taste and heat",
        paras: [
          "Sucralose has a sugar-like taste and is widely used in baked goods and beverages. Stevia is chosen for its plant origin; purer Reb A grades reduce its aftertaste. Erythritol can crystallise in some products, so trials matter in fillings and chocolate.",
        ],
      },
      {
        title: "Regulations and labels",
        paras: [
          "Permitted foods and maximum levels for sweeteners, and the warning statements required on labels, are set by FSSAI. Check the current additive and labelling regulations for your product before launch.",
        ],
      },
    ],
    grades: [
      ["sweeteners", /Sucralose|Stevia/],
      ["polyols", /Erythritol|Maltitol/],
    ],
    faqs: [
      {
        q: "Which sugar substitute is best for baking?",
        a: "Most sugar-free bakery uses a polyol such as erythritol or maltitol for bulk with sucralose or stevia for sweetness. Sucralose is widely used because it stays stable during baking.",
      },
      {
        q: "Is stevia natural?",
        a: "Steviol glycosides are extracted from the leaves of the stevia plant and purified. They are often chosen for products marketed as plant-derived.",
      },
      {
        q: "Can erythritol replace sugar one for one?",
        a: "It can replace bulk roughly weight for weight but is less sweet, so a little sucralose or stevia is usually added. Trials decide the final ratio.",
      },
      {
        q: "What are the INS numbers?",
        a: "Sucralose is INS 955, steviol glycosides are INS 960 and erythritol is INS 968.",
      },
      DOCS_FAQ,
    ],
    related: ["sorbitol-vs-maltitol-vs-erythritol", "maltodextrin-vs-dextrose", "bakery-raw-materials-list"],
  },
  {
    slug: "citric-acid-monohydrate-vs-anhydrous",
    name: "Citric acid monohydrate vs anhydrous",
    topic: "Acids",
    h1: "Citric acid monohydrate vs anhydrous: what is the difference?",
    lead: "The two forms of citric acid compared by water content, caking, conversion and where each is used.",
    title: "Citric Acid Monohydrate vs Anhydrous | Difference and Uses",
    description:
      "Citric acid monohydrate vs anhydrous (INS 330): the water of crystallisation, converting one to the other in a recipe, caking in dry mixes and typical uses.",
    keywords:
      "citric acid monohydrate vs anhydrous, difference between citric acid monohydrate and anhydrous, anhydrous citric acid uses, citric acid monohydrate uses, INS 330, citric acid for beverages, citric acid for powder drinks, citric acid conversion, citric acid supplier India, citric acid supplier Delhi",
    answer:
      "Both are the same acid, citric acid (INS 330). The monohydrate carries one molecule of water in each crystal, while the anhydrous form has none. Anhydrous citric acid is preferred in dry mixes, tablets and powder drinks because it cakes less; the monohydrate is common in liquids, where the water does not matter. About 1.09 kg of monohydrate gives the same acid as 1 kg of anhydrous.",
    table: {
      caption: "Citric acid monohydrate and anhydrous compared",
      head: ["", "Monohydrate", "Anhydrous"],
      rows: [
        ["INS number", "330", "330"],
        ["Water of crystallisation", "One molecule per molecule of acid", "None"],
        ["Molar mass", "210.14 g/mol", "192.12 g/mol"],
        ["Caking in dry mixes", "More likely", "Less likely"],
        ["Typical uses", "Beverages, syrups, sauces, jams", "Powder drinks, effervescent tablets, dry mixes, confectionery"],
      ],
    },
    sections: [
      {
        title: "Converting between the two",
        paras: [
          "Because the monohydrate includes water, you need slightly more of it for the same acidity. Using the molar masses, 1 kg of anhydrous citric acid equals about 1.094 kg of monohydrate, and 1 kg of monohydrate equals about 0.914 kg of anhydrous.",
        ],
      },
      {
        title: "Which to choose",
        paras: [
          "In liquids it makes no difference to the result once dissolved, so choose on price per unit of acid and availability. In dry products, anhydrous is safer against caking and moisture pick-up. Store either form sealed in a dry place.",
          "Our catalogue lists citric acid as one product; tell us which form you need when you send an enquiry and we will confirm what is available.",
        ],
      },
      {
        title: "Other food acids",
        paras: [
          "For a comparison of citric, malic, lactic, tartaric and other food acids, see our food acids guide.",
        ],
      },
    ],
    grades: [
      ["acids-preservatives", /Citric/],
    ],
    faqs: [
      {
        q: "Is anhydrous citric acid stronger?",
        a: "Per kilo, slightly, because it contains no water. Per molecule the acid is identical.",
      },
      {
        q: "Which citric acid is used in soft drinks?",
        a: "Either can be used in liquids. Many beverage makers use the monohydrate; powder drink makers usually prefer anhydrous.",
      },
      {
        q: "Why does my citric acid cake in the bag?",
        a: "Citric acid picks up moisture from humid air. Keep bags sealed and dry; in dry mixes, anhydrous is less prone to caking.",
      },
      {
        q: "Which form does Manvanta Essentials supply?",
        a: "Citric acid is in our catalogue. Tell us whether you need monohydrate or anhydrous in your enquiry and we will confirm the grade.",
      },
      DOCS_FAQ,
    ],
    related: ["food-acids-compared", "sodium-benzoate-vs-potassium-sorbate", "how-to-read-a-coa"],
  },
  {
    slug: "low-acyl-vs-high-acyl-gellan",
    name: "Low-acyl vs high-acyl gellan gum",
    topic: "Gums and stabilisers",
    h1: "Low-acyl vs high-acyl gellan gum: which one do you need?",
    lead: "The two types of gellan gum compared by gel texture, clarity and the products each suits.",
    title: "Low Acyl vs High Acyl Gellan Gum | Differences and Uses",
    description:
      "Low-acyl vs high-acyl gellan gum (INS 418) compared: firm brittle gels versus soft elastic ones, clarity, drink suspension and uses in desserts and milks.",
    keywords:
      "low acyl vs high acyl gellan, gellan gum types, low acyl gellan gum uses, high acyl gellan gum uses, gellan gum for plant milk, gellan gum for suspension, gellan gum for jelly, INS 418, gellan gum supplier India, gellan gum supplier Delhi, gelatin substitute",
    answer:
      "Both are gellan gum (INS 418), made by fermentation. Low-acyl gellan forms firm, brittle and clear gels, used in jellies, glazes and desserts. High-acyl gellan forms soft, elastic and opaque gels and is used to keep particles such as cocoa, calcium or pulp suspended in milks and drinks. The two are often blended for textures in between.",
    table: {
      caption: "Low-acyl and high-acyl gellan compared",
      head: ["", "Low-acyl gellan", "High-acyl gellan"],
      rows: [
        ["INS number", "418", "418"],
        ["Gel texture", "Firm, brittle", "Soft, elastic"],
        ["Clarity", "Clear", "Opaque"],
        ["Main use", "Gelling", "Suspension and soft gels"],
        ["Typical products", "Jellies, glazes, dessert gels, bakery fillings", "Plant milks, flavoured milks, protein drinks, pulpy drinks"],
      ],
    },
    sections: [
      {
        title: "What acyl groups change",
        paras: [
          "Gellan is made with acyl groups attached to its chain. Removing them gives low-acyl gellan, which packs into firm, clear gels. Leaving them gives high-acyl gellan, whose chains cannot pack as tightly, so the gel is soft, elastic and cloudy.",
        ],
      },
      {
        title: "Suspension in drinks",
        paras: [
          "High-acyl gellan, at low use, builds a fluid gel that feels like a normal drink but stops cocoa, calcium salts or fruit pulp from settling. That is why it is common in plant milks, flavoured milks and protein shakes.",
          "Low-acyl gellan is a vegetarian alternative to gelatin in many firm gels, alongside agar and carrageenan.",
        ],
      },
      {
        title: "Buying gellan",
        paras: [
          "Our catalogue lists gellan gum as low and high acyl. Tell us your product and which type, or blend, you need, and we will share the specification and samples.",
        ],
      },
    ],
    grades: [
      ["gums", /Gellan|Agar/],
    ],
    faqs: [
      {
        q: "Which gellan gum is used in almond or oat milk?",
        a: "High-acyl gellan is the common choice, because it keeps calcium and other particles suspended without making the drink feel thick.",
      },
      {
        q: "Can gellan replace gelatin?",
        a: "Low-acyl gellan can replace gelatin in many firm gels and is plant-based. The texture is more brittle, so blends with high-acyl gellan or other gums are often used.",
      },
      {
        q: "Is gellan gum vegetarian?",
        a: "Gellan gum is made by bacterial fermentation, not from animals. Ask for the specification and any certificates you need for your claims.",
      },
      {
        q: "What is the INS number of gellan gum?",
        a: "Gellan gum is INS 418.",
      },
      DOCS_FAQ,
    ],
    related: ["carrageenan-kappa-iota-lambda", "high-vs-low-methoxyl-pectin", "cmc-vs-xanthan-gum"],
  },
  {
    slug: "soya-vs-sunflower-lecithin-vs-pgpr",
    name: "Soya lecithin vs sunflower lecithin vs PGPR",
    topic: "Emulsifiers",
    h1: "Soya lecithin vs sunflower lecithin vs PGPR: which emulsifier for chocolate?",
    lead: "Three emulsifiers compared by source, function in chocolate, label and allergen points.",
    title: "Soya Lecithin vs Sunflower Lecithin vs PGPR | Chocolate Emulsifiers",
    description:
      "Soya lecithin vs sunflower lecithin (INS 322) vs PGPR (INS 476): how each changes chocolate flow, label and allergen points, and typical uses in bakery and spreads.",
    keywords:
      "soya lecithin vs sunflower lecithin, lecithin vs PGPR, PGPR in chocolate, lecithin in chocolate, INS 322, INS 476, emulsifier for chocolate, emulsifier for compound chocolate, soy free lecithin, soya lecithin supplier India, PGPR supplier India, chocolate emulsifier supplier Delhi",
    answer:
      "Soya and sunflower lecithin (both INS 322) are natural emulsifiers that thin chocolate by reducing its viscosity and are also used in bakery, spreads and instant powders; sunflower lecithin is chosen to avoid soy on the label. PGPR (INS 476) lowers the force needed to start chocolate flowing, so it is used with lecithin to make thin coatings and enrobing easier.",
    table: {
      caption: "Soya lecithin, sunflower lecithin and PGPR compared",
      head: ["", "Soya lecithin", "Sunflower lecithin", "PGPR"],
      rows: [
        ["INS number", "322", "322", "476"],
        ["Source", "Soybean oil", "Sunflower oil", "Made from castor oil fatty acids and polyglycerol"],
        ["Effect in chocolate", "Lowers viscosity", "Lowers viscosity", "Lowers yield value (helps flow start)"],
        ["Allergen and label", "Soy is declared as an allergen in many markets", "Avoids soy", "Synthetic emulsifier"],
        ["Other uses", "Bakery, spreads, instant powders", "Same as soya lecithin", "Mainly chocolate and coatings"],
        ["Stocked by us", "Yes", "Not currently", "Yes"],
      ],
    },
    sections: [
      {
        title: "Why chocolate uses both lecithin and PGPR",
        paras: [
          "Molten chocolate has two flow properties: how thick it is once moving (viscosity) and how much force it takes to start moving (yield value). Lecithin mainly lowers viscosity, so less cocoa butter is needed for the same flow. PGPR mainly lowers yield value, which helps thin, even coatings and moulding. Used together they let makers control flow and fat content.",
        ],
      },
      {
        title: "Soya or sunflower?",
        paras: [
          "Both lecithins work in a similar way. Sunflower lecithin is chosen when a product must avoid soy or carry a non-GM story. We currently stock soya lecithin, not sunflower lecithin; if you need sunflower lecithin, say so in your enquiry and we will tell you honestly whether we can help.",
        ],
      },
      {
        title: "Regulations and labels",
        paras: [
          "Permitted foods and limits for emulsifiers, and how allergens must be declared, are set by FSSAI. Check the current additive and labelling regulations for your product.",
        ],
      },
    ],
    grades: [
      ["emulsifiers", /Soya Lecithin|PGPR/],
    ],
    faqs: [
      {
        q: "Can PGPR replace lecithin in chocolate?",
        a: "Not usually. They do different jobs, so most recipes that use PGPR also use lecithin.",
      },
      {
        q: "Do you supply sunflower lecithin?",
        a: "Not currently. We stock soya lecithin and PGPR. Ask us if you need sunflower lecithin and we will tell you whether we can help.",
      },
      {
        q: "Is lecithin used in compound chocolate?",
        a: "Yes. Lecithin and often PGPR are used in compound chocolate and coatings for flow. See our compound chocolate application page.",
      },
      {
        q: "What are the INS numbers?",
        a: "Lecithins are INS 322 and PGPR (polyglycerol polyricinoleate) is INS 476.",
      },
      DOCS_FAQ,
    ],
    related: ["gms-vs-dmg-emulsifier", "natural-vs-alkalized-cocoa-powder", "datem-emulsifier-guide"],
  },
  {
    slug: "calcium-propionate-vs-sodium-benzoate-in-bread",
    name: "Calcium propionate vs sodium benzoate in bread",
    topic: "Preservatives",
    h1: "Calcium propionate vs sodium benzoate: which preservative works in bread?",
    lead: "Why bread makers use propionates, where sodium benzoate fits, and when to choose sodium propionate instead.",
    title: "Calcium Propionate vs Sodium Benzoate in Bread | Bakery Guide",
    description:
      "Calcium propionate (INS 282) vs sodium benzoate (INS 211) in bread: pH, effect on yeast, mould control, and when sodium propionate suits cakes better.",
    keywords:
      "calcium propionate vs sodium benzoate, preservative for bread, bread preservative India, calcium propionate in bread, sodium benzoate in bread, mould inhibitor for bread, sodium propionate for cakes, INS 282, INS 211, bakery preservative supplier, calcium propionate supplier Delhi",
    answer:
      "Calcium propionate (INS 282) is the usual mould inhibitor in bread and other yeast-raised bakery, because it works at the mildly acidic pH of bread and barely affects baker's yeast. Sodium benzoate (INS 211) needs a much more acidic product to work, so it suits squashes, sauces and pickles rather than bread. For cakes made with baking powder, sodium propionate is often chosen.",
    table: {
      caption: "Calcium propionate and sodium benzoate in bakery",
      head: ["", "Calcium propionate", "Sodium benzoate"],
      rows: [
        ["INS number", "282", "211"],
        ["Works best in", "Mildly acidic foods such as bread", "Strongly acidic foods"],
        ["Main target", "Moulds and rope-forming bacteria", "Yeasts and moulds"],
        ["Effect on baker's yeast", "Small", "Not used in yeast doughs"],
        ["Typical products", "Bread, buns, pav, pizza bases", "Squashes, sauces, pickles, soft drinks"],
      ],
    },
    sections: [
      {
        title: "Why pH rules out benzoate in bread",
        paras: [
          "Preservatives such as propionates and benzoates work through their undissociated acid form, and benzoic acid needs a much lower pH than bread has. In bread it would do little, while propionic acid is still effective at bread's pH.",
        ],
      },
      {
        title: "Calcium or sodium propionate?",
        paras: [
          "Calcium propionate is the standard choice for yeast-raised bread, and it adds a little calcium. In chemically leavened cakes and muffins, calcium can interfere with some leavening acids, so sodium propionate is often used instead.",
          "Hygiene, cooling and packing matter as much as the preservative. Mould spores that land after baking are the usual cause of mouldy bread.",
        ],
      },
      {
        title: "Regulations in India",
        paras: [
          "FSSAI sets which preservatives are permitted in bread and other bakery products, and at what levels. Check the current food additive regulations before finalising a formulation.",
        ],
      },
    ],
    grades: [
      ["acids-preservatives", /Propionate|Sodium Benzoate/],
    ],
    faqs: [
      {
        q: "Can I use sodium benzoate in bread?",
        a: "It is not the usual choice, because it needs a more acidic product than bread to work. Bread makers normally use calcium propionate. Check FSSAI rules for what is permitted.",
      },
      {
        q: "Does calcium propionate affect yeast?",
        a: "Its effect on baker's yeast is small compared with sorbates, which is why it suits yeast-raised bread. Some bakers adjust yeast slightly when adding it.",
      },
      {
        q: "Which preservative is better for cakes?",
        a: "Sodium propionate or potassium sorbate are often used in cakes made with baking powder. Our cake gel and bakery guides cover cake ingredients.",
      },
      {
        q: "What are the INS numbers?",
        a: "Calcium propionate is INS 282, sodium propionate is INS 281 and sodium benzoate is INS 211.",
      },
      DOCS_FAQ,
    ],
    related: ["sodium-benzoate-vs-potassium-sorbate", "bakery-raw-materials-list", "food-preservatives-list-ins-numbers"],
  },
  {
    slug: "maltodextrin-vs-dextrose",
    name: "Maltodextrin vs dextrose",
    topic: "Starch",
    h1: "Maltodextrin vs dextrose: what is the difference?",
    lead: "Two starch-derived carbohydrates compared by DE, sweetness, browning and where each is used.",
    title: "Maltodextrin vs Dextrose | Differences, DE and Uses",
    description:
      "Maltodextrin vs dextrose (glucose powder): dextrose equivalent, sweetness, solubility, browning and typical uses in beverages, bakery, seasonings and sports nutrition.",
    keywords:
      "maltodextrin vs dextrose, difference between maltodextrin and dextrose, dextrose equivalent, maltodextrin DE, glucose powder vs maltodextrin, maltodextrin uses, dextrose uses, carrier for seasoning, energy drink carbohydrate, maltodextrin supplier India, dextrose supplier Delhi",
    answer:
      "Both are made from starch. Dextrose is pure glucose: fully broken down, sweet, quick to dissolve and strong in browning. Maltodextrin is only partly broken down (a dextrose equivalent, or DE, below 20), so it is barely sweet and is used as a bland carrier, bulking agent and body builder in powders, beverages and seasonings.",
    table: {
      caption: "Maltodextrin and dextrose compared",
      head: ["", "Maltodextrin", "Dextrose (glucose powder)"],
      rows: [
        ["What it is", "Partly hydrolysed starch, chains of glucose", "Single glucose molecules"],
        ["Dextrose equivalent (DE)", "Below 20", "About 100"],
        ["Sweetness", "Low", "Sweet, less than sugar"],
        ["Browning", "Low", "High"],
        ["Typical uses", "Seasoning carrier, powder drinks, spray-dried flavours, infant and sports nutrition, body in beverages", "Bakery, confectionery, energy drinks, fermentation, ORS-type products"],
      ],
    },
    sections: [
      {
        title: "What DE means",
        paras: [
          "Dextrose equivalent describes how far starch has been broken down, on a scale where starch is near 0 and pure glucose is 100. Maltodextrins are below 20; products from 20 upwards are glucose syrups or syrup solids. Higher DE means sweeter, more soluble, more hygroscopic and more browning.",
        ],
      },
      {
        title: "Choosing between them",
        paras: [
          "Use maltodextrin when you need solids or bulk without much sweetness: as a carrier for flavours and seasonings, to give body to drinks, or to dilute high-intensity sweeteners in tabletop products. Use dextrose when you want sweetness, fast-dissolving energy, browning in bakery, or food for yeast in fermentation.",
        ],
      },
      {
        title: "Labelling",
        paras: [
          "Neither has an INS number; both are declared by name on labels. Check FSSAI labelling rules for your product.",
        ],
      },
    ],
    grades: [
      ["starch", /Maltodextrin/],
      ["sweeteners", /Dextrose|Liquid Glucose/],
    ],
    faqs: [
      {
        q: "Is maltodextrin a sugar?",
        a: "It is a carbohydrate made from starch and is not very sweet. On nutrition labels it counts as carbohydrate.",
      },
      {
        q: "Which is better in sports drinks?",
        a: "Both are used. Dextrose gives fast sweetness and energy; maltodextrin adds carbohydrate with less sweetness. Many products blend them.",
      },
      {
        q: "Why is maltodextrin used in seasoning?",
        a: "It is bland, dissolves easily and spreads flavour evenly, so it works as a carrier and filler in seasonings and tastemakers.",
      },
      {
        q: "Is glucose powder the same as dextrose?",
        a: "Yes. Glucose powder sold for food is dextrose.",
      },
      DOCS_FAQ,
    ],
    related: ["native-vs-modified-starch", "sucralose-vs-stevia-vs-erythritol", "namkeen-preservatives-and-antioxidants"],
  },
  {
    slug: "sodium-cmc-uses",
    name: "Sodium CMC uses",
    topic: "Gums & hydrocolloids",
    h1: "What is sodium CMC (INS 466) used for?",
    lead: "The everyday jobs sodium CMC does in food and drink, from coffee whiteners and ice cream to sauces, noodles and jellies, and how to choose the right viscosity grade.",
    title: "Sodium CMC Uses (INS 466) | Coffee, Ice Cream, Bakery | India",
    description:
      "Sodium CMC (carboxymethyl cellulose, INS 466) uses explained: coffee whiteners and premixes, ice cream, bakery fillings, sauces, instant noodles, squashes and jellies, plus how to pick a 500 to 50,000 cps viscosity grade.",
    keywords:
      "sodium CMC uses, what is sodium CMC used for, CMC in coffee, CMC in coffee whitener, carboxymethyl cellulose uses in food, INS 466, CMC in ice cream, CMC in noodles, CMC in sauces, CMC viscosity grades, sodium CMC supplier India, CMC powder supplier Delhi, food grade CMC India",
    answer:
      "Sodium CMC (carboxymethyl cellulose, INS 466) is a plant-derived thickener and water binder. It gives body and a smooth mouthfeel to coffee whiteners and tea premixes, helps keep ice crystals fine in ice cream, thickens sauces and bakery fillings, reduces breakage in instant noodles and keeps pulp suspended in squashes. It is supplied in viscosities from about 500 to 50,000 cps; the grade you need depends on the body your product requires, so check the TDS.",
    table: {
      caption: "Where sodium CMC is used and what it does",
      head: ["Use", "What sodium CMC does"],
      rows: [
        ["Coffee and tea whiteners, premixes", "Body and creamy mouthfeel; keeps solids evenly dispersed so the powder mixes and pours well"],
        ["Ice cream and frozen desserts", "Binds water, helps keep ice crystals fine, gives a fuller body and scoop"],
        ["Bakery fillings and glazes", "Thickens fruit fillings and glazes; helps hold moisture in soft cakes"],
        ["Sauces, ketchup and dressings", "Thickening with a smooth, controlled pour and good cling"],
        ["Instant and fried noodles", "Binds the dough sheet so noodles break less and rehydrate better"],
        ["Squashes and juice drinks", "Adds body and helps keep pulp and particles evenly spread"],
        ["Jellies and water desserts", "Helps form a smooth gel texture, usually together with other gums"],
        ["Toothpaste, paper and tablets", "Non-food industries use their own technical CMC grades, not food grade"],
      ],
    },
    sections: [
      {
        title: "What sodium CMC is",
        paras: [
          "Sodium CMC (carboxymethyl cellulose) is made from cellulose, the natural fibre of plants, which has been modified so that it dissolves in water and thickens. It carries the food additive number INS 466 and is plant-derived, which makes it suitable for vegetarian products. As a permitted additive, its use is governed by FSSAI rules for each food category.",
        ],
      },
      {
        title: "Why the viscosity grade matters",
        paras: [
          "CMC is sold by the viscosity of its solution, and our range runs from 500 to 50,000 cps. A low-viscosity grade gives light body and fast hydration in drinks; a high-viscosity grade gives thick, gel-like body at small additions in pastes and fillings. The mesh size and how easily the powder disperses without lumping matter just as much, so read the TDS with your process in mind.",
        ],
      },
      {
        title: "CMC in coffee, tea and whitener premixes",
        paras: [
          "In whitener and premix powders, CMC is the ingredient that makes the cup feel full and creamy instead of thin and watery. It helps the powder disperse quickly without clumping, keeps the whitener floating evenly instead of settling, and holds body through the shelf life of the pack. It is a standard part of vending and 3-in-1 premix formulations.",
        ],
      },
      {
        title: "CMC or xanthan gum?",
        paras: [
          "Both thicken and stabilise, but they behave differently in acid, salt, heat and freezing, and give different textures on the palate. Many recipes use them together. See our CMC vs xanthan gum guide for the comparison.",
        ],
      },
    ],
    grades: [
      ["gums", /Sodium CMC|Methylcellulose|HPMC/],
    ],
    faqs: [
      {
        q: "Is CMC used in coffee?",
        a: "Yes. CMC is a standard thickener in coffee whiteners, tea and coffee premixes and vending powders, where it gives body, helps the powder disperse and keeps the drink smooth.",
      },
      {
        q: "Is sodium CMC vegetarian?",
        a: "Yes. It is made from plant cellulose and carries the additive number INS 466. Confirm the grade's specification for your label requirements.",
      },
      {
        q: "Which CMC viscosity should I buy?",
        a: "It depends on the body your product needs: lower viscosities (around 500 cps) suit drinks, higher ones suit pastes and fillings. Tell us the application and we suggest a grade, then check the TDS.",
      },
      {
        q: "Can CMC replace xanthan gum?",
        a: "Sometimes. They behave differently in acid, salt and heat, so it depends on your recipe and process. Many formulations use both. See the CMC vs xanthan gum comparison.",
      },
      DOCS_FAQ,
    ],
    related: ["cmc-vs-xanthan-gum", "xanthan-gum-vs-guar-gum", "ice-cream-stabilisers-and-emulsifiers", "sauce-and-ketchup-ingredients"],
  },
  {
    slug: "ricogel-carrageenan-grades",
    name: "Ricogel grades",
    topic: "Gums & hydrocolloids",
    h1: "Ricogel grades: which carrageenan blend for which product?",
    lead: "Every Ricogel and Ricovis carrageenan grade we supply, matched to the product each was built for: jellies, ice cream, milk drinks, sauces, candy, marshmallow and more.",
    title: "Ricogel Carrageenan Grades | Which Grade for Which Product | India",
    description:
      "All Ricogel carrageenan grades explained: 83209 water jelly, 83113 jelly premix, 83172 dessert jelly, 82192/82219/8858 ice cream, 86130C chewy candy, 86175 marshmallow and 86285 cakes and smoothies, plus the Ricovis stabilising grades.",
    keywords:
      "Ricogel, Ricogel carrageenan, Ricogel grades, Ricogel 83209, Ricogel 86175, Ricogel ice cream grade, carrageenan blend for jelly, carrageenan for marshmallow, gelatin alternative for marshmallow, Ricovis, carrageenan supplier India, carrageenan supplier Delhi",
    answer:
      "Ricogel is the brand name of the carrageenan blends we supply from the Philippines. Each grade is a ready-made system built for one application, so it works at the right dose without further formulation: 83209 for clear water jelly, 83113 for jelly premix, 83172 for dessert jelly, 82192/82219/8858 for ice cream, 86130C for chewy candy, 86175 for marshmallow and 86285 for cakes and smoothies. The Ricovis grades from the same maker are the stabilising and viscosity systems for milk drinks, sauces, cheese, glazes and bars. Tell us your product and we will point you to the grade.",
    table: {
      caption: "Ricogel grades by application",
      head: ["Grade", "Built for", "What it does"],
      rows: [
        ["Ricogel 83209", "Water jelly", "Firm, transparent gel that sets quickly at room temperature and holds its shape in cups and moulds"],
        ["Ricogel 83113", "Jelly premix", "Gelling system for dry jelly premixes"],
        ["Ricogel 83172", "Dessert jelly", "Spoon-ready dessert jellies"],
        ["Ricogel 82192 / 82219 / 8858", "Ice cream", "Keeps ice crystals fine, improves melt resistance, gives a smooth creamy scoop"],
        ["Ricogel 86130C", "Chewy candy", "Gel texture in chewy confectionery"],
        ["Ricogel 86175", "Marshmallow", "Stabilises the foam and gives a soft, springy texture; can be used as a gelatin alternative"],
        ["Ricogel 86285", "Cakes, smoothies", "Holds moisture and softness in cakes; adds body and keeps pulp suspended in smoothies"],
        ["Ricovis grades", "Milk drinks, chocolate milk, sauces, cheese, cold glaze, bars, whipped cream", "Viscosity and stabilising systems for the same maker's non-gelling applications"],
      ],
    },
    sections: [
      {
        title: "Why one grade per application",
        paras: [
          "Carrageenan is not one ingredient: kappa, iota and lambda fractions gel, thicken and react with milk proteins in different ways. Instead of one generic powder, the Ricogel grades are blends tuned to a single product and process, which is why an ice cream grade will not make a clear water jelly and the other way round. If your application changes, tell us, because the grade choice changes with it.",
        ],
      },
      {
        title: "Ricogel or Ricovis?",
        paras: [
          "The names come from the maker. Ricogel grades are the gelling systems: jellies, candy, marshmallow and the gelling side of ice cream. Ricovis grades are the viscosity and stabilising systems: flavoured and chocolate milk, condiments and sauces, cheese and cheese sauce, cold glaze, bars and whipped cream. If your product needs body and stability rather than a set, start with the Ricovis range.",
        ],
      },
      {
        title: "Ricovis carrageenan grades",
        paras: [
          "The Ricovis range from the same maker covers the non-gelling jobs: Ricovis 8506 / 85204 for chocolate milk, Ricovis 86116A / 8834 for flavoured milk, Ricovis 86119A for condiments and sauces, Ricovis 86233 for cheese and cheese sauce, Ricovis 86235A for cold glaze, Ricovis 86370 for bars and flavour encapsulation, and Ricovis 8835 for whipped cream. Each grade's data sheet carries the recommended dose and process notes.",
        ],
      },
      {
        title: "Documents and trials",
        paras: [
          "Every grade has a technical data sheet with the recommended dosage and process notes, and every order carries a certificate of analysis. Grades are packed in 25 kg paper bags with a PE liner; confirm current packing and shelf life on the TDS. Send us your product and process and we will suggest the grade to trial.",
        ],
      },
    ],
    grades: [
      ["gums", /Ricogel|Ricovis/],
    ],
    faqs: [
      {
        q: "What is Ricogel?",
        a: "Ricogel is the brand name of our carrageenan blends from the Philippines. Each grade is a ready-made gelling system built for one application, such as water jelly, ice cream or marshmallow.",
      },
      {
        q: "Which Ricogel grade is for water jelly?",
        a: "Ricogel 83209 is the water jelly grade: a firm, transparent gel that sets quickly at room temperature. For jelly premixes use 83113, and for dessert jellies 83172.",
      },
      {
        q: "Is Ricogel vegetarian?",
        a: "Yes. Carrageenan is extracted from red seaweed, so Ricogel grades are plant-derived. Ricogel 86175 can even be used as a gelatin alternative in marshmallow.",
      },
      {
        q: "What is the difference between Ricogel and Ricovis?",
        a: "Ricogel grades gel; Ricovis grades thicken and stabilise without a set, for milk drinks, sauces, cheese, glazes and bars. Both come from the same maker.",
      },
      DOCS_FAQ,
    ],
    related: ["carrageenan-kappa-iota-lambda", "low-acyl-vs-high-acyl-gellan", "ice-cream-stabilisers-and-emulsifiers", "cmc-vs-xanthan-gum"],
  },
  ...RESOURCE_GUIDES,
  ...SMP_GUIDES,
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
  "namkeen-preservative": "namkeen-preservatives-and-antioxidants",
  "preservative-for-namkeen": "namkeen-preservatives-and-antioxidants",
  "ketchup-ingredients": "sauce-and-ketchup-ingredients",
  "sauce-ingredients": "sauce-and-ketchup-ingredients",
  "bakery-raw-materials": "bakery-raw-materials-list",
  "bakery-ingredients-list": "bakery-raw-materials-list",
  "ice-cream-stabiliser": "ice-cream-stabilisers-and-emulsifiers",
  "ice-cream-stabilizer": "ice-cream-stabilisers-and-emulsifiers",
  "cosmetic-raw-materials": "cosmetic-raw-materials-guide",
  "ins-200": "ins-200-sorbic-acid",
  "sorbic-acid": "ins-200-sorbic-acid",
  "datem": "datem-emulsifier-guide",
  "datem-vs-ssl": "datem-emulsifier-guide",
  "cake-gel": "cake-gel-emulsifier-guide",
  "sponge-emulsifier": "cake-gel-emulsifier-guide",
  "small-food-manufacturers": "raw-materials-for-small-food-manufacturers",
};

export const guideAliasRules = (): [string, string][] =>
  Object.entries(GUIDE_ALIASES).map(([from, to]) => {
    if (!getBuyerGuide(to)) throw new Error(`Guide alias ${from} points to unknown guide ${to}`);
    return [`/guides/${from}`, `/guides/${to}`];
  });
