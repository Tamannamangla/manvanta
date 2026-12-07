/**
 * Ingredient pages (/ingredients/<slug>): one page per ingredient that we stock in several grades,
 * gathering every grade with its origin, applications, documents and FAQs.
 *
 * Chosen so no page competes with an existing one. Single-grade ingredients that rank on their own
 * product page get a page only when it groups the grades buyers compare them with (guar gum with other
 * gums, maltodextrin with dextrose, sucralose with stevia and polyols, I + G with MSG); sodium benzoate
 * sits on the preservatives page, SMP and WMP on the milk powder page, cocoa powder on its family page.
 * Every fact here comes from the catalogue; legal limits point to FSSAI.
 * Relative imports only: seoPages.ts (and so vite.config.ts) loads this file.
 */
import { COMMON_FAQS, COMMON_POINTS, pick, type Landing } from "./landingKit";
import { getBuyerGuide } from "./buyerGuides";
import { getApplication } from "./applications";

const parent = { name: "Ingredients", path: "/ingredients" };

export const FSSAI_REGS = {
  label: "FSSAI: Food Safety and Standards Regulations (food additives and product standards)",
  url: "https://www.fssai.gov.in/cms/food-safety-and-standards-regulations.php",
};

const DOCS_POINT = {
  title: "COA, TDS and MSDS on request",
  text: "Ask for the certificate of analysis, technical data sheet or safety data sheet of any grade from its product page, before you order.",
};

const POINTS = [DOCS_POINT, ...COMMON_POINTS.slice(1)];

const docsFaq = (what: string) => ({
  q: `Can I get a COA, TDS or MSDS for ${what} before ordering?`,
  a: `Yes. Open the grade's product page and use "Request COA / TDS / MSDS", or mention the documents in your enquiry. We send what the producer issues for that grade.`,
});

const ingredient = (l: Omit<Landing, "kind" | "parent" | "points"> & { points?: Landing["points"] }): Landing => ({
  kind: "ingredient",
  parent,
  points: POINTS,
  ...l,
});

