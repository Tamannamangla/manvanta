/**
 * Buyer notes for product pages whose catalogue entry is short: what the product is in practice,
 * what to put in an enquiry, which parameters to check on the COA and TDS, storage, extra FAQs and
 * links to the pages that help a buyer decide. Shown as "Buyer notes" on the product page; the FAQs
 * also feed the page's FAQPage schema (through productFaqs).
 *
 * Rules: catalogue facts (origin, pack, listed specs) and well-established general technical
 * knowledge only. No prices, quantities, certifications or values the catalogue does not state;
 * where a value depends on the grade, the note says to check the TDS.
 *
 * Kept in code, not in the admin, so the admin's product text stays as it is.
 * Relative imports only (loaded by seoPages.ts and so by vite.config.ts).
 */

export interface NoteLink {
  to: string;
  label: string;
}

/** A data table on a product page (official limits, HSN and GST), always with its source. */
export interface NoteTable {
  id: string;
  caption: string;
  head: string[];
  rows: string[][];
  note?: string;
  source?: { label: string; url: string };
}

export interface ProductNote {
  /** 40–60-word direct answer shown under the H1 (for buyers and AI answers). */
  answer?: string;
  /** HSN code shown in the specifications and ordering table. */
  hsn?: string;
  /** Extra rows for the specifications and ordering table, e.g. typical values. */
  specRows?: [string, string][];
  /** Data tables with their sources (FSSAI limits, HSN and GST). */
  tables?: NoteTable[];
  /** Plain paragraphs: what it is in practice, forms and grades. */
  about: string[];
  /** What to state in an enquiry. */
  specify: string[];
  /** Parameters to check on the COA / TDS (names, not values). */
  check: string[];
  storage?: string;
  faqs?: { q: string; a: string }[];
  links?: NoteLink[];
}

const p = (id: string, label: string): NoteLink => ({ to: `/product/${id}`, label });

/* ---------------------------------------------------------------- cocoa */

const COCOA_IDS = {
  AP150: "cocoa-powder--alkalized-ap150",
  AP350: "cocoa-powder--alkalized-ap350",
  AP400: "cocoa-powder--alkalized-ap400",
} as const;

const cocoa = (code: keyof typeof COCOA_IDS): ProductNote => {
  const others = (Object.keys(COCOA_IDS) as (keyof typeof COCOA_IDS)[]).filter((c) => c !== code);
  return {
    about: [
      `${code} is one of three alkalized (Dutch-processed) cocoa powder grades we list from the USA, alongside ${others.join(" and ")}. It is packed in 50 lb kraft bags, which is about 22.7 kg each.`,
      `The listed fat content is 10 – 12% or 20 – 22%, so the fat range is the first thing to fix in an enquiry: the higher-fat powder gives a richer taste and mouthfeel, the lower-fat one is the usual choice for drinks and dry mixes. Shade and pH are grade-specific, so compare the ${code}, ${others.join(" and ")} specification sheets side by side before you approve one.`,
    ],
    specify: [
      "Fat range: 10 – 12% or 20 – 22%",
      "The colour you need (brown, reddish brown, dark brown or black), or send a sample of the cocoa you use now",
      "The product and process: chocolate drink, biscuit, cake, coating, ice cream or spread",
      "Monthly volume and delivery city, so the quotation covers regular supply",
      "Documents your quality team needs with the order (COA, TDS, any religious or customer certificates)",
    ],
    check: [
      "Fat content (listed as 10 – 12% or 20 – 22%)",
      "Moisture (listed as 4.5% max)",
      "pH, which shows the degree of alkalization",
      "Colour or shade description",
      "Fineness (residue on sieve)",
      "Microbiology: total plate count, yeast and mould, coliforms, Salmonella absent",
    ],
    storage:
      "Store in a cool, dry place away from strong odours, and keep opened bags closed. Heat and humidity make cocoa powder lump and can dull its colour.",
    faqs: [
      {
        q: `What is the difference between ${code}, ${others[0]} and ${others[1]}?`,
        a: `All three are alkalized cocoa powders from the USA in 50 lb kraft bags, listed with 10 – 12% or 20 – 22% fat and 4.5% max moisture. The codes are separate grades in the supplier's range: ask us for the three specification sheets to compare shade and pH, or send your current cocoa and we suggest the closest grade.`,
      },
      {
        q: `Is ${code} natural or alkalized cocoa?`,
        a: `${code} is alkalized (Dutch-processed). Alkalizing lowers the natural acidity, which darkens the colour, softens the flavour and helps the powder disperse in milk. Our natural vs alkalized cocoa guide explains when each is used.`,
      },
    ],
    links: [
      ...others.map((c) => p(COCOA_IDS[c], `Cocoa powder ${c}`)),
      { to: "/guides/natural-vs-alkalized-cocoa-powder", label: "Natural vs alkalized cocoa powder" },
      { to: "/products/cocoa-powder", label: "All cocoa powder grades" },
      { to: "/industries/chocolate", label: "Chocolate industry" },
      { to: "/industries/beverages", label: "Beverage industry" },
      { to: "/applications/compound-chocolate-and-coatings", label: "Compound chocolate and coatings" },
    ],
  };
};

/* --------------------------------------------------------------- starch */

const STARCH_CHECK = [
  "Moisture",
  "pH",
  "Ash",
  "Whiteness or colour",
  "Viscosity, measured the way your TDS states it",
  "Particle size (mesh)",
  "Microbiology: total plate count, yeast and mould, E. coli",
];

const STARCH_STORAGE =
  "Keep bags dry, off the floor and away from strong odours. Starch takes up moisture and smells from its surroundings, and damp starch lumps and spoils.";

const starchSpecify = (extra: string) => [
  extra,
  "The process: hot-filled sauce, dusting, batter, binding, extrusion or baking",
  "Whether the product is frozen, retorted or very acidic, where a modified starch may hold up better",
  "Mesh size if you dry-blend it into premixes",
  "Monthly volume and delivery city",
];

const STARCH_LINKS: NoteLink[] = [
  { to: "/guides/native-vs-modified-starch", label: "Native vs modified starch" },
  { to: "/ingredients/modified-starch", label: "Modified starch supplier page" },
  { to: "/products/starch", label: "All starch grades" },
];

/* ---------------------------------------------------------------- notes */

