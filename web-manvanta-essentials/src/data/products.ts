/** What a customer is making — used to filter the whole catalog. */
export const USES = ["Bakery", "Beverages", "Confectionery", "Dairy", "Savoury", "Spreads", "Pharma"] as const;
export type Use = (typeof USES)[number];

export interface Item {
  /** Unique across the catalog, used in quote links (?product=) */
  id: string;
  /** Optional sub-family heading, e.g. "Carrageenan" or "Pectin" */
  group?: string;
  name: string;
  /** What this grade is made for, e.g. "Water jelly" */
  purpose?: string;
  origin?: string;
  uses: Use[];
  /** New to the range (marked * in the source sheet) */
  isNew?: boolean;
  /** Standard pack, e.g. "25 kg bag" */
  pack?: string;
  /** Quality grade shown on the product page; defaults to "Food grade" */
  grade?: string;
}

export interface Category {
  slug: string;
  name: string;
  image: string;
  /** Colour of the powder inside the 3D jar */
  powder: string;
  summary: string;
  items: Item[];
}

const B: Use = "Bakery";
const Bv: Use = "Beverages";
const C: Use = "Confectionery";
const D: Use = "Dairy";
const Sa: Use = "Savoury";
const Sp: Use = "Spreads";
const Ph: Use = "Pharma";

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/®/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

type Row = [
  name: string,
  origin: string | undefined,
  uses: Use[],
  extra?: { group?: string; purpose?: string; isNew?: boolean; pack?: string; grade?: string },
];

function family(slug: string, rows: Row[]): Item[] {
  return rows.map(([name, origin, uses, extra]) => ({
    id: `${slug}--${slugify(`${extra?.group ?? ""} ${name} ${extra?.purpose ?? ""}`)}`,
    name,
    origin,
    uses,
    ...extra,
  }));
}

const g = (group: string, purpose?: string) => ({ group, purpose });
/*
 * Manufacturer / principal names are confidential and are NOT kept in the website code.
 * They live only on the private enquiry server (web-manvanta-enquiry-api/suppliers.ts),
 * keyed by the item ids below, and are added to the owner's enquiry email there.
 */
/** Group + standard pack (+ optional grade) for rows that list their packing. */
const gp = (group: string | undefined, pack: string, more: { purpose?: string; grade?: string } = {}) => ({
  ...(group ? { group } : {}),
  pack,
  ...more,
});

