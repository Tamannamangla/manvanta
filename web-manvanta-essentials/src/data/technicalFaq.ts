/**
 * The Technical FAQ hub (/technical-faq): short answers to the questions formulators, QA and
 * purchase teams ask most, each pointing to the guide or tool that goes deeper.
 * Relative imports only: loaded by seoPages without path aliases.
 */

export const TECH_FAQ_UPDATED = "2026-12-05";

export interface TechFaq {
  q: string;
  a: string;
  /** Where to read more: an internal path and its link text. */
  more?: { to: string; label: string };
}

export const TECH_FAQ: { topic: string; items: TechFaq[] }[] = [
  {
    topic: "Documents and quality",
    items: [
      {
        q: "Which document do I need for incoming quality checks?",
        a: "The certificate of analysis (COA) for the batch you received. It gives the measured results for that batch against the specification. The TDS describes the grade in general and the MSDS covers safe handling.",
        more: { to: "/guides/coa-vs-tds-vs-msds", label: "COA vs TDS vs MSDS" },
      },
      {
        q: "What should I check first on a COA?",
        a: "That the product name, grade and batch number match the bags, that the test date is recent, and that every result is inside the specification limits your recipe and regulator need.",
        more: { to: "/guides/how-to-read-a-coa", label: "How to read a COA" },
      },
      {
        q: "Is a food-grade chemical the same as a pharma (IP/BP/USP) grade?",
        a: "No. Food grade meets food regulations and food purity specifications. IP, BP and USP grades meet a pharmacopoeia monograph and are what medicines and many nutraceuticals require.",
        more: { to: "/guides/ip-vs-bp-vs-usp-grade", label: "IP vs BP vs USP" },
      },
      {
        q: "How do I know a Halal or Kosher claim is real?",
        a: "Ask for the certificate issued to the producer by the certifying body, check that it names the product and the plant, and check that it is in date. A supplier's own statement is not a certificate.",
        more: { to: "/guides/halal-and-kosher-documents", label: "Halal and Kosher documents" },
      },
    ],
  },
  {
    topic: "Regulations and labelling",
    items: [
      {
        q: "Where are additive limits for India written?",
        a: "In the FSSAI Food Products Standards and Food Additives Regulations, which list permitted additives and maximum levels by food category. Use the current consolidated text on the FSSAI website.",
        more: { to: "/guides/fssai-food-additive-rules", label: "FSSAI food additive rules explained" },
      },
      {
        q: "How do I write an additive on an Indian label?",
        a: "By its functional class and its name or INS number, for example 'Thickener (INS 415)'. The FSSAI Labelling and Display Regulations set the exact requirements.",
        more: { to: "/tools/ins-number-lookup", label: "INS number lookup" },
      },
      {
        q: "Which HSN code applies to my ingredient?",
        a: "It depends on what the product is chemically and how it is presented, and some ingredients sit between headings. Confirm the 8-digit code with your customs broker or tax adviser before you invoice or import.",
        more: { to: "/guides/hsn-codes-for-food-ingredients", label: "HSN codes for food ingredients" },
      },
    ],
  },
  {
    topic: "Dosing and calculations",
    items: [
      {
        q: "How do I turn a ppm dose into grams?",
        a: "Grams = batch kg × ppm ÷ 1,000. So 500 ppm in a 200 kg batch is 100 g. 1 ppm is 1 mg per kg.",
        more: { to: "/tools/dosage-calculator", label: "Dosage calculator" },
      },
      {
        q: "How many ppm is 0.1%?",
        a: "1,000 ppm. Multiply a percent by 10,000 to get ppm, or divide ppm by 10,000 to get percent.",
        more: { to: "/tools/unit-converter", label: "Unit converter" },
      },
      {
        q: "How much water dilutes a syrup to a target Brix?",
        a: "Water = syrup weight × (starting Brix ÷ target Brix − 1). The sugar stays the same; only water is added.",
        more: { to: "/tools/brix-dilution-calculator", label: "Brix and syrup calculator" },
      },
    ],
  },
  {
    topic: "Choosing ingredients",
    items: [
      {
        q: "Which preservative suits an acidic drink or sauce?",
        a: "Sodium benzoate and potassium sorbate both work best in acidic products, below about pH 4.5 for benzoate. Many products use them together. Bread usually uses calcium propionate, which does not harm yeast as much.",
        more: { to: "/guides/sodium-benzoate-vs-potassium-sorbate", label: "Sodium benzoate vs potassium sorbate" },
      },
      {
        q: "Why use a blend of gums instead of one?",
        a: "Gums interact. Xanthan with locust bean gum, for example, gives a stronger texture than either alone, so blends can reach the texture you need at a lower total level and cost.",
        more: { to: "/tools/stabiliser-selector", label: "Stabiliser selector" },
      },
      {
        q: "Can high-intensity sweeteners replace sugar completely?",
        a: "They replace sweetness but not bulk, browning, texture or moisture retention. Most sugar-reduced products pair them with a polyol, maltodextrin or fibre.",
        more: { to: "/tools/sweetener-equivalence-calculator", label: "Sweetener equivalence calculator" },
      },
      {
        q: "What does DE mean on maltodextrin?",
        a: "Dextrose equivalent, a measure of how far the starch has been broken down. Low DE grades are less sweet and give more body; higher DE grades are sweeter, more soluble and brown more.",
        more: { to: "/guides/maltodextrin-de-values-explained", label: "Maltodextrin DE values explained" },
      },
      {
        q: "What mesh size of gum should I buy?",
        a: "Finer mesh (200) hydrates faster but lumps more easily, so it suits high-shear mixing. Coarser mesh (80) disperses more easily by hand. Viscosity grade matters as much as mesh.",
        more: { to: "/guides/gum-specifications-viscosity-and-mesh", label: "Gum specifications: viscosity and mesh" },
      },
    ],
  },
  {
    topic: "Storage and handling",
    items: [
      {
        q: "Why do powders cake in storage?",
        a: "They pick up moisture from the air, especially hygroscopic ones such as maltodextrin, dextrose and some milk powders. Keep bags sealed, off the floor, away from walls and away from heat and humidity.",
        more: { to: "/guides/storing-food-powders-and-shelf-life", label: "Storing food powders" },
      },
      {
        q: "Is shelf life the same once a bag is opened?",
        a: "No. The stated shelf life assumes the unopened pack stored as the label says. Once opened, reseal tightly and use it sooner, checking for lumps, odour or colour change.",
        more: { to: "/guides/storing-food-powders-and-shelf-life", label: "Storing food powders" },
      },
    ],
  },
  {
    topic: "Gums, gelling and flavours",
    items: [
      {
        q: "Which CMC viscosity grade should I use?",
        a: "The viscosity grade (500 to 50,000 CPS for Sodium CMC 500) decides how much body the CMC gives at a given dose and how it behaves in your process. Lower grades mix in faster; higher grades give more viscosity at lower dosage. Match the grade to the application and trial it.",
        more: { to: "/guides/sodium-cmc-uses", label: "Sodium CMC uses" },
      },
      {
        q: "When is CMC better than xanthan gum?",
        a: "CMC gives clean thickening and water retention at low cost and suits bakery, sauces and instant drinks; xanthan holds up better in acid and gives suspension. Many products use them together. The trade-offs are set out side by side in the comparison guide.",
        more: { to: "/guides/cmc-vs-xanthan-gum", label: "CMC vs xanthan gum" },
      },
      {
        q: "What is the difference between carrageenan grades?",
        a: "Kappa gels with milk and potassium and gives a firm, brittle gel; iota gives a soft, elastic gel; lambda does not gel but thickens. Within a brand such as Ricogel, the number codes stand for different blends tuned to dairy, water gel or suspension uses.",
        more: { to: "/guides/ricogel-carrageenan-grades", label: "Ricogel carrageenan grades" },
      },
      {
        q: "How do I get a ghee note in biscuits without using ghee?",
        a: "With a ghee flavour, chosen for the process: liquid for doughs and creams, an encapsulated heat-stable grade where the product is baked. The flavour gives the note; the fat's functional role still needs fat.",
        more: { to: "/applications/ghee-flavour", label: "Ghee flavour" },
      },
      {
        q: "How is the mustard oil taste added to namkeen?",
        a: "With a mustard oil flavour, usually as a powder in the seasoning blend, or a liquid for oil-phase systems. Heat-stable grades survive frying.",
        more: { to: "/applications/mustard-oil-flavour", label: "Mustard oil flavour" },
      },
      {
        q: "Does chicken flavour powder contain real chicken?",
        a: "Some grades do and some do not. Meat-free grades built from vegetable proteins and yeast extracts can carry a vegetarian declaration; grades with chicken fat or powder cannot. The TDS states which.",
        more: { to: "/applications/chicken-flavour-powder", label: "Chicken flavour powder" },
      },
      {
        q: "What gives instant noodles their chicken tastemaker taste?",
        a: "A savoury chicken flavour supported by umami enhancers such as MSG, I + G or yeast extract. Check what your base seasoning already contains so nothing is double-declared on the label.",
        more: { to: "/applications/chicken-flavour-powder", label: "Chicken flavour powder" },
      },
    ],
  },
];
