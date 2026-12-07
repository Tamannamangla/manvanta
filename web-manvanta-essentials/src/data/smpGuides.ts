/**
 * Skimmed milk powder (SMP) guides, written on the owner's 7 December 2026 request. Spread into
 * BUYER_GUIDES (buyerGuides.ts), so each is a /guides/<slug> page with the usual layout, schema,
 * sitemap entry and internal links.
 * Facts: FSSAI regulation 2.1.10 (milk powders) and the ADPI heat classification, both linked.
 * No usage levels or doses until the owner confirms them; the reconstitution table is plain
 * arithmetic from the powder's solids, with the formula shown.
 * Type-only import, so there is no runtime cycle with buyerGuides.ts.
 */
import type { BuyerGuide } from "./buyerGuides";

const DOCS_FAQ = {
  q: "Can Manvanta Essentials share the SMP specification before I order?",
  a: "Yes. The specification and the certificate of analysis (COA) for the lot are shared with the quotation. Best pricing applies to purchase orders of 100 kg or more; smaller quantities can be arranged on request.",
};

const FSSAI_MILK_POWDER = {
  label: "FSSAI: Food Products Standards and Food Additives Regulations, 2011 – regulation 2.1.10, milk powders (compendium PDF)",
  url: "https://www.fssai.gov.in/upload/uploadfiles/files/Compendium_Food_Additives_Regulations_21_10_2022.pdf",
};
const ADPI_NDM = {
  label: "American Dairy Products Institute (ADPI): nonfat dry milk, heat treatment classification",
  url: "https://adpi.org/ingredient-resources/nonfat-dry-milk/",
};
const DGCIS_CH4 = {
  label: "DGCIS: Indian Trade Classification (HS), Chapter 4 – dairy produce",
  url: "https://www.dgciskol.gov.in/Writereaddata/Downloads/CHP_04.pdf",
};

const SMP: [string, RegExp][] = [["dairy-ingredients", /Skimmed Milk/]];
const TOPIC = "Milk powders";

/** Grams of powder per kg of reconstituted milk for a target total solids, at 96% powder solids. */
const powderFor = (targetPct: number) => Math.round((targetPct * 1000) / 96);
const ratioRow = (targetPct: number, use: string): string[] => {
  const g = powderFor(targetPct);
  return [`${targetPct}%`, `${g} g`, `${1000 - g} g`, use];
};