export const INGREDIENTS: Landing[] = [
  ingredient({
    slug: "ingredients/xanthan-gum",
    name: "Xanthan Gum",
    eyebrow: "Ingredient · Xanthan gum (INS 415)",
    h1: "Xanthan gum supplier in India: mesh and transparent grades",
    lead: "Food-grade xanthan gum (INS 415) in 80 and 200 mesh and a transparent grade, for sauces, dressings, beverages, bakery and dairy.",
    title: "Xanthan Gum Supplier in India | 80, 200 Mesh & Transparent",
    description:
      "Buy food-grade xanthan gum (INS 415) in India: 80 and 200 mesh from China and a transparent grade from Austria. COA and TDS on request, quotation in 24 hours.",
    keywords:
      "xanthan gum supplier India, xanthan gum supplier Delhi, xanthan gum 200 mesh, xanthan gum 80 mesh, transparent xanthan gum, food grade xanthan gum, INS 415, xanthan gum wholesale, xanthan gum price India, Manvanta Essentials",
    overviewTitle: "Xanthan gum grades we supply",
    intro: [
      "Xanthan gum (INS 415) is a thickener and stabiliser that builds viscosity at low dosage and holds particles and oil droplets in suspension. We supply it in two grades: an 80 and 200 mesh grade from China, and a transparent grade from Austria for products where clarity matters.",
      "Mesh size changes how fast the powder disperses and hydrates, so tell us your process and we will suggest a grade. Our guide on reading gum specifications explains viscosity and mesh, and the dosage calculator converts a percentage into grams per batch.",
    ],
    sections: [
      pick("Xanthan gum grades", "80 and 200 mesh (China) and transparent (Austria), INS 415.", "gums", { groups: ["Xanthan Gum"] }),
      pick("Gums often compared with xanthan", "Guar gum and sodium CMC, when you are weighing cost, texture or a substitute.", "gums", { name: /Guar Gum|Sodium CMC/ }),
    ],
    industriesTitle: "Where xanthan gum is used",
    industries: [
      { name: "Sauces and condiments", text: "Viscosity and cling in ketchup, mayonnaise-style dressings and dips.", to: "/industries/sauces-condiments" },
      { name: "Beverages", text: "Suspension of pulp and particles in ready-to-drink and powdered drinks.", to: "/industries/beverages" },
      { name: "Bakery", text: "Batter body and moisture in cakes and gluten-free bakes.", to: "/industries/bakery" },
      { name: "Dairy", text: "Body and stability in dairy desserts and drinks.", to: "/industries/dairy" },
    ],
    faqs: [
      {
        q: "Which xanthan gum grades do you supply?",
        a: "Xanthan gum in 80 and 200 mesh, origin China, and a transparent xanthan gum, origin Austria. Both are INS 415.",
      },
      {
        q: "What is the difference between 80 mesh and 200 mesh xanthan gum?",
        a: "200 mesh is a finer powder that disperses and hydrates faster; 80 mesh is coarser and less prone to lumping when added to water. Our gum specifications guide explains mesh and viscosity.",
      },
      {
        q: "How much xanthan gum is allowed in food?",
        a: "Permitted foods and limits are set by the FSSAI Food Products Standards and Food Additives Regulations. Check the official text for your product category.",
      },
      docsFaq("xanthan gum"),
      ...COMMON_FAQS.slice(0, 2),
    ],
    reading: ["/guides/xanthan-gum-vs-guar-gum", "/guides/cmc-vs-xanthan-gum", "/guides/xanthan-gum-substitutes", "/guides/gum-specifications-viscosity-and-mesh"],
    sources: [FSSAI_REGS],
    related: ["ingredients/carrageenan", "ingredients/pectin", "ingredients/methylcellulose-and-hpmc"],
  }),

  ingredient({
    slug: "ingredients/carrageenan",
    name: "Carrageenan",
    eyebrow: "Ingredient · Carrageenan",
    h1: "Carrageenan supplier in India: grades by application",
    lead: "Fourteen carrageenan grades from the Philippines, each matched to an application: water jelly, ice cream, flavoured milk, cheese, sauces, candy and whipped cream.",
    title: "Carrageenan Supplier in India | 14 Grades by Application",
    description:
      "Carrageenan supplier in India: 14 application-specific grades from the Philippines for jelly, ice cream, chocolate milk, cheese, sauces and confectionery.",
    keywords:
      "carrageenan supplier India, carrageenan supplier Delhi, carrageenan for ice cream, carrageenan for chocolate milk, carrageenan for jelly, carrageenan for cheese, food grade carrageenan, carrageenan wholesale, carrageenan price India, Manvanta Essentials",
    overviewTitle: "Carrageenan chosen by application",
    intro: [
      "Carrageenan works differently in water and in milk, so we stock it as application grades rather than one generic powder. Each of our fourteen grades, all from the Philippines, is named for the product it was developed for: water jelly, jelly premix, dessert jelly, ice cream, chocolate and flavoured milk, sauces, cheese, chewy candy, marshmallow, cold glaze, cakes and smoothies, bars and whipped cream.",
      "Tell us your product and process and we will point you to the grade made for it, then send its technical data sheet so your team can trial it.",
    ],
    sections: [
      pick("Gelling grades", "Ricogel grades for water and dessert jelly, jelly premix, ice cream, candy, marshmallow, cakes and smoothies.", "gums", { groups: ["Carrageenan"], name: /Ricogel/ }),
      pick("Dairy, beverage and sauce grades", "Ricovis grades for chocolate and flavoured milk, cheese, sauces, glazes, bars and whipped cream.", "gums", { groups: ["Carrageenan"], name: /Ricovis/ }),
    ],
    industriesTitle: "Where our carrageenan grades are used",
    industries: [
      { name: "Ice cream", text: "Grades made for ice cream and whipped cream.", to: "/industries/ice-cream" },
      { name: "Dairy", text: "Chocolate and flavoured milk, cheese and cheese sauce.", to: "/industries/dairy" },
      { name: "Confectionery", text: "Water jelly, jelly premix, chewy candy and marshmallow.", to: "/industries/confectionery" },
      { name: "Sauces and condiments", text: "Condiments and sauces.", to: "/industries/sauces-condiments" },
    ],
    faqs: [
      {
        q: "How many carrageenan grades do you supply?",
        a: "Fourteen, all from the Philippines, each developed for a specific application such as water jelly, ice cream, chocolate milk, cheese, sauces, chewy candy, marshmallow or whipped cream.",
      },
      {
        q: "Which carrageenan should I use for chocolate milk?",
        a: "We list Ricovis 8506 / 85204 for chocolate milk and Ricovis 86116A / 8834 for flavoured milk. Share your recipe and process and we will confirm the grade and send its data sheet.",
      },
      {
        q: "What is the difference between kappa, iota and lambda carrageenan?",
        a: "They differ in how they gel and in which systems they work best. Our guide on kappa, iota and lambda carrageenan explains the differences.",
      },
      docsFaq("a carrageenan grade"),
      ...COMMON_FAQS.slice(0, 2),
    ],
    reading: ["/guides/carrageenan-kappa-iota-lambda", "/guides/gelatin-substitutes", "/guides/ice-cream-stabilisers-and-emulsifiers", "/tools/stabiliser-selector"],
    sources: [FSSAI_REGS],
    related: ["ingredients/pectin", "ingredients/xanthan-gum", "ingredients/milk-powder"],
  }),

  ingredient({
    slug: "ingredients/pectin",
    name: "Pectin",
    eyebrow: "Ingredient · Pectin (INS 440)",
    h1: "Pectin supplier in India: high and low methoxyl grades",
    lead: "Seven pectin grades (INS 440) from China: high methoxyl for jams, jellies, juices and lassi, low methoxyl for crushes, low-sugar fillings and cake glazing.",
    title: "Pectin Supplier in India | High & Low Methoxyl Grades",
    description:
      "Pectin supplier in India: 7 high and low methoxyl grades (INS 440) from China for jam, fruit jelly, juice, lassi, crushes and cake glazing. Quotation in 24 hours.",
    keywords:
      "pectin supplier India, pectin supplier Delhi, high methoxyl pectin, low methoxyl pectin, pectin for jam, pectin for jelly, pectin for lassi, buffered pectin, INS 440, pectin price India, Manvanta Essentials",
    overviewTitle: "Pectin grades we supply",
    intro: [
      "Pectin (INS 440) sets fruit products and stabilises acidified milk drinks. High methoxyl (HM) pectin needs high sugar and acid to set, so it suits jams and fruit jellies; low methoxyl (LM) pectin sets with calcium, so it suits crushes, low-sugar fillings and glazes.",
      "We supply seven grades from China: HM 103 for jams, HM 105 for fruit jelly, HM 121 & 123 for juices, buffered HM 151B for jelly, HM 182 for lassi and buttermilk, LM 310 for crushes and low-sugar products, and LM 200 / 230 for cake glazing and crushes.",
    ],
    sections: [
      pick("High methoxyl pectin", "For jams, fruit jelly, juices and lassi or buttermilk.", "gums", { groups: ["Pectin"], name: /High Methoxyl/ }),
      pick("Low methoxyl pectin", "For crushes, low-sugar products and cake glazing.", "gums", { groups: ["Pectin"], name: /Low Methoxyl/ }),
    ],
    industriesTitle: "Where our pectin grades are used",
    industries: [
      { name: "Fruit processing", text: "Jams, fruit jelly, crushes and juices.", to: "/industries/fruit-processing" },
      { name: "Dairy", text: "Lassi and buttermilk stabilisation.", to: "/industries/dairy" },
      { name: "Bakery", text: "Cake glazing and fruit fillings.", to: "/industries/bakery" },
      { name: "Confectionery", text: "Fruit jelly and jelly confectionery.", to: "/industries/confectionery" },
    ],
    faqs: [
      {
        q: "Should I use high or low methoxyl pectin?",
        a: "High methoxyl pectin sets with high sugar and acid, as in jam and fruit jelly. Low methoxyl pectin sets with calcium and suits low-sugar products, crushes and glazes. Our high vs low methoxyl pectin guide compares them.",
      },
      {
        q: "Which pectin do you supply for lassi?",
        a: "High Methoxyl 182, listed for lassi and buttermilk.",
      },
      docsFaq("pectin"),
      ...COMMON_FAQS.slice(0, 2),
    ],
    reading: ["/guides/high-vs-low-methoxyl-pectin", "/guides/gelatin-substitutes", "/applications/preserving-pickles-and-squash", "/tools/brix-dilution-calculator"],
    sources: [FSSAI_REGS],
    related: ["ingredients/carrageenan", "ingredients/sugar", "ingredients/food-preservatives"],
  }),

  ingredient({
    slug: "ingredients/whey-protein",
    name: "Whey Protein",
    eyebrow: "Ingredient · Whey protein",
    h1: "Whey protein supplier in India: WPC, WPI and WPH",
    lead: "Whey protein concentrate from 34% to 80%, isolate, hydrolysate and sweet whey powder from the USA, Argentina, Spain and Germany, for nutrition, beverages, bakery and dairy.",
    title: "Whey Protein Supplier in India | WPC 35, WPC 80, WPI, WPH",
    description:
      "Bulk whey protein for manufacturers in India: WPC 34/35 and 80, WPI 90 instant and native, WPH and sweet whey powder, with origin shown for every grade.",
    keywords:
      "whey protein supplier India, whey protein bulk supplier, WPC 80 supplier, WPI 90 supplier, WPC 35 supplier, whey protein hydrolysate supplier, sweet whey powder supplier, whey protein wholesale Delhi, whey protein for manufacturers, Manvanta Essentials",
    overviewTitle: "Whey protein grades we supply",
    intro: [
      "Whey protein comes in grades by protein level and processing: concentrates (WPC) from about 34% to 80% protein, isolates (WPI) at 90%, and hydrolysates (WPH), which are partly broken down. Sweet whey powder is the lower-protein, higher-lactose option for bakery, confectionery and savoury mixes.",
      "We supply WPC 34 / 35% (Argentina, USA), WPC 80% regular and instant (USA), WPCF 80% (USA), WPI 90% instant (USA) and native (Spain), WPH (USA), German WPC 80 and WPI grades for gelling and bakery, and sweet whey powder (Germany).",
    ],
    sections: [
      pick("Whey protein concentrate (WPC)", "WPC 34 / 35% and WPC 80% grades, including high-gelling and bakery grades.", "dairy-ingredients", {
        name: /WPC|Whey Protein Concentrate/,
      }),
      pick("Whey protein isolate and hydrolysate", "WPI 90% instant and native, WPI for bars, and WPH.", "dairy-ingredients", { name: /WPI|Hydrolysate|Isolate 90/ }),
      pick("Sweet whey powder", "For bakery, confectionery, dairy, savoury mixes and spreads.", "dairy-ingredients", { name: /Sweet Whey/ }),
    ],
    industriesTitle: "Where our whey proteins are used",
    industries: [
      { name: "Nutrition and supplements", text: "Protein powders, bars and fortified foods.", to: "/industries/nutrition" },
      { name: "Beverages", text: "Protein drinks and ready-to-drink shakes.", to: "/industries/beverages" },
      { name: "Bakery", text: "Protein-enriched breads, cookies and bars.", to: "/industries/bakery" },
      { name: "Dairy", text: "Yoghurt, dairy drinks and desserts.", to: "/industries/dairy" },
    ],
    faqs: [
      {
        q: "What is the difference between WPC 80 and WPI 90?",
        a: "WPI has a higher protein content and less fat and lactose than WPC 80. Our WPC 80 vs WPI 90 guide compares them for different products.",
      },
      {
        q: "Do you supply instant whey protein?",
        a: "Yes: WPC 80% is available in regular and instant forms, and WPI 90% in an instant grade (USA) and a native grade (Spain).",
      },
      {
        q: "Where does your whey protein come from?",
        a: "Each grade shows its origin: the USA, Argentina, Spain and Germany, depending on the grade.",
      },
      docsFaq("whey protein"),
      ...COMMON_FAQS.slice(0, 2),
    ],
    reading: ["/guides/wpc-80-vs-wpi-90", "/guides/wpc-35-vs-wpc-80", "/applications/protein-fortification-of-drinks", "/guides/storing-food-powders-and-shelf-life"],
    sources: [FSSAI_REGS],
    related: ["ingredients/casein-and-caseinates", "ingredients/milk-powder", "ingredients/soy-protein"],
  }),

  ingredient({
    slug: "ingredients/milk-powder",
    name: "Milk Powder",
    eyebrow: "Ingredient · Milk powder",
    h1: "Milk powder supplier in India: SMP, WMP and dairy whitener",
    lead: "Skimmed and whole milk powder, dairy whitener and fat-filled milk powder, plus condensed milk and mawa compound, for bakery, sweets, beverages and dairy.",
    title: "Milk Powder Supplier in India | SMP, WMP & Dairy Whitener",
    description:
      "Milk powder for manufacturers across India: skimmed milk powder (SMP), whole milk powder (WMP), dairy whitener, fat-filled milk powder, condensed milk and mawa.",
    keywords:
      "milk powder supplier India, milk powder supplier Delhi, SMP supplier, skimmed milk powder bulk, whole milk powder supplier, dairy whitener supplier, fat filled milk powder, condensed milk supplier, mawa compound, milk powder wholesale, Manvanta Essentials",
    overviewTitle: "Milk powders and milk solids we supply",
    intro: [
      "Milk powders differ mainly in fat and in what has been added. Skimmed milk powder (SMP) has most of the fat removed; whole milk powder (WMP) keeps it; dairy whitener is made for tea and coffee; and fat-filled milk powder, listed for tea and coffee premixes, replaces milk fat with another fat.",
      "Alongside the powders we supply condensed milk and a milk and mawa compound for sweets and bakery. Our SMP vs WMP vs dairy whitener guide helps you choose, and the storage guide covers shelf life once a bag is opened.",
    ],
    sections: [
      pick("Milk powders", "SMP, WMP, dairy whitener and fat-filled milk powder.", "dairy-ingredients", { groups: ["Milk Powders"], not: /Condensed|Mawa/ }),
      pick("Condensed milk and milk solids", "Condensed milk and a milk and mawa compound for sweets and bakery.", "dairy-ingredients", { groups: ["Milk Powders"], name: /Condensed|Mawa/ }),
    ],
    industriesTitle: "Where our milk powders are used",
    industries: [
      { name: "Indian sweets", text: "Milk solids for mithai and mawa-based sweets.", to: "/industries/indian-sweets" },
      { name: "Bakery", text: "Milk powders and condensed milk for breads, cakes and biscuits.", to: "/industries/bakery" },
      { name: "Beverages", text: "Dairy whitener and fat-filled powder for tea and coffee premixes.", to: "/industries/beverages" },
      { name: "Confectionery", text: "Milk solids for toffees and chocolate.", to: "/industries/confectionery" },
    ],
    faqs: [
      {
        q: "What is the difference between SMP, WMP and dairy whitener?",
        a: "SMP has most of the milk fat removed, WMP keeps the milk fat, and dairy whitener is made for whitening tea and coffee. Our SMP vs WMP vs dairy whitener guide compares them.",
      },
      {
        q: "Do you supply skimmed milk powder in bulk?",
        a: "Yes. SMP is supplied in bulk and regular lots across India; tell us the quantity you need and we will quote.",
      },
      docsFaq("milk powder"),
      ...COMMON_FAQS.slice(0, 2),
    ],
    reading: [
      "/guides/smp-vs-wmp-vs-dairy-whitener",
      "/guides/skimmed-milk-powder-uses",
      "/guides/smp-low-heat-medium-heat-high-heat",
      "/guides/how-to-reconstitute-skimmed-milk-powder",
      "/guides/how-to-check-smp-quality",
      "/guides/storing-food-powders-and-shelf-life",
      "/applications/sugar-reduction-in-mithai",
    ],
    sources: [FSSAI_REGS],
    related: ["ingredients/whey-protein", "ingredients/casein-and-caseinates", "ingredients/sugar"],
  }),

  ingredient({
    slug: "ingredients/casein-and-caseinates",
    name: "Casein & Caseinates",
    eyebrow: "Ingredient · Casein and milk proteins",
    h1: "Casein and caseinate supplier in India",
    lead: "Acid and rennet casein, sodium and calcium caseinate, milk protein concentrate and milk protein isolate for cheese, nutrition, beverages and bakery.",
    title: "Casein & Caseinate Supplier India | Acid, Rennet, Sodium, MPC",
    description:
      "Casein and milk proteins for manufacturers in India: acid casein, rennet casein, sodium and calcium caseinate, milk protein concentrate MP85 and MPI.",
    keywords:
      "casein supplier India, acid casein supplier, rennet casein supplier, sodium caseinate supplier, calcium caseinate supplier, milk protein concentrate supplier, MPC 85, milk protein isolate supplier, caseinate wholesale Delhi, Manvanta Essentials",
    overviewTitle: "Casein and milk protein grades",
    intro: [
      "Casein is the main protein in milk. Acid and rennet casein are the insoluble forms used in processed and analogue cheese; sodium and calcium caseinates are soluble forms used for emulsifying, whitening and protein in beverages, bakery and dairy; milk protein concentrate and isolate carry both casein and whey proteins.",
      "We supply acid casein (Argentina), rennet casein for processed and analogue cheese, sodium caseinate (Germany), calcium caseinate, milk protein concentrate MP85 listed as UHT stable (Spain) and milk protein isolate.",
    ],
    sections: [
      pick("Casein", "Acid casein and rennet casein.", "dairy-ingredients", { name: /^\s*(Acid|Rennet) Casein/ }),
      pick("Caseinates", "Sodium and calcium caseinate.", "dairy-ingredients", { name: /Caseinate/ }),
      pick("Milk protein concentrate and isolate", "MPC MP85 and milk protein isolate.", "dairy-ingredients", { name: /Milk Protein (Concentrate|Isolate)/ }),
    ],
    industriesTitle: "Where our milk proteins are used",
    industries: [
      { name: "Dairy and cheese", text: "Processed and analogue cheese, dairy drinks and desserts.", to: "/industries/dairy" },
      { name: "Nutrition", text: "Protein blends and fortified foods.", to: "/industries/nutrition" },
      { name: "Beverages", text: "Protein and dairy beverages.", to: "/industries/beverages" },
      { name: "Bakery", text: "Protein and emulsifying in bakery.", to: "/industries/bakery" },
    ],
    faqs: [
      {
        q: "What is the difference between casein and caseinate?",
        a: "Casein (acid or rennet) does not dissolve in water; caseinates are casein neutralised with sodium or calcium so they dissolve and emulsify. Cheese makers use rennet or acid casein, while beverages and nutrition products usually use caseinates.",
      },
      {
        q: "Which casein do you supply for analogue cheese?",
        a: "Rennet casein is listed for processed and analogue cheese. Acid casein (Argentina) is also available.",
      },
      docsFaq("casein or caseinate"),
      ...COMMON_FAQS.slice(0, 2),
    ],
    reading: ["/guides/wpc-80-vs-wpi-90", "/applications/protein-fortification-of-drinks", "/guides/storing-food-powders-and-shelf-life"],
    sources: [FSSAI_REGS],
    related: ["ingredients/whey-protein", "ingredients/milk-powder", "ingredients/soy-protein"],
  }),

  ingredient({
    slug: "ingredients/soy-protein",
    name: "Soy Protein",
    eyebrow: "Ingredient · Soy protein",
    h1: "Soy protein supplier in India: isolate, concentrate, TVP and soy flour",
    lead: "Isolated soy protein, soy protein concentrate, textured soy (TVP and nuggets), full-fat and defatted soy flours and soy fibre for meat alternatives, bakery and nutrition.",
    title: "Soy Protein Supplier India | Isolate, Concentrate, TVP, Soy Flour",
    description:
      "Soy protein for manufacturers in India: isolated soy protein, soy protein concentrate 65-70%, TVP and nuggets, enzyme-active and defatted soy flour, and soy fibre.",
    keywords:
      "soy protein supplier India, isolated soy protein supplier, soy protein isolate bulk, soy protein concentrate supplier, TVP supplier, textured soy protein, soya nuggets bulk, soy flour supplier, defatted soy flour, enzyme active soy flour, Manvanta Essentials",
    overviewTitle: "Soy protein grades we supply",
    intro: [
      "Soy protein comes in several forms. Isolated soy protein is the most refined; soy protein concentrate (65-70% protein) sits between isolate and flour; textured soy protein (TVP and nuggets) gives a meat-like bite; and soy flours are used in bakery, with enzyme-active full-fat flour used for whiter bread crumb.",
      "We supply isolated soy protein (China, India), soy protein concentrate 65-70% (India), textured soy protein (India), full-fat enzyme-active soy flour and defatted soy flour, toasted and untoasted (India), and soy fibre.",
    ],
    sections: [
      pick("Soy protein isolate, concentrate and TVP", "For meat alternatives, savoury products, beverages and nutrition.", "plant-proteins", { name: /Soy Protein/ }),
      pick("Soy flour", "Enzyme-active full-fat and defatted soy flours, toasted and untoasted.", "plant-proteins", { groups: ["Soy Flour"] }),
      pick("Soy fibre", "Dietary fibre for bakery and savoury products.", "bakery-ingredients", { name: /Soy Fibre/ }),
    ],
    industriesTitle: "Where our soy proteins are used",
    industries: [
      { name: "Plant-based foods", text: "Meat alternatives and dairy-free products.", to: "/industries/plant-based" },
      { name: "Meat and poultry", text: "Binding and protein in processed meat.", to: "/industries/meat-poultry" },
      { name: "Bakery", text: "Soy flour in bread and biscuits.", to: "/industries/bakery" },
      { name: "Nutrition", text: "Protein blends and fortified foods.", to: "/industries/nutrition" },
    ],
    faqs: [
      {
        q: "What is the difference between soy protein isolate and concentrate?",
        a: "Isolate is more refined and higher in protein; concentrate (our grade is 65-70% protein) keeps more of the soybean's carbohydrate and fibre and costs less.",
      },
      {
        q: "Do you supply TVP and soya nuggets in bulk?",
        a: "Yes. Textured soy protein (TVP and nuggets), origin India, is supplied in bulk and regular lots.",
      },
      docsFaq("soy protein"),
      ...COMMON_FAQS.slice(0, 2),
    ],
    reading: ["/applications/plant-protein-meat-alternatives", "/applications/protein-fortification-of-drinks", "/guides/bakery-raw-materials-list"],
    sources: [FSSAI_REGS],
    related: ["ingredients/whey-protein", "ingredients/methylcellulose-and-hpmc", "ingredients/casein-and-caseinates"],
  }),

  ingredient({
    slug: "ingredients/methylcellulose-and-hpmc",
    name: "Methylcellulose & HPMC",
    eyebrow: "Ingredient · Cellulose ethers (INS 461, 464)",
    h1: "Methylcellulose and HPMC supplier in India",
    lead: "Food-grade methylcellulose (INS 461) and HPMC (INS 464) grades for non-dairy cream, ice cream, cheese, crushes, cakes, truffles and meat binding.",
    title: "Methylcellulose & HPMC Supplier India | Food Grade INS 461, 464",
    description:
      "Food-grade methylcellulose (A4C, A4M, A40M, MX) and HPMC (F50, K4M) in India for non-dairy cream, ice cream, cheese, cakes, truffles and plant-based meat binding.",
    keywords:
      "methylcellulose supplier India, HPMC supplier India, food grade HPMC, food grade methylcellulose, methylcellulose for plant based meat, HPMC for non dairy cream, INS 461, INS 464, cellulose ether supplier, Manvanta Essentials",
    overviewTitle: "Methylcellulose and HPMC grades",
    intro: [
      "Methylcellulose (INS 461) and hydroxypropyl methylcellulose, HPMC (INS 464), are cellulose ethers that thicken cold and firm up when heated. That makes them useful for whipped toppings and non-dairy cream, for holding plant-based patties together during cooking, and for structure in cakes and gluten-free bakes.",
      "We supply methylcellulose A4C (non-dairy cream), A4M (ice cream, cheese and whipping cream), A40M (crushes, non-dairy cream and beverages) and MX (meat binding), and HPMC F50 (non-dairy cream, cakes and truffles) and K4M (non-dairy cream and truffles).",
    ],
    sections: [
      pick("Methylcellulose (INS 461)", "A4C, A4M, A40M and MX grades.", "gums", { groups: ["Cellulose Ethers"], name: /Methylcellulose/ }),
      pick("HPMC (INS 464)", "F50 and K4M grades.", "gums", { groups: ["Cellulose Ethers"], name: /HPMC/ }),
    ],
    industriesTitle: "Where our cellulose ethers are used",
    industries: [
      { name: "Plant-based foods", text: "Binding plant-based patties and nuggets.", to: "/industries/plant-based" },
      { name: "Dairy and non-dairy cream", text: "Non-dairy cream, whipping cream and cheese.", to: "/industries/dairy" },
      { name: "Ice cream", text: "Body and melt resistance.", to: "/industries/ice-cream" },
      { name: "Bakery and chocolate", text: "Cakes and truffles.", to: "/industries/bakery" },
    ],
    faqs: [
      {
        q: "Which grade is used to bind plant-based meat?",
        a: "Methylcellulose MX is listed for meat binding. Share your recipe and we will send its data sheet.",
      },
      {
        q: "What is the difference between methylcellulose and HPMC?",
        a: "Both are cellulose ethers that thicken and gel on heating; HPMC carries hydroxypropyl groups that change its gelling temperature and texture. Pick by application: our grades are listed against non-dairy cream, ice cream, cakes, truffles and meat binding.",
      },
      docsFaq("methylcellulose or HPMC"),
      ...COMMON_FAQS.slice(0, 2),
    ],
    reading: ["/applications/plant-protein-meat-alternatives", "/applications/egg-replacement-in-bakery", "/applications/gluten-free-baking", "/guides/gum-specifications-viscosity-and-mesh"],
    sources: [FSSAI_REGS],
    related: ["ingredients/xanthan-gum", "ingredients/soy-protein", "ingredients/modified-starch"],
  }),

  ingredient({
    slug: "ingredients/modified-starch",
    name: "Modified Starch",
    eyebrow: "Ingredient · Modified and speciality starch",
    h1: "Modified starch supplier in India: cold-swelling, stabilised and coating grades",
    lead: "Cold water swelling, thin boiling, coating and stabilised starches from the USA, with speciality wheat starch systems from Germany, for sauces, dairy, bakery and snacks.",
    title: "Modified Starch Supplier in India | Food Grade Speciality Starch",
    description:
      "Modified food starch in India: cold water swelling, thin boiling, coating and stabilised grades from the USA, plus speciality wheat starch systems from Germany.",
    keywords:
      "modified starch supplier India, modified food starch supplier, cold water swelling starch, thin boiling starch, stabilized starch supplier, coating starch, speciality starch supplier, food starch Delhi, Manvanta Essentials",
    overviewTitle: "Modified and speciality starches",
    intro: [
      "Native starch thickens when cooked but can break down under heat, acid, shear or freezing. Modified starches are treated to behave more predictably: cold water swelling starch thickens without cooking, thin boiling starch gives gels and gums with low hot viscosity, coating starch forms films, and stabilised starch holds texture through processing and storage.",
      "We supply Inscosity (cold water swelling), Pure Set (thin boiling), Pure Cote (coating and film-forming) and Pure Gel (stabilised) grades from the USA, together with speciality wheat starch systems from Germany for baked goods, sauces and dressings.",
    ],
    sections: [
      pick("Modified starch", "Cold water swelling, thin boiling, coating and stabilised starch (USA).", "starch", { groups: ["Modified Starch"] }),
      pick("Speciality wheat starch systems", "For dry baked goods, fillings, sauces, dressings and cakes (Germany).", "starch", { groups: ["Wheat"] }),
      pick("Speciality and resistant starch", "Unmodified speciality starch and resistant starch (USA).", "starch", { groups: ["Unmodified", "Resistant Starch"] }),
    ],
    industriesTitle: "Where our starches are used",
    industries: [
      { name: "Sauces and condiments", text: "Viscosity and stability in sauces and dressings.", to: "/industries/sauces-condiments" },
      { name: "Dairy", text: "Texture in yoghurt, desserts and dairy drinks.", to: "/industries/dairy" },
      { name: "Bakery", text: "Fillings, cakes and muffins.", to: "/industries/bakery" },
      { name: "Ready-to-eat foods", text: "Texture that holds through retort and storage.", to: "/industries/ready-to-eat" },
    ],
    faqs: [
      {
        q: "What is the difference between native and modified starch?",
        a: "Native starch is used as extracted; modified starch is treated so it tolerates heat, acid, shear or freezing, or thickens without cooking. Our native vs modified starch guide explains when each makes sense.",
      },
      {
        q: "Do you supply cold water swelling starch?",
        a: "Yes: Inscosity B656 / B658 / B672, origin USA.",
      },
      {
        q: "How is modified starch labelled?",
        a: "Labelling and permitted uses are set by FSSAI. Check the official regulations for your product category.",
      },
      docsFaq("modified starch"),
      ...COMMON_FAQS.slice(0, 2),
    ],
    reading: ["/guides/native-vs-modified-starch", "/guides/sauce-and-ketchup-ingredients", "/applications/moisture-retention-in-cakes"],
    sources: [FSSAI_REGS],
    related: ["ingredients/xanthan-gum", "ingredients/methylcellulose-and-hpmc", "ingredients/sugar"],
  }),

  ingredient({
    slug: "ingredients/food-preservatives",
    name: "Food Preservatives",
    eyebrow: "Ingredient · Food preservatives",
    h1: "Food preservatives supplier in India: sodium benzoate, sorbates and propionates",
    lead: "Sodium benzoate, potassium sorbate, sorbic acid, calcium and sodium propionate, sodium metabisulphite and TBHQ / BHA antioxidants for beverages, bakery, pickles and snacks.",
    title: "Food Preservatives Supplier India | Sodium Benzoate & Sorbate",
    description:
      "Food-grade preservatives in India: sodium benzoate (INS 211), potassium sorbate (202), sorbic acid (200), calcium propionate (282), SMBS (223) and TBHQ / BHA.",
    keywords:
      "food preservatives supplier India, sodium benzoate supplier India, sodium benzoate supplier Delhi, potassium sorbate supplier, sorbic acid supplier, calcium propionate supplier, sodium propionate supplier, sodium metabisulphite supplier, TBHQ supplier, preservative for pickles, preservative for bread, Manvanta Essentials",
    overviewTitle: "Preservatives and antioxidants we supply",
    intro: [
      "Different preservatives suit different foods. Sodium benzoate (INS 211) works in acidic products such as soft drinks, squash, sauces and pickles; potassium sorbate (INS 202) and sorbic acid (INS 200) act against moulds and yeasts in bakery, dairy and spreads; calcium (INS 282) and sodium propionate (INS 281) are the usual choice against mould in bread; and sodium metabisulphite (INS 223) is used in bakery and beverages.",
      "For fats and fried snacks, TBHQ and BHA (INS 319 / 320) slow rancidity. Which preservative is allowed in which food, and how much, is set by FSSAI: check the official regulations before you finalise a recipe.",
    ],
    sections: [
      pick("Preservatives", "Sodium benzoate, potassium sorbate, sorbic acid, propionates and SMBS.", "acids-preservatives", { groups: ["Preservatives"] }),
      pick("Antioxidants", "TBHQ / BHA for fats, oils and fried snacks.", "acids-preservatives", { groups: ["Antioxidants"] }),
    ],
    industriesTitle: "Where our preservatives are used",
    industries: [
      { name: "Beverages", text: "Sodium benzoate and potassium sorbate in soft drinks and squash.", to: "/industries/beverages" },
      { name: "Bakery", text: "Calcium and sodium propionate and sorbates in bread and cakes.", to: "/industries/bakery" },
      { name: "Sauces, pickles and condiments", text: "Sodium benzoate in sauces and pickles.", to: "/industries/sauces-condiments" },
      { name: "Snacks and namkeen", text: "TBHQ / BHA against rancidity.", to: "/industries/snacks-namkeen" },
    ],
    faqs: [
      {
        q: "Do you supply sodium benzoate?",
        a: "Yes. Sodium benzoate (INS 211) is supplied in bulk and regular lots across India; its product page has its applications and a document request button.",
      },
      {
        q: "Sodium benzoate or potassium sorbate: which should I use?",
        a: "Sodium benzoate works best in acidic products; potassium sorbate covers a wider pH range against moulds and yeasts. Our sodium benzoate vs potassium sorbate guide compares them.",
      },
      {
        q: "How much preservative is allowed?",
        a: "Limits depend on the food category and are set by the FSSAI Food Products Standards and Food Additives Regulations. Use the official text, then our dosage calculator to convert the limit into grams per batch.",
      },
      docsFaq("a preservative"),
      ...COMMON_FAQS.slice(0, 2),
    ],
    reading: [
      "/guides/sodium-benzoate-vs-potassium-sorbate",
      "/guides/food-preservatives-list-ins-numbers",
      "/guides/calcium-propionate-vs-sodium-benzoate-in-bread",
      "/applications/preserving-pickles-and-squash",
      "/tools/dosage-calculator",
    ],
    sources: [FSSAI_REGS],
    related: ["ingredients/food-phosphates", "ingredients/pectin", "ingredients/sugar"],
  }),

  ingredient({
    slug: "ingredients/food-phosphates",
    name: "Food Phosphates",
    eyebrow: "Ingredient · Food phosphates",
    h1: "Food phosphates supplier in India: STPP, TCP, DCP, SAPP and MCP",
    lead: "Food-grade sodium tripolyphosphate, tricalcium and dicalcium phosphate, and the leavening phosphates SAPP, MCP and SALP for meat, bakery, beverages and pharma.",
    title: "Food Phosphates Supplier India | STPP, TCP, DCP, SAPP, MCP",
    description:
      "Food-grade phosphates in India: STPP (INS 451i), TCP (341iii), DCP (341ii), SAPP 28 / 40 (450i), MCP (341i) and SALP (541) for meat, bakery and beverages.",
    keywords:
      "food phosphates supplier India, STPP supplier India, sodium tripolyphosphate food grade, tricalcium phosphate supplier, dicalcium phosphate supplier, SAPP supplier, SAPP 28, SAPP 40, monocalcium phosphate supplier, SALP supplier, Manvanta Essentials",
    overviewTitle: "Food phosphates we supply",
    intro: [
      "Phosphates do different jobs depending on type. Sodium tripolyphosphate (STPP, INS 451(i)) helps meat and seafood hold water; tricalcium phosphate (TCP, INS 341(iii)) is an anti-caking agent and calcium source; dicalcium phosphate (DCP, INS 341(ii)) is used in bakery and pharma.",
      "In baking, acid phosphates react with sodium bicarbonate to release gas: SAPP 28 and SAPP 40 (INS 450(i)) at different speeds, monocalcium phosphate (MCP, INS 341(i)) quickly in the mix, and sodium aluminium phosphate (SALP, INS 541) mainly in the oven.",
    ],
    sections: [
      pick("STPP, TCP and DCP", "Sodium tripolyphosphate, tricalcium and dicalcium phosphate.", "food-additives", { groups: ["Phosphates & Minerals"], name: /Tripolyphosphate|Tricalcium|Dicalcium/ }),
      pick("Leavening phosphates", "SAPP 28 / 40, MCP and SALP for baking powder and bakery.", "bakery-ingredients", { groups: ["Leavening"], name: /SAPP|Phosphate|SALP/ }),
    ],
    industriesTitle: "Where our phosphates are used",
    industries: [
      { name: "Meat and poultry", text: "STPP for water retention.", to: "/industries/meat-poultry" },
      { name: "Bakery", text: "SAPP, MCP and SALP in baking powder and batters.", to: "/industries/bakery" },
      { name: "Beverages and dairy", text: "TCP as an anti-caking agent and calcium source.", to: "/industries/beverages" },
      { name: "Pharma", text: "DCP in tablets and supplements.", to: "/industries/pharma" },
    ],
    faqs: [
      {
        q: "What is the difference between STPP, TCP and DCP?",
        a: "STPP is a sodium phosphate used mainly for water retention in meat and seafood; TCP and DCP are calcium phosphates used as anti-caking agents, calcium sources and in bakery and pharma. Our STPP vs TCP vs DCP guide compares them.",
      },
      {
        q: "What is the difference between SAPP 28 and SAPP 40?",
        a: "The number refers to how fast the acid reacts with baking soda, measured as the rate of gas release; SAPP 28 is slower than SAPP 40. Choose by when your batter or dough needs the gas.",
      },
      {
        q: "Are phosphate limits regulated?",
        a: "Yes. FSSAI sets which phosphates may be used in which foods and at what level. Check the official regulations for your product.",
      },
      docsFaq("a phosphate"),
      ...COMMON_FAQS.slice(0, 2),
    ],
    reading: ["/guides/stpp-vs-tcp-vs-dcp", "/guides/baking-soda-vs-baking-powder", "/guides/hsn-codes-for-food-ingredients", "/tools/ins-number-lookup"],
    sources: [FSSAI_REGS],
    related: ["ingredients/food-preservatives", "ingredients/modified-starch", "ingredients/soy-protein"],
  }),

  ingredient({
    slug: "ingredients/sugar",
    name: "Sugar Grades",
    eyebrow: "Ingredient · Sugar for food and pharma",
    h1: "Sugar supplier for food and pharma: icing, castor and IP / BP / USP grades",
    lead: "Sucrose, special particle size, castor, icing and pulverised sugar from India, with IP / BP / USP grades for pharma, plus brown and demerara sugar, cubes and sachets.",
    title: "Sugar Supplier India | Icing, Castor & IP / BP / USP Sugar",
    description:
      "Sugar grades for manufacturers in India: sucrose, special particle size, castor, icing and pulverised sugar, with IP / BP / USP grades for pharma, and brown sugar.",
    keywords:
      "sugar supplier for manufacturers India, icing sugar supplier, castor sugar supplier, pulverised sugar supplier, IP grade sugar, USP grade sucrose, BP grade sugar, pharma grade sugar supplier, brown sugar supplier, demerara sugar, sugar cubes supplier, Manvanta Essentials",
    overviewTitle: "Sugar grades we supply",
    intro: [
      "Particle size decides how sugar behaves in a recipe. Castor sugar dissolves quickly in cakes and meringues, icing sugar is used for frostings and creams, pulverised sugar for biscuits and dry mixes, and a special particle size sucrose for confectionery and pharma.",
      "Sucrose, castor, icing and pulverised sugar are available in IP / BP / USP grades for pharma and nutraceutical use; our IP vs BP vs USP guide explains the difference. We also supply brown and demerara sugar, and white and brown sugar cubes and sachets.",
    ],
    sections: [
      pick("White sugar grades", "Sucrose, special particle size, castor, icing and pulverised sugar (India).", "sweeteners", { groups: ["Sugar"], name: /Sucrose|Castor|Icing|Pulverized/ }),
      pick("Brown sugar, cubes and sachets", "Brown and demerara sugar, white and brown cubes and sachets.", "sweeteners", { groups: ["Sugar"], name: /Brown|Cubes/ }),
      pick("Syrups and glucose", "Liquid glucose, invert sugar syrup, malt extract, caramel and glucose powder.", "sweeteners", { name: /Glucose|Invert|Malt Extract|Burnt Sugar/ }),
    ],
    industriesTitle: "Where our sugar grades are used",
    industries: [
      { name: "Bakery", text: "Castor and icing sugar for cakes, creams and biscuits.", to: "/industries/bakery" },
      { name: "Confectionery", text: "Special particle size and icing sugar.", to: "/industries/confectionery" },
      { name: "Pharma", text: "IP / BP / USP sucrose for syrups and tablets.", to: "/industries/pharma" },
      { name: "Beverages", text: "Sugar, cubes and sachets.", to: "/industries/beverages" },
    ],
    faqs: [
      {
        q: "Do you supply IP, BP or USP grade sugar?",
        a: "Yes. Sucrose, castor sugar, icing sugar and pulverised sugar are listed in IP / BP / USP grades. Our IP vs BP vs USP guide explains what each pharmacopoeia means.",
      },
      {
        q: "What is the difference between castor sugar and icing sugar?",
        a: "Castor sugar is fine granulated sugar that dissolves quickly; icing sugar is milled to a powder for frostings, creams and dusting.",
      },
      docsFaq("a sugar grade"),
      ...COMMON_FAQS.slice(0, 2),
    ],
    reading: ["/guides/ip-vs-bp-vs-usp-grade", "/guides/sugar-substitution-and-sweetness-equivalence", "/tools/brix-dilution-calculator", "/applications/sugar-reduction-in-mithai"],
    sources: [FSSAI_REGS],
    related: ["ingredients/milk-powder", "ingredients/pectin", "ingredients/modified-starch"],
  }),
  // ---- Visibility sprint (December 2026): named supplier searches. Each page groups the hero grade
  // with the grades buyers compare it against, so it never repeats the single product page. ----
  ingredient({
    slug: "ingredients/guar-gum",
    name: "Guar Gum",
    eyebrow: "Ingredient · Guar gum (INS 412)",
    h1: "Guar gum supplier in India, with the gums it is compared against",
    lead: "Food-grade guar gum (INS 412) for ice cream, bakery, noodles, sauces and beverages, alongside locust bean gum, gum acacia and agar when you need a different texture.",
    title: "Guar Gum Supplier in India | Food Grade INS 412",
    description:
      "Food-grade guar gum (INS 412) supplier in India for ice cream, bakery, noodles and sauces, plus locust bean gum, gum acacia and agar. COA and TDS on request.",
    keywords:
      "guar gum supplier India, guar gum supplier Delhi, food grade guar gum, guar gum powder, INS 412, guar gum for ice cream, guar gum for noodles, guar gum wholesale, guar gum price India, locust bean gum supplier, Manvanta Essentials",
    overviewTitle: "Guar gum and related gums we supply",
    intro: [
      "Guar gum (INS 412) is a galactomannan from the seed of the guar plant, a crop India grows more of than any other country. It thickens quickly in hot and cold water and binds water strongly at a low cost in use, which is why it turns up in ice cream, bakery, noodles, sauces, soups and beverages.",
      "Buyers often weigh guar against other gums. Locust bean gum (INS 410, Switzerland) is the other galactomannan and is used mainly in dairy and ice cream; gum acacia (INS 414, India) is a low-viscosity gum for emulsions and coatings; agar (INS 406) sets firm gels. For thickening at low dose with good suspension, compare guar with xanthan and CMC in our guides. Viscosity and mesh decide how a guar grade behaves, so check them on the TDS before you trial.",
    ],
    sections: [
      pick("Guar gum", "Food-grade guar gum, INS 412, for bakery, dairy and savoury products.", "gums", { name: /Guar Gum/ }),
      pick("Gums compared with guar", "Locust bean gum, gum acacia and agar, for a different body, gel or emulsion.", "gums", { groups: ["Acacia & Locust Bean", "Guar & Agar"], not: /Guar Gum/ }),
      pick("Higher-performance alternatives", "Xanthan gum and sodium CMC, when you need more suspension or a defined viscosity.", "gums", { name: /Xanthan Gum 80|Sodium CMC/ }),
    ],
    industriesTitle: "Where guar gum is used",
    industries: [
      { name: "Ice cream", text: "Body and water binding in the mix, often together with other stabilisers.", to: "/industries/ice-cream" },
      { name: "Bakery", text: "Water retention and softness in breads, cakes and gluten-free bakes.", to: "/industries/bakery" },
      { name: "Noodles and pasta", text: "Dough handling and texture in instant noodles and pasta.", to: "/industries/noodles-pasta" },
      { name: "Sauces and condiments", text: "Low-cost thickening in sauces, soups and gravies.", to: "/industries/sauces-condiments" },
    ],
    faqs: [
      {
        q: "Do you supply food-grade guar gum in India?",
        a: "Yes. We supply food-grade guar gum (INS 412) to manufacturers across India from Delhi, with its COA and TDS on request. Tell us your product and process and we will quote for the grade that suits it.",
      },
      {
        q: "What should I check on a guar gum specification?",
        a: "Viscosity (and the method and concentration it was measured at), mesh size, moisture and the microbiological limits. Our guide on reading gum specifications explains viscosity and mesh.",
      },
      {
        q: "Guar gum or xanthan gum: which should I use?",
        a: "Guar is usually cheaper and binds water well; xanthan suspends particles better and is more stable to heat, acid and salt. Many recipes use both. Our xanthan gum vs guar gum guide compares them.",
      },
      {
        q: "How much guar gum is allowed in food?",
        a: "Permitted foods and limits are set by the FSSAI Food Products Standards and Food Additives Regulations. Check the official text for your product category.",
      },
      docsFaq("guar gum"),
      ...COMMON_FAQS.slice(0, 2),
    ],
    reading: ["/guides/xanthan-gum-vs-guar-gum", "/guides/gum-specifications-viscosity-and-mesh", "/guides/ice-cream-stabilisers-and-emulsifiers", "/tools/stabiliser-selector"],
    sources: [FSSAI_REGS],
    related: ["ingredients/xanthan-gum", "ingredients/carrageenan", "ingredients/methylcellulose-and-hpmc"],
  }),

  ingredient({
    slug: "ingredients/maltodextrin-and-dextrose",
    name: "Maltodextrin and Dextrose",
    eyebrow: "Ingredient · Maltodextrin, dextrose and glucose",
    h1: "Maltodextrin and dextrose supplier in India",
    lead: "Maltodextrin, glucose powder (dextrose) and liquid glucose for beverage powders, seasonings, nutrition, bakery, confectionery and pharma, from one Delhi supplier.",
    title: "Maltodextrin & Dextrose Supplier in India | Glucose Powder",
    description:
      "Maltodextrin, dextrose (glucose powder) and liquid glucose supplier in India for beverage powders, seasonings, nutrition, bakery and pharma. COA and TDS on request.",
    keywords:
      "maltodextrin supplier India, maltodextrin supplier Delhi, maltodextrin powder, dextrose supplier India, glucose powder supplier, dextrose monohydrate, liquid glucose supplier, maltodextrin for beverages, maltodextrin price India, Manvanta Essentials",
    overviewTitle: "Starch sugars we supply",
    intro: [
      "Maltodextrin, dextrose and liquid glucose are all made by breaking down starch, and they are told apart by how far that goes, measured as DE (dextrose equivalent). Maltodextrin has a low DE: it is bland, barely sweet and dissolves easily, so it is used as a carrier for flavours and spray-dried powders, a bulking agent and a body builder in beverage powders, seasonings, dairy blends, nutrition products and pharma granulation.",
      "Dextrose (glucose powder) is fully broken down to glucose. It is about 70% as sweet as sugar, feeds yeast for faster proofing and helps browning. Liquid glucose sits in between: a clear syrup that adds body and sheen and stops sugar crystallising in candy, fillings and Indian sweets. Our guides on maltodextrin vs dextrose and on DE values explain which to choose; ask for the DE of the grade on its TDS.",
    ],
    sections: [
      pick("Maltodextrin", "A low-sweetness carrier and bulking agent for powders, seasonings, nutrition and pharma.", "starch", { name: /Maltodextrin/ }),
      pick("Dextrose and liquid glucose", "Glucose powder for fermentation, browning and sweetness; liquid glucose for body and crystallisation control.", "sweeteners", { name: /Glucose/ }),
      pick("Fibre alongside maltodextrin", "Resistant starch, when you want bulk with added dietary fibre.", "starch", { name: /Fybrin/ }),
    ],
    industriesTitle: "Where maltodextrin and dextrose are used",
    industries: [
      { name: "Beverages", text: "Maltodextrin in instant drink powders; dextrose in glucose and energy drinks.", to: "/industries/beverages" },
      { name: "Nutrition", text: "Carbohydrate source and carrier in protein and sports nutrition powders.", to: "/industries/nutrition" },
      { name: "Snacks and namkeen", text: "Maltodextrin as a seasoning carrier.", to: "/industries/snacks-namkeen" },
      { name: "Confectionery", text: "Liquid glucose and dextrose in candy, toffee and fillings.", to: "/industries/confectionery" },
      { name: "Pharma", text: "Maltodextrin for granulation and dextrose for oral rehydration and syrups.", to: "/industries/pharma" },
    ],
    faqs: [
      {
        q: "What is the difference between maltodextrin and dextrose?",
        a: "Both come from starch. Maltodextrin is only partly broken down (low DE), so it is bland and used for body and as a carrier; dextrose is pure glucose (DE about 100), sweeter and fermentable. Our maltodextrin vs dextrose guide goes through the uses of each.",
      },
      {
        q: "Which DE of maltodextrin do I need?",
        a: "Lower DE gives more body and less sweetness; higher DE dissolves faster and is a little sweeter. Tell us your application and we will confirm the DE on the grade's TDS. Our DE values guide explains the range.",
      },
      {
        q: "How should maltodextrin be stored?",
        a: "Sealed, in a cool, dry place away from humidity, since it picks up moisture and can cake. Our guide on storing food powders covers this.",
      },
      docsFaq("maltodextrin or dextrose"),
      ...COMMON_FAQS.slice(0, 2),
    ],
    reading: ["/guides/maltodextrin-vs-dextrose", "/guides/maltodextrin-de-values-explained", "/guides/storing-food-powders-and-shelf-life", "/applications/protein-fortification-of-drinks"],
    sources: [FSSAI_REGS],
    related: ["ingredients/modified-starch", "ingredients/sugar", "ingredients/sucralose-and-sweeteners"],
  }),

  ingredient({
    slug: "ingredients/sucralose-and-sweeteners",
    name: "Sucralose and Sugar-Free Sweeteners",
    eyebrow: "Ingredient · Sucralose (INS 955) and sweeteners",
    h1: "Sucralose supplier in India, with stevia and polyols",
    lead: "Micronised food-grade sucralose from the USA and a USP 36 grade from China, plus stevia Reb A and erythritol, maltitol, xylitol, sorbitol and isomalt for sugar-free recipes.",
    title: "Sucralose Supplier in India | Food Grade & USP, Stevia, Polyols",
    description:
      "Sucralose supplier in India: food grade (USA) and USP 36 (China), plus stevia Reb A, erythritol, maltitol, xylitol and sorbitol for sugar-free products.",
    keywords:
      "sucralose supplier India, sucralose supplier Delhi, sucralose powder, sucralose USP, food grade sucralose, INS 955, sucralose price India, stevia supplier India, erythritol supplier, maltitol supplier, sugar free sweetener supplier, Manvanta Essentials",
    overviewTitle: "Sucralose and the sweeteners used with it",
    intro: [
      "Sucralose (INS 955) is a high-potency sweetener made from sucrose, about 600 times sweeter than sugar with no calories. Its sugar-like taste holds through baking, pasteurisation, a wide pH range and long shelf life. We supply a micronised food grade from the USA and a USP 36 grade from China for pharma and nutraceuticals such as syrups, chewables and sachets.",
      "A high-intensity sweetener replaces sweetness but not the bulk, body or browning of sugar, so sugar-free recipes usually pair it with a polyol or a fibre. We also supply stevia Tasteprint Reb A grades (INS 960) and erythritol, maltitol, xylitol, sorbitol and isomalt. Our sweetener equivalence calculator and comparison guides help you work out the blend.",
    ],
    sections: [
      pick("Sucralose", "Micronised food grade (USA) and USP 36 (China), INS 955.", "sweeteners", { name: /Sucralose/ }),
      pick("Stevia", "Tasteprint Reb A grades SA 5001 to 9901 (China), INS 960, matched to taste and cost.", "sweeteners", { name: /Stevia/ }),
      pick("Polyols for bulk and body", "Erythritol, maltitol, xylitol and sorbitol to replace the bulk of sugar.", "polyols"),
      pick("Isomalt and isomaltulose", "Isomalt (INS 953) for sugar-free hard candy and isomaltulose, both from Thailand.", "sweeteners", { name: /Isomalt/ }),
    ],
    industriesTitle: "Where sucralose is used",
    industries: [
      { name: "Sugar-free foods", text: "Sugar-free sweets, chocolate, bakery and tabletop sweeteners.", to: "/industries/sugar-free" },
      { name: "Beverages", text: "Zero-calorie and reduced-sugar drinks and drink powders.", to: "/industries/beverages" },
      { name: "Dairy", text: "Flavoured milk, yoghurt and desserts with less sugar.", to: "/industries/dairy" },
      { name: "Pharma", text: "USP 36 sucralose for syrups, chewables and sachets.", to: "/industries/pharma" },
    ],
    faqs: [
      {
        q: "Which sucralose grades do you supply?",
        a: "Micronised food-grade sucralose from the USA, and a USP 36 grade from China for pharma and nutraceutical use. Both are INS 955.",
      },
      {
        q: "How sweet is sucralose compared with sugar?",
        a: "About 600 times sweeter, so very little is needed. Use our sweetener equivalence calculator for a starting point, then adjust by taste.",
      },
      {
        q: "Sucralose, stevia or erythritol: which should I use?",
        a: "Sucralose has the most sugar-like taste and is heat stable; stevia is plant-derived; erythritol adds bulk with almost no calories. Many products combine them. Our sucralose vs stevia vs erythritol guide compares them.",
      },
      {
        q: "How much sucralose is allowed in food in India?",
        a: "Permitted foods and limits are set by the FSSAI Food Additives Regulations. Check the official text for your product category.",
      },
      docsFaq("sucralose"),
      ...COMMON_FAQS.slice(0, 2),
    ],
    reading: ["/guides/sucralose-vs-stevia-vs-erythritol", "/guides/sorbitol-vs-maltitol-vs-erythritol", "/tools/sweetener-equivalence-calculator", "/applications/sugar-reduction-in-mithai"],
    sources: [FSSAI_REGS],
    related: ["ingredients/sugar", "ingredients/maltodextrin-and-dextrose", "ingredients/pectin"],
  }),

  ingredient({
    slug: "ingredients/i-plus-g-and-flavour-enhancers",
    name: "I + G and Flavour Enhancers",
    eyebrow: "Ingredient · I + G (INS 635) and savoury enhancers",
    h1: "I + G supplier in India, with MSG and yeast extract",
    lead: "I + G (disodium inosinate and guanylate, INS 635) from Indonesia, with MSG, yeast extract, soy sauce powder and seasoning blends for snacks, noodles, sauces and ready meals.",
    title: "I + G Supplier in India | INS 635 Flavour Enhancer, MSG",
    description:
      "I + G flavour enhancer (INS 635) supplier in India, with MSG (INS 621), yeast extract and soy sauce powder for snacks, noodles, sauces and ready meals.",
    keywords:
      "I+G supplier India, I+G flavour enhancer, INS 635, disodium inosinate and guanylate, I+G ins number, ribotide supplier, MSG supplier India, INS 621, yeast extract supplier, flavour enhancer supplier Delhi, Manvanta Essentials",
    overviewTitle: "Savoury enhancers we supply",
    intro: [
      "I + G is a 50 : 50 blend of disodium inosinate (INS 627) and disodium guanylate (INS 631), listed together as INS 635 and sometimes called ribotides. On its own it has little taste, but with MSG it multiplies savoury, umami taste, so seasoning makers can use less of other enhancers. Ours is from Indonesia.",
      "We supply it alongside the enhancers it is used with: MSG (INS 621), yeast extract for a brothy, clean-label taste, spray-dried soy sauce powder and seasoning blends, plus Saltprint for salt reduction. Tell us the product and the label you want and we will suggest a combination.",
    ],
    sections: [
      pick("I + G", "Disodium inosinate and guanylate (INS 635), from Indonesia.", "flavours", { name: /I \+ G/ }),
      pick("MSG, yeast extract and seasonings", "MSG (INS 621), yeast extract, soy sauce powder and seasoning blends.", "flavours", { groups: ["Savoury Enhancers"] }),
      pick("Salt reduction and savoury flavours", "Saltprint for lower-salt recipes, and savoury flavour profiles such as chicken and cheese.", "flavours", { name: /Saltprint|Savoury Flavours/ }),
    ],
    industriesTitle: "Where I + G is used",
    industries: [
      { name: "Snacks and namkeen", text: "Seasonings for chips, extruded snacks and namkeen.", to: "/industries/snacks-namkeen" },
      { name: "Noodles and pasta", text: "Tastemaker sachets for instant noodles and soups.", to: "/industries/noodles-pasta" },
      { name: "Sauces and condiments", text: "Sauces, ketchup and gravies.", to: "/industries/sauces-condiments" },
      { name: "Ready-to-eat foods", text: "Ready meals, curries and frozen foods.", to: "/industries/ready-to-eat" },
    ],
    faqs: [
      {
        q: "What is the INS number of I + G?",
        a: "I + G is INS 635, disodium 5'-ribonucleotides. It is a blend of disodium inosinate (INS 627) and disodium guanylate (INS 631). MSG is INS 621.",
      },
      {
        q: "Why is I + G used with MSG?",
        a: "The two work together: a small amount of I + G added to MSG gives a much stronger umami taste than either alone, so the total amount of enhancer can come down. Find the right ratio by trial in your recipe.",
      },
      {
        q: "Is there an alternative to MSG for a cleaner label?",
        a: "Yeast extract gives a savoury, brothy taste and is often used to reduce or replace MSG on the label. Labelling rules are set by FSSAI, so check how it must be declared for your product.",
      },
      {
        q: "How much I + G is allowed in food?",
        a: "Permitted foods and limits are set by the FSSAI Food Additives Regulations. Check the official text for your product category.",
      },
      docsFaq("I + G or MSG"),
      ...COMMON_FAQS.slice(0, 2),
    ],
    reading: ["/tools/ins-number-lookup", "/guides/sauce-and-ketchup-ingredients", "/guides/fssai-food-additive-rules", "/tools/dosage-calculator"],
    sources: [FSSAI_REGS],
    related: ["ingredients/food-preservatives", "ingredients/maltodextrin-and-dextrose", "ingredients/soy-protein"],
  }),
];