export const CATEGORIES: Category[] = [
  {
    slug: "dairy-ingredients",
    name: "Dairy Ingredients",
    image: "/images/acid_casein.webp",
    powder: "#F3EBD8",
    summary:
      "Milk powders, caseins, whey and milk proteins, milk fats and dairy cultures for nutrition, bakery, beverages and dairy products.",
    items: family("dairy-ingredients", [
      ["Acid Casein", "Argentina", [D, Sp]],
      ["Rennet Casein", undefined, [D], { purpose: "Processed & analogue cheese" }],
      ["Calcium Caseinate", undefined, [B, Bv, D]],
      ["Lactomin 80-S HG (WPC 80%)", "Germany", [B, Bv, D, Sp], { purpose: "High gelling" }],
      ["Lactobake 80 (WPC 80%)", "Germany", [B, Sp]],
      ["Lactobar 90 (WPI)", "Germany", [B]],
      ["Milk Protein Concentrate MP85", "Spain", [D], { purpose: "UHT stable" }],
      ["Milk Protein Isolate (MPI)", undefined, [Bv, D]],
      ["Sodium Caseinate", "Germany", [B, Bv, D]],
      ["Sweet Whey Powder", "Germany", [B, C, D, Sa, Sp]],
      ["WPC 34 / 35%", "Argentina, USA", [B, Bv, C, D], g("Whey Protein Concentrate")],
      ["WPC 80%", "USA", [B, Bv, C, D, Sp], g("Whey Protein Concentrate", "Regular & Instant")],
      ["WPCF 80%", "USA", [B, Bv, D], gp("Whey Protein Concentrate", "20 kg bag")],
      ["WPI 90% Instant", "USA", [B, Bv, D], g("Whey Protein Isolate 90%")],
      ["WPI 90% Native", "Spain", [Bv], g("Whey Protein Isolate 90%")],
      ["Whey Protein Hydrolysate (WPH)", "USA", [Bv, D], gp("Whey Protein Hydrolysate", "20 kg bag")],
      ["Skimmed Milk Powder (SMP)", undefined, [B, Bv, C, D], g("Milk Powders")],
      ["Whole Milk Powder (WMP)", undefined, [B, Bv, C, D], g("Milk Powders")],
      ["Dairy Whitener", undefined, [Bv, D], g("Milk Powders")],
      ["Fat-Filled Milk Powder", undefined, [Bv, D], g("Milk Powders", "Tea & coffee premixes")],
      ["Condensed Milk", undefined, [B, C, D], g("Milk Powders")],
      ["Milk & Mawa Compound", undefined, [B, C, D], g("Milk Powders", "Milk solids for sweets & bakery")],
      ["Anhydrous Milk Fat (AMF)", undefined, [B, C, D], g("Milk Fats")],
      ["Butter Oil", undefined, [B, C, D], g("Milk Fats")],
      ["Butter (Salted / Unsalted)", undefined, [B, D, Sp], g("Milk Fats")],
      ["Yogurt Cultures", undefined, [D], g("Dairy Cultures")],
      ["Probiotic Yogurt Cultures", undefined, [D], g("Dairy Cultures")],
      ["Cheese Cultures", undefined, [D], g("Dairy Cultures")],
      ["Curd Culture", undefined, [D], g("Dairy Cultures")],
    ]),
  },
  {
    slug: "plant-proteins",
    name: "Plant Proteins",
    image: "/images/plant_proteins.webp",
    powder: "#EADBB8",
    summary:
      "Rice, soy, pea, wheat and yeast proteins, soy flours and textured soy for plant-based, high-protein and clean-label recipes.",
    items: family("plant-proteins", [
      ["Brown Rice Protein", "USA", [B, C]],
      ["Isolated Soy Protein", "China, India", [B, Bv, D, Sa]],
      ["Soy Protein Concentrate (65 – 70%)", "India", [B, Sa]],
      ["Textured Soy Protein (TVP & Nuggets)", "India", [Sa]],
      ["Full-Fat Soy Flour (Enzyme Active)", "India", [B], g("Soy Flour")],
      ["Defatted Soy Flour (Toasted)", "India", [B, Sa], g("Soy Flour")],
      ["Defatted Soy Flour (Untoasted)", "India", [B], g("Soy Flour")],
      ["Pea Protein Hydrolysate", "China", [B, Bv, D]],
      ["Pea Protein Isolate", "Belgium", [B, Bv, D]],
      ["Vital Wheat Gluten", "China, Russia", [B, Bv, D], { purpose: "European, Chinese & Russian grades" }],
      ["Yeast Protein", undefined, [Bv, Sa]],
    ]),
  },
  {
    slug: "cocoa-powder",
    name: "Cocoa Powder & Butter",
    image: "/images/cocoa_powder.webp",
    powder: "#6B3A22",
    summary:
      "Natural and alkalized cocoa powders, from light brown to deep black, plus natural cocoa butter, for colour and rich chocolate flavour.",
    items: family("cocoa-powder", [
      ["Natural Light Brown", "Turkey, USA, Malaysia, Indonesia", [B, Bv, C, D, Sp]],
      ["Brown S2/S", "Turkey", [B, Bv, D, Sp], g("Alkalized")],
      ["Dark Brown S8/S9", "Turkey", [B, Bv, C, D, Sa, Sp], g("Alkalized")],
      ["Reddish Brown SR8/SR5", "Turkey", [B, Bv, C, D, Sa], g("Alkalized")],
      ["Black S12 / EN 90H", "Turkey, Malaysia, Indonesia", [B, Bv, C], g("Alkalized")],
      ["EN 20 / EN 40", "Malaysia, Indonesia", [B, Bv, C, D, Sp], g("Alkalized")],
      ["AP150", "USA", [B, Bv, C, D, Sp], gp("Alkalized", "50 lb kraft bag")],
      ["AP350", "USA", [B, Bv, C, D, Sp], gp("Alkalized", "50 lb kraft bag")],
      ["AP400", "USA", [B, Bv, C, D, Sp], gp("Alkalized", "50 lb kraft bag")],
      ["Natural Cocoa Butter", "USA", [B, C, Sp], gp("Cocoa Butter", "50 lb kraft bag")],
    ]),
  },
  {
    slug: "flavours",
    name: "Flavours",
    image: "/images/flavours.webp",
    powder: "#F6EEDC",
    summary:
      "Flavour systems and savoury enhancers: heat-stable and encapsulated flavours, Indian ethnic, fruit, sweet brown and savoury profiles, MSG, yeast extract and seasonings.",
    items: family("flavours", [
      ["3D Flavours", "Switzerland", [B, Bv, C, D]],
      ["Captarome", "Switzerland", [B, Bv, C, D, Sp], { purpose: "Fatty mouthfeel" }],
      ["Durarome", "USA", [Bv], { purpose: "Coated, encapsulated" }],
      ["Thermarome", "USA", [B], { purpose: "Heat stable, encapsulated" }],
      ["Flexarome", "USA", [B, C], { purpose: "Heat stable, encapsulated" }],
      ["Freezestorm", "Switzerland", [C], { purpose: "Cooling without menthol" }],
      ["Functional Flavours", "Switzerland", [B, Bv, C, D, Sa, Sp]],
      ["Indian Ethnic Flavours", "Switzerland", [B, Bv, C, D, Sa, Sp]],
      ["Liquid, Oil-soluble & Powder Flavours", "Switzerland", [B, Bv, C, D, Sa, Sp], { purpose: "Including encapsulated powders" }],
      ["Saltprint", "India", [B, Sa], { purpose: "Salt reduction" }],
      ["TasteGem", "Switzerland", [Bv, C, D, Sa, Sp], { purpose: "30% sugar reduction" }],
      ["Vanillin / Ethyl Vanillin", undefined, [B, Bv, C, D, Sp]],
      ["I + G", "Indonesia", [Sa], gp(undefined, "10 kg box", { purpose: "Flavour enhancer (disodium inosinate + guanylate)" })],
      ["Fruit Flavours", undefined, [B, Bv, C, D], { purpose: "Orchard, berries, tropical" }],
      ["Sweet Brown Flavours", undefined, [B, Bv, C, D], { purpose: "Caramel, chocolate, coffee" }],
      ["Savoury Flavours", undefined, [Sa], { purpose: "Chicken, beef, cheese" }],
      ["Cardamom Flavour", undefined, [B, Bv, C, D]],
      ["Monosodium Glutamate (MSG)", undefined, [Sa], g("Savoury Enhancers")],
      ["Yeast Extract", undefined, [Sa], g("Savoury Enhancers")],
      ["Soy Sauce Powder", undefined, [Sa], g("Savoury Enhancers", "Spray-dried")],
      ["Seasoning Blends", undefined, [Sa], g("Savoury Enhancers")],
    ]),
  },
  {
    slug: "gums",
    name: "Gums",
    image: "/images/carrageenan.webp",
    powder: "#F1E7CF",
    summary:
      "Carrageenan, gellan, acacia, locust bean, guar, agar, pectin, CMC, xanthan and cellulose ethers for gelling, thickening and stabilising every kind of recipe.",
    items: family("gums", [
      ["Ricogel 83209", "Philippines", [C], g("Carrageenan", "Water jelly")],
      ["Ricogel 83113", "Philippines", [C], g("Carrageenan", "Jelly premix")],
      ["Ricogel 83172", "Philippines", [C], g("Carrageenan", "Dessert jelly")],
      ["Ricogel 82192 / 82219 / 8858", "Philippines", [D], g("Carrageenan", "Ice cream")],
      ["Ricovis 8506 / 85204", "Philippines", [Bv, D], g("Carrageenan", "Chocolate milk")],
      ["Ricovis 86116A / 8834", "Philippines", [Bv, D], g("Carrageenan", "Flavoured milk")],
      ["Ricovis 86119A", "Philippines", [D, Sa], g("Carrageenan", "Condiments & sauces")],
      ["Ricovis 86233", "Philippines", [D], g("Carrageenan", "Cheese & cheese sauce")],
      ["Ricogel 86130C", "Philippines", [C], g("Carrageenan", "Chewy candy")],
      ["Ricogel 86175", "Philippines", [C], g("Carrageenan", "Marshmallow")],
      ["Ricovis 86235A", "Philippines", [C, D], g("Carrageenan", "Cold glaze")],
      ["Ricogel 86285", "Philippines", [B, D], g("Carrageenan", "Cakes, smoothies")],
      ["Ricovis 86370", "Philippines", [C, D], g("Carrageenan", "Bars, flavour encapsulation")],
      ["Ricovis 8835", "Philippines", [D], g("Carrageenan", "Whipped cream")],
      ["Gellan Gum (Low / High Acyl)", "China, Austria", [Bv, C, D], g("Gellan Gum")],
      ["Gum Acacia / Arabic Gum", "India", [B, Bv, C], g("Acacia & Locust Bean")],
      ["Locust Bean Gum", "Switzerland", [D], g("Acacia & Locust Bean")],
      ["Guar Gum", undefined, [B, D, Sa], g("Guar & Agar")],
      ["Agar Agar Powder", undefined, [C, D], g("Guar & Agar")],
      ["High Methoxyl 103", "China", [B, C], g("Pectin", "Jams")],
      ["High Methoxyl 105", "China", [C, Sp], g("Pectin", "Fruit jelly")],
      ["High Methoxyl 121 & 123", "China", [Bv], g("Pectin", "Juices")],
      ["High Methoxyl 151B (Buffered)", "China", [C], g("Pectin", "Jelly")],
      ["High Methoxyl 182", "China", [D], g("Pectin", "Lassi / buttermilk")],
      ["Low Methoxyl 310", "China", [B, Bv, C, D], g("Pectin", "Crushes, low sugar")],
      ["Low Methoxyl 200 / 230", "China", [B, Bv, D], g("Pectin", "Cake glazing & crushes")],
      ["Sodium CMC 500 – 50,000 CPS", "Turkey", [B, Bv, C, D, Sa, Sp], g("Sodium CMC")],
      ["Xanthan Gum 80 & 200 mesh", "China", [B, Bv, D, Sa, Sp], g("Xanthan Gum")],
      ["Xanthan Gum Transparent", "Austria", [B, Bv, D, Sa], g("Xanthan Gum")],
      ["Methylcellulose A4C", undefined, [D], g("Cellulose Ethers", "Non-dairy cream")],
      ["Methylcellulose A4M", undefined, [D], g("Cellulose Ethers", "Ice cream, cheese & whipping cream")],
      ["Methylcellulose A40M", undefined, [Bv, D], g("Cellulose Ethers", "Crushes, non-dairy cream & beverages")],
      ["HPMC F50", undefined, [B, C, D], g("Cellulose Ethers", "Non-dairy cream, cakes & truffles")],
      ["HPMC K4M", undefined, [C, D], g("Cellulose Ethers", "Non-dairy cream & truffles")],
      ["Methylcellulose MX", undefined, [Sa], g("Cellulose Ethers", "Meat binding")],
    ]),
  },
  {
    slug: "starch",
    name: "Starch",
    image: "/images/starch.webp",
    powder: "#FCFCF8",
    summary:
      "Native, resistant, speciality, wheat and modified starches, plus maltodextrin, for texture, stability and clean-label baking, sauces and dressings.",
    items: family("starch", [
      ["Fybrin RS", "USA", [B, Bv, D], g("Resistant Starch")],
      ["Pure Dent B700 / B730 / B910", "USA", [B, D], g("Unmodified", "Speciality starch")],
      ["FOODSTAR", "Germany", [B, Sa, Sp], g("Wheat", "Dry baked goods, fillings, sauces, dressings, confectionery")],
      ["Mayofix Vegan", "Germany", [Sp], g("Wheat", "Emulsified sauces, dressings, salad creams")],
      ["Regg Ex-Star / Ex-100", "Germany", [B], g("Wheat", "Pound cakes, muffins & sponge cakes")],
      ["Inscosity B656 / B658 / B672", "USA", [B, Bv, D, Sp], g("Modified Starch", "Cold water swelling starch")],
      ["Pure Set B950 / B965", "USA", [B, C, D], g("Modified Starch", "Thin boiling starch")],
      ["Pure Cote B790 / B792", "USA", [B, D, Sa], g("Modified Starch", "Coating & film-forming starch")],
      ["Pure Gel B990 / B992 / B994 / B996 / B980", "USA", [B, Bv, D], g("Modified Starch", "Stabilized starch")],
      ["Wheat Starch", undefined, [B, Sa], g("Native Starch")],
      ["Maize Starch", undefined, [B, C, Sa], g("Native Starch")],
      ["Corn Flour", undefined, [B, D, Sa], g("Native Starch")],
      ["Tapioca Starch", undefined, [B, D, Sa], g("Native Starch")],
      ["Potato Starch & Flakes", undefined, [B, Sa], g("Native Starch")],
      ["Maltodextrin", undefined, [Bv, D, Sa, Ph]],
    ]),
  },
  {
    slug: "sweeteners",
    name: "Sweeteners",
    image: "/images/sweeteners.webp",
    powder: "#FDFDFB",
    summary:
      "Isomalt, isomaltulose, fructose, sucralose, stevia, glucose, syrups, honey and IP/BP/USP, brown and speciality sugars for sweetness, body and sugar reduction across bakery, beverages, dairy and pharma.",
    items: family("sweeteners", [
      ["Isomalt", "Thailand", [B, Bv, C, D, Sp]],
      ["Isomaltulose", "Thailand", [B, Bv, C, D, Sp]],
      ["Fructose", "USA", [B, Bv, D, Sp]],
      ["Sucralose", "USA, China", [B, Bv, D, Sp, Ph], { grade: "Food grade / USP 36" }],
      ["Stevia Tasteprint Reb A", "China", [B, Bv, D, Sa, Sp], { purpose: "SA 5001, 6001, 8001, 9701, 9901" }],
      ["Glucose Powder (Dextrose)", undefined, [B, Bv, C]],
      ["Honey", undefined, [B, Bv, Sp]],
      ["Liquid Glucose", "India", [B, Bv, C, Sp], gp("Syrups", "300 kg drum")],
      ["Invert Sugar Syrup", undefined, [B, Bv, C], g("Syrups")],
      ["Malt Extract (Liquid)", undefined, [B, Bv], g("Syrups")],
      ["Burnt Sugar (Caramel)", undefined, [B, Bv, Sa], g("Syrups", "Colour & flavour")],
      ["Sucrose", "India", [B, Bv, C, D, Ph], gp("Sugar", "50 kg bag", { grade: "IP / BP / USP" })],
      ["Sucrose Special Particle Size", "India", [C, Ph], gp("Sugar", "50 kg bag")],
      ["Castor Grade Sugar", "India", [B, C, Ph], gp("Sugar", "50 kg bag", { grade: "IP / BP / USP" })],
      ["Confectionery / Icing Sugar", "India", [B, C, Ph], gp("Sugar", "50 kg bag", { grade: "IP / BP / USP" })],
      ["Pulverized Sugar", "India", [B, Bv, C, Ph], gp("Sugar", "50 kg bag", { grade: "IP / BP / USP" })],
      ["Brown & Demerara Sugar", undefined, [B, Bv, C], g("Sugar")],
      ["Sugar Cubes & Sachets", undefined, [Bv], g("Sugar", "White & brown")],
    ]),
  },
  {
    slug: "polyols",
    name: "Polyols",
    image: "/images/polyols.webp",
    powder: "#FFFFFF",
    summary:
      "Erythritol, maltitol, xylitol and sorbitol (powder and 70% solution) for sugar-free and reduced-sugar confectionery, bakery, beverages and pharma.",
    items: family("polyols", [
      ["Erythritol", "China", [B, Bv, C, D, Sp]],
      ["Maltitol", "China", [Bv, C]],
      ["Xylitol", "China", [B, Bv, C, Sa, Sp]],
      ["Sorbitol", "China, India", [B, Bv, C, Sa, Sp, Ph], { isNew: true, purpose: "Powder & 70% solution", grade: "Food grade / IP" }],
    ]),
  },
  {
    slug: "fatty-esters",
    name: "Oils & Fats",
    image: "/images/fatty_esters.webp",
    powder: "#F3E3A6",
    summary: "MCT oil from Malaysia, plus bakery shortenings and margarines for puff, cookies and cakes.",
    items: family("fatty-esters", [
      ["MCT Oil", "Malaysia", [C, Sa, Sp]],
      ["Bakery Shortenings", undefined, [B], { purpose: "Puff, cookie & multipurpose, trans-fat free" }],
      ["Cake & Puff Margarines", undefined, [B]],
    ]),
  },
  {
    slug: "emulsifiers",
    name: "Emulsifiers",
    image: "/images/emulsifiers.webp",
    powder: "#F5EFD9",
    summary:
      "Distilled monoglycerides, GMS, PGMS, lecithin, DATEM, SSL, PGPR, SMS, cake gel and ice cream systems for softer crumb, better aeration and stable emulsions.",
    items: family("emulsifiers", [
      ["Myverol 18-04 (DMG)", "Malaysia", [B, C, D, Sp], gp(undefined, "25 kg bag", { purpose: "Distilled monoglycerides" })],
      ["Myverol P-06 (PGMS)", "Malaysia", [B, D], gp(undefined, "25 kg bag", { purpose: "Propylene glycol monostearate" })],
      ["Admul Emulsifier Sponge 5306", "Malaysia", [B], gp(undefined, "15 kg bag", { purpose: "Cake gel for sponges" })],
      ["GMS 40", undefined, [B, C, D], { purpose: "Flakes & powder" }],
      ["Soya Lecithin", "India", [B, C, Sp], { purpose: "Powder & liquid" }],
      ["DATEM", undefined, [B], { purpose: "Powder & liquid" }],
      ["Sodium Stearoyl Lactylate (SSL)", undefined, [B]],
      ["PGPR", undefined, [C], { purpose: "Chocolate viscosity" }],
      ["Sorbitan Monostearate (SMS)", undefined, [B, C, D]],
      ["Ice Cream Stabiliser & Emulsifier Systems", undefined, [D]],
    ]),
  },
  {
    slug: "bakery-ingredients",
    name: "Bakery Ingredients",
    image: "/images/bakery_ingredients.webp",
    powder: "#F2E6CC",
    summary:
      "Yeast, leavening agents, flour treatment, fibres, multigrain mixes, inclusions and dry mixes for bread, cakes, biscuits and rusk.",
    items: family("bakery-ingredients", [
      ["Instant Dry Yeast", "India", [B], g("Yeast")],
      ["Compressed Yeast", "India", [B], g("Yeast")],
      ["Inactive Dry Yeast", undefined, [B, Sa], g("Yeast")],
      ["Baking Powder", undefined, [B], g("Leavening")],
      ["Sodium Bicarbonate", undefined, [B, Bv], g("Leavening")],
      ["Ammonium Bicarbonate", undefined, [B], g("Leavening")],
      ["Ammonium Chloride", undefined, [B, C], g("Leavening")],
      ["SAPP 28 / SAPP 40", undefined, [B], g("Leavening", "Sodium acid pyrophosphate")],
      ["Monocalcium Phosphate (MCP)", undefined, [B], g("Leavening")],
      ["Sodium Aluminium Phosphate (SALP)", undefined, [B], g("Leavening")],
      ["Benzoyl Peroxide Powder", undefined, [B], g("Flour Treatment", "Flour bleaching")],
      ["Wheat Fibre", undefined, [B], g("Fibres")],
      ["Soy Fibre", undefined, [B, Sa], g("Fibres")],
      ["Multigrain Seed Mix", undefined, [B, Bv], { purpose: "Up to 19 grains" }],
      ["Tutti Frutti", undefined, [B, C, D], g("Inclusions & Mixes")],
      ["Custard Powder", undefined, [B, D], g("Inclusions & Mixes")],
      ["Egg Powder", undefined, [B, Sa], g("Inclusions & Mixes")],
      ["Coconut Powder", undefined, [B, C, Bv], g("Inclusions & Mixes")],
    ]),
  },
  {
    slug: "acids-preservatives",
    name: "Acids & Preservatives",
    image: "/images/acids_preservatives.webp",
    powder: "#FBFBF7",
    summary:
      "Food acids, preservatives and antioxidants for acidity, flavour and longer shelf life in bakery, beverages, dairy and savoury products.",
    items: family("acids-preservatives", [
      ["Acetic Acid", undefined, [B, Sa], g("Acids")],
      ["Lactic Acid", undefined, [B, Bv, C, D, Sa], g("Acids")],
      ["Citric Acid", undefined, [Bv, C, Sa, Sp], g("Acids")],
      ["Malic Acid", undefined, [Bv, C], g("Acids")],
      ["Ascorbic Acid", undefined, [B, Bv], g("Acids")],
      ["Calcium Propionate", undefined, [B], g("Preservatives")],
      ["Sodium Propionate", undefined, [B], g("Preservatives")],
      ["Sorbic Acid", undefined, [B, D, Sp], g("Preservatives")],
      ["Potassium Sorbate", undefined, [B, Bv, D, Sp], g("Preservatives")],
      ["Sodium Benzoate", undefined, [Bv, Sa, Sp], g("Preservatives")],
      ["Sodium Metabisulphite (SMBS)", undefined, [B, Bv], g("Preservatives")],
      ["TBHQ / BHA", undefined, [B, Sa], g("Antioxidants")],
    ]),
  },
  {
    slug: "food-additives",
    name: "Food Additives",
    image: "/images/food_additives.webp",
    powder: "#F7F5EE",
    summary:
      "Phosphates, minerals, processing aids, natural colours, vitamins and non-dairy creamers for everyday food production.",
    items: family("food-additives", [
      ["Sodium Tripolyphosphate (STPP)", undefined, [Sa], g("Phosphates & Minerals")],
      ["Tricalcium Phosphate (TCP)", undefined, [Bv, D, Sa], g("Phosphates & Minerals")],
      ["Dicalcium Phosphate (DCP)", undefined, [B, Ph], g("Phosphates & Minerals")],
      ["Calcium Carbonate", undefined, [B, Bv, Ph], g("Phosphates & Minerals")],
      ["Calcium Sulphate", undefined, [B], g("Phosphates & Minerals")],
      ["Silica Powder", undefined, [Bv, Sa], g("Processing Aids", "Anti-caking")],
      ["Glycerine", undefined, [B, C, Ph], g("Processing Aids")],
      ["Propylene Glycol", undefined, [B, Bv, Ph], g("Processing Aids")],
      ["Potassium Carbonate", undefined, [B, C], g("Processing Aids")],
      ["Annatto Colour", undefined, [B, D, Sa], g("Colours")],
      ["Beta Carotene", undefined, [B, Bv, D], g("Colours")],
      ["Vitamin D Powder", undefined, [B, D], g("Vitamins")],
      ["Vitamin Premix", undefined, [B, Bv, D], g("Vitamins")],
      ["Non-Dairy Creamer 36% / 75%", undefined, [B, Bv, D], { purpose: "Fat powder" }],
    ]),
  },
];

