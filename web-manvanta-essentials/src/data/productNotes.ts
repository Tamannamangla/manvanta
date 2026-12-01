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

export interface ProductNote {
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
    ],
    links: [
      p("flavours--i-g-flavour-enhancer-disodium-inosinate-guanylate", "I + G flavour enhancer"),
      p("flavours--savoury-enhancers-monosodium-glutamate-msg", "Monosodium glutamate (MSG)"),
      { to: "/industries/snacks-namkeen", label: "Snacks and namkeen industry" },
      { to: "/industries/noodles-pasta", label: "Noodles and pasta industry" },
      { to: "/industries/ready-to-eat", label: "Ready-to-eat foods" },
      { to: "/guides/sauce-and-ketchup-ingredients", label: "Sauce and ketchup ingredients" },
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
        q: "What is the price of skimmed milk powder per kg?",
        a: "SMP prices move with origin, season and the international dairy market, so we quote in writing for your grade, volume and delivery city, usually within 24 hours.",
      },
      {
        q: "Low-heat or high-heat SMP: which do I need?",
        a: "Low-heat SMP suits recombined milk, curd and yoghurt. High-heat SMP suits bakery and confectionery, where it adds body and browning. Tell us the application and we confirm the grade.",
      },
    ],
    links: [
      { to: "/ingredients/milk-powder", label: "Milk powder supplier page" },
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
};

export const getProductNote = (id: string): ProductNote | undefined => PRODUCT_NOTES[id];
