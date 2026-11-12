/**
 * Buying guides shown on each family page. Written for buyers (and search engines):
 * what the family does, how to pick a grade, where it is used, and common questions.
 * Generic ingredient names only; never manufacturer or trade names.
 */
export interface Guide {
  intro: string;
  choose: { title: string; text: string }[];
  applications: string[];
  faqs: { q: string; a: string }[];
}

const DOCS =
  "Yes. Specifications, certificates of analysis and other technical documents are shared on request. Choose \u201cTechnical documents\u201d on the enquiry form, or mention the grade when you call or email.";

export const GUIDES: Record<string, Guide> = {
  "dairy-ingredients": {
    intro:
      "Dairy ingredients add protein, body, creaminess and milky flavour. We supply milk powders, caseins and caseinates, whey and milk protein concentrates and isolates, milk fats and dairy cultures to food and beverage manufacturers across India.",
    choose: [
      { title: "Protein level", text: "WPC 34/35% suits bakery and confectionery; WPC 80% and WPI 90% suit high-protein foods and drinks." },
      { title: "Solubility", text: "Instant grades disperse quickly in shakes and beverages; regular grades suit baked and cooked products." },
      { title: "Function", text: "Caseinates emulsify and bind; acid and rennet casein suit cheese and analogue cheese; gelling grades build texture." },
      { title: "Heat treatment", text: "For UHT and retorted drinks, choose heat-stable milk protein concentrates." },
    ],
    applications: ["Protein shakes", "Bakery", "Ice cream", "Processed cheese", "Tea & coffee premixes", "Indian sweets", "Yogurt & curd"],
    faqs: [
      { q: "What is the difference between WPC and WPI?", a: "Whey protein concentrate (WPC) has a lower protein level and some lactose and fat. Whey protein isolate (WPI) is about 90% protein, with very little lactose or fat." },
      { q: "Do you supply dairy cultures?", a: "Yes. We supply yogurt, probiotic yogurt, cheese and curd cultures." },
      { q: "Are technical documents available?", a: DOCS },
    ],
  },
  "plant-proteins": {
    intro:
      "Plant proteins raise protein content and give texture to plant-based, high-protein and clean-label foods. Our range covers soy, pea, rice, wheat and yeast proteins, plus soy flours and textured soy.",
    choose: [
      { title: "Source", text: "Soy is the most versatile; pea and rice are allergen-friendly alternatives; wheat gluten adds strength to dough." },
      { title: "Protein level", text: "Isolates (about 90%) suit beverages and bars; concentrates and flours suit bakery and savoury products." },
      { title: "Texture", text: "Textured soy protein gives a meat-like bite in plant-based and savoury foods." },
    ],
    applications: ["Plant-based meat", "Protein bars", "Beverages", "Bread & bakery", "Savoury snacks", "Dairy alternatives"],
    faqs: [
      { q: "What is vital wheat gluten used for?", a: "It strengthens dough, improves rise and adds protein in breads, buns and high-fibre bakery." },
      { q: "Toasted or untoasted soy flour?", a: "Untoasted, enzyme-active flour whitens and conditions bread dough. Toasted flour suits applications where a cooked flavour is preferred." },
      { q: "Are technical documents available?", a: DOCS },
    ],
  },
  "cocoa-powder": {
    intro:
      "Cocoa powder gives colour and chocolate flavour. We supply natural and alkalised cocoa powders, from light brown to deep black, plus natural cocoa butter, for bakery, beverages, confectionery and dairy.",
    choose: [
      { title: "Natural or alkalised", text: "Natural cocoa is lighter and fruitier; alkalised (Dutched) cocoa is darker, milder and disperses better in drinks." },
      { title: "Colour", text: "Choose from brown and reddish brown to dark and black grades to match the look of your product." },
      { title: "Fat content", text: "Fat level affects flavour release and mouthfeel; tell us your application and we will suggest a grade." },
    ],
    applications: ["Cakes & biscuits", "Chocolate drinks", "Ice cream", "Compound chocolate", "Cream fillings", "Spreads"],
    faqs: [
      { q: "Which cocoa powder gives the darkest colour?", a: "Black alkalised grades give the deepest colour, as used in black sandwich biscuits." },
      { q: "Do you supply cocoa butter?", a: "Yes, natural cocoa butter for chocolate, confectionery and spreads." },
      { q: "Are technical documents available?", a: DOCS },
    ],
  },
  flavours: {
    intro:
      "Flavours define how a product tastes. We supply liquid, oil-soluble, powder, heat-stable and encapsulated flavours, Indian ethnic, fruit, sweet brown and savoury profiles, vanillin, and savoury enhancers such as MSG, I + G and yeast extract.",
    choose: [
      { title: "Process", text: "Heat-stable or encapsulated flavours survive baking and extrusion; liquid flavours suit beverages and dairy." },
      { title: "Form", text: "Water-soluble for drinks, oil-soluble for fats and chocolate, powder for dry mixes and seasonings." },
      { title: "Goal", text: "Flavour systems are also available for salt reduction, sugar reduction and cooling." },
    ],
    applications: ["Bakery", "Beverages", "Confectionery", "Dairy & ice cream", "Snack seasonings", "Sauces"],
    faqs: [
      { q: "Can you match an existing flavour?", a: "Share your product or target profile with us and we will suggest suitable flavours to trial." },
      { q: "What is I + G?", a: "Disodium inosinate and guanylate, a flavour enhancer used with MSG in savoury foods, noodles and snacks." },
      { q: "Are technical documents available?", a: DOCS },
    ],
  },
  gums: {
    intro:
      "Gums and hydrocolloids thicken, gel and stabilise. We supply carrageenan, gellan, gum acacia, locust bean gum, guar gum, agar, pectin, sodium CMC, xanthan gum, methylcellulose and HPMC.",
    choose: [
      { title: "Gel or thicken", text: "Carrageenan, gellan, agar and pectin form gels; xanthan, guar and CMC thicken and stabilise." },
      { title: "Application", text: "Carrageenan grades are specific to jellies, ice cream, flavoured milk or sauces; pectin grades to jams, juices or low-sugar fillings." },
      { title: "Viscosity", text: "Sodium CMC is available from 500 to 50,000 cps; choose by the body your product needs." },
      { title: "Clarity", text: "Transparent xanthan gum suits clear sauces and beverages." },
    ],
    applications: ["Jellies & desserts", "Ice cream", "Flavoured milk", "Jams & fillings", "Sauces & dressings", "Non-dairy cream", "Gluten-free bakery"],
    faqs: [
      { q: "Which gum is best for ice cream?", a: "Ice cream usually combines carrageenan, locust bean gum or guar gum to control ice crystals and melt. We can suggest a grade for your recipe." },
      { q: "High methoxyl or low methoxyl pectin?", a: "High methoxyl pectin gels with high sugar and acid, as in jams. Low methoxyl pectin works in low-sugar products." },
      { q: "Are technical documents available?", a: DOCS },
    ],
  },
  starch: {
    intro:
      "Starches control texture, viscosity and stability. We supply native starches (maize, wheat, tapioca, potato), corn flour, modified starches, resistant starch, speciality wheat starches and maltodextrin.",
    choose: [
      { title: "Native or modified", text: "Native starch suits simple thickening; modified starch withstands heat, acid, shear and freeze-thaw." },
      { title: "Cold or hot process", text: "Cold-water swelling starch thickens without cooking; thin-boiling starch suits gummies and jellies." },
      { title: "Label", text: "Native and speciality wheat starches support clean-label recipes; resistant starch adds fibre." },
    ],
    applications: ["Sauces & soups", "Bakery fillings", "Gummies & jellies", "Dairy desserts", "Batters & coatings", "Snacks"],
    faqs: [
      { q: "What is maltodextrin used for?", a: "It adds bulk and body, carries flavours and improves flow in beverage mixes, seasonings and nutrition products." },
      { q: "Can starch replace egg in cakes?", a: "Speciality egg-replacement wheat starches are used in pound cakes, muffins and sponges. Ask us for a suitable grade." },
      { q: "Are technical documents available?", a: DOCS },
    ],
  },
  sweeteners: {
    intro:
      "Sweeteners give sweetness, bulk and browning. We supply sugars in IP, BP and USP grades, icing, castor and brown sugars, glucose, fructose, syrups, honey, isomalt, isomaltulose, sucralose and stevia.",
    choose: [
      { title: "Sugar or reduced sugar", text: "Sugars give bulk and browning; sucralose and stevia give intense sweetness with few calories." },
      { title: "Particle size", text: "Icing, castor and pulverised sugars suit creams, biscuits and dry mixes." },
      { title: "Grade", text: "IP, BP and USP sugars and USP sucralose are available for pharmaceutical use." },
    ],
    applications: ["Beverages", "Bakery", "Confectionery", "Dairy", "Sugar-free products", "Syrups & sauces"],
    faqs: [
      { q: "What is isomalt used for?", a: "Isomalt is a sugar replacer for sugar-free hard candy and decorations. It resists moisture and stays clear." },
      { q: "Do you supply liquid glucose?", a: "Yes, liquid glucose and invert sugar syrup for confectionery, bakery and beverages." },
      { q: "Are technical documents available?", a: DOCS },
    ],
  },
  polyols: {
    intro:
      "Polyols are sugar alcohols used to cut sugar and calories while keeping bulk and texture. We supply erythritol, maltitol, xylitol and sorbitol (powder and 70% solution).",
    choose: [
      { title: "Sweetness", text: "Xylitol and maltitol are close to sugar in sweetness; erythritol is milder and almost calorie-free." },
      { title: "Use", text: "Maltitol suits sugar-free chocolate; xylitol suits chewing gum; sorbitol keeps products moist." },
      { title: "Form", text: "Sorbitol comes as powder or 70% solution, for food and pharmaceutical uses." },
    ],
    applications: ["Sugar-free chocolate", "Chewing gum", "Diabetic-friendly foods", "Bakery", "Oral care", "Syrups"],
    faqs: [
      { q: "Which polyol is best for sugar-free chocolate?", a: "Maltitol is most common because it behaves much like sugar. Erythritol is used for lower calories." },
      { q: "What does sorbitol do in bakery?", a: "It retains moisture, keeping cakes and soft biscuits fresh for longer." },
      { q: "Are technical documents available?", a: DOCS },
    ],
  },
  "fatty-esters": {
    intro:
      "Oils and fats give richness, flakiness and mouthfeel. We supply MCT oil, bakery shortenings and cake and puff margarines.",
    choose: [
      { title: "Bakery format", text: "Puff margarines give layers; cake margarines aerate batters; shortenings suit cookies and general bakery." },
      { title: "Nutrition", text: "MCT oil is used in nutrition, sports and keto products; trans-fat-free shortenings are available." },
    ],
    applications: ["Puff pastry", "Cookies", "Cakes", "Nutrition products", "Confectionery"],
    faqs: [
      { q: "What is MCT oil?", a: "Medium-chain triglyceride oil, a light oil that is easily digested, used in nutrition, sports and keto foods." },
      { q: "Do you supply trans-fat-free shortening?", a: "Yes, puff, cookie and multipurpose shortenings that are free of trans fat." },
      { q: "Are technical documents available?", a: DOCS },
    ],
  },
  emulsifiers: {
    intro:
      "Emulsifiers help oil and water mix, aerate batters, soften crumb and control viscosity. We supply distilled monoglycerides, GMS, PGMS, cake gels, soya lecithin, DATEM, SSL, PGPR, SMS and ice cream stabiliser systems.",
    choose: [
      { title: "Bread", text: "DATEM and SSL strengthen dough and add volume; monoglycerides keep crumb soft." },
      { title: "Cakes", text: "Cake gels and PGMS improve aeration and volume." },
      { title: "Chocolate", text: "Lecithin and PGPR control viscosity, so less cocoa butter is needed." },
    ],
    applications: ["Bread & buns", "Cakes", "Chocolate", "Ice cream", "Margarines", "Whipped toppings"],
    faqs: [
      { q: "What is GMS used for?", a: "Glycerol monostearate softens crumb, improves volume and stabilises emulsions in bakery and dairy." },
      { q: "Powder or liquid lecithin?", a: "Liquid lecithin is easy to mix into fats and chocolate. Powder suits dry mixes." },
      { q: "Are technical documents available?", a: DOCS },
    ],
  },
  "bakery-ingredients": {
    intro:
      "Everything a bakery needs beyond flour: instant, compressed and inactive yeast, leavening agents, flour treatment, fibres, seed mixes, tutti frutti, custard powder, egg powder and coconut powder.",
    choose: [
      { title: "Yeast", text: "Instant dry yeast keeps longest and needs no proofing; compressed yeast suits high-volume bakeries." },
      { title: "Leavening", text: "Choose baking powder or individual agents (sodium bicarbonate, SAPP, MCP) to control rise and timing." },
      { title: "Inclusions", text: "Seeds, fibres, tutti frutti and coconut add texture, nutrition and visual appeal." },
    ],
    applications: ["Bread", "Biscuits & cookies", "Cakes", "Rusks", "Multigrain products", "Desserts"],
    faqs: [
      { q: "What is SAPP used for?", a: "Sodium acid pyrophosphate is a leavening acid that reacts with baking soda. SAPP 28 and 40 differ in how fast they release gas." },
      { q: "Do you supply ammonium bicarbonate?", a: "Yes. It is used in thin, crisp biscuits and crackers." },
      { q: "Are technical documents available?", a: DOCS },
    ],
  },
  "acids-preservatives": {
    intro:
      "Acidulants add tartness and balance flavour; preservatives and antioxidants extend shelf life. We supply citric, lactic, malic, acetic and ascorbic acids, propionates, sorbates, sodium benzoate, SMBS, TBHQ and BHA.",
    choose: [
      { title: "Product type", text: "Propionates protect bread and cakes against mould; sorbates and benzoates protect beverages, sauces and spreads." },
      { title: "Taste", text: "Citric acid is sharp, malic acid smooth and lingering, lactic acid mild." },
      { title: "Oxidation", text: "TBHQ and BHA slow rancidity in fried snacks and fats." },
    ],
    applications: ["Bread & cakes", "Beverages", "Sauces & pickles", "Confectionery", "Snacks", "Jams"],
    faqs: [
      { q: "Calcium or sodium propionate?", a: "Calcium propionate is common in yeast-raised bread. Sodium propionate is preferred in chemically leavened cakes, where calcium can affect rise." },
      { q: "Which preservative suits beverages?", a: "Sodium benzoate and potassium sorbate are widely used in soft drinks and juices, depending on pH." },
      { q: "Are technical documents available?", a: DOCS },
    ],
  },
  "food-additives": {
    intro:
      "Supporting ingredients that make products work: phosphates and minerals, anti-caking agents, glycerine, propylene glycol, natural colours, vitamins and non-dairy creamer.",
    choose: [
      { title: "Fortification", text: "Calcium salts, vitamin D and vitamin premixes help with nutrition labelling." },
      { title: "Flow and moisture", text: "Silica and TCP stop powders caking; glycerine and propylene glycol hold moisture." },
      { title: "Colour", text: "Annatto and beta carotene give natural yellow to orange colours." },
    ],
    applications: ["Seasonings", "Beverage mixes", "Dairy", "Bakery", "Meat & seafood", "Tea & coffee premixes"],
    faqs: [
      { q: "What is STPP used for?", a: "Sodium tripolyphosphate holds moisture and improves texture in meat and seafood." },
      { q: "What is non-dairy creamer?", a: "A fat powder used in tea and coffee premixes and bakery, available in 36% and 75% fat." },
      { q: "Are technical documents available?", a: DOCS },
    ],
  },
};
