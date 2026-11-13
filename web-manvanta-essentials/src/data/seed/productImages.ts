import type { Category, Item } from "../products";

/**
 * Product photos, one per grade. "kp-*" files are real photos from the principal's
 * distributor pages (kpmanish.com); "p-*" files are photo-real images made for this
 * site (scripts/generate-product-photos.sh) where no real photo exists.
 * Lookup: "<family>::<item name>", then the family image.
 */
const P = (f: string) => `/images/products/${f}.webp`;

const BY_NAME: Record<string, string> = {
  // Dairy
  "dairy-ingredients::Acid Casein": P("kp-acid-casein"),
  "dairy-ingredients::Lactomin 80-S HG (WPC 80%)": P("kp-lactomin-80-s-hg"),
  "dairy-ingredients::Lactobake 80 (WPC 80%)": P("p-lactobake"),
  "dairy-ingredients::Lactobar 90 (WPI)": P("p-lactobar"),
  "dairy-ingredients::Milk Protein Concentrate MP85": P("p-mpc"),
  "dairy-ingredients::Sodium Caseinate": P("p-sodium_caseinate"),
  "dairy-ingredients::Sweet Whey Powder": P("kp-sweet-whey-powder"),
  "dairy-ingredients::WPC 34 / 35%": P("p-wpc35"),
  "dairy-ingredients::WPC 80%": P("kp-whey-protein-concentrate"),
  "dairy-ingredients::WPI 90% Instant": P("kp-whey-protein-isolate-instantised-90"),
  "dairy-ingredients::WPI 90% Native": P("wpi_native"), // pending: p-wpi_native
  // Plant proteins
  "plant-proteins::Brown Rice Protein": P("rice_protein"), // pending: p-rice_protein
  "plant-proteins::Isolated Soy Protein": P("kp-isolated-soy-protein"),
  "plant-proteins::Pea Protein Hydrolysate": P("p-pea_hydrolysate"),
  "plant-proteins::Pea Protein Isolate": P("p-pea_isolate"),
  "plant-proteins::Vital Wheat Gluten": P("wheat_gluten"), // pending: p-wheat_gluten
  // Cocoa
  "cocoa-powder::Natural Light Brown": P("kp-natural-cocoa-powder"),
  "cocoa-powder::Brown S2/S": P("kp-alkalized-cocoa-powder"),
  "cocoa-powder::Dark Brown S8/S9": P("p-cocoa_dark"),
  "cocoa-powder::Reddish Brown SR8/SR5": P("p-cocoa_red"),
  "cocoa-powder::Black S12 / EN 90H": P("p-cocoa_black"),
  "cocoa-powder::EN 20 / EN 40": P("kp-alkalized-cocoa-powder"),
  // Flavours
  "flavours::3D Flavours": P("p-flav_3d"),
  "flavours::Captarome": P("p-flav_captarome"),
  "flavours::Durarome": P("p-flav_durarome"),
  "flavours::Thermarome": P("flav_thermarome"), // pending: p-flav_thermarome
  "flavours::Flexarome": P("p-flav_flexarome"),
  "flavours::Freezestorm": P("flav_freezestorm"), // pending: p-flav_freezestorm
  "flavours::Functional Flavours": P("p-flav_functional"),
  "flavours::Indian Ethnic Flavours": P("flav_indian"), // pending: p-flav_indian
  "flavours::Liquid, Oil-soluble & Powder Flavours": P("p-flav_liquid"),
  "flavours::Saltprint": P("flav_saltprint"), // pending: p-flav_saltprint
  "flavours::TasteGem": P("p-flav_tastegem"),
  "flavours::Vanillin / Ethyl Vanillin": P("flav_vanillin"), // pending: p-flav_vanillin
  // Gums: carrageenan
  "gums::Ricogel 83209": P("p-carr_water_jelly"),
  "gums::Ricogel 83113": P("p-carr_jelly_premix"),
  "gums::Ricogel 83172": P("p-carr_dessert_jelly"),
  "gums::Ricogel 82192 / 82219 / 8858": P("kp-carrageenan"),
  "gums::Ricovis 8506 / 85204": P("p-carr_choc_milk"),
  "gums::Ricovis 86116A / 8834": P("p-carr_flav_milk"),
  "gums::Ricovis 86119A": P("kp-carrageenan"), // pending: p-carr_sauces
  "gums::Ricovis 86233": P("kp-carrageenan"), // pending: p-carr_cheese
  "gums::Ricogel 86130C": P("p-carr_chewy"),
  "gums::Ricogel 86175": P("p-carr_marshmallow"),
  "gums::Ricovis 86235A": P("kp-carrageenan"), // pending: p-carr_glaze
  "gums::Ricogel 86285": P("kp-carrageenan"), // pending: p-carr_cakes
  "gums::Ricovis 86370": P("p-carr_bars"),
  "gums::Ricovis 8835": P("p-carr_whipped"),
  // Gums: gellan, acacia, LBG
  "gums::Gellan Gum (Low / High Acyl)": P("kp-gellan-gum"),
  "gums::Gum Acacia / Arabic Gum": P("kp-instantgum-tm"),
  "gums::Locust Bean Gum": P("kp-locust-bean-gum"),
  // Gums: pectin
  "gums::High Methoxyl 103": P("kp-pectin"),
  "gums::High Methoxyl 105": P("p-pectin_fruit_jelly"),
  "gums::High Methoxyl 121 & 123": P("p-pectin_juice"),
  "gums::High Methoxyl 151B (Buffered)": P("kp-pectin"), // pending: p-pectin_jelly
  "gums::High Methoxyl 182": P("p-pectin_lassi"),
  "gums::Low Methoxyl 310": P("p-pectin_crushes"),
  "gums::Low Methoxyl 200 / 230": P("p-pectin_glazing"),
  // Gums: CMC, xanthan
  "gums::Sodium CMC 500 – 50,000 CPS": P("p-cmc"),
  "gums::Xanthan Gum 80 & 200 mesh": P("p-xanthan_mesh"),
  "gums::Xanthan Gum Transparent": P("kp-xanthan-gum-fncs"),
  // Starch
  "starch::Fybrin RS": P("p-fybrin"),
  "starch::Pure Dent B700 / B730 / B910": P("p-pure_dent"),
  "starch::FOODSTAR": P("p-foodstar"),
  "starch::Mayofix Vegan": P("p-mayofix"),
  "starch::Regg Ex-Star / Ex-100": P("regg"), // pending: p-regg
  "starch::Inscosity B656 / B658 / B672": P("inscosity"), // pending: p-inscosity
  "starch::Pure Set B950 / B965": P("p-pure_set"),
  "starch::Pure Cote B790 / B792": P("pure_cote"), // pending: p-pure_cote
  "starch::Pure Gel B990 / B992 / B994 / B996 / B980": P("p-pure_gel"),
  // Sweeteners
  "sweeteners::Isomalt": P("isomalt"), // pending: p-isomalt
  "sweeteners::Isomaltulose": P("isomaltulose"), // pending: p-isomaltulose
  "sweeteners::Fructose": P("kp-fructopure-500"),
  "sweeteners::Sucralose": P("kp-splenda-sucralose-micronized"),
  "sweeteners::Stevia Tasteprint Reb A": P("stevia"), // pending: p-stevia
  // Polyols
  "polyols::Erythritol": P("kp-erythritol"),
  "polyols::Maltitol": P("kp-maltitol"),
  "polyols::Xylitol": P("kp-xylitol"),
  "polyols::Sorbitol": P("sorbitol"), // pending: p-sorbitol
  // Others
  "fatty-esters::MCT Oil": P("kp-mct-oil"),
  // Added 2026-11-12 (reusing the closest existing photo; others use their family photo)
  "dairy-ingredients::WPCF 80%": P("kp-whey-protein-concentrate"),
  "dairy-ingredients::Whey Protein Hydrolysate (WPH)": P("kp-whey-protein-isolate-instantised-90"),
  "cocoa-powder::AP150": P("kp-alkalized-cocoa-powder"),
  "cocoa-powder::AP350": P("p-cocoa_dark"),
  "cocoa-powder::AP400": P("p-cocoa_red"),
};

export function seedProductImage(item: Item, category: Category): string {
  return BY_NAME[`${category.slug}::${item.name}`] ?? category.image;
}
