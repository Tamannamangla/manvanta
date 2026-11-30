/**
 * The ingredient glossary (/glossary): plain definitions of terms used across the catalogue,
 * guides and documents, each linking to the page that goes deeper where there is one.
 * Relative imports only: loaded by seoPages without path aliases.
 */

export interface GlossaryTerm {
  term: string;
  /** Anchor id on the glossary page. */
  id: string;
  def: string;
  more?: { to: string; label: string };
}

const t = (term: string, def: string, more?: { to: string; label: string }): GlossaryTerm => ({
  term,
  id: term
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, ""),
  def,
  more,
});

export const GLOSSARY: GlossaryTerm[] = [
  t("Agglomerated", "A powder whose fine particles have been clustered into larger, porous granules so it disperses and dissolves without lumping."),
  t("Alkalized cocoa", "Cocoa treated with an alkali (Dutch process) for a darker colour, milder taste and better dispersion in milk.", { to: "/guides/natural-vs-alkalized-cocoa-powder", label: "Natural vs alkalized cocoa" }),
  t("Anti-caking agent", "An additive, such as silica or tricalcium phosphate, that keeps powders free flowing by absorbing moisture or coating particles."),
  t("Antioxidant", "An additive that slows rancidity in fats and oils, such as TBHQ or BHA, or ascorbic acid in other foods.", { to: "/guides/namkeen-preservatives-and-antioxidants", label: "Namkeen preservatives and antioxidants" }),
  t("Assay", "The measured content of the main substance in a product, usually as a percentage, shown on the COA."),
  t("Bloom", "In gelatin and gels, a measure of gel strength. In chocolate, a white surface film from fat or sugar moving to the surface."),
  t("Brix", "The percentage of dissolved sugar by weight in a solution, read with a refractometer.", { to: "/tools/brix-dilution-calculator", label: "Brix calculator" }),
  t("Bulking agent", "An ingredient that replaces the volume and weight sugar or fat gave a product, such as polyols, maltodextrin or fibre."),
  t("CBE", "Cocoa butter equivalent: a vegetable fat that behaves like cocoa butter and mixes with it.", { to: "/guides/cocoa-butter-alternatives-cbs-cbe", label: "Cocoa butter alternatives" }),
  t("CBS", "Cocoa butter substitute: a lauric fat used in compound coatings; it should not be mixed with much cocoa butter.", { to: "/guides/cocoa-butter-alternatives-cbs-cbe", label: "Cocoa butter alternatives" }),
  t("COA", "Certificate of analysis: the test results for one batch against its specification.", { to: "/guides/how-to-read-a-coa", label: "How to read a COA" }),
  t("Codex Alimentarius", "The international food standards body run by FAO and WHO. It keeps the INS list of food additives."),
  t("CPS", "Centipoise, the unit of viscosity used on gum and CMC specifications. Values depend on the test concentration and method.", { to: "/guides/gum-specifications-viscosity-and-mesh", label: "Gum specifications" }),
  t("DE (dextrose equivalent)", "How far a starch has been broken down into sugars. Glucose is 100; maltodextrins are below 20.", { to: "/guides/maltodextrin-de-values-explained", label: "Maltodextrin DE values" }),
  t("Emulsifier", "An ingredient that helps oil and water stay mixed and helps hold air, such as lecithin, GMS or DATEM.", { to: "/guides/gms-vs-dmg-emulsifier", label: "GMS vs DMG" }),
  t("FoSCoS", "FSSAI's online system for food business licences and registrations."),
  t("Food grade", "Meets the purity and safety requirements for use in food, as opposed to industrial or technical grade.", { to: "/guides/food-grade-vs-industrial-grade-chemicals", label: "Food grade vs industrial grade" }),
  t("FSSAI", "Food Safety and Standards Authority of India, the regulator that sets food standards, additive limits and labelling rules.", { to: "/guides/fssai-food-additive-rules", label: "FSSAI food additive rules" }),
  t("Gel strength", "How firm a gel is, measured under set conditions. Used for agar, carrageenan, gelatin and gellan."),
  t("HM and LM pectin", "High methoxyl pectin sets with sugar and acid; low methoxyl pectin sets with calcium and suits low-sugar products.", { to: "/guides/high-vs-low-methoxyl-pectin", label: "High vs low methoxyl pectin" }),
  t("HSN code", "Harmonised System of Nomenclature code used in India for customs and GST classification of goods.", { to: "/guides/hsn-codes-for-food-ingredients", label: "HSN codes for food ingredients" }),
  t("Humectant", "An ingredient that holds water to keep products soft and moist, such as glycerine or sorbitol.", { to: "/applications/moisture-retention-in-cakes", label: "Moisture retention in cakes" }),
  t("Hydrocolloid", "A gum or starch that thickens or gels water. Xanthan, guar, carrageenan and pectin are hydrocolloids."),
  t("Hygroscopic", "Readily absorbs moisture from the air, which can make a powder cake or go sticky.", { to: "/guides/storing-food-powders-and-shelf-life", label: "Storing food powders" }),
  t("INS number", "International Numbering System code for a food additive, such as INS 211 for sodium benzoate.", { to: "/tools/ins-number-lookup", label: "INS number lookup" }),
  t("Leavening agent", "An ingredient that releases gas to make baked goods rise, such as sodium bicarbonate with an acid like SAPP.", { to: "/guides/baking-soda-vs-baking-powder", label: "Baking soda vs baking powder" }),
  t("Mesh size", "Particle size by sieve number. A higher mesh number means finer particles.", { to: "/guides/gum-specifications-viscosity-and-mesh", label: "Gum specifications" }),
  t("Modified starch", "Starch treated physically, chemically or with enzymes so it holds up to heat, acid, shear or freezing.", { to: "/guides/native-vs-modified-starch", label: "Native vs modified starch" }),
  t("MSDS (SDS)", "Material safety data sheet: hazards, safe handling, storage and first aid for a product.", { to: "/guides/coa-vs-tds-vs-msds", label: "COA vs TDS vs MSDS" }),
  t("Overrun", "The extra volume from air whipped into ice cream or cream, as a percentage of the mix volume."),
  t("Polyol", "A sugar alcohol such as sorbitol, maltitol, xylitol or erythritol: bulk and sweetness with fewer calories than sugar.", { to: "/guides/sorbitol-vs-maltitol-vs-erythritol", label: "Sorbitol vs maltitol vs erythritol" }),
  t("ppm", "Parts per million by weight, the same as mg per kg. 10,000 ppm is 1%.", { to: "/tools/unit-converter", label: "Unit converter" }),
  t("Preservative", "An additive that slows microbial spoilage, such as sodium benzoate, potassium sorbate or calcium propionate.", { to: "/guides/food-preservatives-list-ins-numbers", label: "Food preservatives list" }),
  t("Relative sweetness", "How sweet an ingredient is compared with sugar at 1, by weight.", { to: "/tools/sweetener-equivalence-calculator", label: "Sweetener calculator" }),
  t("Shelf life", "How long a product stays within its specification when stored as the label says, unopened.", { to: "/guides/storing-food-powders-and-shelf-life", label: "Storing food powders" }),
  t("Specification", "The agreed limits a product must meet, such as assay, moisture and microbiology, against which each COA is checked."),
  t("Stabiliser", "An ingredient that keeps a product's texture and mix uniform over time, usually a gum or starch.", { to: "/tools/stabiliser-selector", label: "Stabiliser selector" }),
  t("Synergy", "When two ingredients together work better than the sum of each, such as xanthan with locust bean gum."),
  t("TDS", "Technical data sheet: what a grade is, its typical properties, uses and handling.", { to: "/guides/coa-vs-tds-vs-msds", label: "COA vs TDS vs MSDS" }),
  t("Viscosity", "Resistance to flow: how thick a liquid is. Measured in centipoise (cP or CPS)."),
  t("WPC and WPI", "Whey protein concentrate (about 35 to 80% protein) and whey protein isolate (90% protein or more).", { to: "/guides/wpc-80-vs-wpi-90", label: "WPC 80 vs WPI 90" }),
];
