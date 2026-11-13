import type { ProductDetail } from "../productDetails";

/**
 * Details for the grades added on 2026-11-12 (second batch): milk powders and fats,
 * cultures, soy ingredients, savoury enhancers, native starches, syrups and sugars,
 * cellulose ethers, emulsifiers, fats, bakery ingredients, acids, preservatives and
 * food additives. Values are industry-typical; final values follow each supplier's spec sheet.
 */

const d = (overview: string | string[], benefits: string[], applications: string[], more: Partial<ProductDetail> = {}): ProductDetail => ({
  overview: Array.isArray(overview) ? overview : [overview],
  benefits,
  applications,
  ...more,
});

const spec = (...rows: [string, string][]) => [{ rows }];

export const FLIP_RANGE: Record<string, ProductDetail> = {
  /* ---------------- Dairy ---------------- */
  "dairy-ingredients::Rennet Casein": d(
    "Rennet casein is milk protein coagulated with rennet enzyme, then washed and dried. It is the classic base for processed and analogue (imitation) cheese, giving stretch, melt and firmness.",
    ["Good stretch and melt in analogue cheese", "High protein, low fat", "Firm, sliceable texture"],
    ["Analogue & pizza cheese", "Processed cheese", "Cheese sauces"],
    { specs: spec(["Protein (dry basis)", "≈ 89% min"], ["Moisture", "12% max"]) },
  ),
  "dairy-ingredients::Calcium Caseinate": d(
    "Calcium caseinate is casein neutralised with calcium. It disperses in water, adds milk protein and creaminess, and gives a whiter, more opaque look than sodium caseinate.",
    ["Protein fortification", "Creamy mouthfeel and whiteness", "Good emulsifying properties"],
    ["Nutrition & protein drinks", "Coffee whiteners", "Bakery", "Dairy desserts"],
  ),
  "dairy-ingredients::Milk Protein Isolate (MPI)": d(
    "Milk protein isolate carries the casein and whey of milk in their natural ratio, with about 90% protein and very little lactose. It gives a clean dairy taste to high-protein products.",
    ["About 90% milk protein", "Low lactose", "Clean dairy flavour", "Heat stable in many processes"],
    ["High-protein drinks", "Yoghurt & dairy desserts", "Protein bars", "Nutrition powders"],
  ),
  "dairy-ingredients::Skimmed Milk Powder (SMP)": d(
    "Skimmed milk powder is spray-dried skimmed milk. It brings milk solids, protein and lactose with very little fat, and keeps far longer than liquid milk.",
    ["Milk solids at low fat", "Browning and dairy flavour in bakery", "Long shelf life, easy to store"],
    ["Bakery & biscuits", "Ice cream & dairy", "Confectionery", "Beverages"],
    { specs: spec(["Fat", "1.25% max"], ["Protein (milk SNF)", "≈ 34%"], ["Moisture", "4% max"]) },
  ),
  "dairy-ingredients::Whole Milk Powder (WMP)": d(
    "Whole milk powder is spray-dried full-cream milk. It gives a rich, full dairy taste and creaminess wherever fresh milk is impractical.",
    ["Full dairy flavour and creaminess", "Milk fat and solids in one powder", "Long shelf life"],
    ["Chocolate & confectionery", "Bakery", "Beverages", "Dairy desserts"],
    { specs: spec(["Fat", "26% min"], ["Moisture", "4% max"]) },
  ),
  "dairy-ingredients::Dairy Whitener": d(
    "Dairy whitener is a spray-dried blend of milk solids and sugar, made to whiten and enrich tea and coffee.",
    ["Quick, lump-free dispersion", "Rich colour in tea and coffee", "Easy storage"],
    ["Tea & coffee", "Vending premixes", "Sweets & desserts"],
  ),
  "dairy-ingredients::Fat-Filled Milk Powder": d(
    "Fat-filled milk powder combines skimmed milk solids with vegetable fat, giving a creamy, cost-effective alternative to whole milk powder.",
    ["Creamy taste at lower cost", "Good whitening power", "Consistent quality"],
    ["Tea & coffee premixes", "Beverages", "Bakery", "Confectionery"],
  ),
  "dairy-ingredients::Condensed Milk": d(
    "Sweetened condensed milk is milk with most of the water removed and sugar added. It brings a rich, caramelised dairy flavour and body.",
    ["Rich dairy flavour", "Adds sweetness and body together", "Long shelf life"],
    ["Indian sweets", "Bakery & fillings", "Confectionery & toffee", "Desserts"],
  ),
  "dairy-ingredients::Milk & Mawa Compound": d(
    "A milk solids compound with the taste and body of khoya (mawa), for consistent sweets and bakery fillings without boiling down milk.",
    ["Khoya-like taste and texture", "Consistent batch after batch", "Saves cooking time"],
    ["Indian sweets", "Bakery fillings", "Kulfi & desserts"],
  ),
  "dairy-ingredients::Anhydrous Milk Fat (AMF)": d(
    "Anhydrous milk fat is almost pure milk fat (99.8%), with the water and milk solids removed. It brings the full flavour of butter and keeps well.",
    ["Pure milk fat flavour", "Low moisture, long shelf life", "Easy to dose and recombine"],
    ["Recombined dairy", "Chocolate & confectionery", "Bakery", "Ghee-style products"],
    { specs: spec(["Milk fat", "99.8% min"], ["Moisture", "0.1% max"]) },
  ),
  "dairy-ingredients::Butter Oil": d(
    "Butter oil is clarified milk fat with a rich buttery flavour, used where the taste of butter is needed without its water.",
    ["Buttery flavour", "Low moisture", "Stable in storage"],
    ["Bakery", "Confectionery", "Recombined dairy"],
  ),
  "dairy-ingredients::Butter (Salted / Unsalted)": d(
    "Salted and unsalted butter for bakery and food production, for flavour, flakiness and richness.",
    ["Real butter flavour", "Flaky layers in pastry", "Rich mouthfeel"],
    ["Cakes & cookies", "Puff & pastry", "Sauces", "Spreads"],
  ),
  "dairy-ingredients::Curd Culture": d(
    "Freeze-dried starter culture for dahi (curd), giving consistent setting time, acidity and a thick, smooth body batch after batch.",
    ["Consistent set and acidity", "Thick, smooth texture", "Direct-to-vat convenience"],
    ["Dahi / curd", "Lassi & buttermilk", "Shrikhand"],
  ),
  "dairy-ingredients::Cheese Cultures": d(
    "Starter and ripening cultures for cheese making, chosen for each cheese type to control acidification, flavour and texture.",
    ["Reliable acidification", "Typical flavour development", "Choice of mesophilic and thermophilic cultures"],
    ["Mozzarella & pizza cheese", "Cheddar & processed cheese", "Paneer & fresh cheese"],
  ),
  "dairy-ingredients::Yogurt Cultures": d(
    "Freeze-dried yogurt cultures for direct-to-vat use, selected for set time, acidity, texture and mild or tangy flavour.",
    ["Consistent fermentation", "Choice of texture and flavour", "Direct-to-vat"],
    ["Set & stirred yogurt", "Drinking yogurt", "Greek-style yogurt"],
  ),
  "dairy-ingredients::Probiotic Yogurt Cultures": d(
    "Yogurt cultures that include probiotic strains, for fermented milks that carry probiotic cultures on the label.",
    ["Yogurt cultures and probiotic strains in one", "Consistent fermentation", "Direct-to-vat"],
    ["Probiotic yogurt", "Drinking yogurt", "Fermented milks"],
  ),

  /* ---------------- Plant proteins ---------------- */
  "plant-proteins::Soy Protein Concentrate (65 – 70%)": d(
    "Soy protein concentrate is made from defatted soy flakes with most soluble sugars removed, giving 65 – 70% protein. It binds water and fat at a lower cost than isolate.",
    ["65 – 70% protein", "Water and fat binding", "Cost-effective protein"],
    ["Meat products & analogues", "Bakery", "Snacks"],
  ),
  "plant-proteins::Textured Soy Protein (TVP & Nuggets)": d(
    "Textured soy protein is extruded defatted soy flour that rehydrates into a chewy, meat-like texture. Supplied as chunks, nuggets and granules.",
    ["Meat-like chewy texture", "High protein", "Absorbs flavour well"],
    ["Soya chaap & nuggets", "Meat analogues", "Ready meals", "Fillings"],
  ),
  "plant-proteins::Full-Fat Soy Flour (Enzyme Active)": d(
    "Enzyme-active full-fat soy flour keeps its natural lipoxygenase, which whitens the crumb and improves dough handling in bread.",
    ["Whiter crumb in bread", "Improves dough handling", "Adds protein"],
    ["Bread & buns", "Rusk"],
  ),
  "plant-proteins::Defatted Soy Flour (Toasted)": d(
    "Toasted defatted soy flour is heat-treated for a mild flavour, used to add protein and improve moisture retention.",
    ["Mild, toasted flavour", "Adds protein", "Holds moisture"],
    ["Bakery", "Snacks", "Meat products"],
  ),
  "plant-proteins::Defatted Soy Flour (Untoasted)": d(
    "Untoasted (white) defatted soy flour keeps more of its protein solubility and enzyme activity, for bakery and further processing.",
    ["High protein solubility", "Adds protein", "Good water binding"],
    ["Bakery", "Further processing"],
  ),
  "plant-proteins::Yeast Protein": d(
    "Yeast protein is a fermentation-based protein with a neutral taste, used to raise protein in plant-based and savoury products.",
    ["Non-animal protein", "Neutral taste", "Good water binding"],
    ["Plant-based foods", "Protein drinks", "Savoury products"],
  ),

  /* ---------------- Cocoa ---------------- */
  "cocoa-powder::EN 20 / EN 40": d(
    "EN 20 and EN 40 are alkalized cocoa powders imported from Malaysia and Indonesia, from medium to dark brown, with a smooth, rounded chocolate flavour.",
    ["Consistent colour", "Smooth chocolate flavour", "Good dispersion"],
    ["Bakery & biscuits", "Chocolate drinks", "Ice cream", "Confectionery"],
    { grades: ["EN 20", "EN 40"] },
  ),

  /* ---------------- Flavours ---------------- */
  "flavours::Monosodium Glutamate (MSG)": d(
    "Monosodium glutamate is the sodium salt of glutamic acid, made by fermentation. It gives savoury, umami taste and works together with I + G.",
    ["Strong umami taste", "Synergy with I + G", "Rounds out savoury flavours"],
    ["Seasonings & snacks", "Noodles & soups", "Sauces", "Ready meals"],
  ),
  "flavours::Yeast Extract": d(
    "Yeast extract is made from yeast cells and brings savoury, brothy taste, often used to reduce or replace MSG on the label.",
    ["Savoury, brothy taste", "Clean-label flavour enhancer", "Supports salt reduction"],
    ["Snacks & seasonings", "Soups & sauces", "Ready meals"],
  ),
  "flavours::Soy Sauce Powder": d(
    "Spray-dried soy sauce powder gives the taste of brewed soy sauce in a dry, easy-to-blend form.",
    ["Authentic soy sauce taste", "Free-flowing powder", "Easy to blend in dry mixes"],
    ["Noodle seasonings", "Snack seasonings", "Marinades & dry rubs"],
  ),
  "flavours::Seasoning Blends": d(
    "Ready seasoning blends for snacks, noodles and ready meals, built around your flavour profile and process.",
    ["Ready to use", "Consistent taste", "Customisable profiles"],
    ["Chips & extruded snacks", "Noodles", "Namkeen", "Ready meals"],
  ),
  "flavours::Cardamom Flavour": d(
    "Cardamom (elaichi) flavour for a strong, consistent cardamom note at low cost.",
    ["Consistent cardamom note", "Cost-effective", "Liquid and powder forms"],
    ["Tea premixes", "Indian sweets", "Bakery", "Dairy"],
  ),

  /* ---------------- Gums ---------------- */
  "gums::Guar Gum": d(
    "Guar gum is a galactomannan from the guar seed. It thickens quickly in cold water and binds water, at low cost.",
    ["Thickens hot and cold", "Strong water binding", "Cost-effective"],
    ["Ice cream", "Bakery", "Sauces & soups", "Beverages"],
  ),
  "gums::Agar Agar Powder": d(
    "Agar agar is a seaweed gelling agent that sets firm, heat-resistant gels at very low doses, a plant-based alternative to gelatin.",
    ["Firm gels at low dose", "Heat-resistant gels", "Plant-based"],
    ["Jellies & confectionery", "Dairy desserts", "Bakery glazes"],
  ),

  /* ---------------- Starch & sweeteners ---------------- */
  "starch::Maltodextrin": d(
    "Maltodextrin is a mildly sweet, easily soluble starch hydrolysate used as a carrier, bulking agent and body builder.",
    ["Bland taste, low sweetness", "Dissolves easily", "Good carrier for flavours"],
    ["Beverage powders", "Seasonings", "Dairy blends", "Pharma granulation"],
  ),
  "sweeteners::Glucose Powder (Dextrose)": d(
    "Dextrose (glucose powder) is a crystalline sugar from starch, about 70% as sweet as sucrose, giving quick fermentation and browning.",
    ["Feeds yeast for faster proofing", "Browning in bakery", "Cooling, mild sweetness"],
    ["Bakery", "Beverages", "Confectionery"],
  ),
  "sweeteners::Honey": d(
    "Honey for food production, adding natural sweetness, colour and moisture.",
    ["Natural sweetness", "Holds moisture", "Rich colour"],
    ["Bakery", "Beverages", "Spreads", "Cereal bars"],
  ),
  "sweeteners::Invert Sugar Syrup": d(
    "Invert sugar syrup is sucrose split into glucose and fructose. It is sweeter than sugar, keeps products moist and stops crystallisation.",
    ["Keeps cakes and fillings moist", "Prevents crystallisation", "Better browning"],
    ["Cakes & cookies", "Fillings", "Beverages", "Confectionery"],
  ),
  "sweeteners::Malt Extract (Liquid)": d(
    "Liquid malt extract from malted barley brings malty flavour, colour and yeast food.",
    ["Malty flavour and colour", "Feeds yeast", "Better crust colour"],
    ["Bread & biscuits", "Malted drinks", "Breakfast cereals"],
  ),
  "sweeteners::Burnt Sugar (Caramel)": d(
    "Burnt sugar is caramelised sugar used for colour and a bittersweet caramel note.",
    ["Brown colour", "Caramel flavour", "Easy to dose"],
    ["Breads & rusk", "Beverages", "Sauces"],
  ),
  "sweeteners::Brown & Demerara Sugar": d(
    "Brown and demerara sugars bring golden colour, crunch and a light molasses flavour.",
    ["Natural colour", "Molasses notes", "Crunchy topping"],
    ["Cookies & cakes", "Coffee & tea", "Toppings"],
  ),
  "sweeteners::Sugar Cubes & Sachets": d(
    "White and brown sugar cubes and portion sachets for cafés, hotels and catering.",
    ["Portion control", "Clean, convenient service", "White and brown options"],
    ["Hotels & cafés", "Catering", "Vending"],
  ),

  /* ---------------- Emulsifiers & fats ---------------- */
  "emulsifiers::GMS 40": d(
    "Glycerol monostearate (GMS 40) is a mono-diglyceride emulsifier in flakes or powder, used for softness, aeration and emulsion stability.",
    ["Softer crumb", "Better aeration", "Stable emulsions"],
    ["Bread & cakes", "Ice cream", "Confectionery"],
  ),
  "emulsifiers::Soya Lecithin": d(
    "Soya lecithin is a natural emulsifier from soybean oil, in liquid and powder form, made in India.",
    ["Natural emulsifier", "Reduces chocolate viscosity", "Release and anti-sticking"],
    ["Chocolate & compound", "Bakery", "Instant powders", "Spreads"],
  ),
  "emulsifiers::DATEM": d(
    "DATEM is a dough strengthener that improves gas retention, giving bread more volume and a finer crumb.",
    ["Stronger dough", "Higher loaf volume", "Finer crumb"],
    ["Bread & buns", "Rusk", "Frozen dough"],
  ),
  "emulsifiers::Sodium Stearoyl Lactylate (SSL)": d(
    "SSL strengthens dough and softens crumb, a widely used bread emulsifier.",
    ["Dough strength", "Softer crumb", "Better tolerance in processing"],
    ["Bread & buns", "Cakes", "Rusk"],
  ),
  "emulsifiers::PGPR": d(
    "PGPR (polyglycerol polyricinoleate) lowers the yield value of chocolate, so it flows better and can be made with less cocoa butter.",
    ["Better chocolate flow", "Thinner, even coatings", "Works with lecithin"],
    ["Chocolate & compound", "Enrobing", "Moulding"],
  ),
  "emulsifiers::Sorbitan Monostearate (SMS)": d(
    "Sorbitan monostearate is an emulsifier for aeration and fat crystal control.",
    ["Aeration in toppings", "Prevents fat bloom", "Stable emulsions"],
    ["Whipped toppings", "Compound coatings", "Cakes"],
  ),
  "emulsifiers::Ice Cream Stabiliser & Emulsifier Systems": d(
    "Ready blends of stabilisers and emulsifiers for ice cream and frozen desserts, for smooth texture, good overrun and melt resistance.",
    ["Smooth, creamy texture", "Controls ice crystals", "Better melt resistance", "One-step dosing"],
    ["Ice cream", "Frozen desserts", "Kulfi"],
  ),
  "fatty-esters::Bakery Shortenings": d(
    "Bakery shortenings for puff, cookies and multipurpose use, including trans-fat-free options, made for consistent creaming and lamination.",
    ["Consistent creaming and lamination", "Trans-fat-free options", "Good plasticity"],
    ["Puff pastry", "Cookies", "Cakes & breads"],
  ),
  "fatty-esters::Cake & Puff Margarines": d(
    "Margarines made for cakes and puff pastry, for volume, tenderness and flaky layers.",
    ["Good aeration in cakes", "Flaky layers in puff", "Buttery taste"],
    ["Cakes", "Puff pastry", "Croissants"],
  ),

  /* ---------------- Bakery ingredients ---------------- */
  "bakery-ingredients::Instant Dry Yeast": d(
    "Instant dry yeast is made in India and mixed straight into the flour without proofing in water. It gives reliable rise and keeps well.",
    ["No pre-soaking needed", "Reliable, consistent rise", "Long shelf life"],
    ["Bread & buns", "Pizza bases", "Rusk"],
  ),
  "bakery-ingredients::Compressed Yeast": d(
    "Fresh compressed yeast made in India, preferred by many bakers for fast, active fermentation and flavour.",
    ["Fast, active fermentation", "Good bread flavour"],
    ["Bread & buns", "Pav", "Rusk"],
  ),
  "bakery-ingredients::Inactive Dry Yeast": d(
    "Inactive dry yeast has no leavening power. It relaxes dough and adds savoury, yeasty flavour.",
    ["Relaxes dough", "Savoury flavour"],
    ["Biscuits & crackers", "Seasonings"],
  ),
  "bakery-ingredients::Multigrain Seed Mix": d(
    "Pre-sorted, cleaned multigrain and seed mixes with up to 19 grains, blended to your formulation.",
    ["Ready to use, saves sorting time", "Customised blends", "Even distribution"],
    ["Multigrain bread", "Biscuits", "Beverages"],
  ),
  "bakery-ingredients::Benzoyl Peroxide Powder": d(
    "Flour treatment agent used at very low doses to whiten flour, within the limits allowed by food regulations.",
    ["Whiter flour and crumb", "Effective at very low doses"],
    ["Flour mills", "Bread"],
  ),

  /* ---------------- Acids & preservatives ---------------- */
  "acids-preservatives::Calcium Propionate": d(
    "Calcium propionate is the standard mould inhibitor for bread and baked goods. It works without affecting yeast activity much at normal doses.",
    ["Delays mould growth", "Longer shelf life for bread", "Easy to dose"],
    ["Bread & buns", "Rusk", "Cakes"],
  ),
  "acids-preservatives::Citric Acid": d(
    "Citric acid is the most widely used food acid, for sour taste, pH control and as an antioxidant synergist.",
    ["Clean, fresh sourness", "pH control", "Helps preserve colour and flavour"],
    ["Beverages", "Confectionery", "Jams & sauces"],
  ),
  "acids-preservatives::Lactic Acid": d(
    "Lactic acid gives a mild, rounded sourness and helps control pH, with good heat stability.",
    ["Mild sourness", "pH control", "Heat stable"],
    ["Bakery", "Dairy", "Confectionery", "Sauces & pickles"],
  ),
  "acids-preservatives::Acetic Acid": d(
    "Food-grade acetic acid for acidity, pH control and preservation.",
    ["Acidity and pH control", "Helps extend shelf life"],
    ["Sauces & pickles", "Bakery"],
  ),
};