export const ALL_ITEMS: (Item & { category: Category })[] = CATEGORIES.flatMap((c) =>
  c.items.map((i) => ({ ...i, category: c })),
);

/** Every origin country in the catalog, A–Z. */
export const originsOf = (i: Pick<Item, "origin">): string[] => (i.origin ? i.origin.split(/,\s*/) : []);
export const ORIGINS: string[] = [...new Set(ALL_ITEMS.flatMap(originsOf))].sort();

/** Old product links keep working by pointing to their family. */
const LEGACY: Record<string, string> = {
  "acid-casein": "dairy-ingredients",
  "whey-protein-concentrate": "dairy-ingredients",
  "alkalized-cocoa-powder": "cocoa-powder",
  carrageenan: "gums",
};

/** Families taken out of the range; their old links go to the full catalogue. */
const RETIRED = ["speciality", "pharma-excipients", "allulose", "adsorbent-resin", "citrocoat-ep"];
export const isRetired = (slugOrId: string | undefined) =>
  !!slugOrId && RETIRED.some((r) => slugOrId === r || slugOrId.startsWith(`${r}--`));

export const getCategory = (slug: string | undefined) =>
  CATEGORIES.find((c) => c.slug === (slug && LEGACY[slug] ? LEGACY[slug] : slug));

