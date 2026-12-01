/**
 * Industry landing pages (/industries/<slug>). Each page gathers the real catalogue grades
 * that one industry buys, across families. Relative imports only (loaded by vite.config.ts).
 */
import { ALL_ITEMS } from "./products";
import { COMMON_FAQS, COMMON_POINTS, fam, pick, type Landing } from "./landingKit";

const parent = { name: "Industries", path: "/industries" };

const industry = (l: Omit<Landing, "kind" | "parent" | "points"> & { points?: Landing["points"] }): Landing => ({
  kind: "industry",
  parent,
  points: COMMON_POINTS,
  ...l,
});

export const INDUSTRIES: Landing[] = [
  industry({
    slug: "industries/bakery",
    name: "Bakery & Biscuits",
    eyebrow: "Industry · Bakery and biscuits",
    h1: "Bakery ingredients supplier in India",
    lead: "Emulsifiers, cake gels, yeast, leavening agents, preservatives, starches, fats, milk solids and cocoa for bread, cake, biscuit, rusk and pastry makers.",
    title: "Bakery Ingredients Supplier in India | Bread, Cake & Biscuit",
    description:
      "Bakery raw materials for bread, cake, biscuit and rusk makers across India: emulsifiers, cake gel, yeast, baking powder, calcium propionate, shortening and cocoa.",
    keywords:
      "bakery ingredients supplier India, bakery raw material supplier, bakery ingredients wholesaler Delhi, bakery ingredients distributor, bread improver ingredients, cake gel supplier, bakery emulsifier supplier, yeast supplier India, baking powder supplier, calcium propionate for bread, biscuit ingredients supplier, rusk ingredients supplier, bakery shortening supplier, cocoa powder for bakery, Manvanta Essentials",
    overviewTitle: "Ingredients for bakeries and biscuit makers",
    intro: [
      "Manvanta Essentials supplies the raw materials that commercial bakeries, biscuit and rusk plants and cake makers buy every week: emulsifiers and cake gels for crumb and volume, yeast and leavening agents, propionates for mould-free shelf life, shortenings, starches, milk solids, sweeteners and cocoa.",
      "Buying from one bakery ingredients wholesaler keeps your purchase list short. Every grade shows its country of origin, specifications are shared before you order, and prices are given by written quotation.",
    ],
    sections: [
      pick("Emulsifiers and cake gels", "Distilled monoglycerides, GMS, DATEM, SSL, PGMS, SMS, lecithin and sponge cake gel for softer crumb, volume and freshness.", "emulsifiers", { use: "Bakery" }),
      pick("Yeast and leavening agents", "Instant, compressed and inactive yeast, baking powder, sodium and ammonium bicarbonate, SAPP, MCP and SALP.", "bakery-ingredients", { groups: ["Yeast", "Leavening"] }),
      pick("Flour treatment, fibres and mixes", "Flour treatment, wheat and soy fibre, multigrain seed mix, tutti frutti, custard, egg and coconut powder.", "bakery-ingredients", { name: /Flour Treatment|Fibres|Inclusions|Multigrain/ }),
      pick("Preservatives and acids", "Calcium and sodium propionate, sorbates, acids and antioxidants that help bread and cakes last longer.", "acids-preservatives", { use: "Bakery" }),
      pick("Bakery fats", "Trans-fat-free puff, cookie and multipurpose shortenings, and cake and puff margarines.", "fatty-esters", { use: "Bakery" }),
      pick("Starches", "Native, modified and wheat-based starches for fillings, cakes, muffins and dry baked goods.", "starch", { use: "Bakery" }),
      pick("Milk solids and dairy proteins", "Milk powders, whey, caseinates, butter, butter oil and mawa compound for richer bakes.", "dairy-ingredients", { use: "Bakery" }),
      pick("Sweeteners and syrups", "Sugars, icing sugar, liquid glucose, invert syrup, malt extract and sugar-reduction sweeteners.", "sweeteners", { use: "Bakery" }),
      pick("Cocoa powder", "Natural and alkalized cocoa powders for chocolate cakes, biscuits, creams and fillings.", "cocoa-powder", { use: "Bakery" }),
      pick("Bakery flavours", "Thermarome and Flexarome heat-stable, encapsulated flavours that hold up in the oven, plus vanillin, fruit, cardamom and sweet brown flavours.", "flavours", { name: /Thermarome|Flexarome|Vanillin|Fruit Flavours|Sweet Brown|Cardamom/ }),
      pick("Whipped cream stabiliser", "Ricovis 8835, a carrageenan grade for whipped cream and cake toppings.", "gums", { name: /8835/ }),
    ],
    industriesTitle: "What these ingredients are used for",
    industries: [
      { name: "Bread and buns", text: "Yeast, DMG, DATEM, SSL, vital wheat gluten and calcium propionate for volume, softness and shelf life." },
      { name: "Cakes and sponges", text: "Cake gel, GMS, baking powder, sweeteners and stabilised starches for even crumb and moist texture." },
      { name: "Biscuits and cookies", text: "Ammonium and sodium bicarbonate, shortenings, milk solids, cocoa and flavours." },
      { name: "Rusk and toast", text: "Yeast, emulsifiers, fibres and multigrain mixes for crisp, consistent rusk." },
      { name: "Puff and pastry", text: "Puff shortenings and margarines for clean layering." },
      { name: "Fillings, creams and glazes", text: "Cold-water swelling starch, pectin, cocoa, flavours and non-dairy creamer." },
    ],
    faqs: [
      {
        q: "Which emulsifiers do you supply for bread and cakes?",
        a: "Distilled monoglycerides (DMG), GMS 40, DATEM, SSL, PGMS, sorbitan monostearate, soya lecithin and a sponge cake gel. Each grade's page shows its origin and typical use, and specifications are shared on request.",
      },
      {
        q: "Do you supply calcium propionate for bread?",
        a: "Yes. Calcium propionate and sodium propionate are both in the catalogue, alongside sorbic acid and potassium sorbate.",
      },
      {
        q: "Can you supply all of a bakery's dry ingredients?",
        a: "We supply emulsifiers, yeast, leavening agents, preservatives, fats, starches, milk solids, sweeteners, cocoa and flavours. Send your full ingredient list and we will quote for every grade we carry.",
      },
      ...COMMON_FAQS,
    ],
    related: ["industries/confectionery", "industries/chocolate", "industries/dairy"],
  }),

  industry({
    slug: "industries/dairy",
    name: "Dairy Products",
    eyebrow: "Industry · Dairy processing",
    h1: "Dairy processing ingredients: cultures, stabilisers and milk solids",
    lead: "Yoghurt, curd and cheese cultures, dairy stabilisers, milk powders, milk fats, dairy proteins and sweeteners for dairy plants across India.",
    title: "Dairy Processing Ingredients Supplier India | Cultures & Stabilisers",
    description:
      "Ingredients for dairy plants across India: yoghurt, curd and cheese cultures, carrageenan and pectin stabilisers, milk powders, AMF, caseins and whey proteins.",
    keywords:
      "dairy processing ingredients, dairy stabiliser supplier India, yoghurt culture supplier, curd culture supplier, cheese culture supplier, probiotic culture supplier, flavoured milk stabiliser, lassi stabiliser, pectin for lassi, carrageenan for flavoured milk, cheese ingredients supplier, milk powder supplier Delhi, dairy whitener supplier, anhydrous milk fat supplier, dairy chemicals supplier, Manvanta Essentials",
    overviewTitle: "Ingredients for dairy plants",
    intro: [
      "Dairy plants need ingredients that behave the same batch after batch. Manvanta Essentials supplies cultures for yoghurt, curd and cheese, stabilisers for flavoured milk, lassi, cheese sauces and whipped cream, and the milk solids, fats and proteins that build body and protein content.",
      "Stabiliser grades are listed by application, so you can see which carrageenan, pectin or cellulose grade is made for your product before you ask for samples or a quotation.",
    ],
    sections: [
      pick("Dairy cultures", "Yoghurt, probiotic yoghurt, curd and cheese cultures.", "dairy-ingredients", { groups: ["Dairy Cultures"] }),
      pick("Stabilisers for dairy", "Carrageenan, pectin, gellan, guar, locust bean gum, CMC, xanthan and cellulose grades chosen by dairy application.", "gums", { use: "Dairy" }),
      pick("Milk powders and milk fats", "Skimmed and whole milk powder, dairy whitener, fat-filled milk powder, condensed milk, AMF, butter oil and butter.", "dairy-ingredients", { groups: ["Milk Powders", "Milk Fats"] }),
      pick("Dairy proteins", "Caseins, caseinates, whey and milk protein concentrates and isolates for protein fortification and cheese.", "dairy-ingredients", { use: "Dairy", not: /Milk Powders|Milk Fats|Dairy Cultures/ }),
      pick("Emulsifiers", "Monoglycerides, GMS, SMS and ice cream systems for creams and desserts.", "emulsifiers", { use: "Dairy" }),
      pick("Sweeteners", "Sugars and sugar-reduction sweeteners for flavoured milk, yoghurt and desserts.", "sweeteners", { use: "Dairy" }),
      pick("Acids and preservatives", "Lactic acid, sorbic acid and potassium sorbate for dairy products.", "acids-preservatives", { use: "Dairy" }),
    ],
    industriesTitle: "Dairy products we supply for",
    industries: [
      { name: "Yoghurt and curd", text: "Yoghurt, probiotic and curd cultures with stabilisers for body and texture." },
      { name: "Flavoured milk", text: "Carrageenan grades for chocolate and flavoured milk, cocoa, sweeteners and flavours." },
      { name: "Lassi and buttermilk", text: "High methoxyl pectin made for lassi and buttermilk stability." },
      { name: "Cheese and cheese sauce", text: "Cheese cultures, rennet casein and carrageenan for cheese and sauces." },
      { name: "Whipped and non-dairy cream", text: "Methylcellulose, HPMC, carrageenan and non-dairy creamer." },
      { name: "Ice cream and desserts", text: "See our ice cream page for stabiliser systems, milk solids and sweeteners.", to: "/industries/ice-cream" },
    ],
    faqs: [
      {
        q: "Which stabiliser is used for lassi?",
        a: "Our catalogue lists High Methoxyl 182 pectin for lassi and buttermilk. Share your recipe and process and we will confirm the grade and dosage guidance from its specification.",
      },
      {
        q: "Do you supply yoghurt and curd cultures?",
        a: "Yes: yoghurt cultures, probiotic yoghurt cultures, curd culture and cheese cultures.",
      },
      ...COMMON_FAQS,
    ],
    related: ["industries/ice-cream", "industries/beverages", "industries/bakery"],
  }),

  industry({
    slug: "industries/ice-cream",
    name: "Ice Cream & Frozen Desserts",
    eyebrow: "Industry · Ice cream and frozen desserts",
    h1: "Ice cream ingredients supplier in India",
    lead: "Stabiliser and emulsifier systems, carrageenan, locust bean gum, milk solids, sweeteners, cocoa and flavours for ice cream, frozen dessert and kulfi makers.",
    title: "Ice Cream Ingredients Supplier in India | Stabilisers & Milk Solids",
    description:
      "Ice cream raw materials across India: stabiliser and emulsifier systems, carrageenan, locust bean gum, GMS, milk powders, AMF, liquid glucose, cocoa and flavours.",
    keywords:
      "ice cream ingredients supplier India, ice cream stabiliser supplier, ice cream emulsifier supplier, frozen dessert ingredients, ice cream raw material supplier Delhi, locust bean gum for ice cream, carrageenan for ice cream, GMS for ice cream, skimmed milk powder for ice cream, liquid glucose for ice cream, cocoa powder for ice cream, kulfi ingredients, Manvanta Essentials",
    overviewTitle: "Ingredients for ice cream makers",
    intro: [
      "Smooth ice cream depends on a balanced mix: milk solids and fat for body, sugars for sweetness and freezing point, and stabilisers and emulsifiers that control ice crystals, overrun and melt-down. Manvanta Essentials supplies each part of that mix.",
      "Choose ready stabiliser and emulsifier systems, or individual gums and emulsifiers if you build your own blend. Every grade shows its origin, and specifications are shared before you order.",
    ],
    sections: [
      pick("Stabiliser and emulsifier systems", "Ready ice cream systems plus DMG, GMS, PGMS and SMS for your own blends.", "emulsifiers", { use: "Dairy" }),
      pick("Stabilisers and gums", "Carrageenan ice cream grades, locust bean gum, guar, gellan, CMC and methylcellulose.", "gums", { name: /Ice cream|Locust|Guar|CMC|Gellan|A4M/ }),
      pick("Milk solids and fats", "Skimmed and whole milk powder, sweet whey powder, condensed milk, AMF and butter oil.", "dairy-ingredients", { name: /Skimmed|Whole Milk|Sweet Whey|Condensed|Mawa|Anhydrous|Butter Oil/ }),
      pick("Sugars and syrups", "Sucrose, dextrose, liquid glucose, invert syrup and fructose.", "sweeteners", { name: /Sugar Sucrose|Dextrose|Liquid Glucose|Invert|Fructose/, not: /Particle/ }),
      pick("Sugar-free and reduced-sugar options", "Erythritol and other polyols for reduced-sugar frozen desserts.", "polyols", { use: "Dairy" }),
      pick("Cocoa powder", "Natural and alkalized cocoa for chocolate ice cream and coatings.", "cocoa-powder", { use: "Dairy" }),
      pick("Flavours", "Fruit, sweet brown, cardamom, vanillin and Indian flavours for ice cream and kulfi.", "flavours", { use: "Dairy" }),
    ],
    industriesTitle: "Products we supply for",
    industries: [
      { name: "Ice cream", text: "Stabiliser systems, milk solids and sugars for dairy ice cream." },
      { name: "Frozen desserts", text: "Emulsifiers, non-dairy creamer and stabilisers for frozen desserts." },
      { name: "Kulfi", text: "Milk solids, mawa compound, cardamom and Indian flavours." },
      { name: "Chocolate coatings and sauces", text: "Cocoa powder, cocoa butter and sweet brown flavours.", to: "/industries/chocolate" },
    ],
    faqs: [
      {
        q: "Which stabiliser is used in ice cream?",
        a: "Ice cream commonly uses a blend of locust bean gum, guar gum, carrageenan and sometimes CMC, with emulsifiers such as mono- and diglycerides. We supply ready stabiliser and emulsifier systems as well as the individual gums and emulsifiers.",
      },
      {
        q: "Do you supply skimmed milk powder for ice cream?",
        a: "Yes. Skimmed and whole milk powder, sweet whey powder, AMF and butter oil are all listed with their origin.",
      },
      ...COMMON_FAQS,
    ],
    related: ["industries/dairy", "industries/chocolate", "industries/confectionery"],
  }),

  industry({
    slug: "industries/beverages",
    name: "Beverages",
    eyebrow: "Industry · Beverages",
    h1: "Beverage ingredients supplier in India",
    lead: "Food acids, preservatives, sweeteners, stabilisers, proteins, flavours, vitamins and minerals for soft drinks, juices, dairy drinks, protein shakes and premixes.",
    title: "Beverage Ingredients Supplier in India | Acids, Sweeteners & Stabilisers",
    description:
      "Beverage raw materials across India: citric and malic acid, sodium benzoate, sucralose, stevia, pectin, gellan, whey and plant proteins, flavours and vitamin premixes.",
    keywords:
      "beverage ingredients supplier India, beverage raw material supplier, soft drink raw material, juice ingredients supplier, citric acid for beverages, sodium benzoate for soft drinks, potassium sorbate for juice, beverage stabiliser, sucralose supplier India, stevia supplier India, protein drink ingredients, flavoured milk ingredients, beverage flavours supplier, tea and coffee premix ingredients, Manvanta Essentials",
    overviewTitle: "Ingredients for beverage makers",
    intro: [
      "Manvanta Essentials supplies beverage plants with the acids that set taste and pH, the preservatives that protect shelf life, sweeteners from sugar and syrups to sucralose and stevia, and the stabilisers that keep pulp, protein and cocoa suspended.",
      "For protein drinks and premixes we also supply whey, milk and plant proteins, fat-filled milk powder, dairy whitener, non-dairy creamer, vitamins and minerals.",
    ],
    sections: [
      pick("Food acids", "Citric, malic, lactic and ascorbic acid for tartness and pH control.", "acids-preservatives", { groups: ["Acids"], use: "Beverages" }),
      pick("Preservatives", "Sodium benzoate, potassium sorbate and SMBS for soft drinks, juices and squashes.", "acids-preservatives", { groups: ["Preservatives"], use: "Beverages" }),
      pick("Sweeteners", "Sugars, syrups, sucralose, stevia, isomaltulose and fructose.", "sweeteners", { use: "Beverages" }),
      pick("Polyols", "Erythritol, maltitol, xylitol and sorbitol for sugar-free drinks.", "polyols", { use: "Beverages" }),
      pick("Stabilisers", "Pectin for juices, gellan, gum acacia, carrageenan for dairy drinks, CMC and xanthan.", "gums", { use: "Beverages" }),
      pick("Dairy proteins and milk powders", "Whey protein concentrates and isolates, milk proteins, caseinates and milk powders.", "dairy-ingredients", { use: "Beverages" }),
      pick("Plant proteins", "Soy, pea and yeast proteins for plant-based and protein drinks.", "plant-proteins", { use: "Beverages" }),
      pick("Flavours", "Fruit, sweet brown, Indian and encapsulated flavours for drinks and premixes.", "flavours", { use: "Beverages" }),
      pick("Vitamins, minerals and creamers", "Vitamin premix, calcium salts, beta carotene, silica and non-dairy creamer.", "food-additives", { use: "Beverages" }),
    ],
    industriesTitle: "Drinks we supply for",
    industries: [
      { name: "Soft drinks and juices", text: "Citric and malic acid, sodium benzoate, potassium sorbate, pectin and sweeteners." },
      { name: "Dairy drinks", text: "Carrageenan for chocolate and flavoured milk, cocoa, milk powders and flavours.", to: "/industries/dairy" },
      { name: "Protein and nutrition drinks", text: "Whey, milk and plant proteins, vitamins and minerals." },
      { name: "Tea and coffee premixes", text: "Fat-filled milk powder, dairy whitener, non-dairy creamer and sugar." },
      { name: "Sugar-free drinks", text: "Sucralose, stevia and polyols." },
    ],
    faqs: [
      {
        q: "Which preservatives do you supply for soft drinks and juices?",
        a: "Sodium benzoate, potassium sorbate and sodium metabisulphite, along with citric, malic and ascorbic acid.",
      },
      {
        q: "Do you supply sucralose and stevia?",
        a: "Yes. Sucralose is offered in food grade and USP 36, and stevia (Reb A) in several sweetness grades.",
      },
      ...COMMON_FAQS,
    ],
    related: ["industries/dairy", "industries/food-processing", "industries/pharma"],
  }),

  industry({
    slug: "industries/confectionery",
    name: "Confectionery",
    eyebrow: "Industry · Confectionery",
    h1: "Confectionery raw material supplier in India",
    lead: "Gelling agents, sugars and syrups, polyols, food acids, flavours, emulsifiers and milk solids for jellies, gummies, candies, toffees and marshmallows.",
    title: "Confectionery Raw Material Supplier in India | Jelly, Candy & Toffee",
    description:
      "Confectionery ingredients across India: carrageenan, pectin, agar, gellan, liquid glucose, icing sugar, maltitol, citric and malic acid, flavours and milk solids.",
    keywords:
      "confectionery raw material supplier, confectionery ingredients supplier India, candy raw materials, jelly and gummy ingredients, pectin for jelly, carrageenan for jelly, agar agar supplier, liquid glucose supplier, icing sugar supplier, sugar-free confectionery polyols, maltitol supplier, citric acid for candy, malic acid supplier, toffee ingredients, marshmallow ingredients, Manvanta Essentials",
    overviewTitle: "Raw materials for confectioners",
    intro: [
      "Confectionery is made or lost on texture. Manvanta Essentials supplies carrageenan grades made for water jelly, jelly premix, chewy candy and marshmallow, pectins for fruit jelly and jams, agar and gellan, plus the sugars, syrups and polyols that build the body of every sweet.",
      "Food acids, flavours, emulsifiers and milk solids complete the list, so one confectionery raw material supplier can cover most of your recipe.",
    ],
    sections: [
      pick("Gelling agents", "Carrageenan, pectin, agar, gellan, gum acacia and cellulose grades for jellies, gummies and candies.", "gums", { use: "Confectionery" }),
      pick("Sugars and syrups", "Icing and pulverized sugar, special particle size sucrose, liquid glucose, invert syrup and isomalt.", "sweeteners", { use: "Confectionery" }),
      pick("Polyols for sugar-free sweets", "Maltitol, erythritol, xylitol and sorbitol.", "polyols", { use: "Confectionery" }),
      pick("Food acids", "Citric, malic and lactic acid for sour and fruit flavours.", "acids-preservatives", { use: "Confectionery" }),
      pick("Flavours", "Fruit, sweet brown, cooling and encapsulated flavours.", "flavours", { use: "Confectionery" }),
      pick("Emulsifiers", "Lecithin, GMS, DMG, PGPR and SMS for toffee, chocolate and chewy candy.", "emulsifiers", { use: "Confectionery" }),
      pick("Milk solids", "Milk powders, condensed milk, mawa compound and milk fats for toffee and milk sweets.", "dairy-ingredients", { use: "Confectionery" }),
    ],
    industriesTitle: "Sweets we supply for",
    industries: [
      { name: "Jellies and gummies", text: "Carrageenan, pectin, agar and gellan with acids and flavours." },
      { name: "Hard and chewy candy", text: "Sugars, liquid glucose, isomalt, acids and cooling flavours." },
      { name: "Toffees and caramels", text: "Milk solids, milk fats, emulsifiers and sweet brown flavours." },
      { name: "Marshmallow", text: "Carrageenan grade made for marshmallow, sugars and syrups." },
      { name: "Sugar-free confectionery", text: "Maltitol, erythritol, xylitol and isomalt." },
      { name: "Chocolate", text: "Cocoa, cocoa butter, PGPR and lecithin.", to: "/industries/chocolate" },
    ],
    faqs: [
      {
        q: "Which gelling agent is best for jelly?",
        a: "It depends on the texture: carrageenan gives clear water jellies, pectin suits fruit jellies and jams, and agar and gellan give firm, heat-stable gels. Our carrageenan and pectin grades are listed by application to make the choice easier.",
      },
      {
        q: "Do you supply polyols for sugar-free sweets?",
        a: "Yes: maltitol, erythritol, xylitol, sorbitol and isomalt.",
      },
      ...COMMON_FAQS,
    ],
    related: ["industries/chocolate", "industries/bakery", "industries/ice-cream"],
  }),

  industry({
    slug: "industries/chocolate",
    name: "Cocoa & Chocolate",
    eyebrow: "Industry · Cocoa and chocolate",
    h1: "Cocoa and chocolate ingredients supplier",
    lead: "Natural and alkalized cocoa powders, cocoa butter, PGPR and lecithin, milk solids, sugars, polyols and flavours for chocolate and compound makers.",
    title: "Cocoa & Chocolate Ingredients Supplier in India | Manvanta",
    description:
      "Chocolate raw materials across India: natural and alkalized cocoa powder, black cocoa, cocoa butter, PGPR, soya lecithin, milk powders, icing sugar and maltitol.",
    keywords:
      "chocolate ingredients supplier India, cocoa and chocolate ingredients, chocolate raw material supplier Delhi, compound chocolate ingredients, alkalized cocoa powder supplier, natural cocoa powder supplier, black cocoa powder, cocoa butter supplier India, PGPR supplier, soya lecithin for chocolate, sugar-free chocolate maltitol, milk powder for chocolate, Manvanta Essentials",
    overviewTitle: "Ingredients for chocolate and compound makers",
    intro: [
      "Chocolate and compound coatings need consistent colour, flavour and flow. Manvanta Essentials supplies natural and alkalized cocoa powders from light brown to black, natural cocoa butter, and the emulsifiers PGPR and lecithin that control viscosity.",
      "Milk powders, milk fats, fine sugars, polyols for sugar-free chocolate and sweet brown flavours complete the recipe.",
    ],
    sections: [
      pick("Cocoa powder and cocoa butter", "Natural, alkalized, reddish, dark and black cocoa powders and natural cocoa butter.", "cocoa-powder"),
      pick("Emulsifiers", "PGPR and soya lecithin for chocolate viscosity and flow.", "emulsifiers", { name: /PGPR|Lecithin/ }),
      pick("Milk solids and fats", "Skimmed and whole milk powder, sweet whey powder, AMF and butter oil.", "dairy-ingredients", { name: /Skimmed|Whole Milk|Sweet Whey|Anhydrous|Butter Oil/ }),
      pick("Sugars", "Icing, pulverized and castor sugar and special particle size sucrose.", "sweeteners", { name: /Icing|Pulverized|Castor|Particle/ }),
      pick("Polyols for sugar-free chocolate", "Maltitol, erythritol and xylitol.", "polyols", { use: "Confectionery" }),
      pick("Flavours", "Vanillin, sweet brown and fatty mouthfeel flavours.", "flavours", { name: /Vanillin|Sweet Brown|Captarome/ }),
    ],
    industriesTitle: "Products we supply for",
    industries: [
      { name: "Chocolate and compound", text: "Cocoa powder, cocoa butter, PGPR, lecithin, milk solids and sugar." },
      { name: "Chocolate drinks", text: "Alkalized cocoa powders and carrageenan for chocolate milk.", to: "/industries/beverages" },
      { name: "Bakery fillings and coatings", text: "Cocoa powders and sweet brown flavours for cakes, biscuits and creams.", to: "/industries/bakery" },
      { name: "Ice cream", text: "Cocoa for chocolate ice cream and coatings.", to: "/industries/ice-cream" },
    ],
    faqs: [
      {
        q: "What is the difference between natural and alkalized cocoa powder?",
        a: "Alkalized (Dutch-processed) cocoa is treated to reduce acidity, which gives a darker colour and milder taste. Natural cocoa is lighter and more acidic. We list natural light brown, several alkalized shades and black cocoa.",
      },
      {
        q: "Do you supply cocoa butter?",
        a: "Yes, natural cocoa butter is listed with its origin.",
      },
      ...COMMON_FAQS,
    ],
    related: ["industries/confectionery", "industries/bakery", "industries/ice-cream"],
  }),

  industry({
    slug: "industries/indian-sweets",
    name: "Indian Sweets & Mithai",
    eyebrow: "Industry · Indian sweets and mithai",
    h1: "Mithai and Indian sweets ingredients supplier",
    lead: "Milk and mawa compound, milk powders, condensed milk, butter oil, sugars, cardamom and Indian flavours, colours and preservatives for sweet shops and mithai manufacturers.",
    title: "Mithai & Indian Sweets Ingredients Supplier in India | Manvanta",
    description:
      "Raw materials for mithai makers and sweet shops across India: mawa compound, skimmed milk powder, condensed milk, butter oil, sugars, cardamom flavour and colours.",
    keywords:
      "mithai ingredients supplier, Indian sweets raw material supplier, sweet shop raw material Delhi, mawa compound supplier, milk powder for sweets, condensed milk supplier India, butter oil supplier, cardamom flavour supplier, Indian ethnic flavours, sugar free mithai ingredients, food colour for sweets, Manvanta Essentials",
    overviewTitle: "Ingredients for sweet shops and mithai makers",
    intro: [
      "Manvanta Essentials supplies the dairy solids, sugars, flavours and colours that sweet shops and packaged mithai manufacturers buy in bulk: milk and mawa compound, skimmed and whole milk powder, condensed milk, butter oil and anhydrous milk fat.",
      "For packaged sweets with a longer shelf life, we also supply preservatives, food acids and polyols for sugar-free ranges. Every grade shows its country of origin and specifications are shared before you order.",
    ],
    sections: [
      pick("Milk solids and milk fats", "Milk and mawa compound, skimmed and whole milk powder, condensed milk, butter oil and AMF.", "dairy-ingredients", { name: /Mawa|Skimmed|Whole Milk|Condensed|Butter Oil|Anhydrous/ }),
      pick("Sugars and syrups", "Sucrose, icing, pulverized and castor sugar, dextrose, liquid glucose and invert syrup.", "sweeteners", { name: /Sugar Sucrose|Icing|Pulverized|Castor|Dextrose|Liquid Glucose|Invert/, not: /Particle|Cubes/ }),
      pick("Flavours", "Cardamom, Indian ethnic, vanillin and fruit flavours.", "flavours", { name: /Cardamom|Indian Ethnic|Vanillin|Fruit/ }),
      pick("Coconut, custard and inclusions", "Coconut powder, tutti frutti and custard powder.", "bakery-ingredients", { name: /Coconut|Tutti|Custard/ }),
      pick("Polyols for sugar-free sweets", "Maltitol, sorbitol, erythritol and xylitol.", "polyols", { use: "Confectionery" }),
      pick("Preservatives and acids", "Potassium sorbate, sorbic acid and citric acid.", "acids-preservatives", { name: /Sorbate|Sorbic|Citric/ }),
      pick("Colours", "Annatto and beta carotene.", "food-additives", { groups: ["Colours"] }),
    ],
    industriesTitle: "Products we supply for",
    industries: [
      { name: "Milk sweets", text: "Mawa compound, milk powders, condensed milk and sugars for barfi, peda and kalakand." },
      { name: "Ghee-based sweets", text: "Butter oil and anhydrous milk fat with sugars and cardamom flavour." },
      { name: "Sugar-free mithai", text: "Maltitol, sorbitol and erythritol, with sucralose and stevia.", to: "/industries/sugar-free" },
      { name: "Packaged sweets", text: "Preservatives and acids for longer shelf life, within FSSAI limits." },
    ],
    faqs: [
      {
        q: "Do you supply mawa compound for sweets?",
        a: "Yes. A milk and mawa compound (milk solids for sweets and bakery) is listed, along with skimmed and whole milk powder and condensed milk.",
      },
      {
        q: "Which sweeteners do you supply for sugar-free mithai?",
        a: "Maltitol, sorbitol, erythritol and xylitol, plus sucralose and stevia. Sugar-free claims must follow FSSAI labelling rules.",
      },
      ...COMMON_FAQS,
    ],
    related: ["industries/dairy", "industries/confectionery", "industries/sugar-free"],
  }),

  industry({
    slug: "industries/nutrition",
    name: "Protein & Nutrition Products",
    eyebrow: "Industry · Protein and nutrition",
    h1: "Protein powder and nutrition ingredients supplier",
    lead: "Whey and milk proteins, plant proteins, sugar-free sweeteners, maltodextrin, resistant starch, MCT oil, vitamins and minerals for protein powders, bars and health drinks.",
    title: "Protein Powder & Nutrition Ingredients Supplier in India",
    description:
      "Raw materials for protein powders, bars and health drinks across India: WPC 80, WPI 90, milk protein, pea and soy protein, sucralose, stevia, MCT oil and vitamins.",
    keywords:
      "protein powder raw material supplier, nutrition ingredients supplier India, whey protein bulk supplier, WPC 80 supplier India, WPI 90 supplier, pea protein isolate supplier, soy protein isolate supplier, protein bar ingredients, health drink ingredients, MCT oil supplier India, vitamin premix supplier, maltodextrin for sports nutrition, Manvanta Essentials",
    overviewTitle: "Ingredients for protein and nutrition brands",
    intro: [
      "Manvanta Essentials supplies the proteins, carbohydrates, sweeteners, fats and micronutrients that protein powder, protein bar and health drink manufacturers build their formulas on: whey protein concentrates, isolates and hydrolysate, milk proteins, and pea, soy, rice and yeast proteins.",
      "Sugar-free sweeteners, maltodextrin, resistant starch, MCT oil, vitamin premixes and calcium salts complete the formula. Specifications are shared before ordering so your R&D team can check protein content and solubility.",
    ],
    sections: [
      pick("Dairy proteins", "WPC 80, WPI 90 (instant and native), whey protein hydrolysate, milk protein concentrate and isolate, and caseinates.", "dairy-ingredients", { name: /WPC|WPI|Whey Protein|Hydrolysate|Milk Protein|Caseinate/ }),
      pick("Plant proteins", "Pea protein isolate and hydrolysate, isolated soy protein, brown rice protein and yeast protein.", "plant-proteins", { name: /Pea|Isolated Soy|Brown Rice|Yeast Protein/ }),
      pick("Sweeteners", "Sucralose, stevia, isomaltulose and fructose.", "sweeteners", { name: /Sucralose|Stevia|Isomaltulose|Fructose/ }),
      pick("Polyols", "Erythritol, xylitol and maltitol for sugar-free bars and drinks.", "polyols", { name: /Erythritol|Xylitol|Maltitol/ }),
      pick("Carbohydrates and fibre", "Maltodextrin and resistant starch.", "starch", { name: /Maltodextrin|Resistant/ }),
      pick("Malt extract", "Liquid malt extract for malted health drinks, cereals and nutrition bars.", "sweeteners", { name: /Malt Extract/ }),
      pick("Fats", "MCT oil.", "fatty-esters", { name: /MCT/ }),
      pick("Vitamins and minerals", "Vitamin premix, vitamin D powder, calcium carbonate and calcium phosphates.", "food-additives", { name: /Vitamin|Tricalcium|Dicalcium|Calcium Carbonate/ }),
      pick("Flavours", "Sweet brown, fruit, vanillin and sugar-reduction flavours.", "flavours", { name: /Sweet Brown|Fruit|Vanillin|TasteGem/ }),
    ],
    industriesTitle: "Products we supply for",
    industries: [
      { name: "Protein powders", text: "WPC 80, WPI 90, plant proteins, sweeteners and flavours." },
      { name: "Protein bars", text: "Milk and whey proteins, polyols, glucose syrup and fibres." },
      { name: "Health and malt drinks", text: "Milk powders, maltodextrin, malt extract, vitamins and minerals.", to: "/industries/beverages" },
      { name: "Nutraceuticals", text: "Pharmacopoeia-grade sugars and sorbitol, calcium salts and proteins.", to: "/industries/pharma" },
    ],
    faqs: [
      {
        q: "Which whey proteins do you supply?",
        a: "WPC 34/35, WPC 80 (regular and instant), WPCF 80, WPI 90 (instant and native), whey protein hydrolysate, milk protein concentrate and milk protein isolate.",
      },
      {
        q: "Do you supply plant proteins for vegan protein powders?",
        a: "Yes: pea protein isolate and hydrolysate, isolated soy protein, brown rice protein and yeast protein. Please confirm vegan suitability from each grade's documents.",
      },
      ...COMMON_FAQS,
    ],
    related: ["industries/plant-based", "industries/sugar-free", "industries/pharma"],
  }),

  industry({
    slug: "industries/plant-based",
    name: "Plant-Based Foods",
    eyebrow: "Industry · Plant-based foods",
    h1: "Plant-based food ingredients supplier",
    lead: "Soy, pea, wheat, rice and yeast proteins, textured soy, methylcellulose binders, gums, starches and lecithin for plant-based meat, dairy alternatives and vegan foods.",
    title: "Plant-Based Food Ingredients Supplier in India | Manvanta",
    description:
      "Ingredients for plant-based meat, dairy alternatives and vegan foods across India: soy and pea protein, textured soy (TVP), wheat gluten, methylcellulose and gums.",
    keywords:
      "plant based food ingredients supplier, plant based meat ingredients India, vegan food ingredients supplier, textured soy protein supplier, TVP supplier India, pea protein supplier India, soy protein isolate supplier, vital wheat gluten supplier, methylcellulose for plant based meat, dairy alternative ingredients, Manvanta Essentials",
    overviewTitle: "Ingredients for plant-based and vegan foods",
    intro: [
      "Plant-based meat and dairy alternatives depend on protein, binding and texture. Manvanta Essentials supplies soy, pea, rice, wheat and yeast proteins, textured soy protein (TVP and nuggets), methylcellulose for binding, and gums and starches that build bite and creaminess.",
      "Lecithin, MCT oil, savoury enhancers and calcium and vitamin fortification complete most formulas. Please confirm vegan suitability for each grade from its documents.",
    ],
    sections: [
      pick("Plant proteins", "Soy protein isolate and concentrate, textured soy, soy flours, pea protein, vital wheat gluten, brown rice and yeast protein.", "plant-proteins"),
      pick("Binders and gums", "Methylcellulose (including a meat-binding grade), HPMC, gellan and xanthan gum.", "gums", { name: /Methylcellulose|HPMC|Gellan|Xanthan/ }),
      pick("Starches", "Modified starches, tapioca and potato starch, and a vegan emulsified-sauce starch.", "starch", { name: /Mayofix|Tapioca|Potato|Modified Starch/ }),
      pick("Emulsifiers", "Soya lecithin.", "emulsifiers", { name: /Lecithin/ }),
      pick("Savoury taste", "Yeast extract and soy sauce powder.", "flavours", { name: /Yeast Extract|Soy Sauce/ }),
      pick("Fortification", "Vitamin premix, vitamin D and calcium salts.", "food-additives", { name: /Vitamin|Tricalcium|Calcium Carbonate/ }),
      pick("Tofu coagulant", "Calcium sulphate (INS 516), the traditional coagulant for firm tofu, which also adds calcium.", "food-additives", { name: /Calcium Sulphate/ }),
    ],
    industriesTitle: "Products we supply for",
    industries: [
      { name: "Plant-based meat", text: "Textured soy, soy and pea protein, wheat gluten and methylcellulose binder." },
      { name: "Dairy alternatives", text: "Pea and soy protein, gellan, HPMC, lecithin and calcium fortification." },
      { name: "Vegan sauces and spreads", text: "Emulsified-sauce starch, xanthan gum and savoury enhancers." },
      { name: "Protein products", text: "Plant proteins for powders, bars and drinks.", to: "/industries/nutrition" },
    ],
    faqs: [
      {
        q: "Do you supply textured soy protein (TVP)?",
        a: "Yes. Textured soy protein is listed as TVP and nuggets, with isolated soy protein, soy protein concentrate and soy flours.",
      },
      {
        q: "What binds plant-based burgers and nuggets?",
        a: "Methylcellulose is widely used as a binder in plant-based meat. We list a methylcellulose grade for binding, alongside gums and starches.",
      },
      ...COMMON_FAQS,
    ],
    related: ["industries/nutrition", "industries/food-processing", "industries/dairy"],
  }),

  industry({
    slug: "industries/sugar-free",
    name: "Sugar-Free & Reduced-Sugar",
    eyebrow: "Industry · Sugar-free and reduced-sugar foods",
    h1: "Sugar-free and reduced-sugar ingredients supplier",
    lead: "Polyols, sucralose, stevia, isomalt and isomaltulose, sugar-reduction flavours, fibres and gums for sugar-free sweets, drinks, bakery and dairy.",
    title: "Sugar-Free Ingredients Supplier India | Polyols, Sucralose & Stevia",
    description:
      "Ingredients for sugar-free and reduced-sugar foods across India: erythritol, maltitol, xylitol, sorbitol, isomalt, sucralose, stevia, fibres and sugar-reduction flavours.",
    keywords:
      "sugar free ingredients supplier India, sugar reduction ingredients, polyols supplier India, erythritol supplier, maltitol supplier, sucralose supplier India, stevia supplier India, isomalt supplier, sugar free sweetener for bakery, low sugar beverage ingredients, diabetic friendly ingredients supplier, Manvanta Essentials",
    overviewTitle: "Ingredients for sugar-free and reduced-sugar ranges",
    intro: [
      "Taking sugar out of a product removes sweetness, bulk and texture together. Manvanta Essentials supplies polyols to replace bulk, high-intensity sweeteners such as sucralose and stevia to restore sweetness, and fibres, resistant starch and gums to rebuild body.",
      "Sugar-reduction flavours help close the remaining taste gap. Sugar-free and low-sugar claims must follow FSSAI labelling and claims regulations.",
    ],
    sections: [
      pick("Polyols", "Erythritol, maltitol, xylitol and sorbitol.", "polyols"),
      pick("Sweeteners", "Sucralose, stevia, isomalt and isomaltulose.", "sweeteners", { name: /Sucralose|Stevia|Isomalt/ }),
      pick("Sugar-reduction flavours", "Flavours designed to help reduce sugar.", "flavours", { name: /TasteGem/ }),
      pick("Fibres and resistant starch", "Resistant starch for body and fibre content.", "starch", { name: /Resistant/ }),
      pick("Bakery fibres", "Wheat and soy fibre.", "bakery-ingredients", { name: /Fibres/ }),
      pick("Gums for body", "Gum acacia, xanthan and CMC.", "gums", { name: /Acacia|Xanthan|CMC/ }),
    ],
    industriesTitle: "Products we supply for",
    industries: [
      { name: "Sugar-free sweets and chocolate", text: "Maltitol, isomalt and erythritol.", to: "/industries/confectionery" },
      { name: "Reduced-sugar drinks", text: "Sucralose, stevia, erythritol and gums.", to: "/industries/beverages" },
      { name: "Sugar-free bakery", text: "Polyols, sucralose, fibres and resistant starch.", to: "/industries/bakery" },
      { name: "Sugar-free mithai", text: "Maltitol and sorbitol with sucralose.", to: "/industries/indian-sweets" },
    ],
    faqs: [
      {
        q: "Which polyol should I use?",
        a: "It depends on the product. Our buyer guide compares sorbitol, maltitol, erythritol, xylitol and isomalt by sweetness and typical use.",
      },
      {
        q: "Do you supply sucralose and stevia?",
        a: "Yes. Sucralose (including USP grade) and stevia Reb A grades are listed, with their origin shown.",
      },
      ...COMMON_FAQS,
    ],
    related: ["industries/confectionery", "industries/beverages", "industries/nutrition"],
  }),

  industry({
    slug: "industries/food-processing",
    name: "Food Processing, Snacks & Sauces",
    eyebrow: "Industry · Food processing",
    h1: "Food processing ingredients and chemicals supplier",
    lead: "Flavour enhancers, seasonings, starches, thickeners, proteins, phosphates, acids and preservatives for snack, namkeen, sauce, ready-meal and meat processors.",
    title: "Food Processing Ingredients & Chemicals Supplier in India",
    description:
      "Food processing raw materials across India: MSG, I+G, yeast extract, seasonings, modified starch, xanthan, soy protein, TVP, STPP, silica and food preservatives.",
    keywords:
      "food processing ingredients supplier, food processing chemicals supplier, food raw material supplier, namkeen ingredients supplier, snack seasoning supplier, MSG supplier India, I+G supplier, yeast extract supplier, sauce thickener supplier, modified starch for sauces, STPP supplier, food grade phosphate supplier, soy protein for meat analogue, TVP supplier India, anti-caking agent silica, Manvanta Essentials",
    overviewTitle: "Ingredients and chemicals for food processors",
    intro: [
      "Savoury processors buy a long list: flavour enhancers and seasonings for snacks and namkeen, starches and gums for sauces and soups, proteins for meat and plant-based products, and the phosphates, acids and preservatives that hold quality and shelf life.",
      "Manvanta Essentials supplies these food processing ingredients and food-grade chemicals together, with origin on every grade and specifications on request.",
    ],
    sections: [
      pick("Flavour enhancers and seasonings", "MSG, I+G, yeast extract, soy sauce powder, seasoning blends and savoury flavours.", "flavours", { use: "Savoury" }),
      pick("Starches for sauces and snacks", "Native, modified and wheat starches for sauces, dressings, batters and snacks.", "starch", { use: ["Savoury", "Spreads"] }),
      pick("Thickeners and binders", "Xanthan, guar, CMC, carrageenan and methylcellulose for sauces and meat binding.", "gums", { use: "Savoury" }),
      pick("Proteins", "Soy protein isolate and concentrate, TVP and nuggets, soy flour and yeast protein.", "plant-proteins", { use: "Savoury" }),
      pick("Phosphates and processing aids", "STPP, TCP, silica anti-caking agent and colours.", "food-additives", { use: "Savoury" }),
      pick("Acids, preservatives and antioxidants", "Acetic, citric and lactic acid, sodium benzoate and TBHQ/BHA.", "acids-preservatives", { use: "Savoury" }),
    ],
    industriesTitle: "Products we supply for",
    industries: [
      { name: "Snacks and namkeen", text: "Seasonings, MSG, I+G, starches, antioxidants and anti-caking silica.", to: "/industries/snacks-namkeen" },
      { name: "Sauces, ketchups and dressings", text: "Modified starch, xanthan, acetic and citric acid and sodium benzoate.", to: "/industries/sauces-condiments" },
      { name: "Soups and ready meals", text: "Yeast extract, savoury flavours, starches and thickeners." },
      { name: "Meat and plant-based products", text: "STPP, methylcellulose, soy protein and TVP." },
      { name: "Pickles and chutneys", text: "Acetic and citric acid and sodium benzoate." },
    ],
    faqs: [
      {
        q: "Do you supply MSG and I+G?",
        a: "Yes. Monosodium glutamate (MSG) and I+G (disodium inosinate and guanylate) are listed, with yeast extract, soy sauce powder and seasoning blends.",
      },
      {
        q: "Which chemicals do you supply for food processing?",
        a: "Food-grade acids, preservatives, antioxidants, phosphates such as STPP and TCP, silica and processing aids. We supply food-grade chemicals only.",
      },
      ...COMMON_FAQS,
    ],
    related: ["industries/snacks-namkeen", "industries/sauces-condiments", "industries/plant-based"],
  }),

  industry({
    slug: "industries/snacks-namkeen",
    name: "Snacks & Namkeen",
    eyebrow: "Industry · Snacks and namkeen",
    h1: "Namkeen and snack ingredients supplier in India",
    lead: "Seasonings, flavour enhancers, starches, antioxidants for frying oil, anti-caking agents and colours for namkeen, chips, extruded snack and bhujia makers.",
    title: "Namkeen & Snack Ingredients Supplier in India | Seasonings, TBHQ",
    description:
      "Raw materials for namkeen and snack makers across India: seasoning blends, MSG, I+G, yeast extract, potato and tapioca starch, TBHQ/BHA, silica, citric acid and annatto.",
    keywords:
      "namkeen ingredients supplier, snack ingredients supplier India, namkeen raw material supplier Delhi, snack seasoning supplier, chips seasoning supplier, MSG supplier for snacks, I+G supplier, TBHQ supplier India, antioxidant for frying oil, potato starch for snacks, tapioca starch for extruded snacks, anti-caking agent for seasoning, silica anti-caking, bhujia ingredients, Manvanta Essentials",
    overviewTitle: "Ingredients for namkeen and snack makers",
    intro: [
      "Namkeen and snack lines run on a few critical inputs: a seasoning that tastes the same in every pack, starches that give crunch and expansion, an antioxidant that keeps frying oil and finished snacks from going rancid, and an anti-caking agent that keeps seasoning free-flowing.",
      "Manvanta Essentials supplies these together, from seasoning blends and flavour enhancers to TBHQ/BHA, silica, food acids and colours, with the country of origin on every grade and specifications shared before you order.",
    ],
    sections: [
      pick("Seasonings and flavour enhancers", "Seasoning blends, MSG, I+G, yeast extract, soy sauce powder and savoury and Indian ethnic flavours.", "flavours", { use: "Savoury" }),
      pick("Starches for crunch and expansion", "Potato, tapioca, maize and wheat starches and corn flour for chips, extruded snacks, coatings and batters.", "starch", { name: /Potato|Tapioca|Maize|Corn Flour|Wheat Starch/ }),
      pick("Antioxidants and acids", "TBHQ/BHA to slow rancidity in frying oils and fats, with citric and acetic acid for tangy seasonings.", "acids-preservatives", { name: /TBHQ|Citric|Acetic/ }),
      pick("Anti-caking agents and colours", "Silica powder and tricalcium phosphate to keep seasonings free-flowing, and annatto colour.", "food-additives", { name: /Silica|Tricalcium|Annatto/ }),
      pick("Proteins for snacks", "Textured soy protein, soy protein and defatted soy flour for protein snacks and coatings.", "plant-proteins", { use: "Savoury" }),
    ],
    industriesTitle: "Snacks we supply for",
    industries: [
      { name: "Namkeen and bhujia", text: "Seasonings, Indian ethnic flavours, antioxidants for frying oil and citric acid." },
      { name: "Potato chips and wafers", text: "Seasoning blends, MSG, I+G, yeast extract and anti-caking silica." },
      { name: "Extruded and puffed snacks", text: "Tapioca, maize and potato starches with seasonings and colours." },
      { name: "Coated nuts and peanuts", text: "Starches and corn flour for coatings, seasonings and TBHQ/BHA." },
      { name: "Protein snacks", text: "Textured soy protein and soy flour.", to: "/industries/plant-based" },
    ],
    faqs: [
      {
        q: "Which antioxidant is used for namkeen frying oil?",
        a: "TBHQ and BHA are the common antioxidants for frying oils and fats in snacks. Our catalogue lists a TBHQ/BHA grade (INS 319/320); permitted use and levels are set by FSSAI.",
      },
      {
        q: "Do you supply seasoning for chips and namkeen?",
        a: "Yes. Seasoning blends, MSG, I+G, yeast extract, soy sauce powder and savoury and Indian ethnic flavours are in the catalogue. Share your product and target taste and we will suggest grades to sample.",
      },
      {
        q: "How do I stop seasoning from caking?",
        a: "Anti-caking agents such as silica powder (INS 551) or tricalcium phosphate (INS 341(iii)) help seasonings and salt stay free-flowing. Storage humidity and packaging matter too.",
      },
      ...COMMON_FAQS,
    ],
    related: ["industries/food-processing", "industries/sauces-condiments", "industries/indian-sweets"],
  }),

  industry({
    slug: "industries/sauces-condiments",
    name: "Sauces, Ketchup & Pickles",
    eyebrow: "Industry · Sauces and condiments",
    h1: "Sauce, ketchup and pickle ingredients supplier in India",
    lead: "Thickeners, modified and native starches, food acids, preservatives, flavour enhancers and caramel colour for sauce, ketchup, chutney, mayonnaise-style dressing and pickle makers.",
    title: "Sauce & Ketchup Ingredients Supplier India | Xanthan, Acids",
    description:
      "Raw materials for sauces, ketchups, chutneys and pickles across India: xanthan and guar gum, modified starch, acetic and citric acid, sodium benzoate, MSG and caramel.",
    keywords:
      "sauce ingredients supplier, ketchup ingredients supplier India, ketchup raw material, sauce thickener supplier, xanthan gum for sauces, modified starch for ketchup, acetic acid supplier, citric acid for sauces, sodium benzoate for ketchup, pickle preservative supplier, chutney ingredients, mayonnaise stabiliser, condiments ingredients supplier Delhi, Manvanta Essentials",
    overviewTitle: "Ingredients for sauce, ketchup and pickle makers",
    intro: [
      "Sauces and condiments depend on three things staying constant: viscosity that holds through filling and shelf life, an acidity that sets taste and safety, and preservation suited to that pH. Thickening gums and starches, food acids and preservatives do most of that work.",
      "Manvanta Essentials supplies the thickeners, acids, preservatives and flavour enhancers condiment makers buy, with origin shown on every grade and specifications shared on request.",
    ],
    sections: [
      pick("Thickeners and stabilisers", "Xanthan gum, guar gum and sodium CMC for body, cling and stability.", "gums", { name: /Xanthan|Guar|CMC/ }),
      pick("Starches", "Native and modified starches for ketchups, sauces, dressings and fillings.", "starch", { use: ["Savoury", "Spreads"], not: /Maltodextrin|FOODSTAR|Pure Cote/ }),
      pick("Acids and preservatives", "Acetic, citric and lactic acid for acidity, and sodium benzoate and potassium sorbate for acidic products.", "acids-preservatives", { use: ["Savoury", "Spreads"] }),
      pick("Flavour enhancers", "MSG, I+G, yeast extract, soy sauce powder and savoury flavours.", "flavours", { name: /Monosodium|I \+ G|Yeast Extract|Soy Sauce|Savoury Flavours/ }),
      pick("Sweeteners and colour", "Burnt sugar (caramel) for colour and sugars and syrups for sweet sauces.", "sweeteners", { name: /Burnt Sugar|Liquid Glucose|Invert/ }),
    ],
    industriesTitle: "Products we supply for",
    industries: [
      { name: "Tomato ketchup and sauces", text: "Modified starch, xanthan, acetic and citric acid and sodium benzoate." },
      { name: "Chutneys and dips", text: "Xanthan, guar, citric acid and preservatives." },
      { name: "Pickles", text: "Acetic, citric and lactic acid and sodium benzoate." },
      { name: "Soy, chilli and Chinese sauces", text: "Caramel colour, MSG, soy sauce powder, starches and xanthan." },
      { name: "Mayonnaise-style dressings", text: "Xanthan and guar gum with food acids and sorbates." },
    ],
    faqs: [
      {
        q: "Which preservative is used in ketchup and sauces?",
        a: "Sodium benzoate (INS 211) is the usual choice for acidic sauces and ketchup, sometimes with potassium sorbate (INS 202). Permitted use and levels are set by FSSAI for each product.",
      },
      {
        q: "Which thickener is best for sauces?",
        a: "Xanthan gum is widely used because it keeps viscosity across heat, acid and salt; modified starches add body and a glossy texture. Many sauces use both. Ask for samples to test in your recipe.",
      },
      {
        q: "Do you supply acetic acid for pickles and sauces?",
        a: "Yes. Food-grade acetic acid (INS 260) is in the catalogue, along with citric and lactic acid.",
      },
      ...COMMON_FAQS,
    ],
    related: ["industries/food-processing", "industries/snacks-namkeen", "industries/beverages"],
  }),

  industry({
    slug: "industries/pharma",
    name: "Pharma & Nutraceuticals",
    eyebrow: "Industry · Pharma and nutraceuticals",
    h1: "Pharmaceutical and nutraceutical raw materials",
    lead: "IP, BP and USP grade sugars, sucralose (USP 36), sorbitol (IP), maltodextrin, calcium salts, glycerine, propylene glycol, proteins and vitamin premixes.",
    title: "Pharma Raw Material Supplier India | IP, BP & USP Grade Sugars",
    description:
      "Raw materials for pharma and nutraceutical makers across India: IP/BP/USP sugars, USP sucralose, IP sorbitol, maltodextrin, DCP, calcium carbonate and proteins.",
    keywords:
      "pharmaceutical raw material supplier India, pharma raw material supplier Delhi, IP grade sugar supplier, BP grade sugar, USP grade sucrose, USP sucralose supplier, sorbitol IP supplier, sorbitol 70% solution supplier, maltodextrin for pharma, dicalcium phosphate supplier, calcium carbonate supplier, nutraceutical ingredients supplier, whey protein isolate supplier, vitamin premix supplier, Manvanta Essentials",
    overviewTitle: "Raw materials for pharma and nutraceutical makers",
    intro: [
      "Manvanta Essentials supplies pharmacopoeia-grade sugars (IP, BP and USP), sucralose in USP 36 grade and sorbitol in IP grade, along with maltodextrin, dicalcium phosphate, calcium carbonate, glycerine and propylene glycol that are used in tablets, syrups and supplements.",
      "Each product page states its grade. Grades not marked IP, BP or USP are food grade, so please confirm the pharmacopoeia grade your product needs when you enquire.",
    ],
    sections: [
      {
        title: "Pharmacopoeia grades (IP / BP / USP)",
        text: "Sugars, sucralose and sorbitol offered in IP, BP or USP grades.",
        family: fam("sweeteners"),
        items: ALL_ITEMS.filter((i) => /\b(IP|BP|USP)\b/.test(i.grade ?? "")),
      },
      pick("Other materials used in pharma", "Maltodextrin, used as a carrier and filler in powders and tablets.", "starch", { use: "Pharma" }),
      pick("Calcium salts and processing aids", "Dicalcium phosphate, calcium carbonate, glycerine and propylene glycol.", "food-additives", { use: "Pharma" }),
      pick("Proteins for nutraceuticals", "Whey protein concentrates, isolates and hydrolysate and milk protein isolate.", "dairy-ingredients", { name: /WPC 80|WPI|Hydrolysate|Isolate/ }),
      pick("Vitamins", "Vitamin D powder and vitamin premixes.", "food-additives", { groups: ["Vitamins"] }),
    ],
    industriesTitle: "Products we supply for",
    industries: [
      { name: "Syrups and suspensions", text: "IP/BP/USP sucrose, sorbitol 70% solution, glycerine and sucralose." },
      { name: "Tablets and powders", text: "Dicalcium phosphate, calcium carbonate, maltodextrin and fine sugars." },
      { name: "Nutraceuticals and supplements", text: "Whey and milk proteins, vitamins and sugar-free sweeteners." },
    ],
    faqs: [
      {
        q: "Are all your materials pharmacopoeia grade?",
        a: "No. Only grades marked IP, BP or USP on their product page are pharmacopoeia grades; the rest are food grade. Your quality team should confirm a grade's suitability from its specification.",
      },
      {
        q: "Do you supply sorbitol 70% solution?",
        a: "Yes. Sorbitol is offered as powder and 70% solution, in food grade and IP grade.",
      },
      ...COMMON_FAQS,
    ],
    related: ["industries/beverages", "industries/food-processing", "industries/confectionery"],
  }),

  industry({
    slug: "industries/cosmetics-personal-care",
    name: "Cosmetics & Personal Care",
    eyebrow: "Industry · Cosmetics and personal care",
    h1: "Raw materials for cosmetics and personal care makers in India",
    lead: "Glycerine, sorbitol, propylene glycol, xanthan gum, HPMC, food acids, cocoa butter, MCT oil, calcium carbonate and starches for cream, lotion, toothpaste, soap and hair care makers.",
    title: "Cosmetic Raw Materials Supplier India | Glycerine, Sorbitol, Gums",
    description:
      "Raw materials for cosmetics, toothpaste and personal care makers across India: glycerine, sorbitol, propylene glycol, xanthan, HPMC, citric and lactic acid, cocoa butter and MCT oil.",
    keywords:
      "cosmetic raw materials supplier India, cosmetic raw material supplier Delhi, personal care raw materials, glycerine supplier for cosmetics, sorbitol supplier for toothpaste, propylene glycol supplier, xanthan gum for cosmetics, HPMC supplier, cocoa butter supplier, MCT oil supplier, toothpaste raw materials, soap raw materials, Manvanta Essentials",
    overviewTitle: "Materials cosmetic and personal care makers buy from us",
    intro: [
      "Many creams, lotions, gels, toothpastes and soaps are built on materials that are also used in food and pharma: humectants such as glycerine and sorbitol, thickeners such as xanthan gum and HPMC, acids to set the pH, and butters and oils for a soft feel.",
      "Manvanta Essentials supplies these in the grade stated on each product page (food grade, or IP, BP or USP where marked); we do not sell a separately labelled cosmetic grade. Specifications and certificates of analysis are shared on request so your quality team can approve each grade.",
    ],
    sections: [
      pick("Humectants and solvents", "Glycerine and propylene glycol to hold moisture and dissolve actives.", "food-additives", { name: /Glycerine|Propylene/ }),
      pick("Sorbitol", "Sorbitol, a humectant and base in toothpaste and creams, in food and IP grade.", "polyols", { name: /Sorbitol/ }),
      pick("Thickeners and gelling agents", "Xanthan gum, HPMC, methylcellulose and sodium CMC for gels, washes, shampoos and toothpaste.", "gums", { name: /Xanthan|HPMC|Methylcellulose|CMC/ }),
      pick("Acids and preservatives", "Citric and lactic acid to adjust pH, and sodium benzoate and potassium sorbate for low-pH products.", "acids-preservatives", { name: /Citric|Lactic|Benzoate|Potassium Sorbate/ }),
      pick("Butters and oils", "Natural cocoa butter for lip balms and body butters.", "cocoa-powder", { name: /Cocoa Butter/ }),
      pick("Emollient oils", "MCT oil, a light, clear emollient and carrier oil.", "fatty-esters", { name: /MCT/ }),
      pick("Powders and fillers", "Calcium carbonate for toothpaste and powders.", "food-additives", { name: /Calcium Carbonate/ }),
    ],
    industriesTitle: "Products we supply for",
    industries: [
      { name: "Creams and lotions", text: "Glycerine, propylene glycol, xanthan gum, MCT oil and cocoa butter." },
      { name: "Toothpaste and oral care", text: "Sorbitol, glycerine, sodium CMC and calcium carbonate." },
      { name: "Face washes, gels and shampoos", text: "Xanthan gum, HPMC, citric and lactic acid." },
      { name: "Lip balms and body butters", text: "Natural cocoa butter and MCT oil." },
      { name: "Soaps", text: "Glycerine and sorbitol." },
    ],
    faqs: [
      {
        q: "Do you supply cosmetic-grade raw materials?",
        a: "We supply food-grade and, where marked, IP, BP or USP-grade materials that cosmetic makers commonly use. We do not sell a separately labelled cosmetic grade; your quality team should approve each grade from its specification.",
      },
      {
        q: "Can food-grade glycerine be used in cosmetics?",
        a: "Food-grade and IP-grade glycerine are widely used in creams, lotions, soaps and toothpaste. Confirm the specification meets your product's requirements and the relevant rules and standards.",
      },
      {
        q: "Which rules apply to cosmetics in India?",
        a: "Cosmetics are regulated under the Drugs and Cosmetics Act, 1940 and the Cosmetics Rules, 2020, overseen by CDSCO, and many ingredients have BIS standards. Check them for your product.",
      },
      ...COMMON_FAQS,
    ],
    related: ["industries/pharma", "industries/food-processing", "industries/plant-based"],
  }),

  industry({
    slug: "industries/meat-poultry",
    name: "Meat & Poultry Processing",
    eyebrow: "Industry · Meat and poultry",
    h1: "Meat and poultry processing ingredients supplier in India",
    lead: "Phosphates, soy proteins, carrageenan, starches, binders and seasonings for sausage, nugget, kebab, ham, marinated and coated meat and poultry makers.",
    title: "Meat & Poultry Processing Ingredients Supplier India | STPP, Soy",
    description:
      "Ingredients for meat and poultry processors across India: STPP, isolated soy protein, textured soy, carrageenan, starches, MSG, yeast extract and seasonings.",
    keywords:
      "meat processing ingredients supplier India, poultry processing ingredients, STPP for meat, sodium tripolyphosphate for chicken, phosphate for meat moisture, soy protein for sausages, isolated soy protein for meat, textured soy protein for kebab, carrageenan for meat, binder for chicken nuggets, starch for meat products, seasoning for chicken, meat processing chemicals Delhi, Manvanta Essentials",
    overviewTitle: "Ingredients for meat and poultry processors",
    intro: [
      "Processed meat and poultry products depend on a few functional ingredients: phosphates and proteins to hold water and bind, hydrocolloids and starches to keep texture through cooking and freezing, and seasonings that carry flavour. Coated products add batter and breading starches.",
      "Manvanta Essentials supplies these functional ingredients to sausage, nugget, kebab, ham and marinated-meat makers across India, with origin shown on every grade and specifications shared on request. We do not supply meat or casings.",
    ],
    sections: [
      pick("Phosphates", "Sodium tripolyphosphate (STPP, INS 451(i)) for water holding, yield and a juicier bite in whole-muscle and emulsified products.", "food-additives", { name: /Tripolyphosphate/ }),
      pick("Soy proteins", "Isolated soy protein, soy protein concentrate and textured soy for binding, emulsion stability and extended products.", "plant-proteins", { name: /Isolated Soy|Soy Protein Concentrate|Textured Soy/ }),
      pick("Binders and gelling agents", "Carrageenan for injected and emulsified products, guar gum and methylcellulose for binding formed products.", "gums", { name: /86119A|Guar Gum|Methylcellulose MX/ }),
      pick("Starches for binding and coating", "Maize, tapioca and potato starch, corn flour and coating starch for formed products, batters and breading.", "starch", { name: /Maize Starch|Corn Flour|Tapioca|Potato Starch|Pure Cote/ }),
      pick("Flavour enhancers and seasonings", "MSG, I+G, yeast extract, seasoning blends and savoury flavours for marinades, sausages and coated products.", "flavours", { name: /Monosodium|I \+ G|Yeast Extract|Seasoning Blends|Savoury Flavours/ }),
      pick("Batter ingredients", "Egg powder for batters, coatings and binding.", "bakery-ingredients", { name: /Egg Powder/ }),
    ],
    industriesTitle: "Products we supply for",
    industries: [
      { name: "Sausages, frankfurters and salami", text: "STPP, isolated soy protein, carrageenan, starches and seasonings." },
      { name: "Nuggets, patties and kebabs", text: "Textured soy, soy protein concentrate, methylcellulose, starches and seasoning blends." },
      { name: "Ham and whole-muscle products", text: "STPP and carrageenan for brine injection and yield." },
      { name: "Marinated and tandoori products", text: "Seasoning blends, Indian ethnic flavours, MSG and yeast extract." },
      { name: "Coated and fried products", text: "Coating starches, corn flour, egg powder and seasonings.", to: "/industries/frozen-foods" },
    ],
    faqs: [
      {
        q: "Why is STPP used in meat and poultry?",
        a: "Sodium tripolyphosphate helps muscle proteins hold water, which improves yield, juiciness and texture in chicken, ham and sausages. Permitted products and maximum levels are set by FSSAI, so check the current additive schedule for your product.",
      },
      {
        q: "Which soy protein is used in sausages and nuggets?",
        a: "Isolated soy protein is used where strong emulsion and gel strength are needed, such as sausages. Soy protein concentrate and textured soy are used for binding and texture in nuggets, patties and kebabs.",
      },
      {
        q: "Do you supply carrageenan for meat products?",
        a: "Yes. Our catalogue includes carrageenan grades for savoury and dairy use. Tell us your product and process (injection, tumbling or emulsion) and we will suggest grades to sample.",
      },
      ...COMMON_FAQS,
    ],
    related: ["industries/frozen-foods", "industries/plant-based", "industries/food-processing"],
  }),

  industry({
    slug: "industries/noodles-pasta",
    name: "Noodles & Pasta",
    eyebrow: "Industry · Noodles and pasta",
    h1: "Noodle and pasta ingredients supplier in India",
    lead: "Guar gum, sodium CMC, alkaline salts, phosphates, wheat gluten, starches, frying-oil antioxidants and seasoning ingredients for instant noodle, hakka noodle, vermicelli and pasta makers.",
    title: "Noodles & Pasta Ingredients Supplier India | Guar, CMC, Seasoning",
    description:
      "Ingredients for noodle and pasta makers across India: guar gum, sodium CMC, potassium carbonate, STPP, vital wheat gluten, starches, TBHQ and seasoning materials.",
    keywords:
      "noodles ingredients supplier India, instant noodles raw material, noodle improver ingredients, guar gum for noodles, CMC for noodles, potassium carbonate for noodles, kansui salt, wheat gluten for pasta, tapioca starch for noodles, TBHQ for instant noodles, noodle seasoning ingredients, tastemaker ingredients, MSG supplier, pasta ingredients supplier, Manvanta Essentials",
    overviewTitle: "Ingredients for noodle and pasta makers",
    intro: [
      "Noodle and pasta quality comes down to the dough: how firm and elastic the strands are, how they hold up in boiling water, and, for instant noodles, how they fry and rehydrate. Gums, alkaline salts, phosphates, gluten and starches shape that texture, while antioxidants protect fried noodles and seasoning ingredients go into the tastemaker sachet.",
      "Manvanta Essentials supplies these to noodle, vermicelli and pasta plants across India, with origin shown for every grade and specifications shared on request. We do not supply wheat flour or semolina.",
    ],
    sections: [
      pick("Gums for texture", "Guar gum and sodium CMC for firmer, smoother strands, less breakage and better rehydration.", "gums", { name: /Guar Gum|CMC/ }),
      pick("Alkaline salts and phosphates", "Potassium carbonate, the alkaline salt behind springy yellow noodles, and STPP for texture.", "food-additives", { name: /Potassium Carbonate|Tripolyphosphate/ }),
      pick("Wheat gluten", "Vital wheat gluten to strengthen weaker flours for noodles and pasta.", "plant-proteins", { name: /Vital Wheat Gluten/ }),
      pick("Starches", "Tapioca and potato starch for a smooth, elastic bite, and maltodextrin as a carrier in seasoning.", "starch", { name: /Tapioca|Potato Starch|Maltodextrin/ }),
      pick("Antioxidant for fried noodles", "TBHQ / BHA to slow rancidity in the frying oil and in fried instant noodles.", "acids-preservatives", { name: /TBHQ/ }),
      pick("Seasoning and tastemaker ingredients", "MSG, I+G, yeast extract, soy sauce powder, seasoning blends and savoury flavours.", "flavours", { name: /Monosodium|I \+ G|Yeast Extract|Soy Sauce|Seasoning Blends|Savoury Flavours/ }),
      pick("Anti-caking agent", "Silica powder (INS 551) to keep seasoning powder free-flowing in the sachet.", "food-additives", { name: /Silica/ }),
    ],
    industriesTitle: "Products we supply for",
    industries: [
      { name: "Instant fried noodles", text: "Guar gum, CMC, potassium carbonate, STPP, TBHQ and tastemaker ingredients." },
      { name: "Hakka and dry noodles", text: "Guar gum, potassium carbonate, tapioca starch and wheat gluten." },
      { name: "Vermicelli and seviyan", text: "Guar gum, CMC and starches for strands that stay separate." },
      { name: "Pasta and macaroni", text: "Vital wheat gluten and starches." },
      { name: "Seasoning sachets", text: "MSG, I+G, yeast extract, seasoning blends, maltodextrin and silica.", to: "/industries/snacks-namkeen" },
    ],
    faqs: [
      {
        q: "Which gum is used in instant noodles?",
        a: "Guar gum and sodium CMC are the gums most often used in instant noodles, for firmer strands, less breakage and better rehydration. Both are in our catalogue; ask for samples to trial in your dough.",
      },
      {
        q: "What is kansui and do you supply it?",
        a: "Kansui is the alkaline salt solution, usually potassium and sodium carbonate, that gives ramen-style noodles their yellow colour and springy bite. We supply potassium carbonate; your R&D team sets the blend.",
      },
      {
        q: "Why is TBHQ used in instant noodles?",
        a: "Instant noodles are usually fried, and TBHQ slows the oxidation of the oil they absorb, which helps prevent rancid flavours during shelf life. Permitted use and levels are set by FSSAI.",
      },
      ...COMMON_FAQS,
    ],
    related: ["industries/snacks-namkeen", "industries/ready-to-eat", "industries/food-processing"],
  }),

  industry({
    slug: "industries/frozen-foods",
    name: "Frozen Foods",
    eyebrow: "Industry · Frozen foods",
    h1: "Frozen food ingredients supplier in India: parathas, snacks and desserts",
    lead: "Emulsifiers, shortenings, wheat gluten, gums, cellulose binders, starches, stabiliser systems and seasonings for frozen paratha, frozen snack and frozen dessert makers.",
    title: "Frozen Food Ingredients Supplier India | Paratha, Snacks, Desserts",
    description:
      "Ingredients for frozen food makers across India: GMS and DMG, shortenings, wheat gluten, guar gum, methylcellulose, starches, ice cream stabilisers and seasonings.",
    keywords:
      "frozen food ingredients supplier India, frozen paratha ingredients, paratha improver, emulsifier for frozen paratha, frozen snacks ingredients, binder for frozen cutlets, methylcellulose for frozen snacks, coating starch for fried snacks, frozen dessert stabiliser, guar gum for frozen food, freeze thaw stability, frozen food raw material supplier Delhi, Manvanta Essentials",
    overviewTitle: "Ingredients for frozen food makers",
    intro: [
      "Freezing is hard on texture. Ice crystals grow, starches retrograde, coatings go soggy and doughs turn tough after thawing and reheating. Emulsifiers, gums, cellulose binders and the right starches are what keep frozen parathas soft, frozen snacks crisp and frozen desserts smooth.",
      "Manvanta Essentials supplies these to frozen food plants across India. Every grade shows its origin, and specifications are shared before you order so your team can run freeze-thaw trials.",
    ],
    sections: [
      pick("Emulsifiers for dough", "Distilled monoglycerides and GMS for softer, more pliable frozen parathas and breads after reheating.", "emulsifiers", { name: /Myverol 18-04|GMS 40/ }),
      pick("Shortenings", "Bakery shortenings for layered parathas and laminated doughs.", "fatty-esters", { name: /Bakery Shortenings/ }),
      pick("Wheat gluten", "Vital wheat gluten for dough strength and stretch.", "plant-proteins", { name: /Vital Wheat Gluten/ }),
      pick("Gums and cellulose binders", "Guar gum and locust bean gum for water binding, and methylcellulose and HPMC for binding cutlets, tikkis and formed snacks that hold their shape when fried.", "gums", { name: /Guar Gum|Locust Bean Gum|Methylcellulose MX|HPMC F50/ }),
      pick("Starches", "Native and modified starches for fillings, binding and crisp coatings.", "starch", { name: /Modified Starch|Maize Starch|Potato Starch|Tapioca/ }),
      pick("Frozen dessert systems", "Stabiliser and emulsifier systems for ice cream and frozen desserts.", "emulsifiers", { name: /Ice Cream Stabiliser/ }),
      pick("Seasonings and flavours", "Seasoning blends, Indian ethnic flavours and savoury flavours for snacks and fillings.", "flavours", { name: /Seasoning Blends|Indian Ethnic|Savoury Flavours/ }),
    ],
    industriesTitle: "Products we supply for",
    industries: [
      { name: "Frozen parathas and rotis", text: "GMS, DMG, shortenings, wheat gluten and guar gum." },
      { name: "Frozen snacks: samosa, spring roll, cutlet", text: "Methylcellulose, HPMC, starches and seasoning blends." },
      { name: "Frozen coated meat and vegetable products", text: "Coating starches, binders and seasonings.", to: "/industries/meat-poultry" },
      { name: "Frozen desserts and ice cream", text: "Stabiliser systems, locust bean and guar gum.", to: "/industries/ice-cream" },
    ],
    faqs: [
      {
        q: "How do I keep frozen parathas soft after reheating?",
        a: "Emulsifiers such as distilled monoglycerides or GMS, together with hydrocolloids such as guar gum, help the dough stay soft and pliable after freezing and reheating. Fat type and level matter too. Run trials with samples before scaling up.",
      },
      {
        q: "Which binder stops frozen cutlets and tikkis breaking when fried?",
        a: "Methylcellulose and HPMC form a gel when heated, which helps formed snacks keep their shape in the fryer. Starches and breadcrumbs add binding too. Ask us for samples to test.",
      },
      {
        q: "Do you supply stabilisers for frozen desserts?",
        a: "Yes. Ice cream stabiliser and emulsifier systems, locust bean gum, guar gum and carrageenan are in the catalogue.",
      },
      ...COMMON_FAQS,
    ],
    related: ["industries/meat-poultry", "industries/ready-to-eat", "industries/ice-cream"],
  }),

  industry({
    slug: "industries/ready-to-eat",
    name: "Ready-to-Eat & Retort Foods",
    eyebrow: "Industry · Ready-to-eat foods",
    h1: "Ready-to-eat and retort food ingredients supplier in India",
    lead: "Starches, gums, food acids, milk solids, Indian flavours and savoury enhancers for ready-to-eat curry, dal, gravy, rice and meal makers.",
    title: "Ready-to-Eat & Retort Food Ingredients Supplier India",
    description:
      "Ingredients for ready-to-eat and retort food makers across India: starches, xanthan and guar gum, citric and lactic acid, milk powders, butter oil and Indian flavours.",
    keywords:
      "ready to eat food ingredients supplier, RTE food ingredients India, retort food ingredients, retort pouch curry ingredients, thickener for gravies, starch for curry, xanthan gum for gravy, ready meals ingredients, instant curry ingredients, Indian ethnic flavours supplier, milk powder for gravy, butter oil supplier, citric acid for RTE food, Manvanta Essentials",
    overviewTitle: "Ingredients for ready-to-eat and retort food makers",
    intro: [
      "Ready-to-eat curries, dals, gravies and meals are cooked, sealed and heat-processed, often in retort pouches or cans. Thickeners have to hold viscosity through that heat and through shelf life without turning gluey, acids set taste and, for acidified products, safety, and flavours have to survive processing.",
      "Manvanta Essentials supplies the starches, gums, acids, milk solids and flavours RTE makers buy. Shelf stability in retort products comes from the heat process itself, so we focus on texture and taste; specifications for every grade are shared on request.",
    ],
    sections: [
      pick("Starches", "Native starches and corn flour for body in gravies, curries and soups.", "starch", { use: "Savoury", not: /Maltodextrin|FOODSTAR|Pure Cote/ }),
      pick("Gums", "Xanthan and guar gum to keep gravies smooth and stable through heat processing and storage.", "gums", { name: /Xanthan|Guar Gum/ }),
      pick("Food acids", "Citric, lactic and acetic acid for taste and pH control.", "acids-preservatives", { groups: ["Acids"], name: /Citric|Lactic|Acetic/ }),
      pick("Milk solids and fats", "Milk powders, butter oil and anhydrous milk fat for makhani, korma and paneer gravies.", "dairy-ingredients", { name: /Skimmed Milk|Whole Milk|Butter Oil|Anhydrous Milk Fat/ }),
      pick("Flavours and enhancers", "Indian ethnic and savoury flavours, MSG, yeast extract and seasoning blends.", "flavours", { name: /Indian Ethnic|Savoury Flavours|Monosodium|Yeast Extract|Seasoning Blends/ }),
      pick("Colour", "Burnt sugar (caramel) for colour in gravies and sauces.", "sweeteners", { name: /Burnt Sugar/ }),
    ],
    industriesTitle: "Products we supply for",
    industries: [
      { name: "Retort curries and dals", text: "Starches, xanthan, milk solids, butter oil and Indian flavours." },
      { name: "Gravies and cooking pastes", text: "Starches, gums, acids and caramel colour.", to: "/industries/sauces-condiments" },
      { name: "Instant meal and soup mixes", text: "Corn flour, starches, maltodextrin, MSG and seasoning blends." },
      { name: "Ready meals and rice dishes", text: "Flavours, enhancers and milk fats." },
    ],
    faqs: [
      {
        q: "Which thickener holds up in retort processing?",
        a: "Xanthan gum keeps its viscosity well through heat, acid and salt, so it is common in retort gravies. Native starches thin out under severe heat and stirring, which is why many RTE makers combine starch with a gum or move to a process-tolerant starch. Trials in your own process decide.",
      },
      {
        q: "Do retort foods need preservatives?",
        a: "Commercially sterile retort products rely on the heat process and the sealed pack for shelf stability, not preservatives. Process validation and FSSAI rules for your product category set what is needed.",
      },
      {
        q: "Do you supply milk powder and butter oil for gravies?",
        a: "Yes. Skimmed and whole milk powder, butter oil and anhydrous milk fat are in the catalogue, each with its origin shown.",
      },
      ...COMMON_FAQS,
    ],
    related: ["industries/sauces-condiments", "industries/frozen-foods", "industries/food-processing"],
  }),

  industry({
    slug: "industries/pet-food",
    name: "Pet Food",
    eyebrow: "Industry · Pet food",
    h1: "Pet food ingredients supplier in India",
    lead: "Soy and wheat proteins, whey, gums, starches, calcium phosphates, yeast and preservatives for dry kibble, wet food and treat makers.",
    title: "Pet Food Ingredients Supplier India | Proteins, Gums, Minerals",
    description:
      "Ingredients for pet food makers across India: soy protein concentrate, wheat gluten, whey powder, guar gum, carrageenan, starches, DCP, calcium carbonate and yeast.",
    keywords:
      "pet food ingredients supplier India, pet food raw material, dog food ingredients supplier, cat food ingredients, soy protein for pet food, wheat gluten for pet food, guar gum for wet pet food, carrageenan for pet food, dicalcium phosphate for pet food, calcium carbonate supplier, yeast for pet food palatability, starch for kibble, pet treats ingredients, Manvanta Essentials",
    overviewTitle: "Ingredients for pet food makers",
    intro: [
      "Dry kibble needs starch for expansion and proteins for nutrition and structure; wet food and gravies rely on gums to gel and hold moisture; treats need binders and mould protection; and almost every recipe adds calcium and phosphorus sources and something for palatability.",
      "Manvanta Essentials supplies these ingredients in the food grade stated on each product page; we do not sell a separately labelled feed grade, and we do not supply meat meals or animal by-products. Your nutritionist sets the formulation, and we share specifications for every grade before you order.",
    ],
    sections: [
      pick("Plant proteins", "Soy protein concentrate, isolated soy protein, defatted soy flour and vital wheat gluten for protein and structure.", "plant-proteins", { name: /Soy Protein Concentrate|Isolated Soy|Defatted Soy Flour \(Toasted\)|Vital Wheat Gluten/ }),
      pick("Dairy proteins", "Sweet whey powder and WPC 35 for treats and milk-based products.", "dairy-ingredients", { name: /Sweet Whey|WPC 34/ }),
      pick("Gums for wet food", "Guar gum, locust bean gum and carrageenan to gel and hold gravy and chunks.", "gums", { name: /Guar Gum|Locust Bean Gum|86119A/ }),
      pick("Starches for kibble and treats", "Tapioca, maize and potato starch for expansion, binding and texture.", "starch", { name: /Tapioca|Maize Starch|Potato Starch/ }),
      pick("Calcium and phosphorus sources", "Dicalcium phosphate, tricalcium phosphate and calcium carbonate.", "food-additives", { name: /Dicalcium|Tricalcium|Calcium Carbonate/ }),
      pick("Yeast for palatability", "Inactive dry yeast, used for flavour and palatability.", "bakery-ingredients", { name: /Inactive Dry Yeast/ }),
      pick("Mould inhibitors", "Potassium sorbate and calcium propionate for semi-moist treats and baked biscuits.", "acids-preservatives", { name: /Potassium Sorbate|Calcium Propionate/ }),
    ],
    industriesTitle: "Products we supply for",
    industries: [
      { name: "Dry kibble", text: "Starches, soy and wheat proteins, calcium phosphates and yeast." },
      { name: "Wet food and gravies", text: "Guar gum, locust bean gum and carrageenan." },
      { name: "Biscuits and baked treats", text: "Starches, whey powder, wheat gluten and calcium propionate." },
      { name: "Chews and semi-moist treats", text: "Wheat gluten, starches, glycerine and potassium sorbate." },
    ],
    faqs: [
      {
        q: "Do you supply feed-grade or food-grade ingredients for pet food?",
        a: "We supply food-grade ingredients, as stated on each product page. We do not sell a separately labelled feed grade. Your quality team should confirm each grade suits your product and the standards your buyers ask for.",
      },
      {
        q: "Which gum is used in wet pet food?",
        a: "Guar gum, locust bean gum and carrageenan are widely used, often together, to gel the loaf or hold chunks in gravy. Ask for samples to test in your recipe and retort process.",
      },
      {
        q: "Do you supply meat meals or animal proteins?",
        a: "No. We supply plant and dairy proteins, gums, starches, minerals, yeast and preservatives, not meat meals or animal by-products.",
      },
      ...COMMON_FAQS,
    ],
    related: ["industries/meat-poultry", "industries/plant-based", "industries/bakery"],
  }),

  industry({
    slug: "industries/edible-oil-refining",
    name: "Edible Oil Refining & Fats",
    eyebrow: "Industry · Edible oils and fats",
    h1: "Ingredients for edible oil refiners, vanaspati and fat makers in India",
    lead: "Citric acid, TBHQ / BHA antioxidants, silica, emulsifiers and colours for edible oil refineries, packers, vanaspati, margarine and bakery fat makers.",
    title: "Edible Oil Refining Chemicals & Ingredients Supplier India | TBHQ",
    description:
      "Ingredients for edible oil refiners and fat makers across India: citric acid for degumming, TBHQ / BHA antioxidants, silica, DMG, GMS, lecithin and beta carotene.",
    keywords:
      "edible oil refining chemicals supplier, oil refinery chemicals India, citric acid for oil degumming, TBHQ for edible oil, antioxidant for edible oil, BHA supplier, oil packer antioxidant, silica for oil refining, vanaspati ingredients, margarine emulsifier, lecithin for margarine, beta carotene for margarine, bakery fat ingredients, Manvanta Essentials",
    overviewTitle: "What oil refiners and fat makers buy from us",
    intro: [
      "Refining removes gums, free fatty acids, colour and odour from crude oil, and the refined oil then needs protecting from oxidation in the bottle or tin. Citric acid helps in degumming and binds trace metals that speed up rancidity, and antioxidants such as TBHQ extend shelf life. Vanaspati, margarine and bakery fat makers add emulsifiers and colour.",
      "Manvanta Essentials supplies these food-grade ingredients to refineries, packers and fat makers across India. To be clear about what we do not carry: we do not supply bleaching earth, activated carbon, phosphoric acid or caustic soda.",
    ],
    sections: [
      pick("Citric acid", "For acid degumming and as a metal chelator that helps protect refined oil from oxidation.", "acids-preservatives", { name: /Citric/ }),
      pick("Antioxidants", "TBHQ / BHA (INS 319 / 320) to slow rancidity in refined oils, vanaspati and fats.", "acids-preservatives", { name: /TBHQ/ }),
      pick("Silica", "Silica powder; ask us whether our grade suits your process before you trial it.", "food-additives", { name: /Silica/ }),
      pick("Emulsifiers for margarine and fats", "Distilled monoglycerides, GMS, soya lecithin and sorbitan monostearate for margarine, shortening and spreads.", "emulsifiers", { name: /Myverol 18-04|GMS 40|Soya Lecithin|Sorbitan/ }),
      pick("Colours", "Beta carotene and annatto for the yellow colour of margarine and fats.", "food-additives", { groups: ["Colours"] }),
    ],
    industriesTitle: "Who buys these",
    industries: [
      { name: "Edible oil refineries", text: "Citric acid for degumming and metal chelation." },
      { name: "Oil packers and blenders", text: "TBHQ / BHA antioxidants and citric acid." },
      { name: "Vanaspati and bakery fat makers", text: "Antioxidants, emulsifiers and colours.", to: "/industries/bakery" },
      { name: "Margarine and spread makers", text: "DMG, GMS, lecithin, SMS and beta carotene." },
    ],
    faqs: [
      {
        q: "Which antioxidant is used in edible oil?",
        a: "TBHQ (INS 319) is the most widely used synthetic antioxidant in refined edible oils in India, sometimes with BHA (INS 320). Permitted antioxidants and levels for each oil are set by FSSAI, so check the current additive schedule.",
      },
      {
        q: "Why is citric acid used in oil refining?",
        a: "Citric acid is used in acid degumming and, at the end of refining, to bind trace metals such as iron and copper that speed up oxidation. It is a food-grade acid in our catalogue.",
      },
      {
        q: "Do you supply bleaching earth or phosphoric acid?",
        a: "No. We supply citric acid, antioxidants, silica, emulsifiers and colours. We do not carry bleaching earth, activated carbon, phosphoric acid or caustic soda.",
      },
      {
        q: "Is edible oil fortification covered by FSSAI?",
        a: "Yes. FSSAI's food fortification regulations cover vitamin A and D in edible oil. See the official regulations on fssai.gov.in for the current standard.",
      },
      ...COMMON_FAQS,
    ],
    related: ["industries/bakery", "industries/snacks-namkeen", "industries/food-processing"],
  }),

  industry({
    slug: "industries/fruit-processing",
    name: "Fruit Processing: Jams, Squash & Juices",
    eyebrow: "Industry · Fruit processing",
    h1: "Fruit processing ingredients supplier in India: jams, squash and juices",
    lead: "Pectin, citric, malic and ascorbic acid, preservatives, sugars and syrups, cloud and body gums, fruit flavours and colour for jam, jelly, squash, crush, juice and fruit-pulp makers.",
    title: "Fruit Processing Ingredients Supplier India | Pectin, Citric Acid",
    description:
      "Ingredients for jam, squash, juice and fruit pulp makers across India: pectin, citric and ascorbic acid, sodium benzoate, potassium sorbate, KMS, glucose and flavours.",
    keywords:
      "fruit processing ingredients supplier India, jam ingredients supplier, pectin for jam, squash ingredients, squash preservative, sodium benzoate for squash, KMS for fruit pulp, potassium metabisulphite, ascorbic acid for juice, citric acid for jam, malic acid for juice, gum acacia for cloud, CMC for squash, fruit flavours supplier, Manvanta Essentials",
    overviewTitle: "Ingredients for jam, squash and juice makers",
    intro: [
      "Fruit products balance sugar, acid and pectin to set and taste right, and they need protection from yeasts, moulds and browning through a long shelf life. Squashes and pulpy drinks also need gums so pulp and cloud stay evenly spread.",
      "Manvanta Essentials supplies the pectins, acids, preservatives, sugars and syrups, gums and flavours fruit processors buy, with origin shown on every grade and specifications shared on request.",
    ],
    sections: [
      pick("Pectin", "High methoxyl pectin for jams, jellies and fruit fillings, and low methoxyl pectin for reduced-sugar products.", "gums", { groups: ["Pectin"] }),
      pick("Food acids", "Citric and malic acid for tartness and pectin setting, and ascorbic acid against browning.", "acids-preservatives", { groups: ["Acids"], name: /Citric|Malic|Ascorbic/ }),
      pick("Preservatives", "Sodium benzoate, potassium sorbate and sodium metabisulphite for squash, crush, pulp and jam.", "acids-preservatives", { name: /Sodium Benzoate|Potassium Sorbate|Metabisulphite/ }),
      pick("Sugars and syrups", "Liquid glucose, invert syrup and fructose for body, sweetness and to prevent crystallisation.", "sweeteners", { name: /Liquid Glucose|Invert|Fructose/ }),
      pick("Cloud and body", "Gum acacia for cloud emulsions, and sodium CMC and xanthan gum for body and pulp suspension.", "gums", { name: /Gum Acacia|CMC|Xanthan Gum 80/ }),
      pick("Fruit flavours", "Fruit flavours to round out or standardise taste across seasons.", "flavours", { name: /Fruit Flavours/ }),
      pick("Colour", "Beta carotene for orange and mango shades.", "food-additives", { name: /Beta Carotene/ }),
    ],
    industriesTitle: "Products we supply for",
    industries: [
      { name: "Jams, jellies and marmalades", text: "HM pectin, citric acid, liquid glucose and potassium sorbate." },
      { name: "Squashes, crushes and syrups", text: "Sodium benzoate, citric acid, CMC, gum acacia and fruit flavours.", to: "/industries/beverages" },
      { name: "Juices and nectars", text: "Ascorbic, citric and malic acid, pectin and flavours." },
      { name: "Fruit pulp and concentrates", text: "Sodium metabisulphite, citric and ascorbic acid." },
      { name: "Fruit fillings for bakery", text: "Pectin, starches and sorbates.", to: "/industries/bakery" },
    ],
    faqs: [
      {
        q: "Which pectin is used for jam?",
        a: "High methoxyl (HM) pectin is used for standard jams and jellies with high sugar and acid. Low methoxyl (LM) pectin sets with calcium and suits reduced-sugar products. Our buyer guide on HM vs LM pectin explains the difference.",
      },
      {
        q: "Which preservative is used in squash?",
        a: "Sodium benzoate (INS 211) is the usual preservative in acidic squashes and crushes, sometimes with potassium sorbate. Fruit pulp is often preserved with a sulphite such as KMS or SMBS. Permitted products and levels are set by FSSAI.",
      },
      {
        q: "Why add ascorbic acid to juice?",
        a: "Ascorbic acid (vitamin C, INS 300) slows browning caused by oxidation and can add vitamin C. It is in our catalogue alongside citric and malic acid.",
      },
      ...COMMON_FAQS,
    ],
    related: ["industries/beverages", "industries/sauces-condiments", "industries/confectionery"],
  }),
];
