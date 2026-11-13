import type { ProductDetail } from "../productDetails";

/**
 * Details for the grades added on 2026-11-12: emulsifiers, sugars and syrups,
 * cocoa butter and I + G.
 * Values are industry-typical; final values follow each supplier's spec sheet.
 */

const SUGAR = (note: string): ProductDetail => ({
  overview: [
    "Refined sucrose made to pharmacopoeia standards (IP / BP / USP), for pharma, nutraceutical and food production where documented purity matters.",
    note,
  ],
  benefits: ["High purity, white and free-flowing", "Pharmacopoeia grades available", "Consistent particle size"],
  applications: ["Syrups & suspensions", "Tablet coating & granulation", "Confectionery", "Bakery"],
});

export const NEW_RANGE: Record<string, ProductDetail> = {
  /* ---------------- Emulsifiers ---------------- */
  "emulsifiers::Myverol 18-04 (DMG)": {
    overview: [
      "Distilled monoglycerides (DMG) are high-purity emulsifiers from edible fats. They form complexes with starch, keeping bread and cakes soft for longer, and stabilise emulsions and aeration in dairy and spreads.",
    ],
    benefits: ["Softer crumb and slower staling", "Better aeration and volume", "Stable emulsions in spreads and creams", "Smoother texture in ice cream"],
    applications: ["Bread & cakes", "Ice cream & dairy desserts", "Spreads & margarine", "Confectionery"],
  },
  "emulsifiers::Myverol P-06 (PGMS)": {
    overview: [
      "Propylene glycol monostearate (PGMS) is an aerating emulsifier. It helps batters and toppings take up and hold air, giving lighter, finer-textured cakes and stable whipped products.",
    ],
    benefits: ["Better whipping and aeration", "Finer, more even crumb", "Stable foams in toppings"],
    applications: ["Cakes & sponges", "Whipped toppings", "Dairy desserts"],
  },
  "emulsifiers::Admul Emulsifier Sponge 5306": {
    overview: [
      "A ready-to-use cake gel emulsifier for sponges. Added to the batter, it speeds up whipping and gives tall, light sponges with a soft, even crumb.",
    ],
    benefits: ["Faster whipping, all-in-one mixing", "Higher volume", "Soft, even crumb", "Consistent results batch after batch"],
    applications: ["Sponge cakes", "Swiss rolls", "Cup cakes & muffins"],
  },

  /* ---------------- Sweeteners, syrups & sugars ---------------- */
  "sweeteners::Liquid Glucose": {
    overview: [
      "Liquid glucose is a clear, viscous syrup made by hydrolysing starch. It adds body and sheen, controls sugar crystallisation and keeps products moist.",
    ],
    benefits: ["Prevents sugar crystallisation", "Adds body, chew and sheen", "Holds moisture for longer shelf life", "Milder sweetness than sugar"],
    applications: ["Hard & soft candy", "Bakery & biscuits", "Jams & fillings", "Beverages"],
  },
  "sweeteners::Sucrose": SUGAR("Standard granulated sucrose for syrups, granulation and general production."),
  "sweeteners::Sucrose Special Particle Size": SUGAR("Sieved to a special particle size range for processes that need a tight size distribution."),
  "sweeteners::Castor Grade Sugar": SUGAR("Fine-grained castor sugar that dissolves quickly, for syrups, creaming and fine bakery."),
  "sweeteners::Confectionery / Icing Sugar": SUGAR("Very fine sugar for icings, coatings and confectionery where a smooth finish matters."),
  "sweeteners::Pulverized Sugar": SUGAR("Pulverised (powdered) sugar for dry blends, tablet granulation and dusting."),

  /* ---------------- Cocoa & flavours ---------------- */
  "cocoa-powder::Natural Cocoa Butter": {
    overview: [
      "Natural cocoa butter is the fat pressed from roasted cocoa beans. It melts just below body temperature, giving chocolate its snap, gloss and clean melt in the mouth.",
    ],
    benefits: ["Clean melt and snap", "Natural chocolate aroma", "Gloss in tempered chocolate"],
    applications: ["Chocolate & compound coatings", "Confectionery", "Bakery fillings", "Spreads"],
  },
  "flavours::I + G": {
    overview: [
      "I + G is a 50 : 50 blend of disodium inosinate and disodium guanylate. It boosts savoury, umami taste many times over, especially together with MSG, so you can use less of other enhancers.",
    ],
    benefits: ["Strong umami boost at very low doses", "Works with MSG and yeast extracts", "Rounds out meaty and savoury notes"],
    applications: ["Snack seasonings", "Instant noodles & soups", "Sauces & ketchup", "Ready meals"],
    specs: [{ rows: [["Composition", "IMP 50% + GMP 50%"]] }],
  },
};

/** Details for a whole sub-family, used when a grade has no specific entry. */
export const NEW_GROUPS: Record<string, ProductDetail> = {};
