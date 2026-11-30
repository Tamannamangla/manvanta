/**
 * Phase 2 buyer guides: documents and compliance, storage, specifications and substitution.
 * Spread into BUYER_GUIDES (buyerGuides.ts), so each becomes a /guides/<slug> page with the same
 * layout, schema, sitemap entry and internal links as every other guide.
 * Facts stay general and well established: no dosages, legal limits or invented figures. Legal
 * points name the FSSAI regulation and link to the official source.
 * Type-only import, so there is no runtime cycle with buyerGuides.ts.
 */
import type { BuyerGuide } from "./buyerGuides";

const DOCS_FAQ = {
  q: "Can Manvanta Essentials share specifications before I order?",
  a: "Yes. Specifications, certificates of analysis and other technical documents are shared on request for every grade we supply. Prices are given by written quotation, usually within 24 hours.",
};

const FSSAI_REGS = { label: "FSSAI: Food Safety and Standards regulations (official texts)", url: "https://www.fssai.gov.in/cms/food-safety-and-standards-regulations.php" };
const FSSAI = { label: "Food Safety and Standards Authority of India (FSSAI)", url: "https://www.fssai.gov.in/" };
const FOSCOS = { label: "FoSCoS: FSSAI licensing and registration portal", url: "https://foscos.fssai.gov.in/" };
const JECFA = { label: "FAO/WHO JECFA: specifications and safety evaluations of food additives", url: "https://www.fao.org/food/food-safety-quality/scientific-advice/jecfa/en/" };
const ICEGATE = { label: "ICEGATE: Indian Customs electronic gateway", url: "https://www.icegate.gov.in/" };

