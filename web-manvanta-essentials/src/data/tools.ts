/**
 * The free calculators under /tools: page text, FAQs and the small data tables they run on.
 * Relative imports only: vite.config.ts loads this file (through pageMeta and seoPages) without path aliases.
 * No figures here are legal limits: every tool points to the FSSAI regulations for those.
 */

export const TOOLS_UPDATED = "2026-11-30";

export const FSSAI_REGS_URL = "https://www.fssai.gov.in/cms/food-safety-and-standards-regulations.php";

export interface Tool {
  slug: string;
  /** Short name for cards and breadcrumbs. */
  name: string;
  h1: string;
  lead: string;
  title: string;
  description: string;
  keywords: string;
  /** "How it works" paragraphs shown under the calculator and in the crawler copy. */
  how: string[];
  faqs: { q: string; a: string }[];
  /** Buyer guide slugs that go deeper. */
  guides: string[];
}

export const TOOLS: Tool[] = [
  {
    slug: "ins-number-lookup",
    name: "INS number lookup",
    h1: "INS number lookup for food additives",
    lead: "Type an INS or E number, or an ingredient name, and see what the additive is, its job in food and the grades we supply.",
    title: "INS Number Lookup | Food Additive E Numbers List | Manvanta",
    description:
      "Look up food additive INS and E numbers: sodium benzoate 211, xanthan gum 415, citric acid 330 and more, with each additive's role and food-grade supply in India.",
    keywords:
      "INS number lookup, INS number list, E number lookup, food additive codes, INS 211, INS 415, INS 330, INS 471, food additive numbers India",
    how: [
      "INS stands for International Numbering System for food additives, the list kept by Codex Alimentarius. The same number with an E in front is used in Europe, so INS 415 and E415 are both xanthan gum.",
      "In India, FSSAI labelling rules ask for an additive to be declared on the pack by its class (for example 'preservative') and its name or INS number. Which additive is allowed in which food, and how much, is set in the FSSAI food additive regulations: always check the current text for your product category.",
      "This lookup covers the additives in our catalogue. Some suffixes matter: 341(i), 341(ii) and 341(iii) are three different calcium phosphates, and 450(i) is only one of several diphosphates.",
    ],
    faqs: [
      {
        q: "Is an INS number the same as an E number?",
        a: "Yes, for the same additive. The E prefix shows the additive is approved in the European Union; the number is the same as the Codex INS number, so E211 and INS 211 are both sodium benzoate.",
      },
      {
        q: "Does an INS number mean an additive is allowed in India?",
        a: "No. The INS list is international. Whether an additive is allowed in a given food in India, and at what level, depends on the FSSAI Food Products Standards and Food Additives Regulations for that food category.",
      },
      {
        q: "How should additives be written on a label in India?",
        a: "FSSAI labelling rules ask for the functional class followed by the name or the INS number, for example 'Preservative (INS 211)'. Check the current Labelling and Display Regulations for the exact wording your product needs.",
      },
      {
        q: "Why do some INS numbers have (i) or (ii) after them?",
        a: "The roman numeral separates related substances under one number. Monocalcium phosphate is 341(i), dicalcium phosphate 341(ii) and tricalcium phosphate 341(iii). Quote the full number on specifications and labels.",
      },
    ],
    guides: ["food-preservatives-list-ins-numbers", "fssai-food-additive-rules", "food-acids-compared", "stpp-vs-tcp-vs-dcp"],
  },
  {
    slug: "sweetener-equivalence-calculator",
    name: "Sweetener equivalence calculator",
    h1: "Sweetener equivalence calculator",
    lead: "Enter the sugar in your recipe and see roughly how much sucralose, stevia, erythritol or another sweetener gives the same sweetness.",
    title: "Sweetener Equivalence Calculator | Sugar to Sucralose, Stevia",
    description:
      "Work out how much sucralose, stevia, erythritol, maltitol or xylitol matches the sweetness of your sugar. Free calculator with typical sweetness ranges and caveats.",
    keywords:
      "sweetener equivalence calculator, sugar to sucralose conversion, sugar to stevia conversion, erythritol sugar ratio, how much sucralose replaces sugar, sweetness equivalence",
    how: [
      "Each sweetener is compared with sucrose (table sugar), which counts as 1. A sweetener rated 600 is about 600 times as sweet by weight, so it takes about 1/600th of the weight to match the sugar's sweetness. A sweetener rated 0.6 needs more weight than the sugar it replaces.",
      "The figures are typical ranges from technical literature, not exact values. Relative sweetness changes with concentration, temperature, pH and the other ingredients, so always confirm with a bench trial and a taste panel.",
      "High-intensity sweeteners such as sucralose and stevia replace only sweetness. Sugar also gives bulk, texture, browning, moisture retention and preservation, so a bulking agent such as a polyol, maltodextrin or fibre is often needed too. Permitted sweeteners and their maximum levels for each food category are set by FSSAI.",
    ],
    faqs: [
      {
        q: "How much sucralose replaces 1 kg of sugar?",
        a: "Sucralose is usually quoted at about 600 times the sweetness of sugar, so roughly 1.7 g matches the sweetness of 1 kg of sugar. It replaces none of the bulk, and the level you may use is limited by FSSAI for each food category.",
      },
      {
        q: "Can I swap sugar for erythritol one for one?",
        a: "Erythritol is about 60 to 70% as sweet as sugar, so a straight swap tastes less sweet. Many recipes use more erythritol or add a little stevia or sucralose to make up the difference. Large amounts can also give a cooling taste.",
      },
      {
        q: "Why does my product taste different even at equal sweetness?",
        a: "Sweeteners differ in how quickly sweetness arrives and fades, and some carry a bitter, liquorice or cooling note. Blends, for example erythritol with stevia, often taste closer to sugar than one sweetener alone.",
      },
      {
        q: "Are these figures legal limits?",
        a: "No. They are sweetness estimates. Which sweeteners are permitted in your product and their maximum levels are set in the FSSAI food additive regulations, and products with added sweeteners carry specific label declarations.",
      },
    ],
    guides: ["sugar-substitution-and-sweetness-equivalence", "sucralose-vs-stevia-vs-erythritol", "sorbitol-vs-maltitol-vs-erythritol"],
  },
  {
    slug: "dosage-calculator",
    name: "Dosage calculator",
    h1: "Food additive dosage calculator: ppm or % to grams",
    lead: "Turn a dose in ppm, mg/kg or percent into the grams to weigh for your batch, or check the ppm of what you already add.",
    title: "Food Additive Dosage Calculator | ppm & % to Grams per Batch",
    description:
      "Convert an additive dose in ppm, mg/kg or % into grams for your batch size, or work back from grams to ppm. Free dosage calculator, with FSSAI limits to check.",
    keywords:
      "food additive dosage calculator, ppm to grams calculator, ppm calculator food, percentage to grams batch, preservative dosage calculator, how much sodium benzoate per kg",
    how: [
      "ppm (parts per million) by weight is the same as mg per kg. So 1,000 ppm is 1,000 mg, or 1 g, in every kilogram of finished product. Percent works the same way: 0.1% is 1 g per kg, which equals 1,000 ppm.",
      "Grams to weigh = batch size in kg × dose in ppm ÷ 1,000. For a percent dose, grams = batch size in kg × dose in % × 10.",
      "FSSAI limits are written in mg/kg of the food, not of one ingredient, so base the dose on the food the limit refers to (usually the finished product; the regulation says when a limit applies to the food as reconstituted or ready to eat). Limits differ by additive and food category: check the current FSSAI food additive regulations before you fix a dose.",
    ],
    faqs: [
      {
        q: "How many grams is 1,000 ppm in 50 kg?",
        a: "50 kg × 1,000 ppm ÷ 1,000 = 50 g. Since 1 ppm is 1 mg per kg, 1,000 ppm is 1 g in each of the 50 kg.",
      },
      {
        q: "Is ppm the same as mg/kg?",
        a: "Yes, when both are by weight, which is how food additive limits are written. For liquids measured by volume the two only match when the density is close to 1 kg per litre.",
      },
      {
        q: "Should the dose be based on the dry mix or the finished product?",
        a: "Base it on the food the limit refers to, which is usually the finished product rather than a dry premix. The FSSAI regulation for your category says when a limit applies to the food as reconstituted or ready to eat, so read the note for your category.",
      },
      {
        q: "Where do I find the maximum level for an additive?",
        a: "In the FSSAI Food Products Standards and Food Additives Regulations, in the additive tables for your food category. Use the current version on the FSSAI website, as amendments change permitted levels.",
      },
    ],
    guides: ["fssai-food-additive-rules", "sodium-benzoate-vs-potassium-sorbate", "calcium-propionate-vs-sodium-benzoate-in-bread", "namkeen-preservatives-and-antioxidants"],
  },
  {
    slug: "unit-converter",
    name: "Unit converter",
    h1: "ppm, percent and g/kg unit converter",
    lead: "Convert additive levels between ppm, mg/kg, g/kg and percent in one step.",
    title: "ppm to % Converter | ppm, mg/kg, g/kg & Percent | Manvanta",
    description:
      "Convert between ppm, percent, g/kg and mg/kg for food additive levels. 1% = 10,000 ppm = 10 g/kg. Free converter for formulators and QA teams.",
    keywords: "ppm to percent converter, percent to ppm, ppm to mg/kg, g/kg to percent, ppm conversion food, ppm to g per kg",
    how: [
      "All four units describe the same thing: how much of one substance is in a kilogram of the whole, by weight.",
      "1% = 10 g/kg = 10,000 mg/kg = 10,000 ppm. And 1 ppm = 1 mg/kg = 0.001 g/kg = 0.0001%.",
      "Enter a value in any box and the others update. The conversion is exact for weight-in-weight figures; for liquids measured by volume, allow for density.",
    ],
    faqs: [
      {
        q: "How many ppm is 1%?",
        a: "10,000 ppm. Percent is parts per hundred and ppm is parts per million, so multiply a percent by 10,000 to get ppm.",
      },
      {
        q: "How do I convert g/kg to ppm?",
        a: "Multiply by 1,000. One gram per kilogram is 1,000 mg per kg, which is 1,000 ppm.",
      },
      {
        q: "Is ppb used for food additives?",
        a: "Rarely for additives. Parts per billion (µg/kg) is mostly used for contaminants such as aflatoxins and heavy metals. 1 ppm = 1,000 ppb.",
      },
    ],
    guides: ["how-to-read-a-coa", "fssai-food-additive-rules", "coa-vs-tds-vs-msds"],
  },
  {
    slug: "brix-dilution-calculator",
    name: "Brix and syrup calculator",
    h1: "Brix and sugar syrup dilution calculator",
    lead: "Work out the water to add to bring a syrup down to a target Brix, or the sugar and water needed to make a syrup from scratch.",
    title: "Brix Dilution Calculator | Sugar Syrup & Water Calculator",
    description:
      "Calculate water to add to dilute a syrup to a target Brix, or sugar and water for a new syrup. Free Brix calculator for squash, beverages and confectionery.",
    keywords:
      "brix calculator, brix dilution calculator, sugar syrup calculator, how to make 65 brix syrup, syrup dilution formula, degrees brix sugar water",
    how: [
      "Degrees Brix is the percentage of dissolved sugar by weight. A 65 °Brix syrup is 65 g of sugar in every 100 g of syrup.",
      "Dilution keeps the sugar the same and adds water: sugar before = sugar after, so starting weight × starting Brix = final weight × target Brix. Water to add = starting weight × (starting Brix ÷ target Brix − 1).",
      "To make a syrup, sugar = syrup weight × target Brix ÷ 100, and water is the rest. A refractometer reads true Brix only for pure sucrose solutions; acids, salts and other solids shift the reading, so check your own product.",
    ],
    faqs: [
      {
        q: "How do I make a 65 Brix sugar syrup?",
        a: "For 100 kg of syrup, dissolve 65 kg of sugar in 35 kg of water. Sugar = 100 × 65 ÷ 100; water is the remaining 35 kg. Heat helps it dissolve; allow for water lost to evaporation.",
      },
      {
        q: "How much water brings 100 kg of 65 Brix syrup to 12 Brix?",
        a: "100 × (65 ÷ 12 − 1) ≈ 441.7 kg of water, giving about 541.7 kg at 12 °Brix. The sugar (65 kg) stays the same.",
      },
      {
        q: "Does Brix measure only sugar?",
        a: "A refractometer measures all dissolved solids and reports them as if they were sucrose. Fruit acids, salts and other solids change the reading, so juices and squashes are often corrected for acidity.",
      },
    ],
    guides: ["sugar-substitution-and-sweetness-equivalence", "maltodextrin-vs-dextrose", "food-acids-compared"],
  },
  {
    slug: "stabiliser-selector",
    name: "Stabiliser selector",
    h1: "Stabiliser and emulsifier selector",
    lead: "Pick the product you are making and see which gums, starches and emulsifiers usually do the job, with the grades we supply.",
    title: "Stabiliser Selector | Choose Gums & Emulsifiers by Product",
    description:
      "Choose stabilisers, gums and emulsifiers by product: ice cream, sauces, jams, dairy drinks, bakery, gluten-free and more. See suitable grades and request samples.",
    keywords:
      "stabiliser selector, which stabiliser to use, stabiliser for ice cream, stabiliser for sauces, gum for jam, emulsifier for bread, hydrocolloid selection guide",
    how: [
      "Choose the product you are making. The selector lists the stabilisers and emulsifiers commonly used for it, why each one is used, and the matching grades in our catalogue.",
      "It is a starting point, not a formulation. The right choice depends on your process (heat, shear, pH, freezing), your other ingredients, the texture you want and your label. Run a bench trial with samples before scaling up.",
      "Each additive must be permitted for your food category under the FSSAI food additive regulations, at a level within the limit set there.",
    ],
    faqs: [
      {
        q: "Can one stabiliser do everything?",
        a: "Rarely. Most products use a blend: for example locust bean gum and guar for body in ice cream with carrageenan to stop whey separation, plus an emulsifier for air and dryness. Blends often work at lower total levels.",
      },
      {
        q: "What is the difference between a stabiliser and an emulsifier?",
        a: "A stabiliser, usually a gum or starch, thickens or gels the water phase. An emulsifier sits between oil and water so fat stays dispersed and air is held. Many products need both.",
      },
      {
        q: "Can I get samples to test?",
        a: "Yes. Tell us the product, your process and the texture you want, and we will suggest grades and send samples with specification sheets for your trial.",
      },
    ],
    guides: ["ice-cream-stabilisers-and-emulsifiers", "xanthan-gum-vs-guar-gum", "carrageenan-kappa-iota-lambda", "gum-specifications-viscosity-and-mesh"],
  },
];