export const SMP_GUIDES: BuyerGuide[] = [
  {
    slug: "skimmed-milk-powder-uses",
    name: "Skimmed milk powder uses",
    topic: TOPIC,
    h1: "Skimmed milk powder uses: where SMP works in food manufacturing",
    lead: "Where manufacturers in India use skimmed milk powder, what it does in each product, and which heat grade usually suits.",
    title: "Skimmed Milk Powder Uses in Food Manufacturing | SMP Guide",
    description:
      "Where skimmed milk powder is used: bakery, ice cream, dahi, paneer, sweets, chocolate, beverages and premixes, what SMP does in each and which heat grade suits.",
    keywords:
      "skimmed milk powder uses, SMP uses, uses of skimmed milk powder in food industry, SMP in bakery, SMP in ice cream, SMP for dahi, SMP for mithai, milk powder for beverages, skimmed milk powder supplier India",
    answer:
      "Skimmed milk powder supplies milk protein, lactose and minerals without milk fat. Bakeries use it for crust colour and softness, ice cream plants for body, dairies for dahi, paneer and recombined milk, sweet makers for khoa-style mithai, and beverage and premix brands for a clean milky taste. The heat grade decides which use it suits best.",
    table: {
      caption: "Skimmed milk powder uses by industry",
      head: ["Industry", "What SMP does", "Grade usually chosen"],
      rows: [
        ["Bakery (bread, buns, biscuits, cakes)", "Crust browning, softer crumb, water absorption, milky flavour", "High heat"],
        ["Ice cream and frozen desserts", "Milk solids-not-fat for body, creaminess and resistance to melting", "Low or medium heat"],
        ["Dahi, yoghurt and lassi", "Raises milk solids for a firmer set and less whey separation", "Low heat"],
        ["Paneer and recombined milk", "Rebuilds milk when fresh supply is short or seasonal", "Low heat"],
        ["Mithai and confectionery", "Milk solids for khoa-style body, browning and flavour", "Medium or high heat"],
        ["Chocolate and compound coatings", "Milk solids and flavour without extra fat", "Medium or high heat"],
        ["Beverages, tea and coffee premixes", "Milky taste and colour in dry mixes and ready drinks", "Low or medium heat"],
        ["Nutrition and protein foods", "Milk protein and calcium at low fat", "Low or medium heat"],
      ],
    },
    sections: [
      {
        title: "Why manufacturers choose a powder over liquid milk",
        paras: [
          "SMP stores for months in a dry warehouse, does not need a cold chain, and gives the same milk solids every batch. That makes recipes repeatable through the lean summer milk season, when liquid milk is short and expensive.",
          "Because the fat has been removed, you control fat separately: add butter, butter oil, cream or vegetable fat as the product needs, and label it accordingly.",
        ],
      },
      {
        title: "Heat grade matters more than most buyers expect",
        paras: [
          "The same composition can behave very differently depending on how much heat the milk saw before drying. Low-heat SMP keeps its whey proteins native, so it dissolves cleanly and sets dahi well. High-heat SMP has most whey proteins denatured, which helps bread dough and gives more browning. Our guide to low, medium and high heat SMP explains the classes.",
        ],
      },
      {
        title: "What to send with an enquiry",
        paras: [
          "Tell us the product you make, the heat grade if you know it, any origin requirement, the documents your quality team needs and your monthly requirement and delivery city. We confirm the grade, pack and dispatch with the quotation, with the COA for the lot.",
        ],
      },
    ],
    grades: SMP,
    faqs: [
      {
        q: "What is skimmed milk powder mainly used for?",
        a: "It is used in bakery, ice cream, dahi and yoghurt, paneer and recombined milk, mithai, chocolate, beverages and premixes, wherever milk protein and milk solids are needed without milk fat.",
      },
      {
        q: "Can SMP replace liquid milk in a recipe?",
        a: "Yes, once reconstituted with water to the solids of the milk you are replacing. Our reconstitution guide shows the water-to-powder ratios and how to mix without lumps.",
      },
      {
        q: "Which SMP grade is used in bread?",
        a: "Bakeries usually choose high-heat SMP, because its denatured whey proteins do not weaken the dough and it helps crust colour.",
      },
      DOCS_FAQ,
    ],
    related: ["smp-low-heat-medium-heat-high-heat", "smp-vs-wmp-vs-dairy-whitener", "how-to-reconstitute-skimmed-milk-powder", "skimmed-milk-powder-benefits"],
    sources: [FSSAI_MILK_POWDER, ADPI_NDM],
  },
  {
    slug: "skimmed-milk-powder-benefits",
    name: "Skimmed milk powder benefits",
    topic: TOPIC,
    h1: "Skimmed milk powder benefits for food manufacturers",
    lead: "The practical and nutritional reasons food businesses use SMP, stated plainly and without health claims.",
    title: "Skimmed Milk Powder Benefits for Manufacturers | SMP Guide",
    description:
      "The benefits of skimmed milk powder for food businesses: shelf life, storage, consistent milk solids, protein and calcium at low fat, and lower handling cost.",
    keywords:
      "skimmed milk powder benefits, SMP benefits, advantages of skimmed milk powder, is skimmed milk powder healthy, SMP protein, skimmed milk powder nutrition, SMP for food industry",
    answer:
      "For a manufacturer, skimmed milk powder brings milk protein, lactose and minerals in a dry, stable form: it keeps far longer than liquid milk, needs no cold chain, gives the same solids every batch and lets you set fat separately. For consumers it is a low-fat source of milk protein and calcium, like the skimmed milk it is made from.",
    table: {
      caption: "Benefits of skimmed milk powder",
      head: ["Benefit", "Why it matters to a manufacturer"],
      rows: [
        ["Long storage life", "Dry powder keeps for months in sealed bags; liquid milk keeps for days"],
        ["No cold chain", "Stored and transported at ambient temperature in a dry, cool store"],
        ["Consistent solids", "Each lot comes with a COA, so recipes repeat batch after batch"],
        ["Low fat", "At most 1.5% milk fat under FSSAI; you add the fat you choose"],
        ["Milk protein", "At least 34% milk protein in milk solids-not-fat under FSSAI"],
        ["Year-round supply", "Not tied to the lean milk season"],
        ["Less weight and volume", "No water to transport or store"],
      ],
    },
    sections: [
      {
        title: "Practical benefits in the plant",
        paras: [
          "A powder can be weighed rather than metered, stored on pallets rather than in chilled tanks, and bought in planned lots. For a bakery, sweet maker or ice cream plant this often means simpler storage and less waste than buying liquid milk daily.",
          "Because SMP is close to fat-free, it is less prone than whole milk powder to the stale, oxidised flavours that develop when milk fat ages in storage.",
        ],
      },
      {
        title: "Nutrition, stated carefully",
        paras: [
          "SMP is skimmed milk with the water removed, so it carries the protein, lactose, calcium and other minerals of skimmed milk. That is why it is used to raise protein and milk solids in foods and drinks. It is not a medicine and we make no health claims for it; any claim on your label must follow the FSSAI labelling and claims regulations.",
        ],
      },
    ],
    grades: SMP,
    faqs: [
      {
        q: "Is skimmed milk powder healthy?",
        a: "SMP is skimmed milk with the water removed, so it provides milk protein, lactose, calcium and other minerals with very little fat. Whether it suits a particular diet is a question for a doctor or dietitian; as a supplier we make no health claims.",
      },
      {
        q: "Does skimmed milk powder have less protein than milk?",
        a: "No. Weight for weight it has far more, because the water is removed. FSSAI requires at least 34% milk protein in its milk solids-not-fat. Once reconstituted to milk strength, it gives roughly the protein of skimmed milk.",
      },
      {
        q: "Why does SMP keep longer than whole milk powder?",
        a: "It has very little fat, and fat is what oxidises and turns stale in storage. Keep it sealed, cool and dry all the same.",
      },
      DOCS_FAQ,
    ],
    related: ["skimmed-milk-powder-uses", "smp-vs-liquid-milk-cost", "smp-vs-wmp-vs-dairy-whitener", "storing-food-powders-and-shelf-life"],
    sources: [FSSAI_MILK_POWDER],
  },
  {
    slug: "smp-low-heat-medium-heat-high-heat",
    name: "Low, medium and high heat SMP",
    topic: TOPIC,
    h1: "Low heat vs medium heat vs high heat SMP: which grade do you need?",
    lead: "The heat classes of skimmed milk powder, how they are measured, and which application each one suits.",
    title: "Low, Medium and High Heat SMP Explained | WPNI Grades",
    description:
      "Low, medium and high heat skimmed milk powder compared by whey protein nitrogen (WPN), behaviour and use in dahi, ice cream, bakery and confectionery.",
    keywords:
      "low heat SMP, high heat SMP, medium heat SMP, low heat vs high heat skimmed milk powder, WPNI, whey protein nitrogen index, heat stable milk powder, SMP for bakery, SMP for yoghurt",
    answer:
      "Heat class shows how much heat the milk received before drying, measured as undenatured whey protein nitrogen (WPN). Low-heat SMP has at least 6.0 mg WPN per gram and suits dahi, cheese, recombined milk and beverages. High-heat SMP has 1.5 mg or less and suits bakery. Medium heat, between the two, suits ice cream and confectionery.",
    table: {
      caption: "SMP heat classes compared",
      head: ["", "Low heat", "Medium heat", "High heat"],
      rows: [
        ["Undenatured WPN (mg per g)", "6.0 or more", "1.51 to 5.99", "1.5 or less"],
        ["Heat before drying", "Mild", "Moderate", "Intense"],
        ["Whey proteins", "Mostly native", "Partly denatured", "Mostly denatured"],
        ["Flavour", "Clean, fresh milk", "Slightly cooked", "Cooked, caramel notes"],
        ["Typical uses", "Dahi, yoghurt, cheese, recombined milk, beverages", "Ice cream, confectionery, mithai, chocolate", "Bread, buns, biscuits, bakery premixes"],
      ],
    },
    sections: [
      {
        title: "How the heat class is measured",
        paras: [
          "The whey protein nitrogen (WPN) test measures how much whey protein is still undenatured in the powder. The more heat the milk received, the more whey protein is denatured and the lower the WPN figure. The classes in the table are those of the American Dairy Products Institute (ADPI) and are widely quoted on specification sheets worldwide.",
          "Heat class is not one of the FSSAI composition limits for SMP, so it is not automatically on every COA. If your process depends on it, ask for the WPN or heat class on the specification.",
        ],
      },
      {
        title: "Why bakery wants high heat",
        paras: [
          "Native whey proteins in low-heat powder can weaken gluten and make bread dough slack and loaves smaller. In high-heat powder those proteins are already denatured, so the dough stays strong, absorbs more water and the crust browns well.",
        ],
      },
      {
        title: "Why dahi and cheese want low heat",
        paras: [
          "For cultured and cheese products, the milk proteins need to behave like those of fresh milk. Low-heat powder gives a clean flavour, good solubility and a set close to fresh milk. Some heat-stable grades are also sold for recombined evaporated milk and similar uses; ask if your process needs one.",
        ],
      },
    ],
    grades: SMP,
    faqs: [
      {
        q: "What is WPNI in skimmed milk powder?",
        a: "WPNI, or whey protein nitrogen index, is the milligrams of undenatured whey protein nitrogen per gram of powder. It is the standard measure of how much heat SMP received during manufacture.",
      },
      {
        q: "Which SMP is best for ice cream?",
        a: "Ice cream plants usually use low- or medium-heat SMP, which dissolves well and gives body without a strong cooked flavour. Trials in your mix confirm the choice.",
      },
      {
        q: "Can I use high-heat SMP for dahi?",
        a: "It can be used, but low-heat SMP is usually preferred for a cleaner flavour and a set closer to fresh milk. Tell us your process and we suggest a grade.",
      },
      DOCS_FAQ,
    ],
    related: ["skimmed-milk-powder-uses", "smp-in-bakery", "smp-in-dahi-paneer", "smp-in-ice-cream"],
    sources: [ADPI_NDM, FSSAI_MILK_POWDER],
  },
  {
    slug: "how-to-reconstitute-skimmed-milk-powder",
    name: "How to reconstitute SMP",
    topic: TOPIC,
    h1: "How to reconstitute skimmed milk powder: ratios, water temperature and method",
    lead: "Water-to-powder ratios for common solids targets, worked out from the powder's solids, plus a lump-free mixing method.",
    title: "How to Reconstitute Skimmed Milk Powder | Ratio Table",
    description:
      "Water-to-powder ratios for reconstituting skimmed milk powder at 8.5% to 12% solids, water temperature, hydration time and the mistakes that cause lumps.",
    keywords:
      "how to reconstitute skimmed milk powder, SMP to water ratio, skimmed milk powder to liquid milk ratio, recombined milk, reconstituted milk, how to mix milk powder without lumps, SMP reconstitution temperature",
    answer:
      "To rebuild skimmed milk, weigh the powder and water rather than measuring by volume. At 96% powder solids, about 94 g of SMP with 906 g of water gives 1 kg of milk at 9% solids, close to liquid skimmed milk. Sprinkle the powder into warm water while stirring, then let it hydrate before use.",
    table: {
      caption: "SMP reconstitution ratios per 1 kg of reconstituted milk",
      head: ["Target total solids", "SMP", "Water", "Typical use"],
      rows: [
        ratioRow(8.5, "Light skimmed milk"),
        ratioRow(9, "Close to liquid skimmed milk"),
        ratioRow(10, "Richer drinking milk, beverage bases"),
        ratioRow(12, "Higher-solids base for dahi or desserts"),
      ],
    },
    howTo: {
      name: "Reconstituting skimmed milk powder step by step",
      steps: [
        { name: "Work out the powder weight", text: "Divide the target solids by your powder's solids and multiply by the batch weight. Powder solids are 100% minus the moisture on your COA; the table assumes 4% moisture, so 96% solids." },
        { name: "Weigh the water", text: "Batch weight minus powder weight. Use potable water; heat it to about 40 to 50 °C, where SMP generally dissolves fastest." },
        { name: "Add the powder gradually", text: "Sprinkle the powder onto the water surface while stirring or running a high-shear mixer, so each particle wets before the next lands. Do not tip it in all at once." },
        { name: "Let it hydrate", text: "Rest the milk for about 20 to 30 minutes, stirring now and then, so the proteins fully hydrate and the foam settles." },
        { name: "Check and use", text: "Check for undissolved specks, filter if needed, then cool and use or process the milk as your recipe requires." },
      ],
    },
    sections: [
      {
        title: "How the ratio table is worked out",
        paras: [
          "Powder per kg = target solids (%) × 1,000 ÷ powder solids (%). Water is the rest of the kilogram. For example, 9% × 1,000 ÷ 96 = about 94 g of powder and 906 g of water. If your COA shows a different moisture, use your own figure: at 3% moisture the powder is 97% solids and you need slightly less.",
          "The ratios are for total milk solids. SMP is almost all solids-not-fat, because its milk fat is 1.5% at most. If you also add fat to make recombined whole or toned milk, calculate the fat separately.",
        ],
      },
      {
        title: "Common mistakes that cause lumps and poor taste",
        paras: [
          "Dumping the powder in one go, using cold water, or very hot water close to boiling, all make lumps that are slow to break down. Measuring by cups or scoops instead of weight gives a different strength every batch. Using the milk straight after mixing, before the proteins have hydrated, can give a chalky mouthfeel. And storing opened bags in a humid room lets the powder cake before it ever reaches the mixer.",
        ],
      },
      {
        title: "Reconstituted milk in dahi and paneer",
        paras: [
          "Dahi and paneer makers often reconstitute at higher solids or blend SMP with fresh milk. Our guide to SMP in dahi and paneer covers which grade to use and what to watch.",
        ],
      },
    ],
    grades: SMP,
    faqs: [
      {
        q: "What is the ratio of skimmed milk powder to water?",
        a: "By weight, about 94 g of SMP with 906 g of water gives 1 kg of milk at 9% solids, assuming 96% powder solids. For other strengths, divide the target solids by the powder solids, as shown in the table.",
      },
      {
        q: "What water temperature is best for mixing SMP?",
        a: "Warm water, around 40 to 50 °C, generally dissolves skimmed milk powder fastest with the fewest lumps. Very cold or near-boiling water makes mixing harder.",
      },
      {
        q: "Why does my reconstituted milk have lumps?",
        a: "Usually because the powder was added too fast or into cold water. Sprinkle it gradually into warm, moving water and let it rest for 20 to 30 minutes.",
      },
      DOCS_FAQ,
    ],
    related: ["smp-in-dahi-paneer", "how-to-check-smp-quality", "skimmed-milk-powder-uses", "smp-vs-liquid-milk-cost"],
    sources: [FSSAI_MILK_POWDER],
  },
  {
    slug: "smp-vs-liquid-milk-cost",
    name: "SMP vs liquid milk cost",
    topic: TOPIC,
    h1: "SMP vs liquid milk: how to compare the real cost for production",
    lead: "A method for comparing skimmed milk powder with liquid milk on the basis that matters: the cost of milk solids delivered into your product.",
    title: "SMP vs Liquid Milk Cost: How to Compare for Production",
    description:
      "How to compare skimmed milk powder with liquid milk for production: cost per kg of milk solids, storage, wastage, seasonality and consistency, with a worked method.",
    keywords:
      "SMP vs liquid milk cost, skimmed milk powder vs liquid milk, milk powder vs fresh milk for business, cost of milk solids, recombined milk cost, SMP for dairy business",
    answer:
      "Compare on cost per kilogram of milk solids, not per kilogram or litre of product. Liquid skimmed milk is about 90% water, so you pay to move and chill water; SMP is about 96% solids. Add storage, cold chain, wastage and seasonal price swings to each side, and the cheaper source becomes clear for your plant.",
    table: {
      caption: "What to include when comparing SMP and liquid milk",
      head: ["Cost factor", "Skimmed milk powder", "Liquid milk"],
      rows: [
        ["Solids per kg bought", "About 96% (check the COA moisture)", "About 9% for skimmed milk"],
        ["Storage", "Dry, ambient, palletised", "Chilled tanks, daily handling"],
        ["Shelf life in store", "Months, sealed", "Days, chilled"],
        ["Wastage risk", "Low if kept dry", "Souring and spoilage"],
        ["Seasonal supply", "Stable through the lean season", "Short and costly in summer"],
        ["Processing step", "Reconstitution: water, mixer and time", "Ready to use after testing"],
        ["Consistency", "COA per lot", "Varies by collection and season"],
      ],
    },
    sections: [
      {
        title: "The calculation",
        paras: [
          "Cost per kg of milk solids = price per kg ÷ solids fraction. For SMP, divide the delivered price per kg by about 0.96. For liquid skimmed milk, divide the delivered price per kg by its solids, about 0.09. Then add each side's handling: chilling and daily collection for liquid milk, water, power and mixing time for powder.",
          "We do not publish prices, because SMP moves with origin, season and the international dairy market. Ask for a written quotation and run the comparison with your own milk price.",
        ],
      },
      {
        title: "When powder usually wins, and when it does not",
        paras: [
          "Powder tends to make sense for bakeries, ice cream and sweet makers who need milk solids rather than drinking milk, for plants far from milk collection, and for the lean season. Fresh milk can be the better choice where it is cheap, nearby and the product depends on fresh-milk character. Many dairies use both: fresh milk as the base and SMP to standardise solids.",
        ],
      },
    ],
    grades: SMP,
    faqs: [
      {
        q: "Is skimmed milk powder cheaper than liquid milk?",
        a: "It depends on your local milk price, season and handling costs. Compare cost per kg of milk solids, including storage and wastage, rather than price per kg.",
      },
      {
        q: "What is the price of SMP?",
        a: "We quote in writing for your grade, volume and delivery city, usually within 24 hours. Best pricing applies to purchase orders of 100 kg or more.",
      },
      DOCS_FAQ,
    ],
    related: ["how-to-reconstitute-skimmed-milk-powder", "skimmed-milk-powder-benefits", "skimmed-milk-powder-uses", "storing-food-powders-and-shelf-life"],
  },
  {
    slug: "how-to-check-smp-quality",
    name: "How to check SMP quality",
    topic: TOPIC,
    h1: "How to check skimmed milk powder quality: COA, tests and warning signs",
    lead: "What to check on the certificate of analysis, quick checks at goods-in, and the warning signs of poor or adulterated powder.",
    title: "How to Check Skimmed Milk Powder Quality | SMP COA Guide",
    description:
      "How to check skimmed milk powder quality: FSSAI limits for moisture, fat, protein and acidity, what a good SMP COA shows, goods-in checks and warning signs.",
    keywords:
      "how to check skimmed milk powder quality, SMP quality parameters, SMP COA, skimmed milk powder test, SMP adulteration, insolubility index, scorched particles, FSSAI milk powder standard",
    answer:
      "Start with the certificate of analysis: moisture, milk fat, protein in solids-not-fat, titratable acidity, insolubility index, ash and scorched particles should all meet the FSSAI limits for SMP, along with microbiology. At goods-in, check sealed, dated, dry bags, a clean milky smell, free-flowing powder and a clean reconstitution test.",
    table: {
      caption: "SMP quality parameters and FSSAI limits",
      head: ["Parameter", "FSSAI limit for SMP", "What it tells you"],
      rows: [
        ["Moisture", "5.0% max", "Storage stability; high moisture means caking and shorter life"],
        ["Milk fat", "1.5% max", "Confirms it is skimmed milk powder"],
        ["Milk protein in solids-not-fat", "34.0% min", "Protein quality; low figures can signal dilution"],
        ["Titratable acidity", "18.0 ml 0.1 N NaOH per 10 g SNF max", "Freshness of the milk before drying"],
        ["Insolubility index", "2.0 ml max", "How well it dissolves"],
        ["Total ash (moisture- and fat-free)", "9.3% max", "Mineral content; high ash can signal additions"],
        ["Scorched particles", "Disc B max", "Burnt particles from drying"],
      ],
    },
    sections: [
      {
        title: "What a good COA shows",
        paras: [
          "A useful COA names the product and lot, the manufacturing and best-before dates, the results against each parameter, and the microbiology: total plate count, coliforms, yeast and mould, and pathogens such as Salmonella. Compare every figure with the FSSAI limits in the table and with your own specification. Our guide to reading a COA covers the format in general.",
        ],
      },
      {
        title: "Quick checks at goods-in",
        paras: [
          "Bags should be sealed, undamaged, dry and labelled with the product name, lot and dates; FSSAI requires the word \"milk\" on SMP labels to be preceded or followed by \"skimmed\". The powder should be cream-white, free-flowing and smell clean and milky, with no burnt, stale or cheesy notes.",
          "Mix a small sample in warm water: it should dissolve without heavy sediment, specks or oily film. Keep a retained sample of each lot until the product made from it has left your plant.",
        ],
      },
      {
        title: "Warning signs",
        paras: [
          "Hard lumps or caking, a yellow or brown tint, visible dark specks, a sour or soapy smell, a COA without lot number or dates, or results that are exactly the same every lot are all reasons to hold the lot and ask questions. Protein well below the limit or ash above it can point to dilution with cheaper solids; send a sample to an accredited laboratory if in doubt.",
        ],
      },
    ],
    grades: SMP,
    faqs: [
      {
        q: "What are the quality parameters of skimmed milk powder?",
        a: "Moisture, milk fat, milk protein in solids-not-fat, titratable acidity, insolubility index, ash and scorched particles, as set by FSSAI regulation 2.1.10, plus microbiology. Heat class (WPN) matters for some uses.",
      },
      {
        q: "How can I tell if SMP is adulterated?",
        a: "Look for protein below 34% of solids-not-fat, high ash, poor solubility, off smells or a COA without lot details. Only a laboratory test confirms it, so send a sample to an accredited lab when a lot looks wrong.",
      },
      DOCS_FAQ,
    ],
    related: ["how-to-read-a-coa", "coa-vs-tds-vs-msds", "smp-low-heat-medium-heat-high-heat", "storing-food-powders-and-shelf-life"],
    sources: [FSSAI_MILK_POWDER],
  },
  {
    slug: "smp-in-ice-cream",
    name: "SMP in ice cream",
    topic: TOPIC,
    h1: "Skimmed milk powder in ice cream: what it does and which grade to use",
    lead: "Why ice cream makers use SMP, what milk solids-not-fat do in the mix, and how to choose and handle the powder.",
    title: "Skimmed Milk Powder in Ice Cream | Uses and Grade Guide",
    description:
      "How skimmed milk powder works in ice cream and frozen desserts: body, creaminess, melt resistance, choosing a heat grade, avoiding sandiness and mixing tips.",
    keywords:
      "skimmed milk powder in ice cream, SMP for ice cream, milk solids not fat in ice cream, MSNF ice cream, ice cream ingredients, frozen dessert milk powder, SMP supplier for ice cream",
    answer:
      "In ice cream, skimmed milk powder supplies milk solids-not-fat: proteins that help whip in air and hold it, and lactose and minerals that add body. The result is a creamier, firmer ice cream that melts more slowly. Low- or medium-heat SMP is usually chosen, and the amount is balanced against lactose to avoid a sandy texture.",
    table: {
      caption: "What SMP does in ice cream",
      head: ["Function", "How SMP helps"],
      rows: [
        ["Body and chew", "Milk proteins and lactose add solids and viscosity to the mix"],
        ["Air and overrun", "Milk proteins help trap air during freezing and keep it"],
        ["Creaminess", "Smoother mouthfeel without adding fat"],
        ["Melt resistance", "Higher solids slow melting"],
        ["Flavour", "Clean milky taste behind added flavours"],
        ["Cost control", "Milk solids without the cost of cream"],
      ],
    },
    sections: [
      {
        title: "Choosing the grade",
        paras: [
          "Low- or medium-heat SMP dissolves well in the mix and does not bring a strong cooked flavour. Frozen dessert makers who use vegetable fat use SMP in the same way, and must label the product as a frozen dessert under FSSAI rules.",
        ],
      },
      {
        title: "Avoiding sandiness",
        paras: [
          "Lactose is not very soluble when cold. If the mix carries too much milk solids-not-fat, lactose can crystallise in storage and give a gritty, sandy texture. The usual remedies are balancing milk solids against other solids, using stabilisers and keeping the cold chain steady. Your process technologist or our suggested grades and stabilisers help get the balance right.",
        ],
      },
      {
        title: "Mixing it into the batch",
        paras: [
          "Disperse SMP with the sugar and dry stabilisers into the warm liquid phase before pasteurisation, so it fully hydrates. Age the mix as usual before freezing. Our ice cream stabilisers guide covers the other dry ingredients.",
        ],
      },
    ],
    grades: [
      ["dairy-ingredients", /Skimmed Milk/],
      ["emulsifiers", /Ice Cream|GMS|DMG/],
      ["gums", /Guar|Locust|CMC/],
    ],
    faqs: [
      {
        q: "Why is milk powder added to ice cream?",
        a: "To raise milk solids-not-fat, which gives body, holds air, improves creaminess and slows melting, without adding fat.",
      },
      {
        q: "Which skimmed milk powder is best for ice cream?",
        a: "Low- or medium-heat SMP is usually chosen for good solubility and a clean flavour. Tell us your mix and we suggest a grade.",
      },
      {
        q: "Why is my ice cream sandy?",
        a: "Usually lactose crystals: too much milk solids-not-fat for the mix, or temperature swings in storage. Rebalance the solids and keep the cold chain steady.",
      },
      DOCS_FAQ,
    ],
    related: ["ice-cream-stabilisers-and-emulsifiers", "smp-low-heat-medium-heat-high-heat", "skimmed-milk-powder-uses", "smp-vs-wmp-vs-dairy-whitener"],
  },
  {
    slug: "smp-in-bakery",
    name: "SMP in bakery",
    topic: TOPIC,
    h1: "Skimmed milk powder in bakery: bread, buns, biscuits and cakes",
    lead: "What SMP does in baked goods, why bakers choose high-heat powder, and how to add it to dough and batter.",
    title: "Skimmed Milk Powder in Bakery | Bread, Biscuits and Cakes",
    description:
      "How skimmed milk powder works in bakery: crust colour, soft crumb, water absorption and flavour in bread, buns, biscuits and cakes, and why high-heat SMP is used.",
    keywords:
      "skimmed milk powder in bakery, SMP for bread, milk powder in biscuits, high heat SMP bakery, milk powder in cake, bakery milk solids, SMP supplier for bakery",
    answer:
      "In bakery, skimmed milk powder adds milk protein and lactose. The lactose browns the crust, the proteins hold water for a softer crumb and longer freshness, and both add a milky flavour. Bakers choose high-heat SMP because its whey proteins are already denatured and do not weaken bread dough. It is added dry with the flour.",
    table: {
      caption: "What SMP does in baked goods",
      head: ["Product", "What SMP adds"],
      rows: [
        ["Bread and pav", "Crust colour, softer crumb, more water absorption, keeps soft longer"],
        ["Buns and sweet breads", "Richer colour and milky flavour"],
        ["Biscuits and cookies", "Browning, crisp bite and milky flavour"],
        ["Cakes and muffins", "Structure, moist crumb and golden colour"],
        ["Rusk and toast", "Even browning and flavour"],
        ["Bakery premixes", "Dry milk solids that store well in the mix"],
      ],
    },
    sections: [
      {
        title: "Why high heat",
        paras: [
          "Undenatured whey proteins in low-heat milk powder can weaken gluten, giving slack dough and smaller loaves. High-heat SMP has those proteins already denatured, so dough stays strong and absorbs more water. Our low, medium and high heat guide explains the classes.",
        ],
      },
      {
        title: "Adding it to dough and batter",
        paras: [
          "Blend SMP with the flour and other dry ingredients so it disperses evenly, then raise the water to allow for the extra absorption. Because lactose browns readily, watch bake colour when you first add milk powder and adjust time or temperature if needed. Run trials before changing a production recipe.",
        ],
      },
      {
        title: "SMP alongside other bakery ingredients",
        paras: [
          "Milk powder works together with improvers, emulsifiers and cake gels. Our bakery raw materials list and cake gel guide cover those, and we supply them from the same enquiry.",
        ],
      },
    ],
    grades: SMP,
    faqs: [
      {
        q: "Why do bakers add milk powder to bread?",
        a: "For crust colour, a softer crumb that stays fresh longer, more water absorption and a milky flavour.",
      },
      {
        q: "Which SMP is best for bakery?",
        a: "High-heat SMP, because its denatured whey proteins do not weaken the dough. Tell us your product and we confirm the grade.",
      },
      DOCS_FAQ,
    ],
    related: ["bakery-raw-materials-list", "smp-low-heat-medium-heat-high-heat", "cake-gel-emulsifier-guide", "skimmed-milk-powder-uses"],
  },
  {
    slug: "smp-in-dahi-paneer",
    name: "SMP in dahi and paneer",
    topic: TOPIC,
    h1: "Skimmed milk powder in dahi, yoghurt and paneer",
    lead: "How dairies use SMP to raise milk solids in dahi and to rebuild milk for paneer, and which grade suits.",
    title: "Skimmed Milk Powder in Dahi, Yoghurt and Paneer | SMP Guide",
    description:
      "How dairies use skimmed milk powder in dahi, yoghurt and paneer: raising milk solids for a firmer set, recombined milk for paneer, grade choice and mixing tips.",
    keywords:
      "skimmed milk powder for dahi, SMP in curd, SMP in yoghurt, milk powder for paneer, recombined milk paneer, low heat SMP dahi, SMP for dairy plant",
    answer:
      "Dairies add skimmed milk powder to milk for dahi and yoghurt to raise milk solids, which gives a thicker, firmer set with less whey on top. For paneer, SMP is reconstituted, often with fat added, to rebuild milk when fresh supply is short. Low-heat SMP is preferred for both, for a clean flavour and a set close to fresh milk.",
    table: {
      caption: "SMP in dahi, yoghurt and paneer",
      head: ["Product", "How SMP is used", "What it improves"],
      rows: [
        ["Dahi and curd", "Added to milk to raise solids", "Firmer set, thicker body, less whey separation"],
        ["Set and stirred yoghurt", "Added to standardise solids batch to batch", "Consistent texture and viscosity"],
        ["Lassi and chaas", "Part of the milk solids", "Body and mouthfeel"],
        ["Paneer", "Reconstituted, often with added fat, or blended with fresh milk", "Supply through the lean season"],
      ],
    },
    sections: [
      {
        title: "Dahi and yoghurt",
        paras: [
          "Milk solids drive the set. Fortifying milk with SMP gives the culture more protein to build the gel, so dahi is thicker and holds less free whey. Dissolve the powder fully and let it hydrate before heat treatment, then cool and inoculate as usual. Low-heat SMP gives the cleanest flavour.",
        ],
      },
      {
        title: "Paneer",
        paras: [
          "Paneer from reconstituted skimmed milk alone is leaner and firmer than paneer from whole milk, so many makers add fat (butter oil or cream) to recombine milk, or blend SMP into fresh milk. Yield and texture depend on the solids, the fat and the coagulation, so run trials before switching production. Any product made with vegetable fat must not be sold as paneer under FSSAI rules.",
        ],
      },
      {
        title: "Getting the solids right",
        paras: [
          "Our reconstitution guide shows how to work out powder and water for a target solids level, with the formula, so you can set your own standard and repeat it batch after batch.",
        ],
      },
    ],
    grades: [
      ["dairy-ingredients", /Skimmed Milk|Culture|Milk Fat|Butter/],
    ],
    faqs: [
      {
        q: "Can I make dahi with skimmed milk powder?",
        a: "Yes. Reconstituted SMP sets as dahi, and adding SMP to fresh milk gives a thicker, firmer set. Low-heat SMP gives the best flavour.",
      },
      {
        q: "Can paneer be made from milk powder?",
        a: "Yes, from reconstituted milk, usually with fat added or blended with fresh milk. Texture and yield differ from fresh whole milk paneer, so trial first.",
      },
      DOCS_FAQ,
    ],
    related: ["how-to-reconstitute-skimmed-milk-powder", "smp-low-heat-medium-heat-high-heat", "skimmed-milk-powder-uses", "smp-vs-wmp-vs-dairy-whitener"],
  },
];

/** DGCIS chapter 4, cited by the HSN guide links on the SMP product page. */
export const SMP_HSN_SOURCE = DGCIS_CH4;