/**
 * Grades that were merged or renamed: old id → the family slug + current name, so
 * old product and quote links still open the right page.
 */
const MERGED: [oldId: string, family: string, name: string][] = [
  ["dairy-ingredients--whey-protein-concentrate-wpc-35", "dairy-ingredients", "WPC 34 / 35%"],
  ["dairy-ingredients--whey-protein-concentrate-wpc-34", "dairy-ingredients", "WPC 34 / 35%"],
  ["dairy-ingredients--whey-protein-concentrate-iwpc-80-instant", "dairy-ingredients", "WPC 80%"],
  ["plant-proteins--isolated-soy-protein-90d", "plant-proteins", "Isolated Soy Protein"],
  ["plant-proteins--isolated-soy-protein-90g", "plant-proteins", "Isolated Soy Protein"],
  ["plant-proteins--vital-wheat-gluten", "plant-proteins", "Vital Wheat Gluten"],
  ["cocoa-powder--natural-cocoa-powder", "cocoa-powder", "Natural Light Brown"],
  ["cocoa-powder--alkalized-black-s12", "cocoa-powder", "Black S12 / EN 90H"],
  ["gums--gellan-gum-tayagel", "gums", "Gellan Gum (Low / High Acyl)"],
  ["gums--sodium-cmc-sodium-cmc-500-8000-cps", "gums", "Sodium CMC 500 – 50,000 CPS"],
  ["gums--xanthan-gum-xanthan-gum-200-mesh", "gums", "Xanthan Gum 80 & 200 mesh"],
  ["sweeteners--sucralose-usp36", "sweeteners", "Sucralose"],
  ["sweeteners--sugar-confectionery-sugar", "sweeteners", "Confectionery / Icing Sugar"],
  ["polyols--sorbitol", "polyols", "Sorbitol"],
  ["polyols--sorbitol-70-solution", "polyols", "Sorbitol"],
];

