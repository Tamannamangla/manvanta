import type { ProductDetail } from "../productDetails";

/**
 * Grade-specific details for starches (GPC, Kröner Stärke) and dsm-firmenich
 * flavour technologies. Sources: the principals' product pages and
 * industry-typical values. Final values follow each supplier's spec sheet.
 */

const FLAVOUR_PACK: [string, string] = ["Supply", "Samples matched to your recipe and process"];

export const STARCH_FLAVOURS: Record<string, ProductDetail> = {
  /* ---------------- Starch ---------------- */
  "starch::Fybrin RS": {
    overview: [
      "Fybrin® RS from Grain Processing Corporation is a type 4 resistant starch (RS4), a phosphorylated corn starch that resists digestion and counts as dietary fibre.",
      "It contains at least 90% fibre on a dry basis, with a fine particle size, white colour and neutral taste, so you can raise fibre in everyday products with little change to texture.",
    ],
    benefits: [
      "At least 90% dietary fibre (dry basis)",
      "Neutral taste and white colour",
      "Low water holding, so little change to dough handling",
      "Lets you lower net carbohydrates",
      "Stable through baking",
    ],
    applications: ["Bread & bakery", "Pasta & noodles", "Beverages", "Dairy", "Bars & snacks"],
    specs: [
      {
        rows: [
          ["Type", "RS4, phosphorylated corn starch"],
          ["Total dietary fibre (dry basis)", "90% min"],
          ["Moisture", "13% max"],
          ["Colour", "White"],
        ],
      },
    ],
  },
  "starch::Pure Dent B700 / B730 / B910": {
    overview: [
      "Pure-Dent® starches are unmodified, food-grade corn starches. They are label-friendly ('corn starch') and are used for thickening, binding, moisture control and dusting.",
      "The grades differ in particle size and flow, from standard powder to free-flowing grades for dusting and moulding.",
    ],
    grades: ["B700", "B730", "B910"],
    benefits: ["Simple 'corn starch' label", "Thickens and binds on cooking", "Neutral taste and white colour", "Free-flowing options for dusting"],
    applications: ["Bakery mixes & fillings", "Puddings & custards", "Dusting & moulding (confectionery)", "Dairy"],
    specs: [
      {
        title: "Pure-Dent® B700",
        rows: [
          ["Moisture", "12.5% max"],
          ["pH", "5.0 – 7.0"],
          ["Ash", "0.5% max"],
          ["Protein", "0.35% max"],
        ],
      },
    ],
  },
  "starch::FOODSTAR": {
    overview: [
      "FOODSTAR from Germany, is a native wheat starch for food production. It is unmodified, so it is labelled simply as wheat starch.",
      "It gives a short, tender texture in dry baked goods and a smooth body in fillings, sauces, dressings and confectionery.",
    ],
    benefits: ["Clean label: native wheat starch", "Tender, short bite in biscuits", "Smooth thickening in sauces and fillings", "Neutral taste and bright white colour"],
    applications: ["Biscuits & dry baked goods", "Fillings & creams", "Sauces & dressings", "Confectionery"],
    specs: [
      {
        rows: [
          ["Type", "Native wheat starch"],
          ["Moisture", "14% max"],
          ["Protein", "0.4% max"],
          ["Origin", "Germany"],
        ],
      },
    ],
  },
  "starch::Mayofix Vegan": {
    overview: [
      "Mayofix Vegan is a wheat-based system for egg-free mayonnaise, dressings and salad creams. It replaces egg yolk as the emulsifier and stabiliser.",
      "It works in a cold process, needs no E numbers on the label and gives a creamy, stable emulsion.",
    ],
    benefits: ["Egg-free, suitable for vegan products", "Cold process, no heating needed", "No E numbers on the label", "Creamy, stable emulsion"],
    applications: ["Vegan mayonnaise", "Dressings", "Salad creams", "Sandwich spreads"],
    specs: [
      {
        rows: [
          ["Base", "Wheat"],
          ["Process", "Cold"],
          ["Egg", "None"],
          ["Labelling", "No E numbers"],
        ],
      },
    ],
  },
  "starch::Regg Ex-Star / Ex-100": {
    overview: [
      "Regg-Ex is a wheat-based egg replacer for cakes. It takes over the binding, aerating and structuring roles that egg normally plays.",
      "Regg-Ex Star replaces 30–40% of the egg in a recipe, while Regg-Ex 100 can replace up to 100%, helping to steady costs and supply.",
    ],
    grades: ["Regg-Ex Star (30–40% egg replacement)", "Regg-Ex 100 (up to 100%)"],
    benefits: ["Partial or full egg replacement", "Keeps volume and crumb structure", "More stable cost than fresh egg", "Simple to handle as a dry powder"],
    applications: ["Pound cakes", "Muffins", "Sponge cakes", "Swiss rolls"],
    specs: [
      {
        rows: [
          ["Base", "Wheat"],
          ["Egg replacement", "30–40% (Star), up to 100% (100)"],
          ["Form", "Powder"],
        ],
      },
    ],
  },
  "starch::Inscosity B656 / B658 / B672": {
    overview: [
      "Inscosity® starches are pregelatinised, cold-water-swelling modified starches. They thicken instantly in cold water or milk, with no cooking.",
      "The grades vary in viscosity and texture, from smooth and short to more body, for instant mixes and cold-processed products.",
    ],
    grades: ["B656", "B658", "B672"],
    benefits: ["Thickens instantly without cooking", "Smooth texture with no lumps", "Stable in storage", "Saves energy and processing time"],
    applications: ["Instant puddings & desserts", "Instant drinks", "Bakery creams & fillings", "Cold-process dressings"],
    specs: [
      {
        rows: [
          ["Type", "Pregelatinised, cold-water swelling"],
          ["Source", "Corn"],
          ["Moisture", "≈ 6 – 8%"],
          ["Preparation", "Cold water or milk"],
        ],
      },
    ],
  },
  "starch::Pure Set B950 / B965": {
    overview: [
      "Pure-Set® starches are thin-boiling (acid-thinned) corn starches. They have a low hot viscosity, so they pour easily when cooked, then set into firm, clean gels on cooling.",
      "That makes them ideal for depositing gum and jelly candies and for firm-set desserts.",
    ],
    grades: ["B950", "B965"],
    benefits: ["Low hot viscosity for easy depositing", "Firm, clean gel on cooling", "Short texture with good bite", "Can partly replace gelatin or gum arabic"],
    applications: ["Gum & jelly candy", "Fruit snacks", "Firm-set desserts", "Bakery fillings"],
    specs: [
      {
        rows: [
          ["Type", "Thin-boiling (acid-thinned)"],
          ["Source", "Corn"],
          ["Moisture", "≈ 12%"],
        ],
      },
    ],
  },
  "starch::Pure Cote B790 / B792": {
    overview: [
      "Pure-Cote® starches are modified corn starches that form clear, flexible films. They are used as coatings, glazes and binders.",
      "B790 is cook-up: prepared as a 5–12% slurry and held at 71 °C or above for 10 minutes. B792 is the instant version for cold preparation.",
    ],
    grades: ["B790 (cook-up)", "B792 (instant)"],
    benefits: ["Clear, flexible films", "Adds gloss and crispness to coatings", "Good adhesion of seasonings and batters", "Replaces part of gum arabic in coatings"],
    applications: ["Batters & breadings", "Glazes & coatings", "Seasoning adhesion on snacks", "Panning"],
    specs: [
      {
        title: "Pure-Cote® B790",
        rows: [
          ["Slurry", "5 – 12%"],
          ["Cook", "≥ 71 °C for 10 minutes"],
          ["Film", "Clear, flexible"],
        ],
      },
    ],
  },
  "starch::Pure Gel B990 / B992 / B994 / B996 / B980": {
    overview: [
      "Pure-Gel® starches are stabilised and cross-linked modified corn starches. They hydrate at low temperatures and hold their viscosity through heat, shear, acid and freezing.",
      "The grades vary in viscosity and process tolerance, from mild processing to retorting and UHT.",
    ],
    grades: ["B990", "B992", "B994", "B996", "B980"],
    benefits: ["Stable through heat, shear and acid", "Freeze-thaw stable", "Low hydration temperature", "Smooth, short texture", "Prevents weeping in storage"],
    applications: ["Bakery fillings", "Dairy desserts & yoghurt", "Sauces & soups", "Beverages"],
    specs: [
      {
        rows: [
          ["Type", "Stabilised, cross-linked"],
          ["Source", "Corn"],
          ["Moisture", "≈ 12%"],
          ["Tolerance", "Heat, shear, acid, freeze-thaw"],
        ],
      },
    ],
  },

  /* ---------------- Flavours ---------------- */
  "flavours::3D Flavours": {
    overview: [
      "3D flavours are designed to give a fuller, more rounded taste experience: aroma, taste and mouthfeel together, rather than top notes alone.",
      "They help products taste richer and closer to the real thing, especially where sugar, fat or salt have been reduced.",
    ],
    benefits: ["Fuller, more authentic taste", "Rounds out reduced-sugar and reduced-fat recipes", "Balanced aroma, taste and mouthfeel", "Matched to your base and process"],
    applications: ["Bakery", "Beverages", "Confectionery", "Dairy"],
    specs: [{ rows: [["Forms", "Liquid and powder"], ["Dosage", "Recipe-specific"], FLAVOUR_PACK] }],
  },
  "flavours::Captarome": {
    overview: [
      "Captarome is an encapsulated flavour technology. The flavour is held in a protective matrix that releases it when the product is eaten or prepared.",
      "Encapsulation keeps the flavour stable during storage, typically for 12 to 24 months, and improves the richness of the finished product.",
    ],
    benefits: ["Protects flavour during storage", "12 – 24 month stability", "Free-flowing powder", "Controlled flavour release"],
    applications: ["Bakery", "Beverages", "Confectionery", "Dairy", "Spreads"],
    specs: [{ rows: [["Form", "Encapsulated powder"], ["Stability", "12 – 24 months"], FLAVOUR_PACK] }],
  },
  "flavours::Durarome": {
    overview: [
      "Durarome is a coated, encapsulated flavour made by melt extrusion. The flavour is locked in a glassy carbohydrate matrix that protects it from oxygen and moisture.",
      "It gives dry drink mixes and powders a long, stable shelf life of around two years.",
    ],
    benefits: ["Around 2 years shelf life", "Protects against oxidation", "Free-flowing, non-dusty granules", "Fresh aroma when the drink is made up"],
    applications: ["Powdered drink mixes", "Instant tea & coffee", "Nutrition powders"],
    specs: [{ rows: [["Form", "Glassy granules"], ["Process", "Melt extrusion"], ["Shelf life", "≈ 2 years"]] }],
  },
  "flavours::Thermarome": {
    overview: [
      "Thermarome is a heat-stable encapsulated flavour that survives baking and high-temperature processes up to around 250 °C.",
      "The flavour stays protected during baking and is released when the product is eaten, so less flavour is lost in the oven.",
    ],
    benefits: ["Heat stable up to about 250 °C", "Less flavour loss during baking", "Visible or invisible particle options", "Consistent taste after baking"],
    applications: ["Biscuits & cookies", "Cakes & muffins", "Breads", "Baked snacks"],
    specs: [{ rows: [["Form", "Encapsulated particles"], ["Heat stability", "Up to ≈ 250 °C"], FLAVOUR_PACK] }],
  },
  "flavours::Flexarome": {
    overview: [
      "Flexarome is a heat-stable encapsulated flavour that dissolves quickly, in around 2 to 3 minutes, so it releases evenly during processing.",
      "It suits baked goods and confectionery where flavour must survive heat but still be released completely.",
    ],
    benefits: ["Heat stable", "Dissolves in about 2 – 3 minutes", "Even flavour release", "Easy to dose"],
    applications: ["Bakery", "Confectionery", "Cereal & snacks"],
    specs: [{ rows: [["Form", "Encapsulated powder"], ["Dissolution", "≈ 2 – 3 minutes"], FLAVOUR_PACK] }],
  },
  "flavours::Freezestorm": {
    overview: [
      "Freezestorm is a cooling technology that gives a fresh, icy sensation without menthol's minty taste.",
      "This lets you add cooling to fruit, cola or other flavours where a mint note would not fit.",
    ],
    benefits: ["Cooling without menthol taste", "Works with non-mint flavours", "Long-lasting freshness", "Low dosage"],
    applications: ["Chewing gum", "Hard candy & mints", "Confectionery"],
    specs: [{ rows: [["Effect", "Cooling, menthol-free"], ["Dosage", "Recipe-specific"], FLAVOUR_PACK] }],
  },
  "flavours::Functional Flavours": {
    overview: [
      "Functional flavours are designed to mask the off-notes of active ingredients such as proteins, vitamins, minerals and plant extracts.",
      "They cover bitterness, metallic or beany notes, so the finished product tastes clean and pleasant.",
    ],
    benefits: ["Masks bitter, metallic and beany notes", "Improves acceptance of fortified products", "Works with protein, vitamin and mineral blends", "Matched to your base"],
    applications: ["Protein drinks & powders", "Fortified foods", "Bakery", "Confectionery", "Dairy", "Savoury"],
    specs: [{ rows: [["Forms", "Liquid and powder"], ["Purpose", "Off-note masking"], FLAVOUR_PACK] }],
  },
  "flavours::Indian Ethnic Flavours": {
    overview: [
      "Our Indian ethnic flavours capture well-loved Indian profiles: kesar, elaichi, rose, paan, mango, masala and many more.",
      "They are developed for Indian recipes and processes, from sweets and dairy to beverages and savoury snacks.",
    ],
    benefits: ["Authentic Indian taste profiles", "Developed for Indian processes", "Consistent taste batch after batch", "Liquid and powder forms"],
    applications: ["Indian sweets (mithai)", "Dairy & lassi", "Beverages", "Savoury snacks & namkeen", "Bakery"],
    specs: [{ rows: [["Forms", "Liquid and powder"], ["Profiles", "Kesar, elaichi, rose, paan, mango, masala and more"], FLAVOUR_PACK] }],
  },
  "flavours::Liquid, Oil-soluble & Powder Flavours": {
    overview: [
      "A complete range of flavours in liquid (water-soluble), oil-soluble and powder forms, including encapsulated powders.",
      "Pick the form that suits your process: liquids for beverages, oil-soluble for chocolate and fat-based fillings, powders for dry mixes and baking.",
    ],
    grades: ["Water-soluble liquid", "Oil-soluble liquid", "Powder", "Encapsulated powder"],
    benefits: ["A form for every process", "Wide flavour library", "Encapsulated options for long shelf life", "Consistent quality"],
    applications: ["Beverages", "Bakery", "Confectionery & chocolate", "Dairy", "Savoury", "Spreads"],
    specs: [{ rows: [["Forms", "Liquid, oil-soluble, powder"], ["Dosage", "Recipe-specific"], FLAVOUR_PACK] }],
  },
  "flavours::Saltprint": {
    overview: [
      "Saltprint is a salt-taste solution that helps you reduce sodium while keeping the salty taste consumers expect.",
      "It is typically used at around 0.25–0.40% in bakery and savoury products.",
    ],
    benefits: ["Supports sodium reduction", "Keeps a salty taste", "Low dosage (≈ 0.25 – 0.40%)", "Works in bakery and savoury"],
    applications: ["Bread & bakery", "Savoury snacks", "Seasonings", "Soups & sauces"],
    specs: [{ rows: [["Dosage", "≈ 0.25 – 0.40%"], ["Purpose", "Salt reduction"], FLAVOUR_PACK] }],
  },
  "flavours::TasteGem": {
    overview: [
      "TasteGem is a taste-modulation solution that supports sugar reduction of up to 30% while keeping a sweet, rounded taste.",
      "It fills in the body and sweetness profile lost when sugar is removed.",
    ],
    benefits: ["Up to 30% sugar reduction", "Rounds out sweetness and body", "Low dosage", "Works with sweeteners and polyols"],
    applications: ["Beverages", "Dairy", "Confectionery", "Spreads", "Savoury sauces"],
    specs: [{ rows: [["Sugar reduction", "Up to 30%"], ["Dosage", "Recipe-specific"], FLAVOUR_PACK] }],
  },
  "flavours::Vanillin / Ethyl Vanillin": {
    overview: [
      "Vanillin is the main aroma compound of vanilla. Ethyl vanillin is a related compound about two to four times stronger, with a richer, creamier vanilla note.",
      "Both are used widely to give a consistent vanilla taste in bakery, dairy, confectionery and beverages.",
    ],
    grades: ["Vanillin", "Ethyl vanillin"],
    benefits: ["Consistent vanilla taste", "Ethyl vanillin is 2 – 4× stronger", "Heat stable for baking", "Cost-effective"],
    applications: ["Bakery & biscuits", "Ice cream & dairy", "Chocolate & confectionery", "Beverages", "Spreads"],
    specs: [
      {
        rows: [
          ["Assay", "99% min"],
          ["Form", "White crystalline powder"],
          ["Melting point", "81 – 83 °C (vanillin)"],
        ],
      },
    ],
  },
};
