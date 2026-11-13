import type { ProductDetail } from "../productDetails";

/**
 * Grade-specific details for proteins, cocoa, sweeteners and polyols.
 * Sources: kpmanish.com, the principals' own product pages (Lactoprot, Inleit,
 * Cosucra, Milk Specialties, Altinmarka, dsm-firmenich) and, where no public
 * sheet exists, industry-typical values. Final values follow each supplier's
 * spec sheet.
 */

const COCOA_COMMON: [string, string][] = [
  ["Moisture", "4.5% max"],
  ["Fineness", "99.6 ± 0.2% through 75 µm"],
  ["Shelf life", "2 years"],
];

export const PROTEINS_SWEETENERS: Record<string, ProductDetail> = {
  /* ---------------- Dairy ---------------- */
  "dairy-ingredients::Lactobar 90 (WPI)": {
    overview: [
      "Lactobar 90 is a whey protein isolate from Germany, developed specifically for protein bars. It is processed so the protein stays soft in a bar matrix instead of binding water and hardening over shelf life.",
      "It lets you build bars at 30% protein and above that stay soft and chewable from the first day to the last, without a dry, crumbly bite.",
    ],
    benefits: [
      "Keeps high-protein bars soft and chewable",
      "Limits hardening during shelf life",
      "Around 90% protein for high-protein claims",
      "Neutral dairy taste that does not mask flavours",
      "Low fat and lactose",
    ],
    applications: ["Protein bars", "Protein bites & snacks", "Baked protein snacks", "Nutrition products"],
    specs: [
      {
        rows: [
          ["Protein (dry basis)", "≈ 90%"],
          ["Type", "Whey protein isolate, bar grade"],
          ["Bar protein level", "30%+ achievable"],
          ["Moisture", "6% max"],
        ],
      },
    ],
  },
  "dairy-ingredients::Milk Protein Concentrate MP85": {
    overview: [
      "MP85 is a milk protein concentrate made by membrane filtration of skimmed milk from northern Spain. It keeps casein and whey in the same natural ratio as milk, at 85% protein on dry matter.",
      "It is heat stable and suited to UHT processing, so it can raise the protein of drinks, yoghurts and desserts without gelling or settling in the pack.",
    ],
    benefits: [
      "85% protein with casein and whey in milk's natural ratio",
      "Heat and UHT stable",
      "Clean, milky taste",
      "Adds body and creaminess",
      "Lower lactose than milk powder",
    ],
    applications: ["UHT high-protein milk drinks", "High-protein yoghurt & skyr", "Dairy desserts", "Processed cheese", "Nutrition products"],
    specs: [
      {
        rows: [
          ["Protein (dry matter)", "85% min"],
          ["Casein : whey", "≈ 80 : 20"],
          ["Moisture", "6% max"],
          ["Process", "Membrane filtration"],
        ],
      },
    ],
  },
  "dairy-ingredients::Sodium Caseinate": {
    overview: [
      "Our sodium caseinate is made by neutralising acid casein with sodium hydroxide and spray drying. The result is a highly soluble milk protein that is one of the best natural emulsifiers in food.",
      "It is widely used to stabilise fat and water, whiten coffee creamers, give body to beverages and improve texture in bakery and processed meat.",
    ],
    benefits: [
      "Excellent emulsifier and fat stabiliser",
      "Dissolves readily in water",
      "Heat stable during processing",
      "Good foaming and whipping",
      "High protein content",
    ],
    applications: ["Coffee creamers & whiteners", "Beverages", "Bakery", "Dairy desserts & whipped toppings", "Processed cheese"],
    specs: [
      {
        rows: [
          ["Protein (dry basis)", "≈ 90%"],
          ["Moisture", "6% max"],
          ["Fat", "1.5% max"],
          ["pH (5% solution)", "6.5 – 7.2"],
        ],
      },
    ],
  },
  "dairy-ingredients::WPI 90% Native": {
    overview: [
      "NatWPI90 is a native whey protein isolate filtered directly from milk rather than from cheese whey. Because it never goes through cheese making, the proteins stay close to their natural state.",
      "It is highly soluble, with a clean, neutral taste and the ability to gel and foam, ideal for clear and ready-to-drink protein beverages.",
    ],
    benefits: [
      "Native, membrane-filtered protein",
      "High solubility for clear drinks",
      "Clean, neutral taste",
      "Good gelling and foaming",
      "Very low fat and lactose",
    ],
    applications: ["Clear protein waters", "Ready-to-drink shakes", "Sports nutrition powders", "High-protein desserts"],
    specs: [
      {
        rows: [
          ["Protein (dry matter)", "90% min"],
          ["Source", "Milk (not cheese whey)"],
          ["Fat", "1% max"],
          ["Moisture", "6% max"],
        ],
      },
    ],
  },

  /* ---------------- Plant proteins ---------------- */
  "plant-proteins::Brown Rice Protein": {
    overview: [
      "PROriz brown rice protein from Milk Specialties is extracted from whole-grain brown rice without hexane. It offers a plant protein of around 80% with low grit and a mild taste.",
      "It is a popular choice for allergen-friendly, dairy-free and soy-free recipes, and pairs well with pea protein to balance the amino acid profile.",
    ],
    benefits: [
      "About 80% plant protein",
      "Hexane-free extraction",
      "Low grit for smoother texture",
      "Free from dairy and soy",
      "Mild, neutral flavour",
    ],
    applications: ["Plant-based protein powders", "Bars & snacks", "Bakery", "Confectionery"],
    specs: [
      {
        rows: [
          ["Protein (dry basis)", "≈ 80%"],
          ["Moisture", "8% max"],
          ["Extraction", "Hexane-free"],
          ["Shelf life", "24 months"],
        ],
      },
    ],
  },
  "plant-proteins::Pea Protein Hydrolysate": {
    overview: [
      "This pea protein hydrolysate is pea protein broken down by enzymes into smaller peptides. Hydrolysis makes it far more soluble and lower in viscosity than standard pea isolate.",
      "That makes it easier to use in beverages and high-protein products where a thick, sandy texture would be a problem.",
    ],
    benefits: [
      "High solubility",
      "Low viscosity at high protein levels",
      "Smoother mouthfeel than standard pea isolate",
      "Free from dairy, soy and gluten",
    ],
    applications: ["Plant-based beverages", "Protein shakes", "Bakery", "Dairy alternatives"],
    specs: [
      {
        rows: [
          ["Protein (dry basis)", "≈ 80%"],
          ["Process", "Enzymatic hydrolysis"],
          ["Moisture", "8% max"],
          ["Source", "Yellow pea"],
        ],
      },
    ],
  },
  "plant-proteins::Pea Protein Isolate": {
    overview: [
      "PISANE® pea protein isolate from Belgium, is made from yellow peas by a water-based process. It has at least 83% protein on dry matter and a neutral taste.",
      "Different PISANE® grades are tailored to beverages, dairy alternatives and bars; PISANE® P940 is designed for bars and snacks.",
    ],
    benefits: [
      "At least 83% protein on dry matter",
      "Neutral taste and light colour",
      "Good emulsifying and water binding",
      "Free from major allergens such as dairy and soy",
      "Grades for drinks, dairy alternatives and bars",
    ],
    applications: ["Plant-based drinks", "Dairy alternatives", "Protein bars (P940)", "Bakery", "Meat alternatives"],
    specs: [
      {
        rows: [
          ["Protein (dry matter)", "83% min"],
          ["Moisture", "7% max"],
          ["Source", "Yellow pea (Pisum sativum)"],
          ["Origin", "Belgium"],
        ],
      },
    ],
  },
  "plant-proteins::Vital Wheat Gluten": {
    overview: [
      "Vital wheat gluten is the natural protein of wheat, separated from the starch and dried gently so it keeps its ability to form an elastic dough network.",
      "Bakers add it to strengthen weaker flours, improve volume and crumb, and to raise the protein of breads and baked goods.",
      "European, Chinese and Russian grades are available, so you can match strength and price to your bread.",
    ],
    grades: ["European grade", "Chinese grade", "Russian grade"],
    benefits: [
      "Strengthens dough and improves elasticity",
      "Increases loaf volume and gives an even crumb",
      "Raises protein content",
      "Improves water absorption",
    ],
    applications: ["Bread & buns", "High-protein bakery", "Noodles & pasta", "Meat alternatives (seitan)"],
    specs: [
      {
        rows: [
          ["Protein (N × 6.25, dry basis)", "≈ 82%"],
          ["Moisture", "9% max"],
          ["Water absorption", "≈ 150%"],
          ["Ash", "1% max"],
        ],
      },
    ],
  },

  /* ---------------- Cocoa ---------------- */
  "cocoa-powder::Brown S2/S": {
    overview: [
      "S2 and S are lightly alkalized cocoa powders with a medium brown colour. The mild alkalization softens the natural acidity while keeping a full cocoa character.",
      "They are all-rounders for bakery, beverages and dairy, where you want a classic chocolate brown without a very dark shade.",
    ],
    grades: ["S2 (pH 7.0 ± 0.2)", "S (pH 7.5 ± 0.2)"],
    benefits: ["Classic medium brown colour", "Rounded, less acidic cocoa taste", "Disperses well in milk", "Consistent colour batch after batch"],
    applications: ["Cakes & biscuits", "Chocolate drinks", "Ice cream & desserts", "Spreads"],
    specs: [{ rows: [["Fat", "10 – 12%"], ["pH", "7.0 – 7.5"], ...COCOA_COMMON] }],
  },
  "cocoa-powder::Dark Brown S8/S9": {
    overview: [
      "S8 and S9 are strongly alkalized cocoa powders. S8 gives a deep dark brown and S9 a black-brown, both with a smooth, intense chocolate flavour.",
      "They are chosen when colour matters: dark biscuits, rich cakes, chocolate milk and coatings.",
    ],
    grades: ["S8 (pH 8.0 ± 0.2)", "S9 (pH 8.8 ± 0.4)"],
    benefits: ["Deep dark colour at normal doses", "Smooth, intense flavour", "Good dispersibility in beverages", "Lets you reduce dosage for the same colour"],
    applications: ["Dark biscuits & cookies", "Chocolate cakes", "Chocolate milk", "Coatings & fillings"],
    specs: [{ rows: [["Fat", "10 – 12%"], ["pH", "8.0 – 8.8"], ...COCOA_COMMON] }],
  },
  "cocoa-powder::Reddish Brown SR8/SR5": {
    overview: [
      "SR8 and SR5 are alkalized cocoa powders with a warm reddish-brown tone. SR8 is a medium reddish shade and SR5 a darker reddish shade.",
      "The red undertone is ideal for products such as red velvet cake and premium chocolate drinks where a warm, rich colour stands out.",
    ],
    grades: ["SR8 (pH 8.5 ± 0.5)", "SR5 (pH 8.8 ± 0.4)"],
    benefits: ["Warm reddish-brown shade", "Rich, smooth cocoa flavour", "Natural red tone for red velvet", "Good dispersibility"],
    applications: ["Red velvet cakes", "Chocolate drinks", "Ice cream", "Confectionery fillings", "Savoury sauces (mole-style)"],
    specs: [{ rows: [["Fat", "10 – 12%"], ["pH", "8.5 – 8.8"], ...COCOA_COMMON] }],
  },
  "cocoa-powder::Black S12 / EN 90H": {
    grades: ["S12 (Turkey)", "EN 90H (Malaysia, Indonesia)"],
    overview: [
      "S12 and EN 90H are highly alkalized black cocoa powders with an intense black colour. They are the go-to grades for black biscuits and very dark baked goods.",
      "With a lower fat content than other grades, it delivers maximum colour with a bold, slightly bitter cocoa note.",
    ],
    benefits: ["Intense black colour", "Strong colour at low dose", "Bold cocoa flavour", "Lower fat content"],
    applications: ["Black sandwich biscuits", "Dark cakes & brownies", "Ice cream", "Black coatings"],
    specs: [{ rows: [["Fat", "5 – 8%"], ["pH", "10.0 ± 0.4"], ...COCOA_COMMON] }],
  },

  /* ---------------- Sweeteners ---------------- */
  "sweeteners::Isomalt": {
    overview: [
      "Isomalt is a sugar replacer made from beet sugar. It has about half the sweetness of sugar, a clean sugar-like taste and very low moisture uptake.",
      "It is the classic choice for sugar-free hard candy, because boiled isomalt stays clear, does not go sticky and resists crystallising.",
    ],
    benefits: [
      "Sugar-like taste with no aftertaste",
      "About half the calories of sugar",
      "Low moisture uptake keeps candy non-sticky",
      "Stays clear and glassy after boiling",
      "Does not brown during cooking",
    ],
    applications: ["Sugar-free hard candy", "Chocolate", "Bakery", "Cake decorations", "Chewing gum coating"],
    specs: [
      {
        rows: [
          ["Relative sweetness", "≈ 0.5 (sucrose = 1)"],
          ["Calories", "≈ 2 kcal/g"],
          ["Moisture", "7% max (including crystal water)"],
          ["Form", "Granules or powder"],
        ],
      },
    ],
  },
  "sweeteners::Isomaltulose": {
    overview: [
      "Isomaltulose is a disaccharide made from sugar by enzymatic conversion, and found naturally in small amounts in honey. It tastes like sugar with about half the sweetness.",
      "It is fully digestible but broken down more slowly than sucrose, and it is stable in acidic drinks, so it is used in sports and energy drinks and nutrition products.",
    ],
    benefits: [
      "Mild, sugar-like taste",
      "Slowly digested carbohydrate",
      "Stable in acidic beverages",
      "Low moisture uptake",
    ],
    applications: ["Sports & energy drinks", "Nutrition powders", "Bakery", "Confectionery", "Dairy"],
    specs: [
      {
        rows: [
          ["Isomaltulose (dry basis)", "98% min"],
          ["Relative sweetness", "≈ 0.45 (sucrose = 1)"],
          ["Moisture", "≈ 5% (crystal water)"],
        ],
      },
    ],
  },
  "sweeteners::Stevia Tasteprint Reb A": {
    overview: [
      "Tasteprint stevia is a range of high-purity steviol glycosides, mainly rebaudioside A, extracted from the stevia leaf. It is many times sweeter than sugar and adds no calories.",
      "The SA grades differ in purity and taste profile, so you can match sweetness, cost and aftertaste to your recipe.",
    ],
    grades: ["SA 5001", "SA 6001", "SA 8001", "SA 9701", "SA 9901"],
    benefits: [
      "Plant-based high-intensity sweetener",
      "Zero calorie",
      "Heat and pH stable",
      "Grades for different taste and cost targets",
      "Combines well with polyols and flavours",
    ],
    applications: ["Beverages", "Dairy", "Bakery", "Spreads", "Savoury"],
    specs: [
      {
        rows: [
          ["Source", "Stevia rebaudiana leaf"],
          ["Main glycoside", "Rebaudioside A"],
          ["Relative sweetness", "≈ 200 – 300× sucrose"],
          ["Form", "White powder"],
        ],
      },
    ],
  },

  /* ---------------- Polyols ---------------- */
  "polyols::Sorbitol": {
    overview: [
      "Our sorbitol is a sugar alcohol made from glucose. It has about 60% of the sweetness of sugar and is valued for keeping products moist.",
      "It is used as a sweetener, humectant and texturiser in sugar-free confectionery, bakery and many other food products.",
      "Supplied as a powder (China) and as a clear 70% solution to IP grade (India), which is also used in oral syrups and toothpaste.",
    ],
    grades: ["Sorbitol powder", "Sorbitol 70% solution (IP)"],
    benefits: [
      "Keeps products moist and soft",
      "About 60% of the sweetness of sugar",
      "Fewer calories than sugar",
      "Heat stable and does not brown",
      "Pleasant cooling taste",
    ],
    applications: ["Sugar-free confectionery & gum", "Bakery", "Beverages", "Spreads", "Oral syrups & toothpaste"],
    specs: [
      {
        rows: [
          ["Forms", "Powder or 70% solution"],
          ["Assay (dry basis)", "97% min"],
          ["Relative sweetness", "≈ 0.6 (sucrose = 1)"],
          ["Calories", "≈ 2.6 kcal/g"],
        ],
      },
    ],
  },
};