export const getTool = (slug: string) => TOOLS.find((t) => t.slug === slug);

/** Relative sweetness by weight (sucrose = 1), typical ranges from technical literature. */
export const SWEETENERS: { key: string; name: string; low: number; high: number; ins?: string; productId?: string; note: string }[] = [
  { key: "sucralose", name: "Sucralose", low: 600, high: 600, ins: "955", productId: "sweeteners--sucralose", note: "High-intensity, heat stable. No bulk." },
  { key: "stevia", name: "Stevia (Reb A)", low: 200, high: 300, ins: "960", productId: "sweeteners--stevia-tasteprint-reb-a-sa-5001-6001-8001-9701-9901", note: "High-intensity. Can taste liquorice-like at high levels. No bulk." },
  { key: "fructose", name: "Fructose", low: 1.2, high: 1.7, productId: "sweeteners--fructose", note: "Sweeter cold than hot. A sugar, not a sugar-free sweetener." },
  { key: "xylitol", name: "Xylitol", low: 1, high: 1, ins: "967", productId: "polyols--xylitol", note: "Polyol, cooling taste." },
  { key: "maltitol", name: "Maltitol", low: 0.9, high: 0.9, ins: "965", productId: "polyols--maltitol", note: "Polyol, closest to sugar in bulk and taste." },
  { key: "dextrose", name: "Dextrose (glucose)", low: 0.7, high: 0.8, productId: "sweeteners--glucose-powder-dextrose", note: "A sugar. Browns strongly in baking." },
  { key: "erythritol", name: "Erythritol", low: 0.6, high: 0.7, ins: "968", productId: "polyols--erythritol", note: "Polyol, cooling taste, can crystallise." },
  { key: "sorbitol", name: "Sorbitol", low: 0.5, high: 0.6, ins: "420", productId: "polyols--sorbitol-powder-70-solution", note: "Polyol, also a humectant." },
  { key: "isomalt", name: "Isomalt", low: 0.45, high: 0.65, ins: "953", productId: "sweeteners--isomalt", note: "Polyol, used for hard candy." },
];

