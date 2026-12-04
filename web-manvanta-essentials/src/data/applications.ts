/**
 * Application pages (/applications/<slug>): "how and where it works" pages for a job a food maker
 * needs done (improve bread, replace egg, cut sugar in mithai), linking the catalogue grades, the
 * buyer guides and the industry pages that fit. Same shape as a buyer guide, plus links to guides
 * and industries. Facts are general and well established: no dosages, limits or invented claims.
 * Relative imports only: seoPages.ts (and so vite.config.ts) loads this file.
 */
import type { BuyerGuide } from "./buyerGuides";

export interface Application extends BuyerGuide {
  /** Related application slugs (shown as "More applications"). */
  related: string[];
  /** Buyer guide slugs that go deeper on the ingredients used here. */
  guides: string[];
  /** Industry landing slugs ("industries/bakery") that use this application. */
  industries: string[];
}

const DOCS_FAQ = {
  q: "Can Manvanta Essentials share specifications and samples?",
  a: "Yes. Specifications, certificates of analysis and other technical documents are shared on request for every grade we supply, and samples can be arranged for trials. Prices are given by written quotation, usually within 24 hours.",
};

export const APPLICATIONS: Application[] = [
  {
    slug: "bread-improvers",
    name: "Bread improvers",
    topic: "Bakery",
    h1: "Bread improvers: ingredients for softer, stronger and longer-lasting bread",
    lead: "What goes into a bread improver, what each ingredient does, and the grades bakeries in India buy to make their own.",
    title: "Bread Improver Ingredients | DATEM, SSL, DMG, Gluten | India",
    description:
      "Bread improver ingredients explained: DATEM, SSL and DMG emulsifiers, vital wheat gluten, enzyme-active soy flour, ascorbic acid, yeast and calcium propionate.",
    keywords:
      "bread improver ingredients, bread improver supplier India, how to make bread improver, DATEM for bread, SSL for bread, distilled monoglyceride for bread, vital wheat gluten for bread, enzyme active soy flour, ascorbic acid in bread, bread softener, anti staling agent for bread, dough conditioner, calcium propionate for bread, bakery ingredients supplier Delhi",
    answer:
      "A bread improver is a blend that makes dough stronger and bread softer, larger and slower to stale. The usual building blocks are emulsifiers such as DATEM and SSL for dough strength and volume, distilled monoglycerides for softness, an oxidant such as ascorbic acid, vital wheat gluten for weak flour, enzyme-active soy flour for crumb whiteness, plus yeast and a mould inhibitor.",
    table: {
      caption: "Common bread improver ingredients and what they do",
      head: ["Ingredient", "What it does", "Typical breads"],
      rows: [
        ["DATEM", "Strengthens dough, improves volume and tolerance", "Pan bread, buns, pav"],
        ["SSL (sodium stearoyl lactylate)", "Strengthens dough and softens crumb", "Buns, burger buns, sliced bread"],
        ["Distilled monoglycerides (DMG)", "Softer crumb, slower staling", "Sliced bread, buns, rusks"],
        ["Ascorbic acid", "Oxidant that strengthens gluten during mixing", "Most yeast breads"],
        ["Vital wheat gluten", "Adds protein to weak flour", "Brown, multigrain and high-fibre breads"],
        ["Enzyme-active soy flour", "Whitens crumb and helps dough handling", "White pan bread"],
        ["Calcium propionate", "Slows mould growth", "Packaged bread"],
      ],
    },
    sections: [
      {
        title: "Strength, softness and shelf life",
        paras: [
          "Improver ingredients fall into three jobs. Dough strengtheners (DATEM, SSL, ascorbic acid, gluten) help the dough hold gas through mixing, proving and slicing lines, which means better volume and fewer collapsed loaves. Crumb softeners (distilled monoglycerides, SSL) slow the firming of starch so bread stays soft for longer. Preservatives such as calcium propionate slow mould.",
          "Many plants also use baking enzymes. We do not list enzymes in our catalogue; ask us and we will tell you honestly whether we can help.",
        ],
      },
      {
        title: "Making your own improver",
        paras: [
          "Large bakeries often blend their own improver to control cost and performance. Start from your flour quality and process: a weak or high-fibre flour needs more strengthening, a long shelf life needs more softening. Trial each change one at a time and keep records of the batch numbers you use.",
        ],
      },
      {
        title: "Regulations in India",
        paras: [
          "FSSAI sets which emulsifiers, flour treatment agents and preservatives are permitted in bread and at what levels. Check the current food additive regulations before finalising a formulation, and declare additives on the label by class and INS number.",
        ],
      },
    ],
    grades: [
      ["emulsifiers", /DATEM|Stearoyl|Myverol 18-04/],
      ["plant-proteins", /Vital Wheat|Enzyme Active/],
      ["acids-preservatives", /Ascorbic|Calcium Propionate/],
      ["bakery-ingredients", /Instant Dry Yeast|Compressed Yeast/],
    ],
    faqs: [
      {
        q: "What is the difference between DATEM and SSL in bread?",
        a: "Both strengthen dough. DATEM is especially known for volume and dough tolerance, while SSL also adds softness. Many bread improvers use one or both, with distilled monoglycerides for crumb softness. Our DATEM guide goes into more detail.",
      },
      {
        q: "Which ingredient keeps bread soft for longer?",
        a: "Distilled monoglycerides (DMG) and SSL are the main crumb softeners, because they slow starch staling. Packaging and hygiene matter too.",
      },
      {
        q: "Do you supply ready-made bread improver?",
        a: "We supply the individual ingredients that go into bread improvers, so your team can build and control its own blend. Tell us your bread type and we will suggest grades to sample.",
      },
      {
        q: "Which preservative is used in bread?",
        a: "Calcium propionate is the usual mould inhibitor in yeast-raised bread. See our guide on calcium propionate vs sodium benzoate in bread.",
      },
      DOCS_FAQ,
    ],
    related: ["moisture-retention-in-cakes", "egg-replacement-in-bakery", "gluten-free-baking"],
    guides: ["datem-emulsifier-guide", "gms-vs-dmg-emulsifier", "calcium-propionate-vs-sodium-benzoate-in-bread", "bakery-raw-materials-list"],
    industries: ["industries/bakery", "industries/frozen-foods"],
  },
  {
    slug: "egg-replacement-in-bakery",
    name: "Egg replacement in bakery",
    topic: "Bakery",
    h1: "Egg replacement in bakery: how to make eggless cakes, cookies and mayonnaise",
    lead: "What eggs do in a recipe, and which ingredients take over each job in eggless cakes, muffins, cookies and eggless mayonnaise.",
    title: "Egg Replacement in Bakery | Eggless Cake Ingredients India",
    description:
      "How to replace egg in cakes, cookies and mayonnaise: egg replacer starches, milk and plant proteins, cake emulsifiers, HPMC and leavening, with grades supplied across India.",
    keywords:
      "egg replacer for cake, eggless cake ingredients, egg replacement in bakery, egg substitute for baking India, eggless cake premix ingredients, egg replacer powder supplier, vegan egg replacer, eggless mayonnaise ingredients, whey protein egg replacer, pea protein egg replacer, cake gel for eggless cake, HPMC egg replacer, eggless bakery supplier Delhi",
    answer:
      "Eggs bind, aerate, emulsify, set the structure and add colour, so no single ingredient replaces them. Eggless bakery combines a binder and structure builder (egg replacer starch, milk or plant protein, HPMC), a cake emulsifier for aeration, and adjusted leavening. India's large eggless market makes this a common reformulation for bakeries and premix makers.",
    table: {
      caption: "What eggs do and what replaces each job",
      head: ["Egg's job", "Replacement ingredients", "Notes"],
      rows: [
        ["Binding and structure", "Egg replacer starch, whey or milk protein, pea protein, soy flour", "Proteins set on baking like egg"],
        ["Aeration", "Cake gel or GMS-based emulsifiers", "Gives volume and a fine crumb"],
        ["Emulsifying", "Emulsifiers, lecithin, milk proteins", "Holds fat and water together"],
        ["Moisture and softness", "HPMC, gums, humectants", "Keeps eggless crumb from drying out"],
        ["Rise", "Baking powder, sodium bicarbonate with leavening acids", "Often adjusted when egg is removed"],
        ["Eggless mayonnaise", "Specialised starches and proteins", "Holds the oil emulsion"],
      ],
    },
    sections: [
      {
        title: "Start by asking what the egg was doing",
        paras: [
          "In a sponge cake, egg mainly gives aeration and structure; in cookies it binds; in a glaze it gives colour and shine. Pick the replacement for the job. Most eggless cakes combine a protein or starch-based egg replacer with a cake emulsifier and slightly more leavening.",
        ],
      },
      {
        title: "Vegetarian and vegan options",
        paras: [
          "Whey and milk proteins work well in vegetarian eggless products. For vegan products, use plant proteins such as pea protein or soy flour together with starches, HPMC and emulsifiers that suit your label. Ask for the specification of each grade to confirm its source before making a claim.",
          "Our catalogue includes Regg Ex-Star / Ex-100 for bakery and Mayofix Vegan for eggless mayonnaise. Ask for their specifications and a sample to check how they work in your recipe.",
        ],
      },
      {
        title: "Trial and adjust",
        paras: [
          "Expect to adjust water, fat and leavening when egg comes out. Run small trials, compare volume, crumb and shelf life against your egg recipe, and only then scale up.",
        ],
      },
    ],
    grades: [
      ["starch", /Regg|Mayofix/],
      ["dairy-ingredients", /Lactobake|WPC 34|Sodium Caseinate/],
      ["plant-proteins", /Pea Protein Isolate|Full-Fat Soy/],
      ["gums", /HPMC F50/],
      ["emulsifiers", /Admul|GMS 40/],
      ["bakery-ingredients", /Baking Powder|SAPP/],
    ],
    faqs: [
      {
        q: "What is the best egg replacer for cakes?",
        a: "There is no single best one. Most eggless cakes combine an egg replacer starch or protein for structure with a cake emulsifier for volume and adjusted baking powder. Trials in your own recipe decide.",
      },
      {
        q: "Can whey protein replace egg?",
        a: "Whey protein concentrates set on heating and help with binding and structure, so they are widely used in vegetarian eggless bakery. They are not suitable for vegan products.",
      },
      {
        q: "How is eggless mayonnaise made?",
        a: "Eggless mayonnaise relies on starches, proteins or gums to hold the oil emulsion that egg yolk would normally hold. Our catalogue includes Mayofix Vegan for this use; ask for a sample.",
      },
      {
        q: "Do I need more baking powder in eggless cakes?",
        a: "Often a little more, because egg's aeration is lost. Adjust in small steps and check taste, as too much leavening can taste soapy.",
      },
      DOCS_FAQ,
    ],
    related: ["moisture-retention-in-cakes", "gluten-free-baking", "plant-protein-meat-alternatives"],
    guides: ["cake-gel-emulsifier-guide", "baking-soda-vs-baking-powder", "wpc-35-vs-wpc-80", "bakery-raw-materials-list"],
    industries: ["industries/bakery", "industries/plant-based", "industries/sauces-condiments"],
  },
  {
    slug: "moisture-retention-in-cakes",
    name: "Moisture retention in cakes",
    topic: "Bakery",
    h1: "Moisture retention in cakes: keeping packaged cakes soft through shelf life",
    lead: "Why packaged cakes dry out and stale, and the humectants, emulsifiers and hydrocolloids that keep them soft and moist.",
    title: "Moisture Retention in Cakes | Humectants & Softeners India",
    description:
      "How to keep packaged cakes moist: glycerine, sorbitol, invert syrup and liquid glucose humectants, cake emulsifiers, CMC and HPMC, plus mould protection.",
    keywords:
      "moisture retention in cakes, how to keep cake moist, humectant for cake, glycerine in cake, sorbitol in cake, invert syrup in cake, cake softener, anti staling for cake, packaged cake shelf life, CMC for cake, HPMC for cake, cake emulsifier, cake improver ingredients, bakery ingredients supplier India",
    answer:
      "Packaged cakes go dry and firm because water moves out of the crumb and starch stales. Humectants such as glycerine, sorbitol, invert syrup and liquid glucose hold water in the crumb, emulsifiers such as GMS and distilled monoglycerides slow staling, and hydrocolloids such as CMC and HPMC bind water. Lowering water activity also helps mould control, alongside a suitable preservative.",
    table: {
      caption: "Ingredients that keep cakes moist",
      head: ["Ingredient type", "Examples", "How it helps"],
      rows: [
        ["Humectants", "Glycerine, sorbitol, invert syrup, liquid glucose, honey", "Hold water in the crumb and lower water activity"],
        ["Emulsifiers", "GMS, cake gel, distilled monoglycerides", "Finer crumb and slower staling"],
        ["Hydrocolloids", "Sodium CMC, guar gum, HPMC", "Bind water and soften texture"],
        ["Fats", "Cake margarine, shortening", "Tenderness and moist mouthfeel"],
        ["Preservatives", "Potassium sorbate, sodium propionate", "Slow mould once moisture is kept in"],
      ],
    },
    sections: [
      {
        title: "Staling is not just drying",
        paras: [
          "A cake can feel dry even when little water has left the pack, because starch slowly re-crystallises and firms the crumb. That is why emulsifiers that slow staling matter as much as humectants that hold water.",
        ],
      },
      {
        title: "Moisture and mould go together",
        paras: [
          "Holding more water makes a cake softer but also friendlier to mould. Humectants that lower water activity help, and many packaged cakes also use potassium sorbate or sodium propionate. Validate shelf life with real storage trials at the temperatures your product will see.",
        ],
      },
      {
        title: "Sugar-reduced cakes",
        paras: [
          "Sugar is itself a humectant. When you reduce sugar, polyols such as sorbitol or maltitol can replace part of its moisture-holding role. See our sugar reduction pages for more.",
        ],
      },
    ],
    grades: [
      ["food-additives", /Glycerine/],
      ["polyols", /Sorbitol|Maltitol/],
      ["sweeteners", /Invert|Liquid Glucose/],
      ["emulsifiers", /GMS 40|Admul|Myverol 18-04/],
      ["gums", /Sodium CMC|Guar Gum|HPMC F50/],
      ["fatty-esters", /Cake & Puff/],
      ["acids-preservatives", /Potassium Sorbate|Sodium Propionate/],
    ],
    faqs: [
      {
        q: "Which humectant is best for cakes?",
        a: "Glycerine, sorbitol and invert syrup are all widely used, often in combination. The best choice depends on taste, cost, label and your sugar level. Trials decide.",
      },
      {
        q: "Does glycerine make cakes last longer?",
        a: "It helps keep the crumb moist and lowers water activity, which supports shelf life, but packaging, hygiene and a suitable preservative are also needed.",
      },
      {
        q: "Which preservative suits packaged cakes?",
        a: "Potassium sorbate and sodium propionate are common in cakes made with baking powder. FSSAI sets the permitted preservatives and levels for bakery products.",
      },
      {
        q: "What is a cake gel?",
        a: "A cake gel is an emulsifier blend, usually based on mono- and diglycerides, that helps batters whip and gives a fine, soft crumb. Our cake gel guide explains it.",
      },
      DOCS_FAQ,
    ],
    related: ["bread-improvers", "egg-replacement-in-bakery", "sugar-reduction-in-mithai"],
    guides: ["cake-gel-emulsifier-guide", "gms-vs-dmg-emulsifier", "sorbitol-vs-maltitol-vs-erythritol", "sodium-benzoate-vs-potassium-sorbate"],
    industries: ["industries/bakery", "industries/sugar-free"],
  },
  {
    slug: "gluten-free-baking",
    name: "Gluten-free baking",
    topic: "Bakery",
    h1: "Gluten-free baking: ingredients that replace gluten in bread, cakes and cookies",
    lead: "What gluten does in dough and how hydrocolloids, starches and proteins take over in gluten-free bakery products.",
    title: "Gluten-Free Baking Ingredients | Xanthan, HPMC, Starches India",
    description:
      "Gluten-free baking ingredients: xanthan gum, HPMC and guar gum, tapioca, potato and maize starch, pea and rice protein, egg powder, and the label points to check.",
    keywords:
      "gluten free baking ingredients, gluten free bread ingredients, xanthan gum for gluten free, HPMC for gluten free bread, gluten free flour blend, tapioca starch gluten free, potato starch gluten free, gluten free cake ingredients, gluten free cookies ingredients, gluten replacer, gluten free bakery supplier India",
    answer:
      "Gluten forms the stretchy network that traps gas and holds bread together. Gluten-free bakery replaces it with hydrocolloids such as xanthan gum and HPMC, a blend of gluten-free starches and flours (tapioca, potato, maize, rice), and often proteins such as egg, pea or rice protein for structure. Avoid wheat-based ingredients and check every specification for gluten.",
    table: {
      caption: "Gluten-free baking ingredients by job",
      head: ["Job", "Ingredients", "Notes"],
      rows: [
        ["Gas holding and elasticity", "Xanthan gum, HPMC, guar gum", "The main gluten replacers"],
        ["Bulk and crumb", "Tapioca, potato and maize starch; rice and other gluten-free flours", "Blends work better than one starch"],
        ["Structure and browning", "Egg powder, pea protein, brown rice protein", "Proteins set on baking"],
        ["Softness", "Emulsifiers, humectants", "Gluten-free crumb stales quickly"],
        ["Avoid", "Wheat starch, vital wheat gluten, wheat-based egg replacers", "Contain or may contain gluten"],
      ],
    },
    sections: [
      {
        title: "Hydrocolloids do the heavy lifting",
        paras: [
          "Xanthan gum is the most common gluten replacer in cakes and cookies. HPMC is widely used in gluten-free bread because it forms a gel when heated, which helps the loaf hold gas in the oven. Guar gum adds softness and water binding. Many recipes combine two of them.",
        ],
      },
      {
        title: "Starch blends and proteins",
        paras: [
          "Tapioca gives chew and browning, potato starch gives softness, and maize starch gives a fine crumb. Adding protein from egg, pea or rice improves structure and colour. Expect gluten-free batters to need more water than wheat doughs.",
        ],
      },
      {
        title: "Labelling a product gluten-free",
        paras: [
          "FSSAI sets the conditions for gluten-free claims. Cross-contact in your plant and in raw materials matters as much as the recipe. Ask every supplier for the specification of each grade and, where you make a claim, test your finished product. We do not describe any grade as certified gluten-free unless its specification says so.",
        ],
      },
    ],
    grades: [
      ["gums", /Xanthan|HPMC F50|Guar Gum/],
      ["starch", /Tapioca|Potato Starch|Maize Starch/],
      ["plant-proteins", /Pea Protein Isolate|Brown Rice/],
      ["bakery-ingredients", /Egg Powder/],
    ],
    faqs: [
      {
        q: "Xanthan gum or HPMC for gluten-free bread?",
        a: "HPMC is often preferred for bread because it gels on heating and helps the loaf rise; xanthan is very common in cakes and cookies. Many recipes use both.",
      },
      {
        q: "Is maize starch gluten-free?",
        a: "Maize, tapioca and potato starch do not come from gluten-containing grains, but cross-contact during processing is possible. Check the specification and test your finished product if you make a claim.",
      },
      {
        q: "Why does gluten-free bread go stale so fast?",
        a: "Without gluten, the crumb relies mostly on starch, which firms quickly. Hydrocolloids, emulsifiers and humectants slow this down.",
      },
      {
        q: "Which wheat-based ingredients should I avoid?",
        a: "Wheat flour, wheat starch, vital wheat gluten and wheat-based egg replacers or starches. Check every ingredient's specification for its source.",
      },
      DOCS_FAQ,
    ],
    related: ["egg-replacement-in-bakery", "bread-improvers", "moisture-retention-in-cakes"],
    guides: ["xanthan-gum-vs-guar-gum", "cmc-vs-xanthan-gum", "native-vs-modified-starch"],
    industries: ["industries/bakery", "industries/nutrition", "industries/plant-based"],
  },
  {
    slug: "sugar-reduction-in-mithai",
    name: "Sugar reduction in mithai and sweets",
    topic: "Sweets and confectionery",
    h1: "Sugar reduction in mithai: making sugar-free and reduced-sugar Indian sweets",
    lead: "What sugar does in barfi, laddoo and other mithai, and how polyols, high-intensity sweeteners, fibres and milk solids replace it.",
    title: "Sugar-Free Mithai Ingredients | Maltitol, Sucralose, Stevia India",
    description:
      "How to make sugar-free and reduced-sugar mithai: maltitol, erythritol, sorbitol and isomalt for bulk, sucralose and stevia for sweetness, resistant starch, milk solids and shelf life.",
    keywords:
      "sugar free mithai ingredients, sugar free sweets India, sugar free barfi, sugar free laddoo ingredients, maltitol for sweets, sucralose for mithai, stevia for sweets, erythritol for mithai, polyol for Indian sweets, diabetic sweets ingredients, reduced sugar sweets, sugar free sweet shop supplier, sugar replacer supplier Delhi",
    answer:
      "In mithai, sugar gives sweetness, bulk, texture, browning and shelf life, so a sugar-free sweet needs a bulking agent as well as sweetness. Polyols such as maltitol, erythritol, sorbitol or isomalt replace the bulk; sucralose or stevia top up the sweetness; resistant starch or fibre can add body; and milk solids carry the flavour. Shelf life must be checked again, because sugar also preserves.",
    table: {
      caption: "Replacing sugar in Indian sweets",
      head: ["Sugar's job", "Replacement", "Notes"],
      rows: [
        ["Bulk and texture", "Maltitol, erythritol, sorbitol, isomalt", "Maltitol behaves closest to sugar in many sweets"],
        ["Sweetness", "Sucralose, stevia (Reb A)", "Used in very small amounts"],
        ["Body and fibre", "Resistant starch", "Adds bulk with fibre"],
        ["Milky flavour", "SMP, WMP, milk and mawa compound", "Carries flavour once sugar is reduced"],
        ["Shelf life", "Recheck water activity and preservation", "Sugar-free sweets can spoil faster"],
      ],
    },
    sections: [
      {
        title: "Bulk first, then sweetness",
        paras: [
          "Most mithai is high in sugar by weight. Remove it and the sweet loses its body, so a polyol or fibre has to fill the space. Maltitol gives a texture and sweetness close to sugar; erythritol is less sweet and can give a cooling feel; sorbitol also holds moisture. A small amount of sucralose or stevia then lifts sweetness to the level your customers expect.",
        ],
      },
      {
        title: "Shelf life changes",
        paras: [
          "Sugar binds water, which helps keep sweets safe. A sugar-free barfi or laddoo may have a higher water activity and a shorter shelf life. Run storage trials and review preservation before launch.",
        ],
      },
      {
        title: "Labels and claims",
        paras: [
          "FSSAI sets the conditions for claims such as \"sugar free\" and \"no added sugar\", and requires warning statements on products with polyols and certain sweeteners. Check the current labelling, claims and additive regulations before printing packs.",
        ],
      },
    ],
    grades: [
      ["polyols", /Maltitol|Erythritol|Sorbitol|Xylitol/],
      ["sweeteners", /Sucralose|Stevia|Isomalt$|Isomalt /],
      ["starch", /Fybrin/],
      ["dairy-ingredients", /Skimmed Milk|Whole Milk|Mawa/],
      ["flavours", /Cardamom/],
    ],
    faqs: [
      {
        q: "Which sweetener is best for sugar-free mithai?",
        a: "Most sugar-free sweets combine a polyol such as maltitol for bulk with sucralose or stevia for sweetness. Maltitol is a common starting point because it behaves much like sugar.",
      },
      {
        q: "Can I use only sucralose in barfi?",
        a: "Sucralose alone gives sweetness but no bulk, so the texture changes. Pair it with a polyol, fibre or more milk solids.",
      },
      {
        q: "Do sugar-free sweets need a warning on the label?",
        a: "Products with polyols and certain sweeteners need specific statements under FSSAI labelling rules. Check the current regulations for your product.",
      },
      {
        q: "Why do sugar-free sweets spoil faster?",
        a: "Sugar binds water and helps preserve sweets. With less sugar the water activity can rise, so shelf life must be rechecked.",
      },
      DOCS_FAQ,
    ],
    related: ["moisture-retention-in-cakes", "compound-chocolate-and-coatings", "preserving-pickles-and-squash"],
    guides: ["sucralose-vs-stevia-vs-erythritol", "sorbitol-vs-maltitol-vs-erythritol", "smp-vs-wmp-vs-dairy-whitener"],
    industries: ["industries/indian-sweets", "industries/sugar-free", "industries/confectionery"],
  },
  {
    slug: "preserving-pickles-and-squash",
    name: "Preserving pickles and squash",
    topic: "Preservation",
    h1: "Preserving pickles, squash and fruit pulp: acids, preservatives and pH",
    lead: "How salt, oil, acid and preservatives work together in pickles, squashes, crushes and fruit pulp, and which grades processors buy.",
    title: "Preservatives for Pickles & Squash | Sodium Benzoate, KMS India",
    description:
      "How pickles, squash and fruit pulp are preserved: pH and acids, sodium benzoate, potassium sorbate, sodium metabisulphite, acetic and citric acid, and FSSAI rules.",
    keywords:
      "preservative for pickles, pickle preservative India, squash preservative, sodium benzoate for squash, sodium benzoate in pickle, potassium sorbate for squash, KMS for fruit pulp, SMBS for pulp, acetic acid for pickle, citric acid for squash, how to preserve squash, achar preservative, fruit pulp preservation, preservatives supplier Delhi",
    answer:
      "Pickles are preserved mainly by salt, oil and acidity, often with sodium benzoate added for shelf life. Squashes and crushes rely on sugar, citric acid and sodium benzoate, sometimes with potassium sorbate. Fruit pulp is often held with a sulphite such as sodium or potassium metabisulphite. In every case, a low pH is what makes the preservative work.",
    table: {
      caption: "How common products are preserved",
      head: ["Product", "Main protection", "Common additives"],
      rows: [
        ["Oil pickles (achar)", "Salt, oil, spices, acidity", "Sodium benzoate, acetic or citric acid"],
        ["Vinegar pickles", "Acetic acid and salt", "Sodium benzoate"],
        ["Squash and crush", "Sugar and acidity", "Citric acid, sodium benzoate, potassium sorbate"],
        ["Fruit pulp", "Acidity and sulphite", "Sodium metabisulphite, citric acid"],
        ["Sauces and chutneys", "Acidity and sugar", "Sodium benzoate, acetic acid"],
      ],
    },
    sections: [
      {
        title: "pH comes first",
        paras: [
          "Benzoates and sorbates work through their undissociated acid form, which is much more plentiful at low pH. Getting the product acidic enough with vinegar, citric acid or lactic acid is what makes a preservative effective. Measure the pH of your finished product before choosing a preservative or level.",
        ],
      },
      {
        title: "Squash and pulp",
        paras: [
          "Squash uses citric acid for tartness and pH, sodium benzoate against yeasts and moulds, and sometimes CMC to keep pulp spread evenly. Fruit pulp stored for later processing is often preserved with a sulphite; note that sulphites must be declared on labels and do not suit every product.",
        ],
      },
      {
        title: "Regulations in India",
        paras: [
          "FSSAI sets which preservatives are permitted in pickles, squashes, fruit products and sauces, and at what levels; some products allow only one class of preservative. Check the current food additive regulations for your exact product category.",
        ],
      },
    ],
    grades: [
      ["acids-preservatives", /Sodium Benzoate|Potassium Sorbate|Metabisulphite|Acetic|Citric|Lactic/],
      ["gums", /Sodium CMC/],
    ],
    faqs: [
      {
        q: "Which preservative is used in pickles?",
        a: "Sodium benzoate is the most common added preservative in Indian pickles, working alongside salt, oil and acidity. FSSAI sets the permitted level for pickles.",
      },
      {
        q: "What is KMS and why is it used in fruit pulp?",
        a: "KMS is potassium metabisulphite, a sulphite preservative. Sulphites such as KMS and SMBS are used to preserve fruit pulp and prevent browning. We supply sodium metabisulphite (SMBS).",
      },
      {
        q: "Can I use sodium benzoate and potassium sorbate together in squash?",
        a: "Yes, the combination is common in squashes and beverages, where it covers both yeasts and moulds. Check FSSAI rules for your product.",
      },
      {
        q: "Why is citric acid added to squash?",
        a: "For tartness and to lower pH, which helps the preservative work. See our guide to citric acid forms.",
      },
      DOCS_FAQ,
    ],
    related: ["beverage-stability-and-clouding", "sugar-reduction-in-mithai", "protein-fortification-of-drinks"],
    guides: ["sodium-benzoate-vs-potassium-sorbate", "food-preservatives-list-ins-numbers", "food-acids-compared", "citric-acid-monohydrate-vs-anhydrous"],
    industries: ["industries/fruit-processing", "industries/sauces-condiments", "industries/beverages"],
  },
  {
    slug: "compound-chocolate-and-coatings",
    name: "Compound chocolate and coatings",
    topic: "Sweets and confectionery",
    h1: "Compound chocolate and coatings: ingredients for enrobing, moulding and bakery",
    lead: "How compound chocolate differs from real chocolate, and the cocoa powders, emulsifiers, milk solids and sugars that go into it.",
    title: "Compound Chocolate Ingredients | Cocoa Powder, Lecithin, PGPR India",
    description:
      "Compound chocolate and coating ingredients: natural and alkalised cocoa powder, cocoa butter, soya lecithin, PGPR, icing sugar, milk powders and flavours.",
    keywords:
      "compound chocolate ingredients, compound chocolate raw material, chocolate coating ingredients, cocoa powder for compound chocolate, lecithin for compound chocolate, PGPR for coating, chocolate compound for bakery, enrobing chocolate ingredients, cocoa butter supplier India, alkalized cocoa powder for coating, chocolate ingredients supplier Delhi",
    answer:
      "Compound chocolate replaces cocoa butter with vegetable fat, so it melts and sets without tempering and costs less, which suits coatings, bakery and enrobed snacks. A compound is mainly vegetable fat, sugar, cocoa powder and often milk powder, with soya lecithin and PGPR for flow and flavours to finish. Real chocolate uses cocoa butter instead and needs tempering.",
    table: {
      caption: "Compound chocolate and real chocolate compared",
      head: ["", "Compound chocolate", "Real chocolate"],
      rows: [
        ["Fat", "Vegetable fat (cocoa butter substitutes or equivalents)", "Cocoa butter"],
        ["Cocoa", "Cocoa powder", "Cocoa mass and cocoa butter"],
        ["Tempering", "Usually not needed", "Needed"],
        ["Cost", "Lower", "Higher"],
        ["Typical uses", "Coatings, bakery, enrobed biscuits, ice cream coatings", "Bars, pralines, premium products"],
        ["Flow aids", "Soya lecithin, PGPR", "Soya lecithin, PGPR"],
      ],
    },
    sections: [
      {
        title: "Cocoa powder sets colour and taste",
        paras: [
          "Natural cocoa powder gives a lighter colour and fruitier, more acidic taste. Alkalised cocoa powders range from brown to reddish and black, with a milder, rounder flavour that many coatings prefer. Mixing grades lets you hit a target colour.",
        ],
      },
      {
        title: "Flow for thin, even coatings",
        paras: [
          "Soya lecithin lowers viscosity and PGPR lowers the force needed to start the chocolate flowing. Together they help get thin, even coatings and reduce fat use. Our lecithin vs PGPR guide explains the difference.",
        ],
      },
      {
        title: "What we supply and what we do not",
        paras: [
          "We supply cocoa powders, natural cocoa butter, soya lecithin, PGPR, sugars, milk powders and flavours. We do not currently supply the vegetable fats (CBS or CBE) used in compound coatings.",
          "FSSAI's chocolate standards decide what may be called chocolate and how products with vegetable fat must be named. Check the current standards before labelling.",
        ],
      },
    ],
    grades: [
      ["cocoa-powder", /./],
      ["emulsifiers", /Soya Lecithin|PGPR/],
      ["sweeteners", /Icing|Pulverized/],
      ["dairy-ingredients", /Skimmed Milk|Whole Milk/],
      ["flavours", /Vanillin|Sweet Brown/],
    ],
    faqs: [
      {
        q: "What is the difference between compound and real chocolate?",
        a: "Compound chocolate uses vegetable fat in place of cocoa butter, so it needs no tempering and costs less. Real chocolate uses cocoa butter and must be tempered.",
      },
      {
        q: "Which cocoa powder is best for compound chocolate?",
        a: "Alkalised cocoa powders are common for their milder taste and darker colour, but natural cocoa is also used. Choose by target colour and flavour; our cocoa guide compares them.",
      },
      {
        q: "Do you supply vegetable fat for compound chocolate?",
        a: "Not currently. We supply cocoa powder, cocoa butter, lecithin, PGPR, sugars, milk powders and flavours.",
      },
      {
        q: "Why add PGPR to coatings?",
        a: "PGPR helps chocolate start flowing, which makes thin, even coatings easier. It is usually used with lecithin.",
      },
      DOCS_FAQ,
    ],
    related: ["sugar-reduction-in-mithai", "moisture-retention-in-cakes", "beverage-stability-and-clouding"],
    guides: ["natural-vs-alkalized-cocoa-powder", "soya-vs-sunflower-lecithin-vs-pgpr", "smp-vs-wmp-vs-dairy-whitener"],
    industries: ["industries/chocolate", "industries/confectionery", "industries/bakery"],
  },
  {
    slug: "plant-protein-meat-alternatives",
    name: "Plant-protein meat alternatives",
    topic: "Proteins",
    h1: "Plant-protein meat alternatives: ingredients for veg nuggets, kebabs and patties",
    lead: "How textured proteins, isolates, binders, fibres and flavours come together in plant-based meat and veg nuggets.",
    title: "Plant-Based Meat Ingredients | TVP, Soy & Pea Protein, Binders",
    description:
      "Ingredients for plant-based meat alternatives: textured soy protein, isolated soy and pea protein, wheat gluten, methylcellulose, starches, soy fibre and savoury flavours.",
    keywords:
      "plant based meat ingredients, meat alternative ingredients India, mock meat ingredients, TVP supplier India, textured soy protein for nuggets, pea protein for plant based meat, methylcellulose for plant based meat, binder for veg nuggets, veg kebab ingredients, soy chunks supplier, vegan meat raw material, plant protein supplier Delhi",
    answer:
      "Plant-based meat combines a textured protein for bite (textured soy or wheat gluten), a protein isolate for juiciness and binding (soy or pea), a binder that holds shape when cooked (methylcellulose), starches and fibres for texture, and savoury flavours such as yeast extract. Fat and colour complete the product.",
    table: {
      caption: "Building blocks of a plant-based meat product",
      head: ["Job", "Ingredients", "Notes"],
      rows: [
        ["Meaty bite", "Textured soy protein, vital wheat gluten", "Gives fibre-like chew"],
        ["Binding and juiciness", "Isolated soy protein, pea protein isolate, soy protein concentrate", "Holds water and fat"],
        ["Holding shape when cooked", "Methylcellulose", "Gels when heated, like meat proteins set"],
        ["Texture and bulk", "Potato and tapioca starch, soy fibre", "Firmness and moisture"],
        ["Savoury flavour", "Yeast extract, savoury flavours, seasoning blends, MSG", "Rounds out plant protein notes"],
      ],
    },
    sections: [
      {
        title: "Texture comes from the protein",
        paras: [
          "Textured soy protein (TVP) is the workhorse for nuggets, keema-style products and kebabs, because it hydrates into a chewy, fibrous piece. Vital wheat gluten gives a denser, elastic chew. Isolates from soy or pea add binding, juiciness and protein content.",
        ],
      },
      {
        title: "Why methylcellulose matters",
        paras: [
          "Methylcellulose forms a gel when heated, so a raw plant-based patty holds together on the grill or in the fryer. That is the job egg or meat protein does in conventional products.",
        ],
      },
      {
        title: "Labels and allergens",
        paras: [
          "Soy and wheat are declared allergens under FSSAI labelling rules, and vegan or vegetarian claims need every ingredient checked. Ask for specifications for each grade before you finalise claims.",
        ],
      },
    ],
    grades: [
      ["plant-proteins", /Textured Soy|Isolated Soy|Pea Protein Isolate|Soy Protein Concentrate|Vital Wheat/],
      ["gums", /Methylcellulose MX/],
      ["starch", /Potato Starch|Tapioca/],
      ["bakery-ingredients", /Soy Fibre/],
      ["flavours", /Yeast Extract|Savoury Flavours|Seasoning Blends/],
    ],
    faqs: [
      {
        q: "What is TVP?",
        a: "Textured vegetable protein, usually made from soy, is protein extruded into chunks, granules or nuggets that hydrate into a meat-like chew.",
      },
      {
        q: "Soy or pea protein for plant-based meat?",
        a: "Soy proteins are long established and cost-effective. Pea protein is chosen for soy-free products. Many products combine proteins.",
      },
      {
        q: "Which binder holds veg nuggets together?",
        a: "Methylcellulose is widely used because it gels on heating. Starches and proteins add binding too.",
      },
      {
        q: "Do you supply textured soy protein?",
        a: "Yes. Textured soy protein (TVP and nuggets), isolated soy protein, soy protein concentrate and pea protein isolate are in our catalogue.",
      },
      DOCS_FAQ,
    ],
    related: ["protein-fortification-of-drinks", "egg-replacement-in-bakery", "gluten-free-baking"],
    guides: ["native-vs-modified-starch", "cmc-vs-xanthan-gum", "raw-materials-for-small-food-manufacturers"],
    industries: ["industries/plant-based", "industries/meat-poultry", "industries/frozen-foods"],
  },
  {
    slug: "protein-fortification-of-drinks",
    name: "Protein fortification of drinks",
    topic: "Proteins",
    h1: "Protein fortification of drinks: choosing proteins and stabilisers for beverages",
    lead: "How to add protein to milk drinks, shakes, plant milks and clear beverages without grittiness, settling or curdling.",
    title: "Protein Fortification of Drinks | WPI, MPI, Pea Protein India",
    description:
      "How to add protein to beverages: whey isolate, WPC 80, hydrolysate, milk protein isolate, caseinates, pea and soy protein, plus gellan, pectin and carrageenan stabilisers.",
    keywords:
      "protein fortification of beverages, high protein drink ingredients, protein for beverages, whey protein isolate for drinks, clear whey drink, milk protein isolate for beverages, pea protein for plant milk, protein shake ingredients, stabiliser for protein drink, gellan gum for protein drink, pectin for acidified milk drink, protein supplier India",
    answer:
      "Pick the protein for your drink's pH and process: whey protein isolate suits clear and acidic drinks, milk protein isolate and caseinates suit neutral milk drinks, and pea or soy protein suit plant-based drinks. Proteins are least soluble around pH 4.5 to 5.5, so stabilisers such as high-acyl gellan, carrageenan or high methoxyl pectin are used to stop settling, and heat treatment is chosen with the protein in mind.",
    table: {
      caption: "Proteins for drinks and where they fit",
      head: ["Protein", "Best suited to", "Notes"],
      rows: [
        ["Whey protein isolate (WPI)", "Clear, acidic and sports drinks", "High protein, low lactose"],
        ["WPC 80 and whey hydrolysate", "Shakes, milk drinks, nutrition drinks", "Hydrolysate is pre-digested"],
        ["Milk protein isolate and concentrate", "Neutral ready-to-drink milks and shakes", "Contains casein and whey"],
        ["Sodium and calcium caseinate", "Creamy neutral drinks", "Good emulsifying properties"],
        ["Pea, soy and rice protein", "Plant-based drinks and shakes", "Often need suspension help"],
      ],
    },
    sections: [
      {
        title: "pH and heat decide the protein",
        paras: [
          "Many proteins clump or settle near their isoelectric point, roughly pH 4.5 to 5.5. Acidic drinks below that range often use whey isolate, while acidified milk drinks use high methoxyl pectin to protect casein. Neutral drinks that go through UHT or retort need proteins and stabilisers that survive the heat.",
        ],
      },
      {
        title: "Keeping it smooth and suspended",
        paras: [
          "High-acyl gellan builds a fluid gel that keeps protein, cocoa and calcium salts suspended without making the drink thick. Carrageenan is common in milk drinks, and high methoxyl pectin in acidified milk drinks. Minerals and vitamins can be added with premixes, calcium carbonate or tricalcium phosphate.",
        ],
      },
      {
        title: "Protein claims",
        paras: [
          "FSSAI's advertising and claims regulations set the conditions for claims such as \"source of protein\" and \"high protein\". Check the current rules and calculate your protein per serving before printing packs.",
        ],
      },
    ],
    grades: [
      ["dairy-ingredients", /WPI 90|Lactobar|WPC 80%|Whey Protein Hydrolysate|Milk Protein Isolate|MP85|Caseinate/],
      ["plant-proteins", /Pea Protein|Isolated Soy|Brown Rice/],
      ["gums", /Gellan|High Methoxyl 121|High Methoxyl 182|Ricovis 8506/],
      ["food-additives", /Vitamin Premix|Tricalcium|Calcium Carbonate/],
    ],
    faqs: [
      {
        q: "Which protein makes a clear protein drink?",
        a: "Whey protein isolate is the usual choice for clear, acidic protein drinks because it stays soluble at low pH.",
      },
      {
        q: "Why does my protein drink settle?",
        a: "Proteins and minerals can settle or clump, especially near pH 4.5 to 5.5 or after heat treatment. High-acyl gellan, carrageenan or pectin, chosen for your pH, can keep them suspended.",
      },
      {
        q: "Which protein is best for plant milks?",
        a: "Pea and soy protein are the most common, often with high-acyl gellan to keep everything suspended.",
      },
      {
        q: "Can I make a high-protein claim?",
        a: "Only if your product meets FSSAI's conditions for that claim. Check the current advertising and claims regulations.",
      },
      DOCS_FAQ,
    ],
    related: ["beverage-stability-and-clouding", "plant-protein-meat-alternatives", "preserving-pickles-and-squash"],
    guides: ["wpc-80-vs-wpi-90", "wpc-35-vs-wpc-80", "low-acyl-vs-high-acyl-gellan", "high-vs-low-methoxyl-pectin"],
    industries: ["industries/nutrition", "industries/beverages", "industries/dairy"],
  },
  {
    slug: "beverage-stability-and-clouding",
    name: "Keeping beverages stable and cloudy",
    topic: "Beverages",
    h1: "Beverage stability and clouding: emulsions, suspension and shelf life",
    lead: "How beverage makers keep flavour emulsions stable, pulp and particles suspended, and drinks protected through shelf life.",
    title: "Beverage Stabilisers & Clouding Agents | Gum Acacia, Gellan India",
    description:
      "How to keep drinks stable and cloudy: gum acacia emulsions, gellan, xanthan, CMC and pectin for suspension, citric and ascorbic acid, benzoate, sorbate and beta carotene.",
    keywords:
      "beverage stabiliser, clouding agent for beverages, cloud emulsion ingredients, gum acacia for beverages, gum arabic for emulsion, gellan gum for juice, pulp suspension in juice, xanthan for beverages, CMC for squash, beverage preservative, ascorbic acid for juice, beta carotene for beverages, beverage ingredients supplier India",
    answer:
      "Cloudy and flavoured drinks rely on a stable emulsion: gum acacia coats the flavour or cloud oil droplets so they do not separate or ring at the neck. Pulp and particles stay spread with gellan, xanthan, CMC or pectin. Acids set taste and pH, preservatives such as sodium benzoate and potassium sorbate protect against spoilage, and ascorbic acid slows oxidation.",
    table: {
      caption: "Beverage stability problems and what fixes them",
      head: ["Problem", "Cause", "Ingredients that help"],
      rows: [
        ["Ring or oil at the neck", "Emulsion breaking", "Gum acacia, well-designed emulsion"],
        ["Pulp or cocoa settling", "No suspension network", "High-acyl gellan, xanthan, CMC, pectin"],
        ["Thin mouthfeel after sugar reduction", "Loss of body", "CMC, xanthan, pectin"],
        ["Colour and flavour fading", "Oxidation and light", "Ascorbic acid, suitable packaging"],
        ["Yeast or mould growth", "Spoilage", "Sodium benzoate, potassium sorbate, low pH"],
      ],
    },
    sections: [
      {
        title: "Cloud and flavour emulsions",
        paras: [
          "Flavour oils and cloud oils do not mix with water. Gum acacia acts as an emulsifier and stabiliser around each droplet, which is why it is the classic base for beverage emulsions. Droplet size and the oil phase density also matter; we do not supply weighting agents such as ester gum or SAIB.",
        ],
      },
      {
        title: "Suspension and body",
        paras: [
          "High-acyl gellan, at low use, holds pulp, cocoa and minerals in place without noticeably thickening a drink. Xanthan and CMC add body and some suspension, and high methoxyl pectin adds body in juice drinks. Clear drinks can use transparent xanthan grades.",
        ],
      },
      {
        title: "Shelf life and regulations",
        paras: [
          "Most soft drinks and squashes are acidic, which lets sodium benzoate and potassium sorbate work. FSSAI sets which preservatives, colours and stabilisers are permitted in each beverage category and at what levels; check the current regulations for your product.",
        ],
      },
    ],
    grades: [
      ["gums", /Gum Acacia|Gellan|Xanthan Gum Transparent|Sodium CMC|High Methoxyl 121/],
      ["acids-preservatives", /Sodium Benzoate|Potassium Sorbate|Citric|Ascorbic|Malic/],
      ["food-additives", /Beta Carotene/],
      ["flavours", /Fruit Flavours|Durarome/],
    ],
    faqs: [
      {
        q: "What is a clouding agent?",
        a: "An emulsion of oil droplets, usually stabilised with gum acacia, that gives a drink a natural, juice-like cloudy look.",
      },
      {
        q: "How do I stop pulp settling in juice drinks?",
        a: "High-acyl gellan is very effective at low use. Xanthan, CMC and pectin also help. Trials at your pH and process decide.",
      },
      {
        q: "Why does a ring form at the neck of the bottle?",
        a: "The flavour or cloud emulsion is separating and oil is rising. A better-stabilised emulsion, often based on gum acacia, fixes it.",
      },
      {
        q: "Which preservative suits soft drinks?",
        a: "Sodium benzoate, often with potassium sorbate, is common in acidic drinks. FSSAI sets the permitted levels.",
      },
      DOCS_FAQ,
    ],
    related: ["protein-fortification-of-drinks", "preserving-pickles-and-squash", "compound-chocolate-and-coatings"],
    guides: ["cmc-vs-xanthan-gum", "low-acyl-vs-high-acyl-gellan", "sodium-benzoate-vs-potassium-sorbate", "food-acids-compared"],
    industries: ["industries/beverages", "industries/fruit-processing", "industries/dairy"],
  },
  {
    slug: "ghee-flavour",
    name: "Ghee flavour",
    topic: "Flavours",
    h1: "Ghee flavour: where it is used and how to choose it",
    lead: "How ghee flavour gives the cooked, buttery note of pure ghee in bakery, mithai, dairy and savoury products, and which form survives each process.",
    title: "Ghee Flavour for Bakery, Mithai & Dairy | Supplier India",
    description:
      "Ghee flavour uses explained: biscuits, rusks and cream fillings, mithai and Indian sweets, milk drinks and ghee-fried snack notes. Liquid, powder and heat-stable encapsulated forms, with what to check before you order.",
    keywords:
      "ghee flavour, ghee flavour for biscuits, ghee essence for sweets, ghee flavour powder, ghee flavour liquid, ghee flavour for mithai, ghee flavour supplier India, ghee flavour Delhi, butter ghee flavour for bakery, ghee taste in namkeen, encapsulated ghee flavour, heat stable ghee flavour",
    answer:
      "Ghee flavour gives the cooked, buttery note of pure ghee where using ghee itself is not practical. Biscuit and rusk makers use it in doughs and cream fillings, mithai and dairy brands use it in sweets, milk drinks and ghee-substitute fats, and snack makers use it for the ghee-fried note in seasonings. It comes as a liquid for fats and doughs, a powder for dry mixes and an encapsulated heat-stable form for baking, so the flavour survives the process. The dosage is on the TDS of the grade you trial.",
    table: {
      caption: "Where ghee flavour is used",
      head: ["Product type", "Why ghee flavour is used", "Usual form"],
      rows: [
        ["Biscuits, cookies and rusks", "Ghee note in the dough and creaming fat", "Liquid, or heat-stable for baking"],
        ["Mithai and Indian sweets", "Ghee aroma where vegetable fat replaces ghee", "Liquid or powder"],
        ["Milk drinks, lassi and ice cream", "Rich, cooked-dairy note", "Liquid or powder"],
        ["Bakery creams and fillings", "Buttery-ghee note in creams and rusk fills", "Liquid"],
        ["Namkeen and fried snacks", "Ghee-fried note in the seasoning", "Powder seasoning"],
      ],
    },
    sections: [
      {
        title: "Liquid, powder or encapsulated",
        paras: [
          "The process decides the form. Liquid flavours suit fats, doughs and dairy where the flavour disperses in oil or water. Powders suit dry mixes and seasonings. Encapsulated heat-stable flavours are built to survive baking and extrusion and release the note when the product is bitten or warmed, which is what biscuits and rusks need.",
        ],
      },
      {
        title: "Flavour, not fat",
        paras: [
          "Ghee flavour gives the aroma and taste note of ghee; it is not a fat and does not replace ghee's functional role in a recipe, such as shortness or frying. Products that use vegetable fat in place of ghee combine the fat with the flavour to get close to the traditional profile at a workable cost.",
        ],
      },
      {
        title: "Labelling",
        paras: [
          "Every flavour carries a flavouring class on its specification: natural, nature-identical or artificial. The class decides how the product is declared on the label under FSSAI rules, so check it before approving a grade.",
        ],
      },
    ],
    grades: [
      ["flavours", /Thermarome|Ethnic|Liquid, Oil|Vanillin/],
    ],
    faqs: [
      {
        q: "What is ghee flavour made from?",
        a: "Flavouring substances that together give the cooked, buttery note of ghee. The exact composition and the flavouring class (natural, nature-identical or artificial) are stated on the TDS of each grade.",
      },
      {
        q: "Can ghee flavour replace real ghee?",
        a: "It gives the note of ghee, not the fat itself. Products that use vegetable fat instead of ghee combine the fat with the flavour; recipes that need ghee's functional role still need fat.",
      },
      {
        q: "Which ghee flavour survives baking?",
        a: "An encapsulated, heat-stable grade. Ordinary liquid flavours lose much of their strength in the oven, which is why biscuit makers use encapsulated forms.",
      },
      {
        q: "Is ghee flavour vegetarian?",
        a: "Ghee-type flavours are built to be vegetarian-friendly, but confirm the vegetarian declaration on the specification of the exact grade before you put it on the label.",
      },
      DOCS_FAQ,
    ],
    related: ["sugar-reduction-in-mithai", "moisture-retention-in-cakes", "compound-chocolate-and-coatings"],
    guides: ["fssai-food-additive-rules", "raw-materials-for-small-food-manufacturers"],
    industries: ["industries/bakery", "industries/indian-sweets", "industries/dairy", "industries/snacks-namkeen"],
  },
  {
    slug: "mustard-oil-flavour",
    name: "Mustard oil flavour",
    topic: "Flavours",
    h1: "Mustard oil flavour: the pungent note in namkeen, pickles and snacks",
    lead: "How the sharp mustard oil note is added to snacks, pickles and instant foods, and when to use the flavour instead of the oil.",
    title: "Mustard Oil Flavour for Namkeen, Pickles & Snacks | India",
    description:
      "Mustard oil flavour uses explained: namkeen and fried snack seasonings, pickles and chutneys, instant gravies and marinades. Powder and liquid forms, heat stability and labelling, from a flavours supplier in India.",
    keywords:
      "mustard oil flavour, mustard oil flavour for namkeen, mustard flavour powder, mustard oil essence for pickles, mustard oil taste in snacks, mustard flavouring, sarson ka tel flavour, mustard oil flavour supplier India, snack seasoning mustard, pungent flavour for bhujia",
    answer:
      "Mustard oil flavour adds the sharp, pungent note of mustard oil where the oil itself is not wanted. It is most used in namkeen and fried snack seasonings such as bhujia and sev, in pickles and chutneys, and in instant gravies and meal kits where a cooked mustard note is expected. It comes as a powder for seasoning blends or a liquid for oil and paste systems, and heat-stable grades survive frying. The flavouring class for your label is stated on the TDS.",
    table: {
      caption: "Where mustard oil flavour is used",
      head: ["Product type", "Why the flavour is used", "Usual form"],
      rows: [
        ["Namkeen: bhujia, sev, mixtures", "The signature pungent mustard note in the seasoning", "Powder"],
        ["Pickles and chutneys", "Mustard pungency alongside the oil in the recipe", "Liquid or powder"],
        ["Fried snacks and pellets", "Mustard note in seasonings and slurry coatings", "Powder"],
        ["Instant gravies and meal kits", "Cooked mustard note that survives rehydration", "Powder or liquid"],
        ["Marinades and coatings", "Sharp top note in savoury coatings", "Liquid or powder"],
      ],
    },
    sections: [
      {
        title: "Flavour or oil?",
        paras: [
          "Mustard oil in a recipe brings pungency but also fat, colour and handling constraints, and the pungency fades with heat. The flavour gives the note on its own, at the level the product needs, without adding oil. Many namkeen makers combine a small mustard note in the base oil with a mustard-note seasoning on top.",
        ],
      },
      {
        title: "Powder or liquid",
        paras: [
          "Powder suits dry seasoning blends, where it spreads evenly with the salt and masala. Liquid suits oil-phase and paste systems. For fried products, ask for a heat-stable or encapsulated grade so the note survives the fryer.",
        ],
      },
      {
        title: "Labelling",
        paras: [
          "The flavouring class (natural, nature-identical or artificial) is on the specification and decides the label declaration under FSSAI rules. Check it with your product category before approving a grade.",
        ],
      },
    ],
    grades: [
      ["flavours", /Ethnic|Seasoning|Thermarome|Savoury/],
    ],
    faqs: [
      {
        q: "Which flavour gives the mustard oil taste in namkeen?",
        a: "A mustard oil flavour, usually as a powder in the seasoning blend. Heat-stable grades are used where the snack is fried after coating.",
      },
      {
        q: "Can mustard oil flavour replace mustard oil in a recipe?",
        a: "It replaces the pungent note, not the oil's functional role. Recipes that need the oil for cooking or texture keep some oil and add the flavour for the top note.",
      },
      {
        q: "Does the flavour survive frying?",
        a: "Encapsulated and heat-stable grades are built for that. Ordinary liquid flavours lose strength at frying temperatures.",
      },
      {
        q: "Is mustard oil flavour vegetarian?",
        a: "Yes, it is a plant-derived note, but confirm the vegetarian declaration on the grade's specification before labelling.",
      },
      DOCS_FAQ,
    ],
    related: ["preserving-pickles-and-squash", "ghee-flavour", "chicken-flavour-powder"],
    guides: ["namkeen-preservatives-and-antioxidants", "fssai-food-additive-rules"],
    industries: ["industries/snacks-namkeen", "industries/sauces-condiments", "industries/food-processing"],
  },
  {
    slug: "rajma-masala-flavour",
    name: "Rajma masala flavour",
    topic: "Flavours",
    h1: "Rajma masala flavour: how it is used in packaged foods",
    lead: "How the slow-cooked rajma profile is built into ready-to-eat curries, frozen meals, pastes and instant mixes.",
    title: "Rajma Masala Flavour for RTE, Frozen & Mixes | Supplier India",
    description:
      "Rajma masala flavour uses explained: ready-to-eat curries and meal kits, frozen rajma, curry pastes and gravies, instant masala mixes. Powder, paste and heat-stable forms for retort and reheating.",
    keywords:
      "rajma masala flavour, rajma flavour for ready to eat, rajma curry flavour, RTE curry flavour India, rajma masala seasoning, rajma flavour powder, instant rajma mix flavour, rajma gravy flavour supplier, frozen rajma flavour, curry paste flavour India",
    answer:
      "Rajma masala flavour recreates the slow-cooked rajma (kidney bean curry) profile for food made at scale: ready-to-eat curries and meal kits, frozen rajma, curry pastes and gravies for caterers and QSRs, and instant masala mixes. It is supplied as a paste or liquid for wet curries and as a powder for dry mixes and seasonings, with heat-stable grades for retorting and reheating. The exact profile, spice level, tang and tomato note, is matched to your recipe in trials.",
    table: {
      caption: "Where rajma masala flavour is used",
      head: ["Product type", "How the flavour is used", "Usual form"],
      rows: [
        ["Ready-to-eat curries and meal kits", "Cooked rajma note in the gravy, through retort or reheating", "Paste or heat-stable liquid"],
        ["Frozen rajma and heat-and-eat packs", "Profile that survives freezing and reheating", "Paste or liquid"],
        ["Curry pastes and gravies", "Base note for kitchens and QSR supply", "Paste"],
        ["Instant masala and curry mixes", "Dry flavour in the masala blend", "Powder"],
        ["Canned and retort gravies", "Stable profile through the retort process", "Heat-stable grade"],
      ],
    },
    sections: [
      {
        title: "Matching the home-cooked profile",
        paras: [
          "Rajma eaten at home is slow-cooked, which builds depth that a factory process does not have time for. The flavour fills that gap: a measured rajma masala note on top of the recipe's own masala gives the cooked-through character consumers recognise. Share a reference product or your target recipe and we match grades in trial.",
        ],
      },
      {
        title: "Choosing the form",
        paras: [
          "Wet curries and pastes take a paste or liquid flavour; dry instant mixes take a powder. Anything retorted or repeatedly reheated needs a heat-stable grade, which is stated on the TDS. Vegetable-protein and umami helpers such as yeast extract can add body to the gravy alongside the flavour.",
        ],
      },
    ],
    grades: [
      ["flavours", /Ethnic|Savoury|Seasoning|Yeast Extract/],
    ],
    faqs: [
      {
        q: "Is rajma masala flavour spicy?",
        a: "It is matched to your target profile: the spice level, tang and tomato note are set in trial against a reference product, not fixed by the grade.",
      },
      {
        q: "Powder or paste for a ready-to-eat curry?",
        a: "Wet curries usually take a paste or heat-stable liquid; dry instant mixes take a powder. The process, especially retorting, decides which grade works.",
      },
      {
        q: "Does the flavour survive retorting?",
        a: "Heat-stable grades are built for retort and repeated reheating. Check the process suitability on the TDS before trials.",
      },
      {
        q: "Is rajma flavour vegetarian?",
        a: "Yes, it is built from plant-derived and savoury flavouring materials, but confirm the vegetarian declaration on the grade's specification.",
      },
      DOCS_FAQ,
    ],
    related: ["chole-masala-flavour", "chicken-flavour-powder", "preserving-pickles-and-squash"],
    guides: ["raw-materials-for-small-food-manufacturers", "fssai-food-additive-rules"],
    industries: ["industries/ready-to-eat", "industries/frozen-foods", "industries/food-processing"],
  },
  {
    slug: "chole-masala-flavour",
    name: "Chole masala flavour",
    topic: "Flavours",
    h1: "Chole masala flavour: how it is used in packaged foods",
    lead: "How the tangy, spiced chole profile is built into ready-to-eat curries, instant mixes, pastes and street-food style products.",
    title: "Chole Masala Flavour for RTE, Pastes & Mixes | Supplier India",
    description:
      "Chole masala flavour uses explained: ready-to-eat chole and chickpea curries, instant curry mixes, curry pastes and gravies, street-food style products. Powder, paste and heat-stable forms for retort.",
    keywords:
      "chole masala flavour, chana masala flavour, chole flavour for ready to eat, chole curry flavour, instant chole mix flavour, chana masala seasoning, chole gravy flavour supplier, chickpea curry flavour India, RTE chole flavour, chole masala powder flavour",
    answer:
      "Chole masala flavour recreates the tangy, spiced profile of chole (chana masala) for products made at scale: ready-to-eat chole and chickpea curries, instant curry mixes, curry pastes and gravies, and street-food style products for QSRs and caterers. It comes as a paste or liquid for wet gravies and as a powder for dry mixes, with heat-stable grades for retort and reheating. The balance of tang, spice and roasted note is matched to your recipe in trials.",
    table: {
      caption: "Where chole masala flavour is used",
      head: ["Product type", "How the flavour is used", "Usual form"],
      rows: [
        ["Ready-to-eat chole and meal kits", "Tangy, spiced chole note through retort or reheating", "Paste or heat-stable liquid"],
        ["Instant curry and chole mixes", "Dry flavour in the masala blend", "Powder"],
        ["Curry pastes and gravies", "Base note for kitchens, caterers and QSR supply", "Paste"],
        ["Chickpea snacks and salads", "Chole-style seasoning on chilled and shelf-stable products", "Powder"],
        ["Canned and retort gravies", "Stable profile through the retort process", "Heat-stable grade"],
      ],
    },
    sections: [
      {
        title: "What makes chole taste like chole",
        paras: [
          "Chole's identity is the tangy, darkly spiced gravy, not just the chickpeas. In packaged products the recipe's own masala does the base work and the flavour adds the cooked, street-style character that is hard to reach in a short process. Trials against a reference product set the level.",
        ],
      },
      {
        title: "Chole or rajma flavour?",
        paras: [
          "They are different profiles: chole is the tangy, spiced chickpea gravy; rajma is the slower, tomato-forward kidney bean curry. Makers of both usually build each separately. See our rajma masala flavour page for that profile.",
        ],
      },
    ],
    grades: [
      ["flavours", /Ethnic|Savoury|Seasoning|Yeast Extract/],
    ],
    faqs: [
      {
        q: "Is chole flavour the same as chana masala?",
        a: "They refer to the same dish profile. The flavour is matched to your target recipe, whether you call it chole or chana masala.",
      },
      {
        q: "Powder or paste for instant chole mix?",
        a: "Dry mixes take a powder; wet gravies and pastes take a paste or heat-stable liquid. The process decides, especially retorting.",
      },
      {
        q: "Does the flavour survive retorting?",
        a: "Heat-stable grades are built for retort and repeated reheating; process suitability is stated on the TDS.",
      },
      {
        q: "Is chole flavour vegetarian?",
        a: "Yes, it is built from plant-derived and savoury flavouring materials, but confirm the vegetarian declaration on the grade's specification.",
      },
      DOCS_FAQ,
    ],
    related: ["rajma-masala-flavour", "chicken-flavour-powder", "preserving-pickles-and-squash"],
    guides: ["raw-materials-for-small-food-manufacturers", "fssai-food-additive-rules"],
    industries: ["industries/ready-to-eat", "industries/frozen-foods", "industries/food-processing"],
  },
  {
    slug: "chicken-flavour-powder",
    name: "Chicken flavour powder",
    topic: "Flavours",
    h1: "Chicken flavour powder: where it is used and how to choose it",
    lead: "How a cooked chicken note is built into noodles, soups, seasonings and coatings, with or without actual chicken in the recipe.",
    title: "Chicken Flavour Powder for Noodles, Soups & Snacks | India",
    description:
      "Chicken flavour powder uses explained: instant noodles and tastemakers, soups and bouillon, snack seasonings, coatings and ready meals. Vegetarian-declared and meat-containing grades, with MSG, I + G and yeast extract.",
    keywords:
      "chicken flavour powder, chicken flavour for noodles, chicken seasoning powder, chicken bouillon powder, chicken flavour snacks, chicken tastemaker, chicken flavour supplier India, vegetarian chicken flavour, chicken powder for soup, chicken flavour for namkeen",
    answer:
      "Chicken flavour powder gives a cooked chicken, savoury note without meat in the recipe, or a stronger chicken note alongside it. Instant noodles and tastemakers, soups and bouillon, snack seasonings, coatings and ready meals all use it. It is usually built from a savoury flavour supported by umami enhancers such as MSG, I + G and yeast extract, and some grades contain real chicken fat or powder while others are meat-free. Which applies is stated on the TDS.",
    table: {
      caption: "Where chicken flavour powder is used",
      head: ["Product type", "How the flavour is used", "Usual form"],
      rows: [
        ["Instant noodles and tastemakers", "Chicken note in the tastemaker sachet", "Powder"],
        ["Soups and bouillon", "Chicken broth note in the dry mix", "Powder"],
        ["Snack seasonings", "Chicken-seasoned coatings on extruded and fried snacks", "Powder"],
        ["Coatings and batters", "Savoury chicken note in marinades and breadings", "Powder or liquid"],
        ["Ready meals and pet food", "Chicken note in wet and dry formulations", "Powder or liquid"],
      ],
    },
    sections: [
      {
        title: "A flavour plus umami enhancers",
        paras: [
          "A chicken note reads as rich when umami supports it. That is why chicken seasonings usually combine the flavour with MSG, I + G (disodium inosinate and guanylate) or yeast extract: the flavour gives the profile, the enhancers lift its intensity and round the taste. Check what your base seasoning already contains so nothing is double-declared on the label.",
        ],
      },
      {
        title: "Vegetarian-declared or containing meat",
        paras: [
          "Some chicken flavours are built entirely from vegetable proteins, yeast extracts and reaction flavours and can carry a vegetarian declaration; others contain chicken fat or powder and cannot. The specification of each grade states which it is, so confirm it before approving the grade for a vegetarian or non-vegetarian label.",
        ],
      },
    ],
    grades: [
      ["flavours", /Savoury Flavours|Seasoning|I \+ G|Monosodium|Yeast Extract|Soy Sauce/],
    ],
    faqs: [
      {
        q: "Does chicken flavour powder contain real chicken?",
        a: "It depends on the grade. Some are meat-free flavourings suitable for vegetarian labels; others contain chicken fat or powder. The TDS states which, so check it before you approve a grade.",
      },
      {
        q: "What is I + G in chicken seasoning?",
        a: "Disodium inosinate and guanylate, a flavour enhancer used with MSG. It lifts the savoury intensity of the chicken note at low levels.",
      },
      {
        q: "Which chicken flavour suits instant noodles?",
        a: "A powder grade built for dry tastemakers, usually with the enhancers already decided. Share your tastemaker specification and we suggest grades to trial.",
      },
      {
        q: "Is the dosage on the TDS?",
        a: "Yes. Each grade's TDS carries the recommended dosage for the application; your trials set the final level.",
      },
      DOCS_FAQ,
    ],
    related: ["rajma-masala-flavour", "chole-masala-flavour", "mustard-oil-flavour"],
    guides: ["namkeen-preservatives-and-antioxidants", "fssai-food-additive-rules"],
    industries: ["industries/snacks-namkeen", "industries/noodles-pasta", "industries/meat-poultry", "industries/ready-to-eat"],
  },
];

export const APPLICATIONS_UPDATED = "2026-12-05";

export const getApplication = (slug: string) => APPLICATIONS.find((a) => a.slug === slug);

export const APPLICATION_TOPICS = [...new Set(APPLICATIONS.map((a) => a.topic))];

export const relatedApplications = (a: Application): Application[] =>
  a.related.map((s) => {
    const r = getApplication(s);
    if (!r) throw new Error(`Unknown related application ${s} on ${a.slug}`);
    return r;
  });

/** Applications that point at this buyer guide (links back from guide pages). */
export const applicationsForGuide = (guideSlug: string) => APPLICATIONS.filter((a) => a.guides.includes(guideSlug));

/** Applications that point at this industry landing (links back from industry pages). */
export const applicationsForIndustry = (landingSlug: string) => APPLICATIONS.filter((a) => a.industries.includes(landingSlug));
