import type { ProductDetail, SpecTable } from "../productDetails";

/**
 * Grade-specific details for RICO carrageenan, Haisheng pectin, Akkim CMC,
 * Meihua xanthan and Polygal locust bean gum. Sources: kpmanish.com, the
 * principals' application guides and industry-typical values. Final values
 * follow each supplier's spec sheet.
 */

const RICO_INTRO =
  "Our carrageenan grades are ready-made blends from the Philippines, each built for one application so they work at the right dose without further formulation.";

function rico(dosage: string, type: string, extra: [string, string][] = []): SpecTable[] {
  return [
    {
      rows: [
        ["Typical dosage", dosage],
        ["Type", type],
        ...extra,
        ["pH (1% solution)", "7.0 – 10.0"],
        ["Shelf life", "24 months"],
        ["Packing", "25 kg paper bag with PE liner"],
      ],
    },
  ];
}

function pectin(rows: [string, string][]): SpecTable[] {
  return [{ rows: [...rows, ["Source", "Citrus peel"], ["Packing", "25 kg"]] }];
}

export const GUMS: Record<string, ProductDetail> = {
  /* ---------------- Carrageenan ---------------- */
  "gums::Ricogel 83209": {
    overview: [
      "Ricogel 83209 is a carrageenan blend for clear water jellies. It forms a firm, transparent gel that sets quickly at room temperature and holds its shape in cups and moulds.",
      RICO_INTRO,
    ],
    benefits: ["Clear, glossy gel", "Fast setting at room temperature", "Firm, sliceable texture", "Low syneresis in the cup"],
    applications: ["Cup jellies", "Fruit jellies", "Jelly drinks", "Konjac-style jellies"],
    specs: rico("0.6 – 1.0%", "Kappa-based blend"),
  },
  "gums::Ricogel 83113": {
    overview: [
      "Ricogel 83113 is a carrageenan system for jelly premixes. It disperses easily with sugar, acid and flavour, so the consumer or kitchen only needs to add hot water.",
      RICO_INTRO,
    ],
    benefits: ["Easy dispersion in dry premixes", "Reliable set at home or in kitchens", "Clear, elastic gel", "No lumping"],
    applications: ["Jelly powder premixes", "Dessert mixes", "Food service jelly"],
    specs: rico("0.6 – 1.0% in the finished jelly", "Kappa / iota blend"),
  },
  "gums::Ricogel 83172": {
    overview: [
      "Ricogel 83172 is designed for dessert jellies, giving a soft, elastic and thermoreversible gel with quick setting.",
      RICO_INTRO,
    ],
    benefits: ["Soft, elastic, wobbly texture", "Thermoreversible gel", "Quick setting", "Good fruit and flavour release"],
    applications: ["Dessert jellies", "Layered desserts", "Jelly with fruit pieces"],
    specs: rico("0.6 – 1.0%", "Kappa / iota blend"),
  },
  "gums::Ricogel 82192 / 82219 / 8858": {
    overview: [
      "These Ricogel grades are stabiliser systems for ice cream and frozen desserts. They keep ice crystals fine, improve melt resistance and give a smooth, creamy mouthfeel.",
      RICO_INTRO,
    ],
    grades: ["Ricogel 82192", "Ricogel 82219", "Ricogel 8858"],
    benefits: ["Fine ice crystals and smooth texture", "Better melt resistance", "Prevents whey separation in the mix", "Good overrun stability"],
    applications: ["Ice cream", "Frozen desserts", "Kulfi", "Soft serve mixes"],
    specs: rico("0.15 – 0.35%", "Carrageenan stabiliser system"),
  },
  "gums::Ricovis 8506 / 85204": {
    overview: [
      "Ricovis 8506 and 85204 are carrageenan grades for chocolate milk. At very low doses they form a weak network that keeps cocoa particles suspended through shelf life.",
      RICO_INTRO,
    ],
    grades: ["Ricovis 8506", "Ricovis 85204"],
    benefits: ["Keeps cocoa in suspension", "Prevents sedimentation", "Adds body without thickness", "Stable through UHT and pasteurisation"],
    applications: ["Chocolate milk", "Cocoa drinks", "Malted milk drinks"],
    specs: rico("0.015 – 0.03%", "Kappa-based"),
  },
  "gums::Ricovis 86116A / 8834": {
    overview: [
      "Ricovis 86116A and 8834 stabilise flavoured milks, adding body and creaminess while preventing whey-off and fat separation.",
      RICO_INTRO,
    ],
    grades: ["Ricovis 86116A", "Ricovis 8834"],
    benefits: ["Creamy body and mouthfeel", "Prevents whey-off", "Keeps fat evenly distributed", "Stable through heat treatment"],
    applications: ["Flavoured milk", "Milkshakes", "Badam & kesar milk", "Dairy drinks"],
    specs: rico("0.02 – 0.05%", "Kappa / iota blend"),
  },
  "gums::Ricovis 86119A": {
    overview: [
      "Ricovis 86119A thickens condiments and sauces, controls flow and keeps herbs and spices evenly suspended.",
      RICO_INTRO,
    ],
    benefits: ["Thickens and controls flow", "Suspends herbs and spices", "Glossy appearance", "Stable through cooking"],
    applications: ["Ketchup & sauces", "Dressings", "Dips", "Condiments"],
    specs: rico("0.2 – 0.6%", "Iota / kappa blend"),
  },
  "gums::Ricovis 86233": {
    overview: [
      "Ricovis 86233 is designed for processed cheese and cheese sauces. It improves sliceability and structure and limits syneresis.",
      RICO_INTRO,
    ],
    benefits: ["Better sliceability and shreddability", "Firm structure", "Minimal syneresis", "Smooth cheese sauces"],
    applications: ["Processed cheese", "Cheese slices", "Cheese sauces", "Analogue cheese"],
    specs: rico("0.3 – 1.0%", "Kappa / iota blend"),
  },
  "gums::Ricogel 86130C": {
    overview: [
      "Ricogel 86130C gives chewy candies structure and a pleasant, elastic chew, helping them keep their shape in hot climates.",
      RICO_INTRO,
    ],
    benefits: ["Elastic, chewy texture", "Shape retention", "Less stickiness", "Can partly replace gelatin"],
    applications: ["Chewy candy", "Toffees", "Fruit chews"],
    specs: rico("1.0 – 2.5%", "Kappa-based"),
  },
  "gums::Ricogel 86175": {
    overview: [
      "Ricogel 86175 is a carrageenan system for marshmallows. It stabilises the foam and gives a soft, springy texture, and can be used as a gelatin alternative.",
      RICO_INTRO,
    ],
    benefits: ["Stable aerated foam", "Soft, springy texture", "Gelatin-free option", "Good shape retention"],
    applications: ["Marshmallows", "Aerated confectionery", "Mallow toppings"],
    specs: rico("1.0 – 2.0%", "Kappa / iota blend"),
  },
  "gums::Ricovis 86235A": {
    overview: [
      "Ricovis 86235A is a cold glaze stabiliser. It gives a shiny, clear glaze that sets on fruit tarts and cakes without heating.",
      RICO_INTRO,
    ],
    benefits: ["Shiny, clear finish", "Sets without heating", "Holds fruit in place", "Freeze-thaw stable"],
    applications: ["Cold glazes for tarts", "Cake toppings", "Dessert decorations"],
    specs: rico("1.0 – 2.0%", "Kappa / iota blend"),
  },
  "gums::Ricogel 86285": {
    overview: [
      "Ricogel 86285 is a multi-purpose carrageenan for cakes and smoothies. In cakes it helps hold moisture and softness; in smoothies it adds body and keeps pulp suspended.",
      RICO_INTRO,
    ],
    benefits: ["Keeps cakes moist and soft", "Adds body to smoothies", "Suspends fruit pulp", "Works at low doses"],
    applications: ["Cakes & sponges", "Smoothies", "Fruit drinks", "Dairy desserts"],
    specs: rico("0.1 – 0.5%", "Carrageenan blend"),
  },
  "gums::Ricovis 86370": {
    overview: [
      "Ricovis 86370 is a carrageenan grade used as a binder in bars and as a wall material for flavour encapsulation.",
      RICO_INTRO,
    ],
    benefits: ["Binds bar ingredients", "Film-forming for encapsulation", "Helps protect flavour", "Consistent performance"],
    applications: ["Cereal & protein bars", "Flavour encapsulation", "Dairy"],
    specs: rico("Application-specific", "Carrageenan blend"),
  },
  "gums::Ricovis 8835": {
    overview: [
      "Ricovis 8835 stabilises whipped cream and toppings, helping them whip to good volume and hold their shape without weeping.",
      RICO_INTRO,
    ],
    benefits: ["Better whipping and overrun", "Firm, stable peaks", "Prevents weeping", "Smooth mouthfeel"],
    applications: ["Whipped cream", "Non-dairy toppings", "Mousses"],
    specs: rico("0.02 – 0.1%", "Kappa-based"),
  },

  /* ---------------- Pectin ---------------- */
  "gums::High Methoxyl 103": {
    overview: [
      "HM 103 is a high methoxyl pectin for jams. It gels in high-sugar, acidic recipes and gives a smooth, spreadable set with good fruit flavour release.",
    ],
    benefits: ["Reliable set in high-sugar jams", "Smooth, spreadable texture", "Good flavour release", "Even fruit distribution"],
    applications: ["Jams", "Marmalades", "Fruit spreads", "Bakery fillings"],
    specs: pectin([["Type", "High methoxyl, medium set"], ["Degree of esterification", "≈ 65 – 70%"], ["Soluble solids", "60 – 70%"]]),
  },
  "gums::High Methoxyl 105": {
    overview: [
      "HM 105 is a rapid-set high methoxyl pectin for fruit jellies and jelly candy. It sets quickly at high sugar levels into a firm, clear gel.",
    ],
    benefits: ["Rapid set", "Firm, clear gel", "Good shape retention", "Clean fruit taste"],
    applications: ["Fruit jelly candy", "Pâte de fruit", "Jelly spreads"],
    specs: pectin([["Type", "High methoxyl, rapid set"], ["Degree of esterification", "≈ 70 – 74%"], ["Soluble solids", "65 – 78%"]]),
  },
  "gums::High Methoxyl 121 & 123": {
    overview: [
      "HM 121 and 123 are high methoxyl pectins for juices and fruit drinks. They add body and natural mouthfeel and help keep pulp evenly suspended.",
    ],
    grades: ["HM 121", "HM 123"],
    benefits: ["Natural body and mouthfeel", "Keeps pulp suspended", "Stable in acidic drinks", "Replaces mouthfeel when sugar is reduced"],
    applications: ["Fruit juices & nectars", "Reduced-sugar drinks", "Juice concentrates"],
    specs: pectin([["Type", "High methoxyl"], ["Typical dosage", "0.05 – 0.2%"], ["pH range", "Acidic drinks"]]),
  },
  "gums::High Methoxyl 151B (Buffered)": {
    overview: [
      "HM 151B is a buffered, slow-set high methoxyl pectin for jelly. The buffer salts control the pH, giving a longer working time before the gel sets, ideal for depositing.",
    ],
    benefits: ["Slow, controlled set", "Longer working time for depositing", "Buffered for consistent pH", "Clear, glossy gel"],
    applications: ["Deposited jelly candy", "Jelly", "Bakery jelly"],
    specs: pectin([["Type", "High methoxyl, slow set, buffered"], ["Degree of esterification", "≈ 58 – 62%"], ["Soluble solids", "70 – 80%"]]),
  },
  "gums::High Methoxyl 182": {
    overview: [
      "HM 182 stabilises acidified milk drinks such as lassi and buttermilk. It coats the milk proteins so they do not clump in acid, keeping the drink smooth and free from separation.",
    ],
    benefits: ["Prevents protein clumping in acid", "Stops separation and sedimentation", "Smooth, creamy mouthfeel", "Heat stable for pasteurisation"],
    applications: ["Lassi", "Buttermilk (chaas)", "Drinking yoghurt", "Acidified milk drinks"],
    specs: pectin([["Type", "High methoxyl, dairy stabiliser"], ["Typical dosage", "0.2 – 0.5%"], ["pH range", "3.4 – 4.2"]]),
  },
  "gums::Low Methoxyl 310": {
    overview: [
      "LM 310 is a low methoxyl pectin that gels with calcium rather than sugar. It is ideal for low-sugar crushes, fruit preparations and spreads.",
    ],
    benefits: ["Gels at low sugar levels", "Supports sugar-reduced recipes", "Bake-stable fruit preparations", "Works with calcium in the recipe"],
    applications: ["Low-sugar fruit crushes", "Fruit preparations for yoghurt", "Low-sugar jams", "Bakery fillings"],
    specs: pectin([["Type", "Low methoxyl, calcium reactive"], ["Degree of esterification", "< 50%"], ["Soluble solids", "10 – 60%"]]),
  },
  "gums::Low Methoxyl 200 / 230": {
    overview: [
      "LM 200 and 230 are low methoxyl pectins for cake glazing and fruit crushes. They form thermoreversible gels, so glazes can be re-melted and applied easily.",
    ],
    grades: ["LM 200", "LM 230"],
    benefits: ["Thermoreversible, re-meltable glaze", "Shiny finish", "Gels at low sugar", "Good spreadability"],
    applications: ["Cake & tart glazes", "Fruit crushes", "Bakery fillings"],
    specs: pectin([["Type", "Low methoxyl"], ["Degree of esterification", "< 50%"], ["Gel", "Thermoreversible"]]),
  },

  /* ---------------- Other gums ---------------- */
  "gums::Sodium CMC 500 – 50,000 CPS": {
    overview: [
      "Sodium carboxymethyl cellulose (CMC) is a cellulose-based thickener and stabiliser that dissolves in hot or cold water.",
      "It is available across a viscosity range of 500 to 8000 cps, so you can choose the body your product needs, from light drinks to thick fillings. A very high-viscosity 50,000 cps grade is also available as a replacer for guar and xanthan gum.",
    ],
    grades: ["500 – 8000 cps", "50,000 cps (high viscosity)"],
    benefits: ["Thickens in hot and cold water", "Wide viscosity range", "Controls ice crystals in ice cream", "Stabilises acidified protein drinks", "Keeps bakery soft for longer"],
    applications: ["Beverages & juices", "Ice cream", "Bakery", "Sauces", "Confectionery", "Spreads"],
    specs: [
      {
        rows: [
          ["Viscosity (2% solution)", "500 – 8000 cps; 50,000 cps grade"],
          ["Degree of substitution", "0.65 – 0.95"],
          ["Purity (dry basis)", "99.5% min"],
          ["pH (1% solution)", "6.0 – 8.5"],
          ["Moisture", "10% max"],
        ],
      },
    ],
  },
  "gums::Locust Bean Gum": {
    overview: [
      "Locust bean gum (carob bean gum) from Switzerland, is a natural galactomannan from the seeds of the carob tree.",
      "It thickens dairy products and, together with carrageenan or xanthan, builds elastic gels. In ice cream it controls ice crystals and slows melting.",
    ],
    benefits: ["Smooth, creamy texture", "Controls ice crystals in ice cream", "Synergy with carrageenan and xanthan", "Reduces syneresis in dairy"],
    applications: ["Ice cream", "Cream cheese", "Dairy desserts", "Yoghurt"],
    specs: [
      {
        rows: [
          ["Source", "Carob seed (Ceratonia siliqua)"],
          ["Galactomannan", "75% min"],
          ["Viscosity (1%)", "2500 – 3500 mPa·s"],
          ["Moisture", "15% max"],
        ],
      },
    ],
  },
};