/** Product types for the stabiliser selector, each with what usually works and catalogue patterns ([family, pattern on "group name"]). */
export const STABILISER_USES: {
  key: string;
  name: string;
  picks: { name: string; why: string }[];
  grades: [string, RegExp][];
  application?: string;
}[] = [
  {
    key: "ice-cream",
    name: "Ice cream and frozen desserts",
    picks: [
      { name: "Locust bean gum and guar gum", why: "Body and smoothness; slow ice crystal growth during storage." },
      { name: "Carrageenan (kappa, low level)", why: "Stops whey separation in the mix caused by the gums." },
      { name: "Mono- and diglycerides (GMS, DMG)", why: "Help fat partly destabilise for a dry, stiff extrusion and better air." },
      { name: "Ready stabiliser–emulsifier systems", why: "Pre-balanced blends that simplify weighing." },
    ],
    grades: [
      ["gums", /Locust Bean|Guar Gum|Methylcellulose A4M/],
      ["emulsifiers", /Ice Cream|Myverol 18-04|GMS 40/],
    ],
  },
  {
    key: "sauces",
    name: "Sauces, ketchup and dressings",
    picks: [
      { name: "Xanthan gum", why: "Thick at rest, pours easily; stable to acid, salt and heat." },
      { name: "Modified starch", why: "Body and cling that holds through cooking and storage." },
      { name: "Guar gum", why: "Low-cost viscosity, often blended with xanthan." },
    ],
    grades: [
      ["gums", /Xanthan|Guar Gum/],
      ["starch", /Modified Starch|Mayofix|FOODSTAR/],
    ],
  },
  {
    key: "jams",
    name: "Jams, jellies and fruit fillings",
    picks: [
      { name: "High methoxyl pectin", why: "Sets with high sugar and low pH, the classic jam gel." },
      { name: "Low methoxyl pectin", why: "Sets with calcium, for reduced-sugar jams and glazes." },
      { name: "Agar or gellan", why: "Firm, heat-tolerant gels for jellies and bake-stable fillings." },
    ],
    grades: [["gums", /Pectin|Agar|Gellan/]],
  },
  {
    key: "dairy-drinks",
    name: "Flavoured milk, lassi and dairy drinks",
    picks: [
      { name: "Carrageenan", why: "Keeps cocoa and solids suspended in milk at very low levels." },
      { name: "High methoxyl pectin (lassi grade)", why: "Protects milk protein in acidic drinks from curdling." },
      { name: "Gellan gum", why: "Suspends particles with a light mouthfeel." },
    ],
    grades: [["gums", /Carrageenan|High Methoxyl 182|Gellan/]],
  },
  {
    key: "beverages",
    name: "Juices, squashes and beverages",
    picks: [
      { name: "Gum acacia", why: "Emulsifies flavour oils and gives cloud in beverage emulsions." },
      { name: "Pectin (juice grades) or CMC", why: "Body and pulp suspension." },
      { name: "Xanthan gum (transparent grade)", why: "Clear viscosity for syrups and drinks." },
    ],
    grades: [["gums", /Acacia|High Methoxyl 121|Sodium CMC|Xanthan Gum Transparent/]],
    application: "beverage-stability-and-clouding",
  },
  {
    key: "bread",
    name: "Bread and buns",
    picks: [
      { name: "DATEM or SSL", why: "Strengthen the dough for better volume and tolerance." },
      { name: "Distilled monoglycerides", why: "Soften the crumb and slow staling." },
      { name: "Guar gum or CMC", why: "Water binding for moistness." },
    ],
    grades: [
      ["emulsifiers", /DATEM|Sodium Stearoyl|Myverol 18-04|GMS/],
      ["gums", /Guar Gum|Sodium CMC/],
    ],
    application: "bread-improvers",
  },
  {
    key: "cakes",
    name: "Cakes and sponges",
    picks: [
      { name: "Cake gel emulsifier (GMS, PGMS, sorbitan esters)", why: "Whip air in fast for an even, light crumb." },
      { name: "Sorbitol and glycerine", why: "Hold moisture for a soft cake through shelf life." },
      { name: "Egg-replacement starch systems", why: "For eggless cakes." },
    ],
    grades: [
      ["emulsifiers", /Admul|Myverol P-06|Sorbitan|GMS/],
      ["starch", /Regg/],
    ],
    application: "moisture-retention-in-cakes",
  },
  {
    key: "gluten-free",
    name: "Gluten-free baking",
    picks: [
      { name: "Xanthan gum", why: "Replaces gluten's stretch and gas holding." },
      { name: "HPMC or methylcellulose", why: "Gels on heating to set the structure during baking." },
      { name: "Native starches", why: "Tapioca, potato and maize starch for crumb and softness." },
    ],
    grades: [
      ["gums", /Xanthan Gum 80|HPMC|Methylcellulose A4C/],
      ["starch", /Tapioca|Potato|Maize Starch/],
    ],
    application: "gluten-free-baking",
  },
  {
    key: "whipped",
    name: "Non-dairy cream and toppings",
    picks: [
      { name: "Methylcellulose and HPMC", why: "Stable overrun and a stiff, pipeable foam." },
      { name: "Emulsifiers (PGMS, sorbitan esters)", why: "Quick whipping and stable foam." },
    ],
    grades: [
      ["gums", /Methylcellulose A4C|Methylcellulose A40M|HPMC/],
      ["emulsifiers", /Myverol P-06|Sorbitan/],
    ],
  },
  {
    key: "meat",
    name: "Meat, poultry and plant-based meat",
    picks: [
      { name: "Methylcellulose (binding grade)", why: "Binds and holds shape when cooked, key in plant-based patties." },
      { name: "Carrageenan", why: "Water holding and sliceability in processed meats." },
      { name: "Phosphates (STPP)", why: "Hold moisture and improve yield in meat." },
    ],
    grades: [
      ["gums", /Methylcellulose MX|Carrageenan/],
      ["food-additives", /Tripolyphosphate/],
    ],
    application: "plant-protein-meat-alternatives",
  },
  {
    key: "chocolate",
    name: "Chocolate and compound coatings",
    picks: [
      { name: "Soya lecithin", why: "Lowers viscosity so the chocolate flows and coats evenly." },
      { name: "PGPR", why: "Cuts yield value, used with lecithin to save cocoa butter." },
    ],
    grades: [["emulsifiers", /Lecithin|PGPR/]],
    application: "compound-chocolate-and-coatings",
  },
];