export const PRODUCT_NOTES: Record<string, ProductNote> = {
  [COCOA_IDS.AP150]: cocoa("AP150"),
  [COCOA_IDS.AP350]: cocoa("AP350"),
  [COCOA_IDS.AP400]: cocoa("AP400"),

  "flavours--fruit-flavours-orchard-berries-tropical": {
    about: [
      "Fruit flavours cover orchard fruits, berries and tropical profiles such as mango, strawberry or pineapple. They come as water-soluble liquids for drinks, oil-soluble flavours for fat-based products and chocolate, and powders for dry mixes, including encapsulated powders that hold up through baking and long storage.",
      "The same fruit name can taste very different from one flavour house to another, so the usual route is a sample, a trial in your own base and then a matched quotation.",
    ],
    specify: [
      "The fruit profile, and a reference product if you have one",
      "Your product and process: cold-filled drink, hard-boiled sweet, biscuit cream, cake, ice cream or jam",
      "Water-soluble, oil-soluble or powder",
      "The labelling you need (natural, nature-identical or artificial flavouring)",
      "Vegetarian, Halal or other declarations your customers ask for",
    ],
    check: [
      "Carrier or solvent (for example propylene glycol, ethanol or a powder carrier)",
      "Recommended dosage",
      "Specific gravity and refractive index (liquids)",
      "Flash point (liquids, for storage and transport)",
      "Labelling declaration and allergen statement",
      "Shelf life and storage conditions",
    ],
    storage:
      "Keep containers tightly closed in a cool, dark place. Flavours are volatile: an open drum loses strength and can pick up off-notes.",
    faqs: [
      {
        q: "Do I need a water-soluble or an oil-soluble fruit flavour?",
        a: "Water-soluble flavours suit drinks, syrups and jellies. Oil-soluble flavours suit chocolate, compound coatings, biscuit creams and other fat-based products. For dry mixes, a powder flavour is easier to blend.",
      },
      {
        q: "Will a fruit flavour survive baking?",
        a: "Liquid flavours lose some strength in the oven. For baked goods and extruded snacks, ask for a heat-stable or encapsulated flavour such as Thermarome, and trial it at your baking temperature.",
      },
      {
        q: "Can I get a sample before ordering?",
        a: "Yes. Tell us the profile, your product and the process, and we arrange samples for trial.",
      },
    ],
    links: [
      p("flavours--thermarome-heat-stable-encapsulated", "Thermarome heat-stable flavours"),
      { to: "/products/flavours", label: "All flavours" },
      { to: "/industries/beverages", label: "Beverage industry" },
      { to: "/industries/confectionery", label: "Confectionery industry" },
      { to: "/industries/fruit-processing", label: "Fruit processing industry" },
      { to: "/applications/beverage-stability-and-clouding", label: "Beverage stability and clouding" },
    ],
  },

  "flavours--savoury-flavours-chicken-beef-cheese": {
    about: [
      "Savoury flavours give meat, cheese and other savoury notes to snacks, noodle tastemakers, soups, sauces and ready meals. They are mostly used as powders blended into seasonings, with liquid and oil-soluble forms for sauces and marinades.",
      "A chicken or beef flavour is not necessarily made from meat: many are built from vegetable proteins, yeast extracts and reaction flavours. Whether a grade is vegetarian depends on its recipe, so it has to be confirmed grade by grade.",
    ],
    specify: [
      "The profile: chicken, beef, cheese or another note, and a reference product if you have one",
      "The application: snack seasoning, noodle tastemaker, soup, sauce or ready meal",
      "Vegetarian or non-vegetarian, and Halal if you need it",
      "Whether your seasoning already contains MSG or I + G, or the flavour should carry them",
      "Powder or liquid, and the dosage you are aiming for",
    ],
    check: [
      "Vegetarian or non-vegetarian declaration",
      "Carrier and salt content",
      "Flavour enhancers present, such as MSG (INS 621) or I + G (INS 635)",
      "Allergens (cheese flavours often contain milk)",
      "Moisture (powders) and recommended dosage",
      "Shelf life and storage conditions",
    ],
    storage:
      "Store sealed in a cool, dry place. Savoury powders are often hygroscopic and cake if left open in humid weather.",
    faqs: [
      {
        q: "Are chicken and beef flavours vegetarian?",
        a: "Some are and some are not. Many savoury flavours are made without meat, but it depends on the grade. Ask for the vegetarian or non-vegetarian declaration with the specification sheet before approving one.",
      },
      {
        q: "Should I use a savoury flavour with MSG or I + G?",
        a: "They are often used together: the flavour gives the profile, and MSG or I + G round it out and lift its intensity. Check what your seasoning already contains and declare every enhancer on the label.",
      },
      {
        q: "Which chicken flavour suits noodle tastemakers and snack seasonings?",
        a: "A chicken flavour powder built for dry seasonings, usually supported by MSG, I + G or yeast extract. Grades differ in whether they contain real chicken fat or powder, so check the vegetarian declaration on the TDS before approving one.",
      },
    ],
    links: [
      p("flavours--i-g-flavour-enhancer-disodium-inosinate-guanylate", "I + G flavour enhancer"),
      p("flavours--savoury-enhancers-monosodium-glutamate-msg", "Monosodium glutamate (MSG)"),
      { to: "/industries/snacks-namkeen", label: "Snacks and namkeen industry" },
      { to: "/industries/noodles-pasta", label: "Noodles and pasta industry" },
      { to: "/industries/ready-to-eat", label: "Ready-to-eat foods" },
      { to: "/guides/sauce-and-ketchup-ingredients", label: "Sauce and ketchup ingredients" },
      { to: "/applications/chicken-flavour-powder", label: "Chicken flavour powder uses" },
    ],
  },

  "starch--native-starch-wheat-starch": {
    about: [
      "Wheat starch is separated from wheat flour when the gluten is washed out. It gives a soft, short texture and is used in bakery, batters, coatings, noodles and sauces.",
      "Standard wheat starch can still contain a little wheat protein, which includes gluten. It should not be used in a gluten-free product unless the specification shows it is tested for that purpose.",
    ],
    specify: starchSpecify("Whether you need a gluten-free claim (if so, say so: standard wheat starch is not suitable)"),
    check: ["Protein content (residual gluten)", ...STARCH_CHECK],
    storage: STARCH_STORAGE,
    faqs: [
      {
        q: "Is wheat starch gluten-free?",
        a: "Not by default. Standard wheat starch can carry residual wheat protein. For a gluten-free product, use maize, tapioca or potato starch, or ask for a grade with a gluten test on its COA.",
      },
    ],
    links: [p("starch--native-starch-maize-starch", "Maize starch"), p("starch--native-starch-tapioca-starch", "Tapioca starch"), ...STARCH_LINKS, { to: "/industries/bakery", label: "Bakery industry" }],
  },

  "starch--native-starch-maize-starch": {
    about: [
      "Maize starch is the most widely used native starch: neutral in taste, white, and easy to cook into an opaque paste that sets to a soft gel as it cools. It thickens sauces, soups and custards, dusts and binds in bakery and snacks, and is a common carrier in dry mixes.",
      "Native maize starch can weep water after freezing or long storage. Products that are frozen, retorted or very acidic often move to a modified starch for that reason.",
    ],
    specify: starchSpecify("Food or pharma use (tell us if you need a pharmacopoeia grade)"),
    check: STARCH_CHECK,
    storage: STARCH_STORAGE,
    faqs: [
      {
        q: "Is maize starch the same as corn flour?",
        a: "In India, the 'corn flour' sold for cooking is usually maize starch. In some countries, corn flour means finely milled whole maize, which has more protein and fat. If a recipe or customer specification says corn flour, check which one they mean.",
      },
    ],
    links: [p("starch--native-starch-corn-flour", "Corn flour"), p("starch--native-starch-tapioca-starch", "Tapioca starch"), ...STARCH_LINKS, { to: "/industries/sauces-condiments", label: "Sauces and condiments" }],
  },

  "starch--native-starch-corn-flour": {
    about: [
      "Corn flour is used for thickening custards, sauces, gravies and soups, for crisp batters and coatings, and for dusting. In Indian kitchens and food factories the name usually refers to maize starch, not to whole-grain maize flour.",
      "Because the name is used both ways, the specification matters more than the label: maize starch is almost pure starch, while whole-grain corn flour carries noticeably more protein, fat and fibre.",
    ],
    specify: starchSpecify("Whether you mean maize starch or whole-grain maize flour"),
    check: ["Starch or protein content (shows which product it is)", ...STARCH_CHECK],
    storage: STARCH_STORAGE,
    faqs: [
      {
        q: "What is the difference between corn flour and maize starch?",
        a: "In India they are usually the same product: maize starch sold as corn flour. Elsewhere, corn flour can mean finely milled whole maize. The protein and starch figures on the specification sheet tell you which one you are buying.",
      },
      {
        q: "Which corn flour suits custard and sauces?",
        a: "A white, fine maize starch thickens cleanly when cooked and sets as it cools, which suits custards, sauces and gravies. For products that are frozen or retorted, ask about a modified starch.",
      },
    ],
    links: [p("starch--native-starch-maize-starch", "Maize starch"), p("bakery-ingredients--inclusions-mixes-custard-powder", "Custard powder"), ...STARCH_LINKS, { to: "/industries/dairy", label: "Dairy industry" }],
  },

  "starch--native-starch-tapioca-starch": {
    about: [
      "Tapioca starch comes from the cassava root. It cooks into a clear, glossy paste with a clean, bland taste, and gives chewy, stretchy textures. It is widely used in gluten-free baking, snacks, sauces and dairy desserts.",
      "Compared with maize starch, tapioca paste is clearer and tends to set less firmly when it cools, which suits glossy sauces and fillings.",
    ],
    specify: starchSpecify("Whether it goes into a gluten-free product"),
    check: ["Hydrocyanic acid (cyanide) residue, a standard check for cassava products", ...STARCH_CHECK],
    storage: STARCH_STORAGE,
    faqs: [
      {
        q: "Is tapioca starch gluten-free?",
        a: "Tapioca starch comes from cassava, which contains no gluten, so it is a common base for gluten-free baking. For a gluten-free claim, also check how the grade is handled and ask for the supporting documents.",
      },
      {
        q: "When should I choose tapioca starch over maize starch?",
        a: "Choose tapioca when you want a clearer, glossier paste, a chewier bite or a cleaner taste. Maize starch gives an opaque paste that sets more firmly.",
      },
    ],
    links: [p("starch--native-starch-maize-starch", "Maize starch"), { to: "/applications/gluten-free-baking", label: "Gluten-free baking" }, ...STARCH_LINKS, { to: "/industries/snacks-namkeen", label: "Snacks and namkeen industry" }],
  },

  "starch--native-starch-potato-starch-flakes": {
    about: [
      "This listing covers two different products. Potato starch is a fine white powder that thickens strongly and gives a clear paste; it is used in sauces, soups, coatings and snack doughs. Potato flakes are dehydrated cooked potato, used for mash, fabricated chips and as a binder in patties, tikkis and fillings.",
      "Tell us which one you need. They are not interchangeable: starch is a thickener, while flakes bring potato solids, taste and body.",
    ],
    specify: starchSpecify("Potato starch or potato flakes"),
    check: [
      "Moisture",
      "For starch: whiteness, viscosity and particle size",
      "For flakes: bulk density, colour and any added emulsifier or antioxidant on the declaration",
      "Sulphite (sulphur dioxide) declaration where used",
      "Microbiology: total plate count, yeast and mould, E. coli",
    ],
    storage: STARCH_STORAGE,
    faqs: [
      {
        q: "What is the difference between potato starch and potato flakes?",
        a: "Potato starch is the extracted starch, a white powder used to thicken and bind. Potato flakes are cooked, mashed and dried potato, used where the product needs real potato taste and body, such as mash, patties and fabricated chips.",
      },
    ],
    links: [p("starch--native-starch-tapioca-starch", "Tapioca starch"), ...STARCH_LINKS, { to: "/industries/frozen-foods", label: "Frozen foods industry" }, { to: "/industries/snacks-namkeen", label: "Snacks and namkeen industry" }],
  },

  "bakery-ingredients--leavening-baking-powder": {
    about: [
      "Baking powder is a ready blend of baking soda (sodium bicarbonate) with one or more acid salts and a starch carrier. When it gets wet and then hot, the acid reacts with the soda and releases the gas that raises cakes, muffins and batters.",
      "The acid salts decide the timing. Single-acting powders release most of their gas at mixing; double-acting powders release some at mixing and the rest in the oven, which gives industrial bakers more bench time.",
    ],
    specify: [
      "Single-acting or double-acting",
      "Whether you need an aluminium-free powder (no sodium aluminium phosphate)",
      "The product: cake, muffin, sponge, biscuit or batter",
      "How long the batter waits between mixing and baking",
      "Pack size and monthly volume",
    ],
    check: [
      "Composition: which acid salts and carrier are used",
      "Available carbon dioxide (gas yield)",
      "Moisture",
      "Heavy metals",
      "Shelf life and storage conditions",
    ],
    storage:
      "Keep it airtight and dry. Moisture starts the reaction in the bag, and a powder that has picked up humidity loses strength.",
    faqs: [
      {
        q: "Does your baking powder contain aluminium?",
        a: "It depends on the acid salts in the blend. Sodium aluminium phosphate (SALP, INS 541) contains aluminium; monocalcium phosphate (MCP) and SAPP do not. Ask for the composition on the specification sheet, or tell us you need an aluminium-free powder.",
      },
      {
        q: "Should I buy baking powder or its components?",
        a: "Ready baking powder is simpler for most bakeries. Large plants sometimes buy sodium bicarbonate and the leavening acids separately to tune the timing. We supply both.",
      },
    ],
    links: [
      { to: "/guides/baking-soda-vs-baking-powder", label: "Baking soda vs baking powder" },
      p("bakery-ingredients--leavening-sodium-bicarbonate", "Sodium bicarbonate"),
      p("bakery-ingredients--leavening-monocalcium-phosphate-mcp", "Monocalcium phosphate (MCP)"),
      p("bakery-ingredients--leavening-sapp-28-sapp-40-sodium-acid-pyrophosphate", "SAPP 28 / SAPP 40"),
      p("bakery-ingredients--leavening-sodium-aluminium-phosphate-salp", "Sodium aluminium phosphate (SALP)"),
      { to: "/industries/bakery", label: "Bakery industry" },
    ],
  },

  "bakery-ingredients--inclusions-mixes-tutti-frutti": {
    about: [
      "Tutti frutti is candied fruit cut into small cubes, in India usually raw papaya cooked in sugar syrup and coloured. It goes into cakes, cookies, buns, ice cream and desserts, in mixed colours or a single colour.",
      "For baked goods, ask for pieces that stay firm and keep their colour in the oven; for ice cream, softer pieces that do not turn icy are usually preferred.",
    ],
    specify: [
      "Mixed colours or a single colour",
      "Cut size",
      "Use: baking, ice cream or desserts",
      "Colour preferences (natural or synthetic) for your label",
      "Pack size and monthly volume",
    ],
    check: [
      "Colours used, with their INS numbers",
      "Preservatives declared, if any",
      "Sugar content and moisture",
      "Cut size and uniformity",
      "Foreign matter",
    ],
    storage:
      "Store sealed in a cool, dry place. In humid weather tutti frutti turns sticky and clumps; keep opened packs closed.",
    faqs: [
      {
        q: "What is tutti frutti made from?",
        a: "In India it is usually raw papaya, diced, cooked in sugar syrup and coloured. The specification sheet confirms the fruit, colours and any preservative used.",
      },
      {
        q: "Will tutti frutti colours bleed into cake batter?",
        a: "It depends on the grade and how it is dried. Ask for a bake-stable grade and trial it in your batter before a full production run.",
      },
    ],
    links: [
      { to: "/products/bakery-ingredients", label: "All bakery ingredients" },
      { to: "/guides/bakery-raw-materials-list", label: "Bakery raw materials list" },
      { to: "/industries/bakery", label: "Bakery industry" },
      { to: "/industries/ice-cream", label: "Ice cream industry" },
    ],
  },

  "bakery-ingredients--inclusions-mixes-custard-powder": {
    about: [
      "Custard powder is a starch-based dessert mix, usually maize starch with flavouring (most often vanilla) and colour. Cooked with milk and sugar it sets into custard; it is also used in bakery creams, fillings, puddings and ice cream bases.",
      "Most custard powders contain no egg despite the name. The ingredient declaration on the specification sheet confirms it.",
    ],
    specify: [
      "Flavour (vanilla or another)",
      "Colour preference (natural or synthetic) for your label",
      "Unsweetened or sweetened",
      "Use: dessert, bakery cream, filling or ice cream base",
      "Pack size and monthly volume",
    ],
    check: [
      "Ingredient declaration (starch base, flavour, colours with INS numbers)",
      "Moisture",
      "Set or viscosity after cooking, if your TDS states it",
      "Microbiology",
      "Shelf life",
    ],
    storage: "Keep sealed in a cool, dry place away from strong odours; the starch base takes up moisture and smells.",
    faqs: [
      {
        q: "Does custard powder contain egg?",
        a: "Usually not. Most custard powders are a starch base with flavour and colour. Check the ingredient declaration on the specification sheet before you label your product as eggless.",
      },
    ],
    links: [
      p("starch--native-starch-corn-flour", "Corn flour"),
      { to: "/products/bakery-ingredients", label: "All bakery ingredients" },
      { to: "/industries/dairy", label: "Dairy industry" },
      { to: "/industries/indian-sweets", label: "Indian sweets industry" },
    ],
  },

  "bakery-ingredients--inclusions-mixes-egg-powder": {
    about: [
      "Egg powder is spray-dried egg. There are three main types: whole egg powder for cakes, batters and noodles; yolk powder for emulsions such as mayonnaise and dressings; and albumen (egg white) powder for whipping, meringues and binding.",
      "Tell us which type and what it has to do in your recipe, and we confirm what is available. Egg powder is an animal product and is labelled non-vegetarian.",
    ],
    specify: [
      "Whole egg, yolk or albumen",
      "What it has to do: aerate, emulsify, bind or add colour",
      "The product: cake, cookie, noodle, mayonnaise or batter",
      "Pack size and monthly volume",
    ],
    check: [
      "Protein, fat and moisture",
      "pH",
      "Salmonella absent, and the rest of the microbiology",
      "Whipping or foam properties (albumen)",
      "Shelf life and storage conditions",
    ],
    storage: "Store sealed in a cool, dry place and reseal opened packs; egg powder takes up moisture and odours.",
    faqs: [
      {
        q: "What is the difference between whole egg, yolk and albumen powder?",
        a: "Whole egg powder replaces fresh eggs in cakes and batters. Yolk powder is mainly an emulsifier for mayonnaise, dressings and sauces. Albumen powder whips and binds, for meringues, macarons and coatings.",
      },
      {
        q: "Can I replace egg powder with an eggless alternative?",
        a: "Often, yes, using a combination of proteins, emulsifiers and starches. Our egg powder vs egg replacer guide and the egg replacement application page explain the options.",
      },
    ],
    links: [
      { to: "/guides/egg-powder-vs-egg-replacer", label: "Egg powder vs egg replacer" },
      { to: "/applications/egg-replacement-in-bakery", label: "Egg replacement in bakery" },
      { to: "/industries/bakery", label: "Bakery industry" },
      { to: "/industries/noodles-pasta", label: "Noodles and pasta industry" },
    ],
  },

  "bakery-ingredients--inclusions-mixes-coconut-powder": {
    about: [
      "Coconut powder can mean two different products. Desiccated coconut is grated, dried coconut flesh, used in biscuits, cakes, sweets and fillings. Coconut milk powder is spray-dried coconut milk, used in drinks, curries, desserts and premixes.",
      "Tell us which one you need. Both are rich in fat, which gives flavour but also means they can turn rancid if stored warm or for too long.",
    ],
    specify: [
      "Desiccated coconut or coconut milk powder",
      "For desiccated coconut: fine, medium or another cut",
      "The fat level you need, if your recipe depends on it",
      "Use: bakery, sweets, beverages or premixes",
      "Pack size and monthly volume",
    ],
    check: [
      "Fat content",
      "Moisture",
      "Free fatty acids (a sign of rancidity)",
      "Sulphite declaration, where used",
      "Salmonella absent, and the rest of the microbiology",
    ],
    storage: "Store cool, dry and sealed, away from light and strong odours, and use opened packs promptly. The high fat content makes coconut powder prone to rancidity in heat.",
    faqs: [
      {
        q: "Is coconut powder the same as desiccated coconut?",
        a: "Not always. The name is used for both desiccated coconut (dried grated flesh) and coconut milk powder (spray-dried coconut milk). They behave very differently, so tell us which you need.",
      },
    ],
    links: [
      { to: "/products/bakery-ingredients", label: "All bakery ingredients" },
      { to: "/industries/confectionery", label: "Confectionery industry" },
      { to: "/industries/indian-sweets", label: "Indian sweets industry" },
      { to: "/guides/storing-food-powders-and-shelf-life", label: "Storing food powders" },
    ],
  },

  "food-additives--processing-aids-glycerine": {
    about: [
      "Glycerine (glycerol, INS 422) is a clear, sweet, syrupy liquid that holds on to water. In food it keeps cakes and fillings soft and moist, acts as a solvent for flavours and colours, and softens confectionery. It is also a standard ingredient in pharma syrups and in cosmetics.",
      "Glycerine is sold in food grade and in pharmacopoeia grades (IP, BP or USP) for medicines. It can be made from vegetable oils or animal fats, so if you need it to be vegetable-origin for a vegetarian or Halal product, say so in your enquiry.",
    ],
    specify: [
      "Food grade, or IP, BP or USP grade",
      "Vegetable origin, if your product needs it",
      "Use: bakery, confectionery, flavours, pharma or cosmetics",
      "Pack type and monthly volume",
    ],
    check: [
      "Assay (purity)",
      "Water content",
      "Colour",
      "Specific gravity",
      "Chlorides, sulphates and heavy metals",
      "Diethylene glycol and ethylene glycol limits (a key safety test for pharma use)",
      "Source declaration (vegetable or other)",
    ],
    storage: "Keep containers tightly closed. Glycerine draws moisture from the air, which lowers its purity over time.",
    faqs: [
      {
        q: "What does glycerine do in cakes?",
        a: "It holds on to water, so cakes, muffins and fillings stay soft and moist for longer. Our moisture retention in cakes page compares glycerine with sorbitol and other humectants.",
      },
      {
        q: "Is glycerine vegetarian?",
        a: "It can be made from vegetable oils or from animal fats. Ask for vegetable-origin glycerine and the source declaration if your product needs to be vegetarian or Halal.",
      },
    ],
    links: [
      { to: "/applications/moisture-retention-in-cakes", label: "Moisture retention in cakes" },
      p("polyols--sorbitol-powder-70-solution", "Sorbitol"),
      { to: "/guides/ip-vs-bp-vs-usp-grade", label: "IP vs BP vs USP grade" },
      { to: "/industries/pharma", label: "Pharma industry" },
      { to: "/industries/cosmetics-personal-care", label: "Cosmetics and personal care" },
    ],
  },

  /* Milk powders: supplier-intent notes on the pages Google already shows for these searches. */
  "dairy-ingredients--milk-powders-skimmed-milk-powder-smp": {
    answer:
      "Skimmed milk powder (SMP) is milk with most of its fat and water removed, dried to a free-flowing powder. Under the FSSAI standard it has at most 1.5% milk fat and at least 34% milk protein in its milk solids-not-fat. Bakeries, ice cream plants, dairies, sweet makers and beverage brands use it; we supply it across India.",
    hsn: "0402 10 10 (skimmed milk powder, fat not over 1.5%)",
    specRows: [
      ["Fat", "1.25% max (catalogue typical value; batch value on the COA)"],
      ["Protein (in milk SNF)", "About 34% (catalogue typical value; batch value on the COA)"],
      ["Moisture", "4% max (catalogue typical value; batch value on the COA)"],
      ["Solubility index", "On request – COA provided with quotation"],
      ["Heat grade (low, medium or high)", "Confirmed with quotation – tell us your application"],
    ],
    tables: [
      {
        id: "smp-fssai-standard",
        caption: "FSSAI standard for skimmed milk powder",
        head: ["Parameter", "FSSAI requirement for SMP"],
        rows: [
          ["Moisture", "Not more than 5.0% (m/m), excluding water of crystallisation of lactose"],
          ["Milk fat", "Not more than 1.5%"],
          ["Milk protein in milk solids-not-fat", "Not less than 34.0% (protein = 6.38 × total nitrogen)"],
          ["Titratable acidity", "Not more than 18.0 ml of 0.1 N NaOH per 10 g solids-not-fat"],
          ["Insolubility index", "Not more than 2.0 ml"],
          ["Total ash (moisture- and fat-free basis)", "Not more than 9.3%"],
          ["Scorched particles", "Not more than Disc B"],
          ["Total sodium", "Not more than 650 mg per 100 g solids-not-fat"],
        ],
        note: "FSSAI describes milk powders as obtained by partial removal of water from milk, free from added whey and whey preparations, and requires the word \"milk\" on an SMP label to be preceded or followed by \"skimmed\". These are legal limits, not our batch values: each batch's COA gives its actual results.",
        source: {
          label: "FSSAI – Food Products Standards and Food Additives Regulations, 2011, regulation 2.1.10 (Milk Powders and Cream Powder)",
          url: "https://www.fssai.gov.in/upload/uploadfiles/files/Compendium_Food_Additives_Regulations_21_10_2022.pdf",
        },
      },
      {
        id: "smp-hsn-gst",
        caption: "HSN code and GST for skimmed milk powder",
        head: ["Item", "Detail"],
        rows: [
          ["HSN sub-heading", "0402 10 – milk and cream in powder, granules or other solid forms, fat content not over 1.5% by weight"],
          ["HSN tariff item", "0402 10 10 – Skimmed milk"],
          ["GST rate", "5% (2.5% CGST + 2.5% SGST within a state, or 5% IGST between states)"],
          ["GST basis", "Notification 9/2025-Central Tax (Rate), Schedule I, heading 0402, in force from 22 September 2025"],
        ],
        note: "The GST line is our reading of the current rate notification, which lists heading 0402 rather than naming SMP. Confirm the rate on your purchase with your tax adviser.",
        source: {
          label: "Directorate General of Commercial Intelligence and Statistics – Indian Trade Classification, Chapter 4",
          url: "https://www.dgciskol.gov.in/Writereaddata/Downloads/CHP_04.pdf",
        },
      },
    ],
    about: [
      "We supply skimmed milk powder to bakeries, dairies, ice cream plants, sweet makers, premix and beverage manufacturers across India. The listed typical values are fat 1.25% max, protein (milk SNF) about 34% and moisture 4% max; origin is confirmed with each quotation.",
      "Beyond fat and protein, the main buying decision is the heat treatment. Low-heat SMP is preferred for recombined milk, curd and yoghurt; high-heat SMP is preferred in bakery and confectionery, where it adds body and browning. Medium-heat grades sit between the two.",
    ],
    specify: [
      "Heat class (low, medium or high heat), or simply your application",
      "Origin preference, if your customer or label requires one",
      "Documents your quality team needs (COA, TDS, import documents for imported lots)",
      "Monthly volume and delivery city, for a regular-supply quotation",
    ],
    check: [
      "Fat (listed as 1.25% max) and protein",
      "Moisture (listed as 4% max)",
      "Solubility index and scorched particles",
      "Titratable acidity",
      "Heat class (whey protein nitrogen index), if your TDS states it",
      "Microbiology: total plate count, coliforms, yeast and mould, Salmonella absent",
    ],
    storage: "Store in a cool, dry place off the floor, away from odours, and keep opened bags closed. Milk powder lumps when it takes up moisture and picks up smells easily.",
    faqs: [
      {
        q: "What is skimmed milk powder and how is it made?",
        a: "Skimmed milk powder is made by separating most of the cream from milk, pasteurising the skimmed milk, concentrating it in an evaporator and spray-drying the concentrate into a fine powder. FSSAI defines milk powders as obtained by partial removal of water from milk, with no added whey.",
      },
      {
        q: "What is the difference between SMP and whole milk powder (WMP)?",
        a: "The difference is the fat. SMP is made from skimmed milk and may contain at most 1.5% milk fat, so it is higher in protein and keeps longer. WMP keeps the milk fat, so it gives a richer taste and creamier mouthfeel but is more prone to rancidity. Our SMP vs WMP vs dairy whitener guide compares them in a table.",
      },
      {
        q: "Is skimmed milk powder the same as dairy whitener?",
        a: "No. Dairy whitener is a milk powder made to whiten tea and coffee and usually contains added sugar, so its label and composition differ. SMP is skimmed milk solids with no added sugar, which is why manufacturers use it as a formulation ingredient in bakery, ice cream, dahi and sweets.",
      },
      {
        q: "How much protein and fat does skimmed milk powder contain?",
        a: "FSSAI requires SMP to have at most 1.5% milk fat and at least 34% milk protein in its milk solids-not-fat. Our catalogue lists typical values of fat 1.25% max and protein about 34%; the COA for each batch gives the actual results.",
      },
      {
        q: "What is the shelf life of skimmed milk powder and how should it be stored?",
        a: "SMP keeps far longer than liquid milk because it is dry, but it takes up moisture and odours. Keep bags sealed, off the floor, in a cool, dry, odour-free store, and use opened bags quickly. The best-before date for each batch is on the bag and the COA.",
      },
      {
        q: "Which SMP grade is best for bakery, ice cream and dahi?",
        a: "High-heat SMP is usually chosen for bakery because it gives body, water absorption and browning without slackening dough. Low-heat SMP suits dahi, paneer, recombined milk and beverages, where clean flavour and good solubility matter. Ice cream plants use low- or medium-heat grades. Tell us the application and we confirm the grade.",
      },
      {
        q: "What is the HSN code and GST rate for skimmed milk powder?",
        a: "Skimmed milk powder falls under HSN 0402 10 10 (milk powder with fat not over 1.5%). Under Notification 9/2025-Central Tax (Rate), heading 0402 attracts 5% GST from 22 September 2025: 2.5% CGST plus 2.5% SGST, or 5% IGST. Confirm the rate for your purchase with your tax adviser.",
      },
      {
        q: "Which FSSAI standard applies to skimmed milk powder?",
        a: "SMP is covered by regulation 2.1.10, Standard for Milk Powders and Cream Powder, in the Food Safety and Standards (Food Products Standards and Food Additives) Regulations, 2011. It sets limits for moisture, fat, protein, acidity, insolubility index, ash and scorched particles, shown in the table on this page.",
      },
      {
        q: "What pack sizes does skimmed milk powder come in?",
        a: "Pack size depends on the lot and origin, so we confirm it with each quotation. Tell us your monthly requirement and how you store powders, and we quote the packing that suits you.",
      },
      {
        q: "What is the price of skimmed milk powder per kg?",
        a: "SMP prices move with origin, season and the international dairy market, so we quote in writing for your grade, volume and delivery city, usually within 24 hours.",
      },
    ],
    links: [
      { to: "/ingredients/milk-powder", label: "Milk powder supplier page" },
      { to: "/guides/skimmed-milk-powder-uses", label: "Skimmed milk powder uses" },
      { to: "/guides/smp-low-heat-medium-heat-high-heat", label: "Low, medium and high heat SMP" },
      { to: "/guides/how-to-reconstitute-skimmed-milk-powder", label: "How to reconstitute SMP" },
      { to: "/guides/how-to-check-smp-quality", label: "How to check SMP quality" },
      { to: "/guides/smp-vs-wmp-vs-dairy-whitener", label: "SMP vs WMP vs dairy whitener" },
      p("dairy-ingredients--milk-powders-whole-milk-powder-wmp", "Whole milk powder (WMP)"),
      p("dairy-ingredients--milk-powders-dairy-whitener", "Dairy whitener"),
      { to: "/industries/dairy", label: "Dairy industry" },
      { to: "/guides/storing-food-powders-and-shelf-life", label: "Storing food powders" },
    ],
  },

  "dairy-ingredients--milk-powders-whole-milk-powder-wmp": {
    about: [
      "We supply whole milk powder to chocolate, confectionery, bakery, sweet, ice cream, premix and beverage manufacturers across India. The listed typical values are fat 26% min and moisture 4% max; origin is confirmed with each quotation.",
      "Because WMP carries milk fat, it gives a fuller taste than SMP but has a shorter shelf life: the fat can oxidise and taste stale if the powder is stored warm or for too long. Buy in volumes you will use within its shelf life.",
    ],
    specify: [
      "Your application (chocolate, sweets, bakery, beverages or recombined milk)",
      "Origin preference, if your customer or label requires one",
      "Documents your quality team needs (COA, TDS, import documents for imported lots)",
      "Monthly volume and delivery city, for a regular-supply quotation",
    ],
    check: [
      "Fat (listed as 26% min) and protein",
      "Moisture (listed as 4% max)",
      "Solubility index and scorched particles",
      "Titratable acidity",
      "Free fatty acids or peroxide value, signs of fat oxidation",
      "Microbiology: total plate count, coliforms, yeast and mould, Salmonella absent",
    ],
    storage: "Store cool and dry, away from light and odours, and keep opened bags closed. Warm storage speeds up fat oxidation and stale flavours.",
    faqs: [
      {
        q: "What is the price of whole milk powder per kg?",
        a: "WMP prices move with origin, season and the international dairy market, so we quote in writing for your grade, volume and delivery city, usually within 24 hours.",
      },
      {
        q: "Should I use WMP or SMP plus butter oil?",
        a: "Both routes give milk fat and solids. WMP is simpler; SMP with butter oil or anhydrous milk fat lets you set the fat level yourself and can store longer before mixing. Choose by your process and storage.",
      },
    ],
    links: [
      { to: "/ingredients/milk-powder", label: "Milk powder supplier page" },
      { to: "/guides/smp-vs-wmp-vs-dairy-whitener", label: "SMP vs WMP vs dairy whitener" },
      p("dairy-ingredients--milk-powders-skimmed-milk-powder-smp", "Skimmed milk powder (SMP)"),
      p("dairy-ingredients--milk-fats-butter-oil", "Butter oil"),
      { to: "/industries/chocolate", label: "Chocolate industry" },
      { to: "/industries/indian-sweets", label: "Indian sweets industry" },
    ],
  },

  /* ------------------------------------------------ search-matched notes (GSC, 1 Dec) */

  "emulsifiers--admul-emulsifier-sponge-5306-cake-gel-for-sponges": {
    about: [
      "Admul Emulsifier Sponge 5306 is a sponge cake emulsifier: a ready-to-use cake gel from Malaysia, packed in 15 kg bags. Bakers often call this type of product an activated cake emulsifier or cake gel, because it is already hydrated and active, so it goes straight into the batter.",
      "Added to an all-in-one sponge batter, it helps the batter whip faster and hold more air, giving higher volume and a soft, even crumb. It is made for sponges, Swiss rolls, cupcakes and muffins, and gives the same result batch after batch.",
    ],
    specify: [
      "The cake: sponge, Swiss roll, cupcake, muffin or eggless sponge",
      "Your mixing method (all-in-one or creaming) and mixer type",
      "The cake emulsifier or gel you use now and its dosage, if you are switching",
      "Monthly volume and delivery city, for a regular-supply quotation",
      "Documents your quality team needs (COA, TDS, import documents)",
    ],
    check: [
      "Recommended dosage on flour or batter weight (on the TDS)",
      "Appearance and consistency of the gel",
      "Shelf life and best-before date on the bag",
      "Ingredient declaration for your label",
    ],
    storage: "Keep bags closed in a cool, dry place away from direct heat; a cake gel that has been stored too warm can separate and whip less well.",
    faqs: [
      {
        q: "What is the best emulsifier for sponge cake?",
        a: "Most bakeries use a cake gel (an activated cake emulsifier) such as Admul Sponge 5306, because it speeds up whipping and gives higher volume and a soft, even crumb in an all-in-one batter. The right dosage is given on the TDS and depends on your recipe.",
      },
      {
        q: "What is an activated cake emulsifier?",
        a: "It is a cake emulsifier sold as a ready, hydrated gel, so it works as soon as it is mixed into the batter, without being melted or pre-dispersed. Cake gel, sponge gel and activated cake emulsifier usually mean the same type of product.",
      },
      {
        q: "Is a cake gel emulsifier suitable for eggless cakes?",
        a: "Cake gels are used in eggless sponges too, often together with milk protein or starch to replace the structure eggs give. Tell us the recipe and we suggest the grades to trial.",
      },
    ],
    links: [
      { to: "/guides/cake-gel-emulsifier-guide", label: "Cake gel emulsifier guide" },
      p("emulsifiers--gms-40-flakes-powder", "GMS 40"),
      p("emulsifiers--myverol-18-04-dmg-distilled-monoglycerides", "Myverol 18-04 (DMG)"),
      { to: "/applications/moisture-retention-in-cakes", label: "Moisture retention in cakes" },
      { to: "/applications/egg-replacement-in-bakery", label: "Egg replacement in bakery" },
      { to: "/products/emulsifiers", label: "All emulsifiers" },
      { to: "/industries/bakery", label: "Bakery industry" },
    ],
  },

  "emulsifiers--gms-40-flakes-powder": {
    about: [
      "GMS 40 is glycerol monostearate (INS 471), a mono- and diglyceride emulsifier in which roughly 40% is monoglyceride. We supply it in flakes and powder for bread and cakes, ice cream and confectionery, where it softens the crumb, improves aeration and keeps emulsions stable.",
      "GMS 40 SE is the self-emulsifying version: a small amount of soap is added so it disperses easily in water. It is mainly used in creams and cosmetics. Ask for the SE grade by name if you need it, and we confirm availability. For a stronger anti-staling effect at a lower dose, distilled monoglycerides (about 90% monoglyceride) are the usual next step.",
    ],
    specify: [
      "Form: flakes or powder",
      "Standard GMS 40 or self-emulsifying (SE)",
      "Your application: bread, cake, ice cream, confectionery, pasta or a cream",
      "Monthly volume and delivery city",
    ],
    check: [
      "Monoglyceride content",
      "Free glycerol and acid value",
      "Iodine value and melting range",
      "Heavy metals",
    ],
    storage: "Store cool and dry, below its melting range, in closed bags; warm storage can make flakes stick and powder cake.",
    faqs: [
      {
        q: "What does GMS 40 mean?",
        a: "GMS is glycerol monostearate, and 40 refers to its monoglyceride content of roughly 40%. The rest is mainly diglycerides and some triglycerides. The exact value of each lot is on its COA.",
      },
      {
        q: "What is the difference between GMS 40 and GMS 40 SE?",
        a: "GMS 40 SE is self-emulsifying: a small amount of soap is added so it disperses in water without other emulsifiers. Standard GMS 40 is used in food; the SE grade is mostly used in creams and personal care.",
      },
      {
        q: "Is GMS the same as E471?",
        a: "Yes. GMS is one of the mono- and diglycerides of fatty acids, which carry the number INS 471 (E471 in Europe). Distilled monoglycerides carry the same number but are more concentrated.",
      },
    ],
    links: [
      { to: "/guides/gms-vs-dmg-emulsifier", label: "GMS vs DMG emulsifier" },
      p("emulsifiers--myverol-18-04-dmg-distilled-monoglycerides", "Myverol 18-04 (DMG)"),
      p("emulsifiers--sodium-stearoyl-lactylate-ssl", "SSL"),
      { to: "/applications/bread-improvers", label: "Bread improvers" },
      { to: "/guides/ice-cream-stabilisers-and-emulsifiers", label: "Ice cream stabilisers and emulsifiers" },
      { to: "/products/emulsifiers", label: "All emulsifiers" },
    ],
  },

  "emulsifiers--datem-powder-liquid": {
    about: [
      "DATEM (diacetyl tartaric acid esters of mono- and diglycerides, INS 472e) is a dough strengthener. It improves gas retention, giving bread and buns more volume and a finer crumb, and helps dough survive freezing and long fermentation.",
      "We are a DATEM supplier and trader, not a manufacturer: we source DATEM powder and DATEM liquid from established producers and supply bakeries, premix makers and flour mills across India, with the origin and documents confirmed in each quotation.",
    ],
    specify: [
      "Form: DATEM powder (for premixes and improvers) or DATEM liquid",
      "Your product: bread, buns, pav, rusk, pizza base or frozen dough",
      "How you dose it: directly into the dough or through a bread improver",
      "Monthly volume and delivery city",
    ],
    check: [
      "Acid value and saponification value",
      "Total tartaric acid and acetic acid content",
      "Free glycerol",
      "Heavy metals",
      "Physical form and flowability (powder) or viscosity (liquid)",
    ],
    storage: "Keep cool and dry in closed packs; DATEM powder can cake in humid or warm storage.",
    faqs: [
      {
        q: "Who are the DATEM suppliers in India?",
        a: "DATEM is made by a small number of emulsifier producers and sold through ingredient suppliers. Manvanta Essentials is a Delhi-based supplier and trader of DATEM powder and liquid for bakeries, flour mills and premix makers across India. We are not a manufacturer.",
      },
      {
        q: "DATEM powder or DATEM liquid: which should I buy?",
        a: "Powder is easier to blend into bread improvers, premixes and flour. The liquid is used where it can be dosed directly into the dough. Both do the same job. Choose by your process.",
      },
      {
        q: "What is DATEM used for in bread?",
        a: "It strengthens the gluten network so the dough holds more gas. The result is higher loaf volume, a finer crumb and better tolerance to mixing, proofing and freezing.",
      },
    ],
    links: [
      { to: "/guides/datem-emulsifier-guide", label: "DATEM emulsifier guide" },
      { to: "/applications/bread-improvers", label: "Bread improvers" },
      p("emulsifiers--sodium-stearoyl-lactylate-ssl", "SSL"),
      p("emulsifiers--gms-40-flakes-powder", "GMS 40"),
      { to: "/industries/bakery", label: "Bakery industry" },
      { to: "/industries/frozen-foods", label: "Frozen foods industry" },
    ],
  },

  "flavours--thermarome-heat-stable-encapsulated": {
    about: [
      "Thermarome is a range of heat-stable flavours from the USA. Each flavour is encapsulated, so it is protected during baking and other hot processes up to about 250 °C and released when the product is eaten.",
      "Ordinary liquid flavours can lose much of their volatile notes in the oven. An encapsulated, heat-stable flavour keeps more of the taste in biscuits, cookies, cakes, breads and baked snacks, and can come as visible or invisible particles.",
    ],
    specify: [
      "The flavour profile you need, or a sample of your current flavour",
      "Your product and process: biscuit, cookie, cake, bread or baked snack, with baking temperature and time",
      "Visible particles (a speckled look) or invisible",
      "Monthly volume and delivery city",
    ],
    check: [
      "Recommended dosage (on the TDS)",
      "Particle size",
      "Heat stability range",
      "Carrier and ingredient declaration for your label",
    ],
    storage: "Keep sealed in a cool, dry place away from heat and strong odours.",
    faqs: [
      {
        q: "What are heat-stable flavours?",
        a: "Flavours formulated to survive high processing temperatures such as baking and frying. Thermarome uses encapsulation: the flavour is held inside a protective matrix and released when the product is eaten.",
      },
      {
        q: "How hot can Thermarome flavours go?",
        a: "They are heat stable up to about 250 °C, which covers normal baking. Check the TDS of the specific flavour for its stated range.",
      },
    ],
    links: [
      p("flavours--sweet-brown-flavours-caramel-chocolate-coffee", "Sweet brown flavours"),
      p("flavours--indian-ethnic-flavours", "Indian ethnic flavours"),
      { to: "/products/flavours", label: "All flavours" },
      { to: "/industries/bakery", label: "Bakery industry" },
      { to: "/industries/snacks-namkeen", label: "Snacks and namkeen industry" },
    ],
  },

  "dairy-ingredients--milk-protein-concentrate-mp85-uht-stable": {
    about: [
      "MP85 is a milk protein concentrate 85 (MPC 85): 85% protein on dry matter, made by membrane filtration of skimmed milk in northern Spain. It keeps casein and whey in milk's natural ratio of about 80:20, with moisture of 6% max.",
      "Because it is UHT stable, it raises the protein in milk drinks, yoghurts and desserts without gelling or settling in the pack. It has a clean, milky taste and less lactose than milk powder.",
    ],
    specify: [
      "Your product: UHT protein milk, yoghurt, dessert, cheese or nutrition powder",
      "Target protein per serving, so we can suggest how much MPC 85 to add",
      "Process: UHT, retort or pasteurised",
      "Monthly volume and delivery city",
    ],
    check: [
      "Protein on dry matter (listed as 85%)",
      "Moisture (listed as 6% max)",
      "Fat, lactose and ash",
      "Solubility and heat stability",
      "Microbiology",
    ],
    storage: "Store cool and dry in closed bags, away from odours.",
    faqs: [
      {
        q: "What is milk protein concentrate 85?",
        a: "MPC 85 is a milk powder concentrated by filtration to about 85% protein on dry matter, with casein and whey in roughly the same 80:20 ratio as milk. It is used to raise protein in drinks, yoghurts, cheese and nutrition products.",
      },
      {
        q: "What is the difference between MPC 85 and whey protein concentrate?",
        a: "MPC 85 contains both casein and whey, as in milk, so it gives body and a milky taste. WPC contains only whey proteins. Choose MPC for UHT drinks, yoghurts and cheese, and WPC for sports nutrition and bakery.",
      },
    ],
    links: [
      p("dairy-ingredients--milk-protein-isolate-mpi", "Milk protein isolate (MPI)"),
      p("dairy-ingredients--whey-protein-concentrate-wpcf-80", "WPCF 80"),
      { to: "/applications/protein-fortification-of-drinks", label: "Protein fortification of drinks" },
      { to: "/ingredients/casein-and-caseinates", label: "Casein and caseinates" },
      { to: "/industries/dairy", label: "Dairy industry" },
      { to: "/industries/nutrition", label: "Nutrition industry" },
    ],
  },

  "dairy-ingredients--whey-protein-concentrate-wpcf-80": {
    about: [
      "WPCF 80 is a whey protein concentrate with about 80% protein (WPC 80) from the USA, packed in 20 kg bags. We supply it to nutrition, beverage, bakery and dairy manufacturers across India.",
      "We list several WPC 80 grades, so you can pick the one that fits your process: WPCF 80, WPC 80 regular and instant, Lactobake 80 for bakery and Lactomin 80-S HG for high gelling. For higher protein and less lactose and fat, there is WPI 90.",
    ],
    specify: [
      "Your application: protein powder, drink, bar, bakery or dairy",
      "Regular or instant (agglomerated) if you mix it into liquids",
      "Monthly volume and delivery city",
      "Documents your quality team needs (COA, TDS, import documents)",
    ],
    check: [
      "Protein (dry basis and as is)",
      "Moisture, fat, lactose and ash",
      "Solubility and bulk density",
      "Microbiology: total plate count, coliforms, yeast and mould, Salmonella absent",
    ],
    storage: "Store cool and dry in closed bags, away from odours; keep opened bags tightly closed.",
    faqs: [
      {
        q: "Who is a WPC 80 supplier in India?",
        a: "Manvanta Essentials is a WPC 80 supplier based in Delhi. We supply WPCF 80 and other WPC 80 grades across India, with a written quotation, usually within 24 hours.",
      },
      {
        q: "Which WPC 80 grade should I choose?",
        a: "Instant WPC 80 for shakes and drinks, regular WPC 80 or WPCF 80 for general use, Lactobake 80 for bakery and Lactomin 80-S HG where you need a firm gel. Tell us the product and we suggest a grade.",
      },
    ],
    links: [
      { to: "/ingredients/whey-protein", label: "Whey protein supplier page" },
      { to: "/guides/wpc-80-vs-wpi-90", label: "WPC 80 vs WPI 90" },
      { to: "/guides/wpc-35-vs-wpc-80", label: "WPC 35 vs WPC 80" },
      p("dairy-ingredients--whey-protein-concentrate-wpc-80-regular-instant", "WPC 80 regular and instant"),
      p("dairy-ingredients--lactobake-80-wpc-80", "Lactobake 80"),
      p("dairy-ingredients--whey-protein-isolate-90-wpi-90-instant", "WPI 90 instant"),
    ],
  },

  "flavours--indian-ethnic-flavours": {
    about: [
      "Our Indian ethnic flavours come from Switzerland and cover the profiles Indian food manufacturers use most: kesar, elaichi, rose, paan, mango, masala and more, in liquid and powder forms.",
      "They are developed for Indian recipes and processes, including mithai, lassi and flavoured milk, beverages, namkeen and bakery, and keep the taste the same from batch to batch.",
    ],
    specify: [
      "The flavour profiles you need (for example kesar, elaichi, rose, paan, mango or masala)",
      "Liquid or powder",
      "Your product and process, including any heating or baking step",
      "Monthly volume and delivery city",
    ],
    check: [
      "Recommended dosage (on the TDS)",
      "Solubility (water or oil) and carrier",
      "Flavouring class for your label: natural, nature-identical or artificial",
    ],
    storage: "Keep tightly closed in a cool, dark place; flavours lose strength with heat, light and air.",
    faqs: [
      {
        q: "What are ethnic flavours?",
        a: "Flavours that recreate a region's traditional tastes. Our Indian ethnic flavours include kesar, elaichi, rose, paan, mango and masala, for sweets, dairy drinks, beverages, namkeen and bakery.",
      },
      {
        q: "Do you have kesar and elaichi flavour for sweets and milk drinks?",
        a: "Yes. Kesar and elaichi are part of the range, in liquid and powder forms. Tell us the product and we send the matching grades for trial.",
      },
      {
        q: "Is there a ghee flavour for biscuits and mithai?",
        a: "Yes. Ghee flavours come as liquids for doughs, creams and dairy, and as encapsulated heat-stable grades that survive baking. See the ghee flavour page for uses and forms.",
      },
      {
        q: "Can I get the mustard oil taste in namkeen without mustard oil?",
        a: "Yes, with a mustard oil flavour: usually a powder in the seasoning blend or a liquid for oil-phase systems, with heat-stable grades for fried products.",
      },
      {
        q: "Do you have flavours for ready-to-eat rajma and chole?",
        a: "Yes. Rajma masala and chole masala flavours come as pastes and liquids for wet gravies and powders for dry mixes, with heat-stable grades for retort and reheating.",
      },
    ],
    links: [
      { to: "/industries/indian-sweets", label: "Indian sweets industry" },
      { to: "/applications/sugar-reduction-in-mithai", label: "Sugar reduction in mithai" },
      { to: "/applications/ghee-flavour", label: "Ghee flavour" },
      { to: "/applications/mustard-oil-flavour", label: "Mustard oil flavour" },
      { to: "/applications/rajma-masala-flavour", label: "Rajma masala flavour" },
      { to: "/applications/chole-masala-flavour", label: "Chole masala flavour" },
      p("flavours--thermarome-heat-stable-encapsulated", "Thermarome heat-stable flavours"),
      p("flavours--vanillin-ethyl-vanillin", "Vanillin and ethyl vanillin"),
      { to: "/products/flavours", label: "All flavours" },
    ],
  },

  "food-additives--colours-annatto-colour": {
    about: [
      "Annatto (INS 160b) is a natural colour from the seeds of the achiote tree. It gives yellow to orange shades and is a long-standing colour for cheese and butter, as well as bakery and snacks.",
      "Annatto comes in two main types: oil-soluble bixin, used in fats, butter and snack oils, and water-soluble norbixin, used in cheese, dairy and water-based foods. The shade, strength and type depend on the grade, so check the TDS.",
    ],
    specify: [
      "Your product: cheese, butter, margarine, bakery, snacks or beverages",
      "Oil-soluble (bixin) or water-soluble (norbixin)",
      "The shade you want, or a sample of your current colour",
      "Monthly volume and delivery city",
    ],
    check: [
      "Colour strength (bixin or norbixin content)",
      "Solubility type",
      "Recommended dosage, with FSSAI limits for your food category",
      "Heavy metals",
    ],
    storage: "Keep closed in a cool, dark place; light and heat fade natural colours.",
    faqs: [
      {
        q: "What is annatto colouring used for?",
        a: "It gives a natural yellow to orange colour to cheese, butter, margarine, bakery products, snacks and some drinks.",
      },
      {
        q: "Is annatto colour natural?",
        a: "Yes. It comes from the seeds of the achiote (annatto) tree and carries the number INS 160b. Check the FSSAI limits for your food category before setting the dosage.",
      },
    ],
    links: [
      { to: "/industries/dairy", label: "Dairy industry" },
      { to: "/industries/snacks-namkeen", label: "Snacks and namkeen industry" },
      { to: "/guides/fssai-food-additive-rules", label: "FSSAI food additive rules" },
      { to: "/products/food-additives", label: "All food additives" },
    ],
  },

  "gums--pectin-high-methoxyl-105-fruit-jelly": {
    about: [
      "HM 105 is a high methoxyl pectin (INS 440) from China with a rapid set. It sets quickly at high sugar into a firm, clear gel, for fruit jelly candy, pâte de fruit and jelly spreads.",
      "High methoxyl pectin needs high sugar and an acidic pH to set, which is why it suits jellies and jams. For low-sugar products or cake glazes, a low methoxyl pectin, which sets with calcium, is the better fit. Exact sugar and pH ranges are on the TDS.",
    ],
    specify: [
      "Your product: jelly candy, pâte de fruit or jelly spread",
      "Sugar solids and pH of your recipe",
      "Depositing temperature and the setting speed you need",
      "Monthly volume and delivery city",
    ],
    check: [
      "Degree of esterification",
      "Setting speed (rapid set)",
      "Gel strength (grade)",
      "Moisture and particle size",
    ],
    storage: "Store dry and closed; pectin absorbs moisture and then lumps when it is added to the mix.",
    faqs: [
      {
        q: "What is high methoxyl pectin?",
        a: "Pectin with a degree of esterification above 50%. It sets with high sugar and acid, and is used for jams, jellies and jelly candy. Rapid-set grades such as HM 105 set at higher temperatures and faster.",
      },
      {
        q: "Which high methoxyl pectin is best for jelly candy?",
        a: "A rapid-set grade such as HM 105, which gives a firm, clear gel that holds its shape. For jams, HM 103 is listed. For buffered jellies, HM 151B.",
      },
    ],
    links: [
      { to: "/guides/high-vs-low-methoxyl-pectin", label: "High vs low methoxyl pectin" },
      { to: "/ingredients/pectin", label: "Pectin supplier page" },
      p("gums--pectin-high-methoxyl-103-jams", "HM 103 for jams"),
      p("gums--pectin-high-methoxyl-151b-buffered-jelly", "HM 151B buffered"),
      { to: "/industries/confectionery", label: "Confectionery industry" },
      { to: "/industries/fruit-processing", label: "Fruit processing industry" },
    ],
  },

  "gums--sodium-cmc-sodium-cmc-500-50-000-cps": {
    about: [
      "Sodium carboxymethyl cellulose (CMC, INS 466) is a cellulose gum that thickens, binds and holds water cleanly. This grade range covers viscosities from 500 to 50,000 CPS, so the same ingredient can do light body in a drink or heavy water binding in a bakery mix.",
      "CMC is used in bakery, sauces, ice cream, instant drinks and whiteners, among others. It is often paired with xanthan or other gums, where the two together give more than either alone. The grade's viscosity, mesh and recommended dosage are on the TDS.",
    ],
    specify: [
      "Your product and process (bakery, sauce, dairy, instant drink and so on)",
      "The viscosity you are aiming for, or the grade you use now",
      "Whether your system is acidic, frozen or heated",
      "Monthly volume and delivery city",
    ],
    check: [
      "Viscosity grade (CPS) and mesh size",
      "Degree of substitution",
      "Moisture",
      "Purity and heavy metals",
      "Recommended dosage (on the TDS)",
    ],
    storage:
      "Store dry and sealed; CMC picks up moisture from the air and then lumps when it is added to the mix.",
    faqs: [
      {
        q: "What is sodium CMC used for?",
        a: "Thickening, water retention and binding: bakery doughs and fills, sauces, ice cream, instant drinks, coffee whiteners and extruded snacks, among others. The grade's viscosity range decides which application it suits best.",
      },
      {
        q: "What does the CPS number on CMC mean?",
        a: "The viscosity of its solution, measured at a standard concentration. Higher CPS grades give more thickness at a lower dose; lower grades hydrate and mix in more easily. Match the grade to your application and trial it.",
      },
      {
        q: "CMC or xanthan gum — which one?",
        a: "CMC gives clean thickening and water retention at low cost; xanthan holds up better in acid and suspends particles. Many products use them together. See the comparison guide for the full trade-offs.",
      },
    ],
    links: [
      { to: "/guides/sodium-cmc-uses", label: "Sodium CMC uses" },
      { to: "/guides/cmc-vs-xanthan-gum", label: "CMC vs xanthan gum" },
      { to: "/guides/gum-specifications-viscosity-and-mesh", label: "Reading gum specifications" },
      { to: "/tools/stabiliser-selector", label: "Stabiliser selector" },
      { to: "/industries/bakery", label: "Bakery industry" },
      { to: "/industries/sauces-condiments", label: "Sauces and condiments industry" },
      { to: "/products/gums", label: "All gums" },
    ],
  },

  "emulsifiers--sorbitan-monostearate-sms": {
    about: [
      "Sorbitan monostearate (SMS, INS 491) is an emulsifier for aeration and fat crystal control. It is used in whipped toppings and non-dairy creams, compound coatings, where it helps prevent fat bloom, and cakes.",
      "It is often combined with polysorbates or other emulsifiers to balance the emulsion. Tell us your system and we suggest a grade to trial.",
    ],
    specify: [
      "Your product: whipped topping, non-dairy cream, compound coating, cake or another use",
      "The emulsifier system you use now, if any",
      "Form needed (flakes, beads or powder)",
      "Monthly volume and delivery city",
    ],
    check: [
      "Acid value and saponification value",
      "Hydroxyl value",
      "Moisture",
      "Heavy metals",
    ],
    storage: "Store cool and dry in closed packs.",
    faqs: [
      {
        q: "Who is a sorbitan monostearate supplier in India?",
        a: "Manvanta Essentials is a Delhi-based sorbitan monostearate (SMS) supplier for food manufacturers across India. Send your grade and application for a written quotation.",
      },
      {
        q: "What is sorbitan monostearate used for?",
        a: "Mainly in whipped toppings and non-dairy creams for aeration, in compound coatings to control fat crystals and bloom, and in cakes.",
      },
    ],
    links: [
      p("emulsifiers--myverol-p-06-pgms-propylene-glycol-monostearate", "Myverol P-06 (PGMS)"),
      p("emulsifiers--gms-40-flakes-powder", "GMS 40"),
      { to: "/applications/compound-chocolate-and-coatings", label: "Compound chocolate and coatings" },
      { to: "/products/emulsifiers", label: "All emulsifiers" },
    ],
  },

  "emulsifiers--myverol-18-04-dmg-distilled-monoglycerides": {
    about: [
      "Myverol 18-04 is a distilled monoglyceride (DMG, INS 471) from Malaysia, packed in 25 kg bags. Distilled monoglycerides are a concentrated form of mono- and diglycerides, typically about 90% monoglyceride, so a smaller dose than GMS gives the effect.",
      "They bind with starch to keep bread and cakes soft for longer, and stabilise emulsions and aeration in ice cream, dairy desserts, spreads and margarine.",
    ],
    specify: [
      "Your product: bread, cake, ice cream, spread or confectionery",
      "If you are moving from GMS, your current dosage",
      "Monthly volume and delivery city",
    ],
    check: [
      "Monoglyceride content",
      "Free glycerol and acid value",
      "Iodine value and melting range",
      "Heavy metals",
    ],
    storage: "Store cool and dry in closed bags.",
    faqs: [
      {
        q: "What is the difference between Myverol 18-04 and GMS 40?",
        a: "Both are INS 471. Myverol 18-04 is distilled, so it has a much higher monoglyceride content than GMS 40 and works at a lower dose, especially for anti-staling in bread and cakes.",
      },
    ],
    links: [
      { to: "/guides/gms-vs-dmg-emulsifier", label: "GMS vs DMG emulsifier" },
      p("emulsifiers--gms-40-flakes-powder", "GMS 40"),
      { to: "/applications/bread-improvers", label: "Bread improvers" },
      { to: "/guides/ice-cream-stabilisers-and-emulsifiers", label: "Ice cream stabilisers and emulsifiers" },
    ],
  },

  "sweeteners--syrups-liquid-glucose": {
    about: [
      "We supply liquid glucose made in India, in 300 kg drums, for confectionery, Indian sweets, bakery, jams and ice cream. Liquid glucose is a starch-derived syrup that controls sugar crystallisation, adds body and shine, and keeps products soft.",
      "Grades differ in DE (dextrose equivalent) and solids. The DE, solids and viscosity of each lot are on the TDS and COA.",
    ],
    specify: [
      "Your product: hard-boiled candy, toffee, mithai, jam, ice cream or bakery",
      "DE and solids you need, or your current grade",
      "Monthly volume in drums and delivery city",
    ],
    check: ["DE (dextrose equivalent)", "Total solids or Brix", "Viscosity", "Colour", "Sulphur dioxide", "pH"],
    storage: "Keep drums closed, upright and away from heat; liquid glucose thickens when cold and can darken if stored hot.",
    faqs: [
      {
        q: "Who supplies liquid glucose in 300 kg drums?",
        a: "Manvanta Essentials supplies Indian liquid glucose in 300 kg drums to manufacturers across India. Freight and delivery time are confirmed with each quotation.",
      },
    ],
    links: [
      { to: "/ingredients/maltodextrin-and-dextrose", label: "Maltodextrin and dextrose" },
      p("sweeteners--syrups-invert-sugar-syrup", "Invert sugar syrup"),
      { to: "/industries/confectionery", label: "Confectionery industry" },
      { to: "/industries/indian-sweets", label: "Indian sweets industry" },
    ],
  },
};

export const getProductNote = (id: string): ProductNote | undefined => PRODUCT_NOTES[id];