/**
 * Product URLs that were renamed: old id → new id. HOW TO RENAME A PRODUCT URL:
 * change the row's name/purpose (which changes its id), then add `"old-id": "new-id"` here.
 * The build then writes a permanent 301 redirect for the old URL, and the sitemap,
 * canonical tags and every internal link use the new id automatically. The build fails if
 * a target doesn't exist or an old id is still a live page. Never remove entries: Google
 * and old quote links may still use them. Chains (a → b, then b → c) are resolved.
 */
const RENAMED: Record<string, string> = {};

const findMerged = (id: string) => {
  const m = MERGED.find(([old]) => old === id);
  return m ? ALL_ITEMS.find((i) => i.category.slug === m[1] && i.name === m[2]) : undefined;
};

export const getItem = (id: string | null | undefined) => {
  if (!id) return undefined;
  const seen = new Set<string>();
  let cur = id;
  while (!seen.has(cur)) {
    seen.add(cur);
    const hit = ALL_ITEMS.find((i) => i.id === cur) ?? findMerged(cur);
    if (hit) return hit;
    if (!RENAMED[cur]) return undefined;
    cur = RENAMED[cur];
  }
  return undefined;
};

/**
 * Every old URL and where it now lives, used to write permanent (301) redirects at build time.
 * Targets are always the final, current URL (no redirect chains).
 */