/** Details for a whole sub-family, used when a grade has no specific entry. */
export const FLIP_GROUPS: Record<string, ProductDetail> = {
  "dairy-ingredients::Milk Powders": d(
    "Spray-dried milk powders and milk solids for bakery, confectionery, beverages and dairy production.",
    ["Milk solids in a stable, easy-to-store form", "Dairy flavour and colour", "Consistent quality"],
    ["Bakery", "Confectionery", "Beverages", "Dairy"],
  ),
  "dairy-ingredients::Milk Fats": d(
    "Milk fats for flavour, richness and texture.",
    ["Real dairy flavour", "Richness and mouthfeel"],
    ["Bakery", "Confectionery", "Dairy"],
  ),
  "plant-proteins::Soy Flour": d(
    "Soy flours made in India, enzyme-active and defatted, toasted or untoasted, for protein and functionality.",
    ["Adds protein", "Improves dough and moisture"],
    ["Bakery", "Snacks"],
  ),
  "starch::Native Starch": d(
    "Native (unmodified) starches from wheat, maize, tapioca and potato for thickening, binding and texture.",
    ["Label-friendly", "Thickening and binding", "Neutral taste"],
    ["Bakery", "Sauces & soups", "Snacks", "Confectionery"],
  ),
  "gums::Cellulose Ethers": d(
    [
      "Methylcellulose and hydroxypropyl methylcellulose (HPMC) are cellulose-based thickeners. Unlike most gums, they gel on heating and thin again on cooling, which gives structure in baking and frying and binding in meat products.",
      "Each grade is chosen by viscosity and gelling temperature for its use, from non-dairy cream and truffles to ice cream and meat binding.",
    ],
    ["Thermal gelling for structure and binding", "Stable foams and creams", "Controls moisture and oil uptake"],
    ["Non-dairy cream & truffles", "Ice cream & cheese", "Beverages & crushes", "Meat binding"],
  ),
  "bakery-ingredients::Leavening": d(
    "Chemical leavening agents and leavening acids that release gas in the batter or oven, for volume and a light, even texture.",
    ["Consistent rise", "Choice of fast and slow-acting acids", "Controls colour and crumb"],
    ["Cakes & muffins", "Biscuits & cookies", "Batters"],
  ),
  "bakery-ingredients::Fibres": d(
    "Dietary fibres that add fibre and hold moisture in bakery, with little effect on taste.",
    ["Adds fibre", "Holds moisture", "Improves yield"],
    ["Bread", "Biscuits", "High-fibre bakery"],
  ),
  "bakery-ingredients::Inclusions & Mixes": d(
    "Inclusions and dry ingredients for bakery and desserts.",
    ["Ready to use", "Consistent colour and taste"],
    ["Cakes & cookies", "Desserts", "Ice cream"],
  ),
  "acids-preservatives::Acids": d(
    "Food acids for sourness, flavour balance and pH control.",
    ["Sourness and flavour balance", "pH control", "Supports preservation"],
    ["Beverages", "Confectionery", "Bakery", "Sauces"],
  ),
  "acids-preservatives::Preservatives": d(
    "Food preservatives that slow the growth of moulds and yeasts, used within the limits allowed by food regulations.",
    ["Longer shelf life", "Less spoilage and returns", "Easy to dose"],
    ["Bakery", "Beverages", "Sauces & spreads", "Dairy"],
  ),
  "acids-preservatives::Antioxidants": d(
    "Synthetic antioxidants that slow fat rancidity in oils and fried foods, used within permitted limits.",
    ["Slows rancidity", "Effective at low doses"],
    ["Oils & fats", "Snacks", "Biscuits"],
  ),
  "food-additives::Phosphates & Minerals": d(
    "Phosphates and mineral salts for moisture retention, anti-caking, firming and mineral fortification.",
    ["Moisture retention", "Anti-caking and flow", "Mineral fortification"],
    ["Meat & seafood", "Beverage powders", "Bakery", "Pharma & nutraceuticals"],
  ),
  "food-additives::Processing Aids": d(
    "Everyday processing aids: anti-caking agents, humectants, carriers and alkaline salts.",
    ["Free-flowing powders", "Holds moisture", "Carrier for flavours and colours"],
    ["Bakery", "Confectionery", "Beverages", "Pharma"],
  ),
  "food-additives::Colours": d(
    "Natural colours for yellow to orange shades in dairy, bakery and savoury products.",
    ["Natural colour source", "Stable shades"],
    ["Cheese & butter", "Bakery", "Snacks"],
  ),
  "food-additives::Vitamins": d(
    "Vitamin powders and premixes for food fortification, dosed to your target levels.",
    ["Accurate fortification", "Easy to blend"],
    ["Bakery", "Dairy", "Beverages"],
  ),
};

/** Fallback text per family. */
export const FLIP_CATEGORIES: Record<string, ProductDetail> = {
  "bakery-ingredients": d(
    "Bakery ingredients for bread, cakes, biscuits and rusk. Tell us your product and process and we will match the right grade.",
    ["Consistent quality", "Supply across India"],
    ["Bread", "Cakes", "Biscuits", "Rusk"],
  ),
  "food-additives": d(
    "Food additives and processing aids for everyday production. Tell us your product and we will match the right grade.",
    ["Consistent quality", "Supply across India"],
    ["Bakery", "Beverages", "Dairy", "Savoury"],
  ),
};

FLIP_RANGE["food-additives::Non-Dairy Creamer 36% / 75%"] = d(
  "Non-dairy creamer (fat powder) is a spray-dried blend of vegetable fat and carbohydrates, with 36% or 75% fat, for creaminess and whitening.",
  ["Creamy mouthfeel", "Whitens tea and coffee", "Dairy-free, long shelf life"],
  ["Tea & coffee premixes", "Bakery", "Soups & sauces", "Ice cream mixes"],
  { grades: ["36% fat", "75% fat"] },
);