export const RESOURCE_GUIDES: BuyerGuide[] = [
  /* ---------- Documents and compliance ---------- */
  {
    slug: "coa-vs-tds-vs-msds",
    name: "COA vs TDS vs MSDS",
    topic: "Grades and documents",
    h1: "COA vs TDS vs MSDS: which document answers which question?",
    lead: "The three documents every ingredient buyer asks for, what each one proves, and when your QA, R&D or stores team needs it.",
    title: "COA vs TDS vs MSDS Explained | Food Ingredient Documents",
    description:
      "COA, TDS and MSDS (SDS) compared: what each document contains, who uses it, how often it changes and what to check before you approve a food ingredient.",
    keywords:
      "COA vs TDS vs MSDS, difference between COA and TDS, what is TDS in food ingredients, what is MSDS, SDS vs MSDS, technical data sheet food ingredient, certificate of analysis food, safety data sheet food grade chemical, ingredient documents for QA, specification sheet vs COA",
    answer:
      "A COA (certificate of analysis) reports test results for one batch against its specification. A TDS (technical data sheet) describes the grade in general: typical properties, uses and storage. An MSDS or SDS (safety data sheet) covers hazards, safe handling, first aid and transport. QA approves batches on the COA, R&D chooses grades from the TDS, and stores and safety teams follow the SDS.",
    table: {
      caption: "COA, TDS and MSDS compared",
      head: ["", "COA", "TDS", "MSDS / SDS"],
      rows: [
        ["Full name", "Certificate of analysis", "Technical data sheet", "Material safety data sheet / safety data sheet"],
        ["Describes", "One batch or lot", "The grade in general", "The substance and its hazards"],
        ["Main content", "Specification limits and actual test results", "Typical properties, applications, storage, pack", "Hazards, handling, first aid, fire, spills, transport"],
        ["Changes", "With every batch", "When the grade changes", "When hazard information changes"],
        ["Used by", "QA, incoming inspection, auditors", "R&D, purchase, product development", "Stores, safety, logistics"],
        ["Key check", "Batch number on the COA matches the bag", "Grade name matches what you are quoted", "Revision date and product name are current"],
      ],
    },
    sections: [
      {
        title: "COA: proof for one batch",
        paras: [
          "A certificate of analysis lists the parameters in the specification (for example assay, moisture, pH, microbiology) with the limit and the result measured for that batch. It carries a batch or lot number, a manufacturing date and usually a best-before or retest date.",
          "Always match the batch number on the COA with the batch printed on the bag or drum you received. A COA for a different batch proves nothing about the goods in your store. Our guide on reading a COA walks through each line.",
        ],
      },
      {
        title: "TDS: the grade's profile",
        paras: [
          "A technical data sheet (sometimes called a product data sheet or specification sheet) describes the grade rather than a batch: what it is, its typical or guaranteed properties, recommended applications, storage conditions and pack. R&D teams use it to shortlist grades, and purchase teams use it to compare offers like for like.",
          "Values on a TDS are often typical, not guaranteed. Where a parameter matters to your product, ask for it to be part of the agreed specification so it appears on every COA.",
        ],
      },
      {
        title: "MSDS or SDS: handling safely",
        paras: [
          "A safety data sheet follows the internationally harmonised (GHS) format of 16 sections, from identification and hazards to disposal and transport. The older name MSDS is still widely used in India for the same document.",
          "Many food ingredients are not classified as hazardous, but acids, alkalis, fine powders and some processing aids still need the right storage, protective equipment and spill handling. Keep the current SDS where the material is stored and used.",
        ],
      },
      {
        title: "Other documents buyers ask for",
        paras: [
          "Depending on your customers and audits, you may also need an allergen statement, a non-GMO or origin declaration, a Halal or Kosher certificate where the producer holds one, or a shelf-life statement. Ask for these at the quotation stage so they come with the first delivery.",
        ],
      },
    ],
    grades: [],
    faqs: [
      {
        q: "Is a COA the same as a specification?",
        a: "No. The specification sets the limits a grade must meet. The COA reports the actual results for one batch against those limits.",
      },
      {
        q: "Is MSDS the same as SDS?",
        a: "Yes, in practice. SDS is the current name under the harmonised GHS format; MSDS is the older name still used by many buyers in India.",
      },
      {
        q: "Which document does QA need to release a batch?",
        a: "The COA for that batch, checked against your agreed specification, together with your own incoming checks.",
      },
      {
        q: "Do food ingredients need an SDS?",
        a: "Many customers and auditors ask for one for every material in the store, including food ingredients that are not classified as hazardous. It is good practice to keep one on file.",
      },
      DOCS_FAQ,
    ],
    related: ["how-to-read-a-coa", "food-grade-vs-industrial-grade-chemicals", "halal-and-kosher-documents"],
  },

  {
    slug: "fssai-food-additive-rules",
    name: "FSSAI food additive rules explained",
    topic: "Regulations",
    h1: "FSSAI food additive rules explained in plain English",
    lead: "Which FSSAI regulations decide whether you can use an additive, how labels must declare it, and where to read the official text.",
    title: "FSSAI Food Additive Rules Explained | INS, Limits & Labels",
    description:
      "A plain-English guide to the FSSAI rules for food additives in India: which regulation lists permitted additives, how INS numbers work on labels, and official links.",
    keywords:
      "FSSAI food additive rules, FSSAI permitted food additives, food additives regulations India, Food Products Standards and Food Additives Regulations 2011, FSSAI Appendix A, INS number on label India, FSSAI labelling regulations 2020 additives, food additive limits India, FSSAI preservative rules, FSSAI licence food manufacturer",
    answer:
      "In India, the Food Safety and Standards (Food Products Standards and Food Additives) Regulations, 2011 decide which additives may be used, in which food categories and up to what level. The Labelling and Display Regulations, 2020 decide how they are declared, usually by functional class with the name or INS number. Always check the current official text and amendments before finalising a formulation.",
    table: {
      caption: "The FSSAI regulations that matter for additives",
      head: ["Regulation", "What it decides", "Who uses it"],
      rows: [
        ["Food Products Standards and Food Additives Regulations, 2011", "Product standards and which additives are permitted in which food categories, with maximum levels", "R&D, regulatory, QA"],
        ["Labelling and Display Regulations, 2020", "How ingredients and additives are declared on the label", "Regulatory, packaging, marketing"],
        ["Licensing and Registration of Food Businesses Regulations, 2011", "Licence or registration your food business needs", "Owners, compliance"],
        ["Import Regulations, 2017", "Clearance of imported food and ingredients", "Importers, purchase"],
      ],
    },
    sections: [
      {
        title: "Start with your food category",
        paras: [
          "FSSAI permits additives by food category, not in general. The same preservative or colour can be allowed in one category, limited in another and not allowed in a third. So the first question is always which category your finished product falls into, then which additives that category allows.",
          "Permitted additives and their maximum levels are set out in the schedules and appendices of the Food Products Standards and Food Additives Regulations. FSSAI amends these regularly, so work from the latest consolidated text on its website rather than an old copy.",
        ],
      },
      {
        title: "INS numbers and the label",
        paras: [
          "INS (International Numbering System) numbers identify additives, for example INS 211 for sodium benzoate or INS 415 for xanthan gum. Under the Labelling and Display Regulations, additives are generally declared by their functional class, such as preservative or thickener, followed by the name or INS number.",
          "Certain additives and ingredients also trigger extra label statements. Check the labelling regulation for your product, including any statements required for sweeteners, polyols, colours or flavours.",
        ],
      },
      {
        title: "Purity and specification",
        paras: [
          "A permitted additive must also meet the purity criteria FSSAI applies to it. Internationally, the FAO/WHO Joint Expert Committee on Food Additives (JECFA) publishes specifications that many producers test against. Ask your supplier for the specification sheet and batch COA to confirm the grade is food grade.",
        ],
      },
      {
        title: "What this guide is not",
        paras: [
          "This is a starting point for buyers, not legal advice. Manvanta Essentials supplies ingredients and shares documents; the responsibility for compliance of a finished product rests with the food business operator. For a firm answer on your product, consult the official regulation or a regulatory specialist.",
        ],
      },
    ],
    grades: [],
    faqs: [
      {
        q: "Where can I find the list of additives permitted by FSSAI?",
        a: "In the Food Safety and Standards (Food Products Standards and Food Additives) Regulations, 2011 and its amendments, published on the FSSAI website under regulations.",
      },
      {
        q: "Can I use an additive just because it has an INS number?",
        a: "No. An INS number only identifies the additive. Whether you can use it depends on FSSAI permitting it in your food category and at what level.",
      },
      {
        q: "How should additives be written on an Indian food label?",
        a: "Generally by functional class followed by the name or INS number, for example 'Preservative (INS 211)'. Check the Labelling and Display Regulations, 2020 for your product.",
      },
      {
        q: "Do I need an FSSAI licence to buy food additives?",
        a: "A food business that manufactures, processes or sells food needs an FSSAI licence or registration for that activity. Check FoSCoS for which one applies to you.",
      },
      DOCS_FAQ,
    ],
    related: ["food-preservatives-list-ins-numbers", "food-grade-vs-industrial-grade-chemicals", "coa-vs-tds-vs-msds"],
    sources: [FSSAI_REGS, FSSAI, FOSCOS, JECFA],
  },

  {
    slug: "halal-and-kosher-documents",
    name: "Halal and Kosher documents",
    topic: "Grades and documents",
    h1: "Halal and Kosher documents: what to ask an ingredient supplier for",
    lead: "Which certificates and declarations prove an ingredient's Halal or Kosher status, and the details to check before you rely on them.",
    title: "Halal & Kosher Certificates for Food Ingredients | What to Check",
    description:
      "What Halal and Kosher documents to ask a food ingredient supplier for, how to check a certificate is valid for your grade, and which ingredients usually need one.",
    keywords:
      "halal certificate food ingredients, kosher certificate food ingredients, halal ingredients supplier India, kosher ingredients India, how to check halal certificate, halal emulsifier, halal gelatin alternative, kosher pareve ingredient, halal documents for export, halal certified food additives",
    answer:
      "Ask for the producer's current Halal or Kosher certificate, issued by a recognised certifying body, that names the exact product or grade and the manufacturing site, with valid dates. A supplier's own statement is not a certificate. Check the grade name, site and expiry against the goods you buy, and ask for a fresh copy when it renews.",
    table: {
      caption: "What to check on a Halal or Kosher certificate",
      head: ["Check", "Why it matters"],
      rows: [
        ["Certifying body", "Your customer or market may accept only certain bodies"],
        ["Product or grade name", "The certificate covers named products only, not the whole range"],
        ["Manufacturing site", "The same grade made at another site may not be covered"],
        ["Valid from and to dates", "Certificates expire, usually yearly"],
        ["Status (Kosher)", "Pareve, dairy or meat status affects how it can be used"],
        ["Producer name", "Should match the producer on the COA and pack"],
      ],
    },
    sections: [
      {
        title: "Which ingredients need the closest look",
        paras: [
          "Ingredients that can come from animal sources or use animal-derived processing aids need the most attention: emulsifiers such as mono- and diglycerides, gelatin, some flavours, enzymes, glycerine, and dairy-derived ingredients such as whey and caseinates. Plant-based gums, starches and mineral salts are usually simpler, but a certificate is still what proves status.",
          "For vegetarian claims in India, the green and brown symbols under FSSAI labelling rules are a separate requirement from Halal or Kosher.",
        ],
      },
      {
        title: "Certificates come from the producer",
        paras: [
          "Halal and Kosher certificates are issued to the producer for named products at named sites. A trader or distributor passes on the producer's certificate; it cannot certify the goods itself. Manvanta Essentials shares a copy of the producer's certificate where one exists for the grade you are buying. Not every grade has one, so ask before you order if you need it.",
        ],
      },
      {
        title: "Keep the file current",
        paras: [
          "Store each certificate with the grade's specification and COA, note the expiry date, and ask for the renewed copy before it lapses. If you supply exporters or retailers, they will usually audit this file.",
        ],
      },
    ],
    grades: [],
    faqs: [
      {
        q: "Is a supplier declaration enough to prove Halal status?",
        a: "Usually not. Most customers and auditors expect the producer's certificate from a recognised certifying body. A declaration can support it but does not replace it.",
      },
      {
        q: "Are all Manvanta Essentials grades Halal or Kosher certified?",
        a: "No. Certification belongs to the producer and covers named grades only. Where a producer holds a certificate for a grade, we share a copy on request; ask before ordering if you need one.",
      },
      {
        q: "What does pareve mean on a Kosher certificate?",
        a: "Pareve means the product contains neither meat nor dairy, so it can be used with either under Kosher rules.",
      },
      {
        q: "Which emulsifiers need a Halal check?",
        a: "Emulsifiers made from fats, such as mono- and diglycerides (GMS, DMG) and related esters, because the fat can be plant or animal derived. Ask for the source declaration and certificate.",
      },
      DOCS_FAQ,
    ],
    related: ["coa-vs-tds-vs-msds", "gms-vs-dmg-emulsifier", "how-to-choose-a-reliable-chemical-supplier"],
  },

  {
    slug: "hsn-codes-for-food-ingredients",
    name: "HSN codes for food ingredients",
    topic: "Grades and documents",
    h1: "HSN codes for common food ingredients: a starting reference",
    lead: "The 4-digit HSN headings for ingredients bakers, dairies and food manufacturers buy most often, and how to confirm the full code.",
    title: "HSN Codes for Food Ingredients | Starch, Gums, Sweeteners, Proteins",
    description:
      "4-digit HSN headings for common food ingredients: milk powders, cocoa, starches, gums, sweeteners, preservatives and emulsifiers, with how to confirm the full 8-digit code.",
    keywords:
      "HSN code for food ingredients, HSN code xanthan gum, HSN code maltodextrin, HSN code cocoa powder, HSN code skimmed milk powder, HSN code sodium benzoate, HSN code citric acid, HSN code sucralose, HSN code guar gum, HSN code CMC, HSN code whey protein, ITC HS code food additives",
    answer:
      "HSN codes classify goods for GST invoices and customs. The first four digits (the heading) are shared worldwide, for example 1805 for cocoa powder or 3913 for xanthan gum. India uses 8-digit codes for imports and invoices, and the right one depends on the exact product. Use the headings below as a starting point and confirm the full code on official tariff sources or with your tax adviser.",
    table: {
      caption: "4-digit HSN headings for common food ingredients",
      head: ["Ingredient", "HSN heading", "Note"],
      rows: [
        ["Skimmed and whole milk powder, dairy whitener", "0402", "Milk and cream, concentrated"],
        ["Whey powder, whey protein concentrate", "0404", "Some high-protein whey concentrates fall under 3502"],
        ["Butter, butter oil, anhydrous milk fat", "0405", ""],
        ["Cocoa butter", "1804", ""],
        ["Cocoa powder", "1805", "Natural and alkalised"],
        ["Native starches (maize, wheat, tapioca, potato)", "1108", ""],
        ["Dextrose, liquid glucose, caramel, fructose", "1702", ""],
        ["Maltodextrin", "1702 or 3505", "Depends on the product's DE"],
        ["Modified starches and dextrins", "3505", ""],
        ["Gum arabic (acacia)", "1301", ""],
        ["Guar gum, agar, pectin, carrageenan, locust bean gum", "1302", ""],
        ["Xanthan gum", "3913", ""],
        ["Sodium CMC and other cellulose ethers", "3912", ""],
        ["Citric acid", "2918", ""],
        ["Sodium benzoate, potassium sorbate, sorbic acid", "2916", ""],
        ["Calcium and sodium propionate", "2915", ""],
        ["Sorbitol", "2905", "Some sorbitol solutions are classified under 3824"],
        ["Sucralose", "2932", ""],
        ["Lecithin", "2923", ""],
        ["Phosphates (STPP and others)", "2835", ""],
        ["Soy protein isolate and other protein isolates", "3504", ""],
        ["Textured soy protein", "2106", ""],
      ],
    },
    sections: [
      {
        title: "Why the heading is only the start",
        paras: [
          "The Harmonized System fixes the first six digits internationally; India adds two more for its customs tariff (ITC-HS) and uses HSN codes on GST invoices. The 8-digit code, and so the duty or GST rate, can differ between two grades under the same heading, for example by form, purity or use.",
          "So treat the table above as a pointer to the right chapter, not a final answer. Confirm the 8-digit code in the Customs Tariff of India published by CBIC, on ICEGATE, or with your customs broker or tax adviser.",
        ],
      },
      {
        title: "Where codes cause disputes",
        paras: [
          "Products that sit between two headings cause the most queries: maltodextrin (sugars or dextrins, depending on DE), whey proteins (whey or albumins, depending on protein content), sorbitol (chemical or preparation, depending on form) and blends such as stabiliser systems, which are classified as preparations rather than by their main gum.",
        ],
      },
      {
        title: "On our invoices",
        paras: [
          "Every Manvanta Essentials invoice states the HSN code for each item. If your accounts or customs team classifies a product differently, tell us before the order so documents match.",
        ],
      },
    ],
    grades: [],
    faqs: [
      {
        q: "What is the HSN code for xanthan gum?",
        a: "Xanthan gum falls under heading 3913 (natural polymers). Confirm the full 8-digit code on official tariff sources for your invoice or import.",
      },
      {
        q: "What is the HSN code for maltodextrin?",
        a: "It is classified under 1702 or 3505 depending on its dextrose equivalent (DE). Check the grade's DE on its specification and confirm the full code with official sources.",
      },
      {
        q: "Is the HSN code the same as the ITC-HS code?",
        a: "They share the same international first six digits. ITC-HS is India's 8-digit classification for imports and exports; GST invoices also use HSN codes.",
      },
      {
        q: "Does this page give GST rates?",
        a: "No. Rates change and depend on the full code, so confirm them with official sources or your tax adviser.",
      },
      DOCS_FAQ,
    ],
    related: ["buying-imported-food-ingredients-in-india", "fssai-food-additive-rules", "coa-vs-tds-vs-msds"],
    sources: [ICEGATE, FSSAI],
  },

  /* ---------- Storage and specifications ---------- */
  {
    slug: "storing-food-powders-and-shelf-life",
    name: "Storing powders and shelf life",
    topic: "Storage and handling",
    h1: "Storing food powders: how to protect shelf life in Indian conditions",
    lead: "How heat, humidity and air shorten the life of maltodextrin, milk powders, gums and other powders, and simple store rules that prevent caking and spoilage.",
    title: "How to Store Food Powders | Shelf Life, Caking & Humidity",
    description:
      "How to store maltodextrin, milk powders, gums, sweeteners and other food powders so they keep their shelf life: humidity, heat, sealing, FIFO and checks at receipt.",
    keywords:
      "how to store food powders, maltodextrin caking, milk powder storage, shelf life of food ingredients, prevent caking in powders, hygroscopic powder storage, store gums and stabilisers, warehouse storage food ingredients, FIFO food ingredients, ingredient shelf life India monsoon",
    answer:
      "Keep food powders sealed in their original packs, off the floor, in a cool, dry and clean store away from strong smells and direct sun. Humidity is the main enemy: hygroscopic powders such as maltodextrin, dextrose, sorbitol and milk powders absorb moisture and cake. Reseal opened bags tightly, use oldest stock first, and go by the producer's best-before date and storage conditions.",
    table: {
      caption: "What damages common powders, and how to prevent it",
      head: ["Powder", "Main risk", "What to do"],
      rows: [
        ["Maltodextrin, dextrose, glucose powder", "Absorbs moisture and cakes", "Keep sealed, dry store, reseal immediately"],
        ["Sorbitol, maltitol and other polyol powders", "Strongly hygroscopic", "Keep sealed; avoid humid rooms"],
        ["Milk powders, whey and caseinates", "Moisture, odour pick-up, fat oxidation in fat-containing powders", "Cool, dry, odour-free store; use oldest first"],
        ["Cocoa powder", "Odour pick-up, lumping, fat bloom in heat", "Cool, dry store away from spices and chemicals"],
        ["Gums and stabilisers", "Moisture causes lumps and slower hydration", "Keep sealed; check free flow before use"],
        ["Leavening agents", "Moisture starts reaction and loses strength", "Keep tightly closed and dry"],
        ["Acids and preservatives", "Caking; some react with alkalis", "Store apart from alkalis and oxidisers"],
      ],
    },
    sections: [
      {
        title: "Humidity: the Indian monsoon problem",
        paras: [
          "Many food powders are hygroscopic: they pull water vapour from the air. In a humid store, especially during the monsoon, an opened bag can cake within days. Caking makes powders hard to weigh and disperse, and moisture can also allow microbial growth in some materials.",
          "Keep bags sealed until use, store on pallets away from walls, keep the store ventilated and dry, and do not leave opened bags in a production hall overnight. For sensitive powders, transfer part-used stock to airtight containers with a label showing the batch and date opened.",
        ],
      },
      {
        title: "Heat, light and smell",
        paras: [
          "Heat speeds up chemical change: fat in whole milk powder and some cocoa powders can oxidise and taste stale, and some powders soften or bloom. Light can fade natural colours such as beta carotene and annatto. Fine powders also pick up strong smells, so keep them away from spices, solvents, cleaning chemicals and fuels.",
        ],
      },
      {
        title: "Receiving and rotating stock",
        paras: [
          "At receipt, check packs are intact and dry, note the batch number and best-before date, and match them with the COA. Store by batch and use first-in, first-out (or first-expiry, first-out) so the oldest stock is used first.",
          "Shelf life is set by the producer for unopened packs under stated conditions. It is printed on the pack or COA; ask us for it at the quotation stage if it matters for your planning.",
        ],
      },
    ],
    grades: [
      ["starch", /Maltodextrin/],
      ["sweeteners", /Dextrose/],
      ["polyols", /Sorbitol|Maltitol/],
      ["dairy-ingredients", /Skimmed Milk Powder|Whole Milk Powder|Dairy Whitener/],
    ],
    faqs: [
      {
        q: "Why does maltodextrin turn hard in the bag?",
        a: "It absorbs moisture from humid air and cakes. Keep it sealed, store it dry and reseal opened bags at once. Higher-DE grades are more hygroscopic than lower-DE grades.",
      },
      {
        q: "Can I still use caked powder?",
        a: "Lightly caked powder that breaks up easily is often still usable if it is within date and smells and looks normal, but check with your QA team. Hard lumps, mould, off smells or discolouration mean it should be rejected.",
      },
      {
        q: "How long do food powders last?",
        a: "It depends on the product and is set by the producer for unopened packs stored as stated. Check the best-before date on the pack or COA.",
      },
      {
        q: "Should powders be stored in a cold room?",
        a: "Usually a cool, dry store is enough. Very cold rooms can cause condensation when packs are moved into a warm hall, which adds moisture, so follow the producer's storage conditions.",
      },
      DOCS_FAQ,
    ],
    related: ["maltodextrin-de-values-explained", "smp-vs-wmp-vs-dairy-whitener", "how-to-read-a-coa"],
  },

  {
    slug: "maltodextrin-de-values-explained",
    name: "Maltodextrin DE values explained",
    topic: "Starch",
    h1: "Maltodextrin DE values explained: what the number means for your product",
    lead: "What dextrose equivalent (DE) measures, how low- and high-DE maltodextrin behave differently, and which DE to ask for.",
    title: "Maltodextrin DE Values Explained | DE 10 vs DE 20 Uses",
    description:
      "What DE (dextrose equivalent) means in maltodextrin, how sweetness, body, browning and moisture change with DE, and how to choose a grade for drinks, snacks and seasonings.",
    keywords:
      "maltodextrin DE, dextrose equivalent meaning, maltodextrin DE 10 vs DE 20, low DE maltodextrin, high DE maltodextrin, maltodextrin for spray drying, maltodextrin for seasoning, maltodextrin sweetness, maltodextrin supplier India, glucose syrup solids vs maltodextrin",
    answer:
      "DE (dextrose equivalent) measures how far starch has been broken down, on a scale where starch is near 0 and pure dextrose is 100. Maltodextrin is defined as below DE 20. Lower-DE grades are less sweet, add more body and form films; higher-DE grades are sweeter, dissolve faster, brown more and absorb more moisture. Choose by the job, then confirm the DE range on the specification.",
    table: {
      caption: "How maltodextrin changes as DE rises",
      head: ["Property", "Lower DE", "Higher DE"],
      rows: [
        ["Sweetness", "Very low", "Low, but noticeably higher"],
        ["Body and viscosity", "More", "Less"],
        ["Film forming and encapsulation", "Better", "Weaker"],
        ["Moisture pick-up (hygroscopicity)", "Lower", "Higher"],
        ["Browning when heated", "Less", "More"],
        ["Freezing point lowering", "Less", "More"],
        ["Typical uses", "Body in drinks, fat replacement, spray-drying carrier", "Quick-dissolving mixes, energy drinks, confectionery"],
      ],
    },
    sections: [
      {
        title: "What DE actually measures",
        paras: [
          "Starch is broken into shorter chains of glucose by acid or enzymes. DE expresses the reducing-sugar content as a percentage of dextrose on a dry basis: the shorter the chains on average, the higher the DE. Products of DE 20 and above are glucose syrup solids rather than maltodextrin.",
          "Two maltodextrins with the same DE can still differ in chain-length distribution, source starch and particle size, so the DE is a guide, not the whole specification.",
        ],
      },
      {
        title: "Choosing a DE by application",
        paras: [
          "For spray drying flavours, colours or dairy powders, lower-DE grades protect better and give less sticky powders. For seasonings and tastemakers, maltodextrin acts as a bland carrier; a grade that flows well in humid conditions often matters more than sweetness. For energy and sports drinks, higher DE gives faster dissolving and a little more sweetness.",
          "If you reformulate from one DE to another, expect changes in viscosity, browning and stickiness and run a small trial first.",
        ],
      },
      {
        title: "On the specification",
        paras: [
          "A maltodextrin specification normally gives a DE range together with moisture, pH, bulk density and microbiology. Ask for the specification of the grade you are quoted and check that the DE range matches what your product needs.",
        ],
      },
    ],
    grades: [
      ["starch", /Maltodextrin/],
      ["sweeteners", /Dextrose|Liquid Glucose/],
    ],
    faqs: [
      {
        q: "What does DE stand for in maltodextrin?",
        a: "Dextrose equivalent: a measure of how far the starch has been broken down, where starch is close to 0 and dextrose is 100.",
      },
      {
        q: "Is a higher DE maltodextrin sweeter?",
        a: "Yes, sweetness rises with DE, though maltodextrin stays much less sweet than sugar or dextrose throughout its range.",
      },
      {
        q: "Which DE is best for spray drying?",
        a: "Lower-DE grades are generally preferred as carriers because they form protective films and give less sticky powders. Confirm with trials on your dryer.",
      },
      {
        q: "What is the difference between maltodextrin and glucose syrup solids?",
        a: "The DE. Below DE 20 the product is maltodextrin; at DE 20 and above it is glucose syrup solids.",
      },
      DOCS_FAQ,
    ],
    related: ["maltodextrin-vs-dextrose", "native-vs-modified-starch", "storing-food-powders-and-shelf-life"],
  },

  {
    slug: "gum-specifications-viscosity-and-mesh",
    name: "Reading gum specifications",
    topic: "Gums and stabilisers",
    h1: "Reading gum specifications: viscosity, mesh size and what they mean",
    lead: "How to read the viscosity and mesh figures on xanthan, guar, CMC and other gum specifications, and why two 'similar' grades can behave very differently.",
    title: "Gum Specifications Explained | Viscosity (cP) & Mesh Size",
    description:
      "How to read gum specifications: viscosity in cP or mPa·s, the test method behind it, mesh size (80 vs 200 mesh) and how they affect dispersion and texture.",
    keywords:
      "gum viscosity specification, xanthan gum 80 mesh vs 200 mesh, guar gum viscosity cps, CMC viscosity grades, what is mesh size in gums, Brookfield viscosity gum, mPa s viscosity meaning, gum specification sheet, hydrocolloid specifications, gums supplier India",
    answer:
      "Viscosity, shown in cP or mPa·s, tells you how thick a solution of the gum is, but only under the stated test conditions: concentration, temperature, instrument, spindle and speed. Mesh size describes particle fineness: 200 mesh is finer than 80 mesh, hydrates faster and lumps more easily. Compare grades only when their test methods match.",
    table: {
      caption: "Key lines on a gum specification",
      head: ["Parameter", "What it tells you", "What to check"],
      rows: [
        ["Viscosity (cP or mPa·s)", "Thickness of a test solution", "Concentration, temperature, viscometer, spindle and speed"],
        ["Mesh size", "How fine the powder is", "Finer hydrates faster but lumps more easily"],
        ["Moisture", "Water in the powder", "Affects shelf life and actual gum content"],
        ["pH (of a solution)", "Acidity or alkalinity of the gum solution", "Matters in pH-sensitive products"],
        ["Assay or purity", "Content of the main substance", "Compare like for like between offers"],
        ["Microbiology", "Total plate count, yeast and mould, pathogens", "Critical for dairy, beverages and sauces"],
      ],
    },
    sections: [
      {
        title: "Viscosity depends on the method",
        paras: [
          "Gum solutions are not like water: their measured viscosity changes with concentration, temperature, how long they have hydrated, and how fast they are stirred while being measured. That is why a specification states the method, often a Brookfield-type viscometer at a set concentration, temperature, spindle and speed.",
          "A guar gum rated at a higher viscosity than another is only thicker if both were measured the same way. When comparing offers, ask for the method behind each figure. CMC is sold across a very wide viscosity range, and the grade should be chosen for the product, not simply the highest number.",
        ],
      },
      {
        title: "Mesh size and dispersion",
        paras: [
          "Mesh refers to the sieve the powder passes through: the higher the mesh number, the finer the particles. Finer gums such as 200 mesh xanthan hydrate and build viscosity faster, which suits quick-mixing processes and clear products, but they clump more easily when added to water.",
          "Coarser gums such as 80 mesh disperse more easily and hydrate a little more slowly. Whatever the mesh, disperse gums with high shear, or pre-blend them with sugar or another dry ingredient, or slurry them in oil, to avoid lumps.",
        ],
      },
      {
        title: "What to ask for",
        paras: [
          "Ask for the full specification sheet and batch COA, the viscosity method, and a sample for trial. If a parameter matters to your process, such as viscosity at your usage level or performance at low pH, test it in your own product.",
        ],
      },
    ],
    grades: [
      ["gums", /Xanthan|Guar Gum|Sodium CMC|HPMC|Methylcellulose A4M/],
    ],
    faqs: [
      {
        q: "What is the difference between 80 mesh and 200 mesh xanthan gum?",
        a: "200 mesh is finer, so it hydrates and thickens faster but lumps more easily. 80 mesh is coarser and disperses more easily. Both are xanthan gum; choose by your mixing process.",
      },
      {
        q: "Is cP the same as mPa·s?",
        a: "Yes. One centipoise (cP) equals one millipascal-second (mPa·s).",
      },
      {
        q: "Why does my gum give a different viscosity from the specification?",
        a: "Viscosity depends on concentration, temperature, hydration time, other ingredients such as salt or acid, and the measuring method. Measure the same way as the specification to compare.",
      },
      {
        q: "Should I buy the highest-viscosity grade?",
        a: "Not necessarily. Choose the grade that gives the texture you need at a sensible usage level and suits your process; very high viscosity can be harder to disperse.",
      },
      DOCS_FAQ,
    ],
    related: ["xanthan-gum-vs-guar-gum", "cmc-vs-xanthan-gum", "xanthan-gum-substitutes"],
  },

  /* ---------- Substitutes ---------- */
  {
    slug: "xanthan-gum-substitutes",
    name: "Xanthan gum substitutes",
    topic: "Substitutes",
    h1: "Xanthan gum substitutes: what to use instead, and where each one works",
    lead: "Guar gum, CMC, HPMC, locust bean gum, gellan and modified starch compared as replacements for xanthan gum in sauces, bakery, dairy and drinks.",
    title: "Xanthan Gum Substitutes | Guar, CMC, HPMC & More Compared",
    description:
      "The best substitutes for xanthan gum by application: guar gum, sodium CMC, HPMC, locust bean gum, gellan and modified starch, with their strengths and limits.",
    keywords:
      "xanthan gum substitute, alternative to xanthan gum, replace xanthan gum with guar gum, xanthan gum substitute for sauces, xanthan gum substitute gluten free baking, CMC instead of xanthan, HPMC instead of xanthan, xanthan gum replacement, xanthan gum alternatives India",
    answer:
      "No gum replaces xanthan exactly, because few others stay as stable in acid, salt and heat while giving the same pourable, suspending texture. Guar gum is the closest low-cost swap in cold-processed products, sodium CMC suits clear drinks and bakery, HPMC suits gluten-free bread, and locust bean gum works best combined with xanthan. Trial the swap in your own recipe.",
    table: {
      caption: "Xanthan gum substitutes compared",
      head: ["Substitute", "Works well for", "Watch out for"],
      rows: [
        ["Guar gum", "Cold-processed sauces, dairy, bakery, ice cream", "Less stable in strong acid and long heating; can feel slimy at high use"],
        ["Sodium CMC", "Beverages, bakery, instant mixes", "Needs good dispersion; behaviour depends on grade and pH"],
        ["HPMC / methylcellulose", "Gluten-free bread, batters, non-dairy cream", "Gels on heating, which is a different texture"],
        ["Locust bean gum", "Dairy desserts, ice cream; in blends with xanthan or carrageenan", "Needs heat to hydrate fully; weak on its own"],
        ["Gellan gum", "Suspending particles in drinks", "Gives a fluid gel, not xanthan's thickness"],
        ["Modified starch", "Sauces, gravies, fillings", "Opaque; usually needs cooking unless pregelatinised"],
      ],
    },
    sections: [
      {
        title: "What makes xanthan hard to replace",
        paras: [
          "Xanthan gum builds viscosity in cold water, suspends particles at rest yet pours easily when shaken, and holds up in acidic, salty and heated products. Salad dressings, ketchup, sauces and gluten-free batters rely on that combination.",
          "Replacements usually match one or two of these properties. Decide which one your product actually needs before you choose.",
        ],
      },
      {
        title: "Common swaps by product",
        paras: [
          "In ketchup and acidic sauces, modified starch or a guar and xanthan blend can reduce xanthan use; full replacement often needs a starch plus another gum. In gluten-free bread, HPMC is widely used to trap gas and give structure. In ice cream, guar and locust bean gum have long been used alongside carrageenan. In drinks that need particles kept in suspension, gellan gum is often a better choice than xanthan.",
        ],
      },
      {
        title: "How to trial a substitute",
        paras: [
          "Start by matching viscosity at your process temperature, then check stability through shelf life, in the fridge and after heating or freezing as your product requires. Watch mouthfeel: some gums feel slimy or stringy at higher levels. Check the label impact too, since each gum has its own INS number.",
        ],
      },
    ],
    grades: [
      ["gums", /Guar Gum|Sodium CMC|HPMC|Locust Bean|Gellan|Xanthan/],
      ["starch", /Inscosity|Pure Gel/],
    ],
    faqs: [
      {
        q: "Can I use guar gum instead of xanthan gum?",
        a: "Often, especially in cold-processed products. Guar is less stable in strong acid and long heating and can feel slimy at higher levels, so trial it first. Many products use a blend of both.",
      },
      {
        q: "What replaces xanthan gum in gluten-free baking?",
        a: "HPMC or methylcellulose is a common choice because it traps gas and sets on baking. Guar gum and psyllium are also used.",
      },
      {
        q: "Is CMC a good xanthan substitute?",
        a: "In beverages, bakery and instant mixes it can be. It behaves differently at low pH and needs good dispersion, so choose the grade with your supplier and trial it.",
      },
      {
        q: "Can I replace xanthan gum one to one?",
        a: "Rarely. Usage levels differ between gums, so start lower and adjust to match viscosity and stability.",
      },
      DOCS_FAQ,
    ],
    related: ["xanthan-gum-vs-guar-gum", "cmc-vs-xanthan-gum", "gum-specifications-viscosity-and-mesh"],
  },

  {
    slug: "egg-powder-vs-egg-replacer",
    name: "Egg powder vs egg replacer",
    topic: "Substitutes",
    h1: "Egg powder vs egg replacer: which one should your bakery use?",
    lead: "Real egg powder and vegetarian egg replacers compared on function, labelling, storage and handling, so you can choose for each product line.",
    title: "Egg Powder vs Egg Replacer | Bakery Guide India",
    description:
      "Egg powder vs egg replacer for bakery in India: how they compare on function, veg or non-veg labelling, storage, hygiene and handling, with grades supplied.",
    keywords:
      "egg powder vs egg replacer, egg powder for bakery, whole egg powder supplier India, egg replacer powder, eggless bakery ingredients, egg powder vs fresh eggs, veg egg replacer, egg replacer for cakes India, egg powder storage, egg substitute bakery",
    answer:
      "Egg powder is real dried egg: it behaves much like fresh egg, saves breaking and storing shell eggs, but makes the product non-vegetarian under Indian labelling. An egg replacer is a blend or ingredient, such as a starch or protein system, that copies egg's jobs in a vegetarian product. Use egg powder where egg is wanted on the label, and a replacer for eggless lines.",
    table: {
      caption: "Egg powder and egg replacer compared",
      head: ["", "Egg powder", "Egg replacer"],
      rows: [
        ["What it is", "Dried whole egg, yolk or white", "Starch, protein, gum or emulsifier system"],
        ["Veg or non-veg (India)", "Non-vegetarian (brown symbol)", "Vegetarian when all ingredients are vegetarian (green symbol)"],
        ["Function", "Close to fresh egg", "Copies chosen jobs: binding, aeration, structure"],
        ["Recipe change", "Reconstitute or add with water", "Often needs adjusted water, fat and leavening"],
        ["Storage", "Dry, cool and sealed; no shell-egg cold chain", "Dry, cool and sealed"],
        ["Allergen", "Egg", "Depends on ingredients (for example milk or soy)"],
      ],
    },
    sections: [
      {
        title: "Why bakeries move to egg powder",
        paras: [
          "Shell eggs need cold storage, breaking, and careful hygiene to manage contamination and waste. Egg powder removes the shells, keeps in a dry store and doses by weight, which makes recipes more consistent. It is common in premixes, biscuits, cakes and noodles where egg is part of the product.",
        ],
      },
      {
        title: "Why bakeries move to egg replacers",
        paras: [
          "Many Indian customers prefer eggless bakery. Under FSSAI labelling rules, any product containing egg carries the non-vegetarian symbol, so eggless lines need a replacer. Replacers combine ingredients that bind, aerate and set structure: egg replacer starches, milk or plant proteins, emulsifiers and cellulose gums.",
          "Our application guide on egg replacement goes through which ingredient replaces each of egg's jobs.",
        ],
      },
      {
        title: "Choosing for each line",
        paras: [
          "Many bakeries use both: egg powder for products sold as containing egg, and a replacer for eggless ranges. Keep the two separate in store and production, label clearly, and manage egg as an allergen.",
        ],
      },
    ],
    grades: [
      ["bakery-ingredients", /Egg Powder/],
      ["starch", /Regg/],
      ["emulsifiers", /Admul|GMS 40/],
      ["gums", /HPMC F50/],
    ],
    faqs: [
      {
        q: "Is egg powder vegetarian in India?",
        a: "No. Products containing egg are labelled non-vegetarian under FSSAI labelling rules, with the brown symbol.",
      },
      {
        q: "Can egg powder replace fresh eggs one for one?",
        a: "It can replace them once reconstituted with the right amount of water. Follow the producer's reconstitution guidance and adjust in trials.",
      },
      {
        q: "Does an egg replacer taste like egg?",
        a: "Usually not. Replacers are chosen for function, not flavour; most eggless products rely on vanilla, milk or butter notes instead.",
      },
      {
        q: "Which egg replacer does Manvanta Essentials supply?",
        a: "Our catalogue includes Regg Ex-Star / Ex-100, an egg replacer for bakery, along with emulsifiers and HPMC used in eggless recipes. Ask for the specification and a sample.",
      },
      DOCS_FAQ,
    ],
    related: ["cake-gel-emulsifier-guide", "bakery-raw-materials-list", "baking-soda-vs-baking-powder"],
    sources: [FSSAI_REGS],
  },

  {
    slug: "gelatin-substitutes",
    name: "Gelatin substitutes",
    topic: "Substitutes",
    h1: "Gelatin substitutes: agar, gellan, carrageenan and pectin compared",
    lead: "Plant and seaweed gelling agents that replace gelatin in desserts, confectionery and dairy, and how their gels differ.",
    title: "Gelatin Substitutes | Agar vs Gellan vs Carrageenan vs Pectin",
    description:
      "Vegetarian gelatin substitutes compared: agar, gellan gum, carrageenan and pectin, how their gels set and feel, and which works in jelly, desserts, gummies and dairy.",
    keywords:
      "gelatin substitute, vegetarian gelatin substitute, agar agar vs gelatin, gellan gum vs gelatin, carrageenan vs gelatin, pectin vs gelatin, veg gelatin India, gelatin alternative for jelly, gelatin replacement in desserts, vegan gelling agent supplier India",
    answer:
      "Agar, gellan, carrageenan and pectin all replace gelatin in vegetarian products, but none copies its soft, melt-in-the-mouth gel exactly. Agar and low-acyl gellan give firm, clean-cutting gels that stay set when warm. Kappa carrageenan suits dairy desserts, iota carrageenan gives softer elastic gels, and pectin suits jams, jellies and gummies with sugar and acid.",
    table: {
      caption: "Gelatin substitutes compared",
      head: ["Gelling agent", "Source", "Gel texture", "Best for"],
      rows: [
        ["Gelatin (reference)", "Animal collagen", "Soft, elastic, melts in the mouth", "Not vegetarian"],
        ["Agar", "Red seaweed", "Firm, brittle, clean-cutting", "Jellies, desserts, confectionery"],
        ["Low-acyl gellan", "Fermentation", "Firm, brittle, clear", "Jellies, fluid gels, drinks"],
        ["High-acyl gellan", "Fermentation", "Soft, elastic", "Dairy desserts, suspensions"],
        ["Kappa carrageenan", "Red seaweed", "Firm; works with potassium and milk", "Milk puddings, flans, dairy desserts"],
        ["Iota carrageenan", "Red seaweed", "Soft, elastic; works with calcium", "Softer desserts, dairy"],
        ["Pectin", "Citrus and apple", "Short to elastic, depending on type", "Jams, jellies, gummies, glazes"],
      ],
    },
    sections: [
      {
        title: "Why the swap changes texture",
        paras: [
          "Gelatin gels melt close to body temperature, which gives their typical melt-in-the-mouth feel. Most plant and seaweed gels melt at much higher temperatures, so they stay set in warm weather and in the hand, but feel firmer and cleaner on the tongue. Blends, such as kappa carrageenan with locust bean gum, are used to make gels softer and more elastic.",
        ],
      },
      {
        title: "Processing differences",
        paras: [
          "Gelatin dissolves in warm water. Agar, carrageenan and gellan generally need to be heated close to boiling to dissolve, then set as they cool. Pectin needs the right conditions: high-methoxyl pectin needs high sugar and acid, while low-methoxyl pectin sets with calcium. Plan your process around the gelling agent, not the other way round.",
        ],
      },
      {
        title: "Choosing for your product",
        paras: [
          "For fruit jelly and set desserts, agar or low-acyl gellan. For milk-based puddings and flans, kappa carrageenan. For jams, jellies and fruit gummies, pectin. Run small trials and adjust the level to the firmness you want. Each agent has its own INS number for the label. Manvanta Essentials does not stock gelatin; we supply the vegetarian alternatives listed below.",
        ],
      },
    ],
    grades: [
      ["gums", /Agar|Gellan|Ricogel|High Methoxyl 105|Low Methoxyl 310|Locust Bean/],
    ],
    faqs: [
      {
        q: "Is agar agar a good substitute for gelatin?",
        a: "Yes, for vegetarian jellies and desserts. Agar gives a firmer, more brittle gel that stays set at room temperature, so use less and adjust to taste.",
      },
      {
        q: "Which gelatin substitute is closest in texture?",
        a: "Blends come closest. High-acyl gellan, iota carrageenan, or kappa carrageenan with locust bean gum give softer, more elastic gels than agar alone.",
      },
      {
        q: "Can I use pectin instead of gelatin in gummies?",
        a: "Yes. Pectin gummies are common, but they need the right sugar, acid and cooking conditions, and their bite is shorter than gelatin gummies.",
      },
      {
        q: "Does Manvanta Essentials supply gelatin?",
        a: "No. We supply vegetarian gelling agents: agar, gellan, carrageenan and pectin.",
      },
      DOCS_FAQ,
    ],
    related: ["carrageenan-kappa-iota-lambda", "low-acyl-vs-high-acyl-gellan", "high-vs-low-methoxyl-pectin"],
  },

  {
    slug: "cocoa-butter-alternatives-cbs-cbe",
    name: "Cocoa butter alternatives (CBS, CBE)",
    topic: "Cocoa",
    h1: "Cocoa butter alternatives: cocoa butter vs CBE vs CBS vs CBR",
    lead: "What cocoa butter equivalents, substitutes and replacers are, how they behave with cocoa butter, and what they mean for calling a product chocolate.",
    title: "Cocoa Butter vs CBE vs CBS vs CBR | Chocolate Fats Explained",
    description:
      "Cocoa butter alternatives explained: CBE, CBS and CBR compared with cocoa butter on compatibility, tempering, cocoa powder use and chocolate labelling in India.",
    keywords:
      "cocoa butter alternatives, CBE vs CBS, cocoa butter substitute, cocoa butter equivalent, cocoa butter replacer, CBS vs CBR, compound chocolate fat, lauric vs non-lauric fat, cocoa butter supplier India, chocolate vs compound chocolate India",
    answer:
      "Cocoa butter equivalents (CBE) are non-lauric fats similar to cocoa butter that mix with it and need tempering. Cocoa butter substitutes (CBS) are lauric fats that need no tempering but tolerate very little cocoa butter, so they pair with cocoa powder. Cocoa butter replacers (CBR) sit between the two. Real chocolate relies on cocoa butter; the alternatives are mainly used in compound coatings.",
    table: {
      caption: "Cocoa butter and its alternatives compared",
      head: ["", "Cocoa butter", "CBE", "CBR", "CBS"],
      rows: [
        ["Fat type", "Cocoa fat", "Non-lauric, similar triglycerides", "Non-lauric", "Lauric (palm kernel, coconut)"],
        ["Mixes with cocoa butter", "Yes", "Yes, fully", "Partly", "Very little"],
        ["Tempering", "Needed", "Needed", "Usually not", "Not needed"],
        ["Cocoa ingredient used with it", "Cocoa mass, cocoa butter", "Cocoa mass", "Cocoa powder and some mass", "Cocoa powder"],
        ["Typical products", "Chocolate", "Chocolate (within legal limits), fillings", "Compound coatings", "Compound coatings, bakery decorations"],
      ],
    },
    sections: [
      {
        title: "Why compatibility matters",
        paras: [
          "Fats that do not mix well with cocoa butter cause bloom, softening and a greasy texture when combined. Lauric CBS fats are the clearest case: they work well with cocoa powder, which brings little fat, but should not be mixed with much cocoa mass or cocoa butter. That is why compound coatings built on CBS use alkalised or natural cocoa powder for flavour and colour.",
        ],
      },
      {
        title: "Chocolate or compound?",
        paras: [
          "FSSAI's standard for chocolate limits the vegetable fats other than cocoa butter that a product called chocolate may contain. Products built on CBS or CBR are sold as compound chocolate or coatings, not chocolate. Check the current standard and labelling rules under the Food Products Standards and Food Additives Regulations before naming your product.",
        ],
      },
      {
        title: "What we supply",
        paras: [
          "Manvanta Essentials supplies natural cocoa butter and a range of natural and alkalised cocoa powders used with compound fats. We do not stock CBE, CBS or CBR fats. For emulsifiers used in coatings, see PGPR and lecithin.",
        ],
      },
    ],
    grades: [
      ["cocoa-powder", /Cocoa Butter|Natural Light Brown|Brown S2|Dark Brown|Black S12/],
      ["emulsifiers", /PGPR|Soya Lecithin/],
    ],
    faqs: [
      {
        q: "What is the difference between CBE and CBS?",
        a: "CBE is a non-lauric fat that mixes with cocoa butter and needs tempering. CBS is a lauric fat that needs no tempering but does not mix well with cocoa butter, so it is used with cocoa powder.",
      },
      {
        q: "Can I use cocoa powder with CBS fat?",
        a: "Yes. That is the usual combination for compound coatings, because cocoa powder carries little cocoa butter.",
      },
      {
        q: "Can a product with CBS be called chocolate in India?",
        a: "Generally no. FSSAI's chocolate standard limits non-cocoa vegetable fats; products based on CBS are sold as compound chocolate or coatings. Check the current standard.",
      },
      {
        q: "Does Manvanta Essentials sell CBS or CBE?",
        a: "No. We supply natural cocoa butter, cocoa powders and coating emulsifiers such as PGPR and lecithin.",
      },
      DOCS_FAQ,
    ],
    related: ["natural-vs-alkalized-cocoa-powder", "soya-vs-sunflower-lecithin-vs-pgpr", "bakery-raw-materials-list"],
    sources: [FSSAI_REGS],
  },

  {
    slug: "sugar-substitution-and-sweetness-equivalence",
    name: "Sugar substitution and sweetness equivalence",
    topic: "Substitutes",
    h1: "Replacing sugar: sweetness equivalence and how to replace sugar's bulk",
    lead: "How sweet each common sweetener is compared with sugar, and how to replace the bulk, browning and texture that sugar also gives.",
    title: "Sugar Substitution Guide | Sweetness Equivalence of Sweeteners",
    description:
      "How sweet sucralose, stevia, erythritol, maltitol, sorbitol and other sweeteners are compared with sugar, and how to replace sugar's bulk, texture and browning.",
    keywords:
      "sweetness equivalence, relative sweetness of sweeteners, sugar substitute conversion, how much sucralose replaces sugar, stevia sugar equivalent, erythritol vs sugar sweetness, maltitol sweetness, sugar replacement in bakery, bulking agent for sugar free, sugar free formulation India",
    answer:
      "Sweeteners are rated against sugar (sucrose = 1). High-intensity sweeteners such as sucralose (roughly 600 times) and stevia Reb A (roughly 200 to 300 times) replace sweetness in tiny amounts, so the lost bulk must be replaced. Polyols such as maltitol, erythritol and sorbitol are less sweet than sugar but replace its bulk. Most sugar-free products combine both.",
    table: {
      caption: "Approximate sweetness compared with sugar (sucrose = 1)",
      head: ["Sweetener", "Approximate relative sweetness", "Replaces bulk?"],
      rows: [
        ["Sucralose (INS 955)", "About 600", "No"],
        ["Stevia, Reb A (INS 960)", "About 200 to 300", "No"],
        ["Fructose", "About 1.2 to 1.7", "Yes"],
        ["Xylitol (INS 967)", "About 1", "Yes"],
        ["Maltitol (INS 965)", "About 0.9", "Yes"],
        ["Dextrose", "About 0.7 to 0.8", "Yes"],
        ["Erythritol (INS 968)", "About 0.6 to 0.7", "Yes"],
        ["Sorbitol (INS 420)", "About 0.5 to 0.6", "Yes"],
        ["Isomalt (INS 953)", "About 0.45 to 0.65", "Yes"],
      ],
    },
    sections: [
      {
        title: "These numbers are a starting point",
        paras: [
          "Relative sweetness is measured by taste panels against sugar solutions, and it changes with concentration, temperature, pH and the other ingredients. High-intensity sweeteners in particular become relatively less sweet as their concentration rises. Use the figures to plan a first trial, then adjust by tasting.",
          "Our sweetener equivalence calculator does the arithmetic for a first trial from these ranges.",
        ],
      },
      {
        title: "Sugar does more than sweeten",
        paras: [
          "In bakery and confectionery, sugar gives bulk and volume, tenderness, browning, moisture retention and a lower freezing point in ice cream. Removing it with only a high-intensity sweetener leaves a smaller, drier, paler product. Polyols, maltodextrin, soluble fibres and proteins are used to rebuild the bulk; each brings its own effect on texture and labelling.",
        ],
      },
      {
        title: "Rules and labels",
        paras: [
          "FSSAI sets which sweeteners are permitted in which food categories and at what levels, and the labelling regulations require specific statements for products containing sweeteners and polyols. Polyols can have a laxative effect in large amounts. Check the official regulations for your product before launch.",
        ],
      },
    ],
    grades: [
      ["sweeteners", /Sucralose|Stevia|Isomalt|Fructose|Dextrose/],
      ["polyols", /Erythritol|Maltitol|Xylitol|Sorbitol/],
    ],
    faqs: [
      {
        q: "How much sucralose replaces 1 kg of sugar?",
        a: "As sucralose is roughly 600 times as sweet as sugar, about 1.5 to 2 g matches the sweetness of 1 kg of sugar as a first estimate. Confirm by tasting, and replace the bulk separately. Check FSSAI limits for your product.",
      },
      {
        q: "Is erythritol as sweet as sugar?",
        a: "No, it is roughly 60 to 70 percent as sweet, so it is often combined with a high-intensity sweetener such as sucralose or stevia.",
      },
      {
        q: "What replaces sugar's bulk in sugar-free biscuits?",
        a: "Usually polyols such as maltitol or isomalt, sometimes with soluble fibre or maltodextrin, combined with a high-intensity sweetener for sweetness.",
      },
      {
        q: "Why do sweetness values differ between sources?",
        a: "Because sweetness is measured by taste and depends on concentration and the food. Published figures are averages or ranges, not exact conversions.",
      },
      DOCS_FAQ,
    ],
    related: ["sucralose-vs-stevia-vs-erythritol", "sorbitol-vs-maltitol-vs-erythritol", "maltodextrin-vs-dextrose"],
    sources: [FSSAI_REGS, JECFA],
  },
];