export function redirectRules(): [from: string, to: string][] {
  const rules: [string, string][] = [];
  for (const [old, slug] of Object.entries(LEGACY)) rules.push([`/products/${old}`, `/products/${slug}`]);
  for (const r of RETIRED) {
    rules.push([`/products/${r}`, "/products"]);
    rules.push([`/product/${r}--*`, "/products"]);
  }
  for (const old of [...MERGED.map(([o]) => o), ...Object.keys(RENAMED)]) {
    const item = getItem(old);
    if (!item) throw new Error(`Redirect for old product id "${old}" points to a product that no longer exists`);
    if (item.id !== old) rules.push([`/product/${old}`, `/product/${item.id}`]);
  }
  return rules;
}

/** Full display name, e.g. "Carrageenan Ricogel 83209 (Water jelly)". */
export const itemLabel = (i: Item) =>
  `${i.group && !i.name.toLowerCase().includes(i.group.toLowerCase().split(" ")[0]) ? `${i.group} ` : ""}${i.name}${
    i.purpose ? ` (${i.purpose})` : ""
  }`;

export const CONTACT = {
  name: "Manthan Mangla",
  brand: "Manvanta Essentials",
  email: "manthanmangla@gmail.com",
  phone: "+91 79883 57585",
  phoneHref: "tel:+917988357585",
  address: "Kh. No. 152/1, Ground Floor, Budhpur, Bijapur, Delhi 110036",
  /** The same address split for two-line layouts (cards, footer, PDFs). */
  addressLines: ["Kh. No. 152/1, Ground Floor", "Budhpur, Bijapur, Delhi 110036"] as const,
  /** Structured parts for the saved contact (vCard). */
  addressParts: { street: "Kh. No. 152/1, Ground Floor, Budhpur, Bijapur", city: "Delhi", region: "Delhi", postcode: "110036" },
  mapsHref: "https://www.google.com/maps/search/?api=1&query=Budhpur%20Bijapur%2C%20Delhi%20110036",
  /** The official website, used on the catalogue, visiting card, QR codes and banner. */
  website: "manvantaessentials.com",
  websiteHref: "https://manvantaessentials.com",
  reply: "We reply within 24 hours",
};

export const INDIAN_CITIES = [
  "Mumbai",
  "Delhi NCR",
  "Bengaluru",
  "Hyderabad",
  "Chennai",
  "Kolkata",
  "Pune",
  "Ahmedabad",
  "Jaipur",
  "Lucknow",
  "Indore",
  "Chandigarh",
  "Other",
];