/** The reading list of an ingredient page as links, checked against real guides, applications and tools. */
export function readingLinks(l: Landing, toolName: (slug: string) => string | undefined) {
  return (l.reading ?? []).map((to) => {
    const [, kind, slug] = to.split("/");
    const name =
      kind === "guides" ? getBuyerGuide(slug)?.name : kind === "applications" ? getApplication(slug)?.name : kind === "tools" ? toolName(slug) : undefined;
    if (!name) throw new Error(`Unknown reading link ${to} on ${l.slug}`);
    const eyebrow = kind === "guides" ? "Guide" : kind === "applications" ? "Application" : "Free tool";
    return { to, eyebrow, name };
  });
}

/** Ingredient pages that list this grade (for links back from product pages). */
export const ingredientsForItem = (id: string) => INGREDIENTS.filter((l) => l.sections.some((s) => s.items.some((i) => i.id === id)));

/** Ingredient pages with grades in this family (links back from family pages). */
export const ingredientsForFamily = (slug: string) => INGREDIENTS.filter((l) => l.sections.some((s) => s.family.slug === slug));

/** Ingredient pages that recommend this guide, application or tool (links back from those pages). */
export const ingredientsForPath = (path: string) => INGREDIENTS.filter((l) => l.reading?.includes(path));
