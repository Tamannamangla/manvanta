/**
 * City pages, West and Central India (batch 1). Written per city from the official sources listed;
 * no company names and no claims about existing customers. Relative imports only.
 */
import type { CityInput, Source } from "./locationTypes";
import { MOFPI_MFP } from "./locationCitiesNorth";

const GIDC: Source = { label: "GIDC: industrial estates and allotment", url: "https://gidc.gujarat.gov.in/Pages/Contents/Allotment%20of%20properties" };
const MIDC: Source = { label: "MIDC: industrial areas", url: "https://eodb.midcindia.org/TypeofTrees.aspx" };

export const WEST_CITIES: CityInput[] = [
  {
    slug: "mumbai",
    name: "Mumbai",
    state: "Maharashtra",
    stateSlug: "maharashtra",
    region: "West India",
    batch: 1,
    about:
      "Mumbai is India's largest consumer market and its biggest port city, and the metropolitan region around it holds one of the country's densest clusters of food manufacturing. Bakeries, chocolate and confectionery plants, beverage bottlers, grain mills and seafood processors are all part of the picture. Many national food brands run plants or co-packers in the region, while thousands of small units serve the city's bakeries, restaurants and street-food trade.",
    local: [
      "Manufacturing has moved out of the island city into MIDC estates across the region: the Trans-Thane Creek (TTC) belt in Navi Mumbai, Taloja, Thane, the Kalyan–Bhiwandi warehousing zone and Tarapur further north. The Thane district industrial profile names bakery products, chocolate and confectionery, grain milling and fish processing among local food industries. Because so much raw material arrives through the port, buyers here compare imported and Indian grades closely.",
      "Chocolate and confectionery plants typically buy cocoa powder and cocoa butter, emulsifiers such as soya lecithin and PGPR, milk powders and polyols for sugar-free lines. Bakeries need yeast, improvers, cake gels, margarines and shortenings. Beverage bottlers buy sweeteners including sucralose and stevia, food acids and preservatives. Seafood processors buy food-grade phosphates such as STPP, and ready-meal kitchens look for modified starches, gums and savoury flavours.",
    ],
    areas: ["TTC MIDC (Navi Mumbai)", "Taloja MIDC", "Thane", "Kalyan–Bhiwandi", "Tarapur MIDC", "Vasai–Virar"],
    focus: ["chocolate", "confectionery", "bakery", "beverages", "meat-poultry"],
    families: ["cocoa-powder", "dairy-ingredients", "emulsifiers", "sweeteners", "polyols", "acids-preservatives"],
    near: ["pune", "nashik", "surat"],
    keywords: ["chemical supplier Mumbai", "food ingredients supplier Navi Mumbai", "food ingredients supplier Thane"],
    faqs: [
      {
        q: "Do you supply cocoa butter and cocoa powder in Mumbai?",
        a: "Yes. We supply natural cocoa butter and natural and alkalised cocoa powders to chocolate, bakery and beverage makers in the Mumbai region from Delhi. The quotation confirms grade, origin and documents.",
      },
      {
        q: "Do you supply Navi Mumbai, Taloja and Bhiwandi?",
        a: "Yes. We supply manufacturers across the Mumbai Metropolitan Region, including the TTC belt, Taloja, Thane, Bhiwandi and Tarapur.",
      },
    ],
    sources: [MIDC, { label: "DC-MSME: District Industrial Profile, Thane", url: "https://dcmsme.gov.in/dips/2016-17/DIPS%20Thane%202016.pdf" }],
  },
  {
    slug: "pune",
    name: "Pune",
    state: "Maharashtra",
    stateSlug: "maharashtra",
    region: "West India",
    batch: 1,
    about:
      "Pune is known for its automotive plants, but the district is also one of Maharashtra's strongest food regions. Its farms supply milk, sugarcane, grapes and vegetables, and its industrial belts have attracted dairy, beverage, snack, bakery and ready-to-eat manufacturers. A large student and IT population also makes Pune a fast-growing market for protein foods, plant-based products and cafe bakery.",
    local: [
      "The district industrial profile lists MIDC estates at Pimpri-Chinchwad, Chakan in four phases, Talegaon, Ranjangaon, Jejuri, Baramati and Kurkumbh, and it notes the district's potential in dairy. Food plants are spread across these belts, from large dairies towards Baramati to beverage and snack plants near Chakan and Ranjangaon. Satara district, to the south, has a Mega Food Park under the Ministry of Food Processing Industries scheme.",
      "Dairies typically buy cultures, stabilisers, milk powders and flavours for dahi, shrikhand, lassi and flavoured milk. Beverage plants need sweeteners, acids and gums such as gellan for suspended drinks. Snack makers want seasonings, MSG and I+G, and antioxidants. Protein and plant-based start-ups order whey and milk proteins, pea and soy isolates, and textured soy protein, often first in trial quantities.",
    ],
    areas: ["Pimpri-Chinchwad", "Chakan (Phases 1 to 4)", "Talegaon", "Ranjangaon", "Jejuri", "Baramati", "Kurkumbh"],
    focus: ["dairy", "beverages", "snacks-namkeen", "plant-based"],
    families: ["dairy-ingredients", "plant-proteins", "emulsifiers", "gums", "flavours"],
    near: ["mumbai", "nashik", "nagpur", "hyderabad"],
    keywords: ["chemical supplier Pune", "food ingredients supplier Chakan"],
    faqs: [
      {
        q: "Do you supply cultures for shrikhand and dahi in Pune?",
        a: "Yes. We supply curd and yogurt cultures, stabilisers and milk powders to dairies in Pune district. Cultures need cold handling, so packing and dispatch are confirmed with the quotation.",
      },
      {
        q: "Can start-ups in Pune order plant proteins in small quantities?",
        a: "Yes. Best pricing applies to purchase orders of 100 kg or more, but smaller quantities of pea, soy or rice protein can be arranged on request for trials.",
      },
    ],
    sources: [{ label: "DC-MSME: Industrial Profile, Pune", url: "https://dcmsme.gov.in/dips/IPS%20Pune%20New.pdf" }, MOFPI_MFP],
  },
  {
    slug: "nashik",
    name: "Nashik",
    state: "Maharashtra",
    stateSlug: "maharashtra",
    region: "West India",
    batch: 1,
    about:
      "Nashik is the centre of India's grape and wine country and one of its biggest onion markets, and its food industry grows out of that farm base. Fruit processing, wineries, juice and pulp units, and onion dehydration sit alongside dairies and bakeries. The district's economy page also lists engineering and pharma, so food plants share estates with very different industries.",
    local: [
      "The main MIDC estates are Satpur and Ambad within the city, with Sinnar, Igatpuri, Dindori and Vinchur in the wider district. Dindori and Vinchur are close to the vineyards and have drawn wine and fruit-processing units. Seasonal fruit means many plants run hard for a few months and then switch lines, so they plan raw-material purchases around the harvest.",
      "Fruit and beverage processors typically buy food acids such as citric, malic and ascorbic acid, preservatives such as potassium sorbate, sodium benzoate and sodium metabisulphite, sugars and syrups, and pectin for jams. Wineries may need food-grade acids and sulphites. Dehydration units drying onions and vegetables look for anti-caking agents and processing aids. Dairies and bakeries in the city buy cultures, milk powders, yeast and emulsifiers.",
    ],
    areas: ["MIDC Satpur", "MIDC Ambad", "Sinnar", "Igatpuri", "Dindori", "Vinchur"],
    focus: ["fruit-processing", "beverages", "food-processing", "dairy"],
    families: ["acids-preservatives", "sweeteners", "gums", "flavours", "food-additives"],
    near: ["mumbai", "pune", "nagpur", "surat"],
    keywords: ["chemical supplier Nashik", "citric acid supplier Nashik", "fruit processing ingredients Nashik"],
    faqs: [
      {
        q: "Which ingredients do fruit and beverage processors in Nashik buy from you?",
        a: "Mostly food acids (citric, malic, ascorbic), preservatives such as potassium sorbate, sodium benzoate and sodium metabisulphite, sugars and syrups, and pectin or other gums for body. The quotation names each grade and its INS number.",
      },
      {
        q: "Do you supply pectin for jams in Nashik?",
        a: "Yes. We supply high-methoxyl pectins for jams and jellies and low-methoxyl grades for reduced-sugar products. The grade page lists the type, and the COA comes with the quotation.",
      },
    ],
    sources: [{ label: "District Nashik: economy", url: "https://nashik.gov.in/en/about-district/economy/" }, MIDC],
  },
  {
    slug: "nagpur",
    name: "Nagpur",
    state: "Maharashtra",
    stateSlug: "maharashtra",
    region: "West India",
    batch: 1,
    about:
      "Nagpur sits close to the geographic centre of India and is the main city of Vidarbha. It is famous for its oranges, and the region also grows soybean, cotton and pulses. Its central position has made it a distribution hub for central India, and food manufacturers here sell into Madhya Pradesh, Chhattisgarh and Telangana as well as Maharashtra.",
    local: [
      "The main industrial areas are MIDC Butibori, south of the city on the Wardha road, and MIDC Hingna to the west, with smaller units at Kalmeshwar and Wadi. Food plants include orange and fruit processors, pulse and flour mills, soybean processors, bakeries and snack makers. Distribution warehouses around Wadi also hold packaged foods for the wider region.",
      "Orange and fruit processors typically buy citric acid, preservatives, pectin, sugars and stabilisers for juices, squashes and candy. Snack and namkeen makers need seasonings, MSG, antioxidants and anti-caking agents. Soy and pulse processors may look for food-grade phosphates and processing aids, while bakeries buy yeast, emulsifiers, leavening agents and bread preservatives. Confectioners in the city use liquid glucose, sugars and flavours.",
    ],
    areas: ["MIDC Butibori", "MIDC Hingna", "Kalmeshwar", "Wadi", "Kamptee"],
    focus: ["fruit-processing", "snacks-namkeen", "bakery", "confectionery"],
    families: ["acids-preservatives", "starch", "flavours", "sweeteners", "bakery-ingredients"],
    near: ["bhopal", "hyderabad", "nashik", "pune"],
    keywords: ["chemical supplier Nagpur", "food ingredients supplier Vidarbha", "namkeen ingredients supplier Nagpur", "food grade chemicals Nagpur", "food grade chemicals supplier near Nagpur"],
    faqs: [
      {
        q: "Where can I buy food-grade chemicals near Nagpur?",
        a: "We supply food-grade chemicals to manufacturers in Nagpur, Butibori and Hingna from Delhi: food acids such as citric and lactic acid, preservatives such as sodium benzoate, potassium sorbate and calcium propionate, phosphates, starches and sweeteners. Each grade is food grade, with a COA.",
      },
      {
        q: "Do you supply ingredients for orange juice and squash in Nagpur?",
        a: "Yes: citric acid, sodium benzoate and potassium sorbate, sugars and syrups, and pectin or gums for body and cloud stability. Use preservatives within FSSAI limits for the product.",
      },
    ],
    sources: [{ label: "MIDC: Butibori and Hingna industrial areas", url: "https://eodb.midcindia.org/TypeofTrees.aspx" }],
  },
  {
    slug: "ahmedabad",
    name: "Ahmedabad",
    state: "Gujarat",
    stateSlug: "gujarat",
    region: "West India",
    batch: 1,
    about:
      "Ahmedabad is Gujarat's commercial capital and one of India's biggest markets for snacks, farsan, sweets and dairy products. The city's food habits, with namkeen at breakfast and sweets at every festival, support a large manufacturing base that ranges from home-grown farsan brands to large dairy and ice-cream plants. Pharma and chemicals are also strong in the city, so many suppliers serve both trades.",
    local: [
      "GIDC runs the main estates: Naroda, Odhav and Vatwa on the eastern side of the city and Sanand II to the west, with Changodar and Bavla along the highway. Food plants in these estates include namkeen and farsan fryers, papad and khakhra makers, spice packers, bakeries, ice-cream units and dairies. Mehsana district to the north has a Mega Food Park under the Ministry of Food Processing Industries scheme.",
      "Farsan and namkeen makers typically buy seasonings, MSG and I+G, antioxidants for frying oil and anti-caking agents. Ice-cream and dairy plants need stabiliser and emulsifier systems, milk powders and flavours. Bakeries buy milk powders, sugars, liquid glucose, starches, yeast and baking powder, cake gels and preservatives. Pharma units in the same estates look for pharmacopoeia-grade sugars, polyols and calcium salts.",
    ],
    areas: ["Naroda GIDC", "Odhav GIDC", "Vatwa GIDC", "Sanand II GIDC", "Changodar", "Bavla"],
    focus: ["snacks-namkeen", "ice-cream", "dairy", "bakery", "pharma"],
    families: ["starch", "gums", "flavours", "acids-preservatives", "sweeteners", "food-additives"],
    near: ["vadodara", "rajkot", "surat", "jaipur"],
    keywords: ["food ingredients supplier Gujarat", "chemical supplier Ahmedabad", "bakery raw material dealers in Ahmedabad", "bakery raw material supplier Ahmedabad"],
    faqs: [
      {
        q: "Do you supply bakery raw materials in Ahmedabad?",
        a: "Yes. We supply bakeries and biscuit units in Ahmedabad, Changodar and Sanand with bakery raw materials: milk powders, sugars and liquid glucose, starches, yeast and baking powder, emulsifiers and cake gels, flavours and bread preservatives, all from Delhi.",
      },
      {
        q: "Do you supply ice-cream stabilisers in Ahmedabad?",
        a: "Yes. Ice-cream stabiliser and emulsifier systems, milk powders and flavours are in our catalogue. Tell us your mix and overrun target and we suggest grades to trial.",
      },
    ],
    sources: [GIDC, MOFPI_MFP],
  },
  {
    slug: "surat",
    name: "Surat",
    state: "Gujarat",
    stateSlug: "gujarat",
    region: "West India",
    batch: 1,
    about:
      "Surat is famous for diamonds and textiles, but south Gujarat is also rich farming country, and the city's food industry draws on it. Dairy, cumin, fennel, isabgol, mango and chiku come from the surrounding districts, and biscuits and sugar are among the area's food industries. Surat's own love of farsan, sweets and street food also keeps local snack and confectionery makers busy.",
    local: [
      "GIDC estates at Sachin, Pandesara and Ichhapor, with the Hazira industrial belt on the coast, are the main manufacturing areas, and further units sit along the Palsana and Kim roads. Food plants include biscuit and confectionery units, spice and seed processors, fruit-pulp makers working with mango and chiku, dairies and namkeen fryers. Sugar mills in the district supply both sugar and molasses-based products.",
      "Biscuit and confectionery makers typically buy leavening agents, emulsifiers, liquid glucose, cocoa and flavours. Spice and seed processors packing cumin and fennel need anti-caking agents and sometimes seasoning blends. Fruit-pulp and juice units buy citric acid, ascorbic acid, preservatives and pectin. Dairies look for cultures, stabilisers and milk powders, and farsan makers buy seasonings and antioxidants.",
    ],
    areas: ["Sachin GIDC", "Pandesara GIDC", "Ichhapor GIDC", "Hazira", "Palsana", "Kim"],
    focus: ["bakery", "confectionery", "fruit-processing", "snacks-namkeen"],
    families: ["flavours", "sweeteners", "starch", "emulsifiers", "acids-preservatives"],
    near: ["vadodara", "ankleshwar-bharuch", "mumbai", "ahmedabad"],
    keywords: ["chemical supplier Surat", "food ingredients supplier South Gujarat"],
    faqs: [
      {
        q: "Do you supply mango pulp processors in Surat?",
        a: "Yes. We supply citric and ascorbic acid, potassium sorbate and sodium benzoate, sugars and pectin to fruit processors in Surat district. Use preservatives within FSSAI limits for the product.",
      },
      {
        q: "Do you supply Sachin and Pandesara GIDC?",
        a: "Yes. We supply manufacturers in Sachin, Pandesara, Ichhapor and the Hazira belt from Delhi.",
      },
    ],
    sources: [GIDC],
  },
  {
    slug: "vadodara",
    name: "Vadodara",
    state: "Gujarat",
    stateSlug: "gujarat",
    region: "West India",
    batch: 1,
    about:
      "Vadodara combines a strong dairy tradition with one of Gujarat's largest pharma and chemical bases. The surrounding Anand and Kheda districts are the heartland of India's dairy cooperatives, and the city's estates hold formulation and API plants as well as food processors. That mix means buyers here are used to pharmacopoeia grades, detailed certificates and audits.",
    local: [
      "GIDC runs estates at Makarpura in the city, Nandesari to the north, Vaghodia to the east and Por-Ramangamdi to the south, with Savli and Manjusar growing quickly and Halol further out on the Godhra road. Food units include dairies, ice-cream plants, bakeries and snack makers; pharma units range from small formulators to large exporters, though our own supply is for use in India only.",
      "Pharma and nutraceutical plants typically buy pharmacopoeia-grade sugars, dextrose, sorbitol, maltodextrin and calcium salts for syrups, tablets and powders. Dairies and ice-cream units need stabilisers, milk powders and flavours. Bakeries and snack units buy emulsifiers, leavening agents and seasonings. Food plants in the estates also use food acids and preservatives for sauces, drinks and pickles.",
    ],
    areas: ["Makarpura GIDC", "Nandesari GIDC", "Vaghodia GIDC", "Por-Ramangamdi GIDC", "Savli", "Manjusar", "Halol"],
    focus: ["pharma", "dairy", "ice-cream", "food-processing"],
    families: ["sweeteners", "polyols", "food-additives", "acids-preservatives", "dairy-ingredients"],
    near: ["ahmedabad", "ankleshwar-bharuch", "surat", "indore"],
    keywords: ["chemical supplier Vadodara", "chemical supplier Baroda", "pharma excipient supplier Vadodara", "chemical trader Vadodara", "dextrose supplier in Vadodara", "dextrose monohydrate supplier Vadodara"],
    faqs: [
      {
        q: "Do you supply dextrose in Vadodara?",
        a: "Yes. We supply glucose powder (dextrose) to food, dairy and pharma units in Vadodara and its GIDC estates. Tell us the form (monohydrate or anhydrous) and grade you need, and we confirm what we can supply, with the COA and TDS, in the quotation.",
      },
      {
        q: "Do you supply IP/BP grades to pharma units in Vadodara?",
        a: "Yes. Formulation units in Makarpura, Nandesari and Vaghodia can order the pharmacopoeia grades our catalogue lists, such as IP/BP/USP sucrose, IP sorbitol and USP sucralose, with the lot's certificate of analysis sent alongside the quotation.",
      },
    ],
    sources: [GIDC],
  },
  {
    slug: "ankleshwar-bharuch",
    name: "Ankleshwar & Bharuch",
    state: "Gujarat",
    stateSlug: "gujarat",
    region: "West India",
    batch: 1,
    h1: "Food-grade chemical supplier in Ankleshwar and Bharuch",
    title: "Food-Grade Chemical Supplier in Ankleshwar & Bharuch | Manvanta",
    about:
      "Ankleshwar, Panoli and the wider Bharuch district form one of India's best-known chemical and pharma corridors, with Dahej and Jhagadia adding large industrial estates nearby. Our role here is narrow and clear: we are a trader of food-grade and pharmacopoeia-grade materials, such as sugars, polyols, phosphates, food acids and preservatives, not of bulk industrial or speciality process chemicals.",
    local: [
      "GIDC's Ankleshwar estate is one of the largest chemical estates in the country, and Panoli sits just to its south on the national highway, with Bharuch town across the Narmada. Most units here make dyes, intermediates, agrochemicals and pharmaceuticals, but a share of them produce excipients, nutraceuticals and food-contact materials, and food plants have also come up along the highway. These are the buyers we serve.",
      "Formulation and nutraceutical units typically buy pharmacopoeia-grade sucrose, sorbitol, glycerine and maltodextrin, and calcium salts such as calcium carbonate and dicalcium phosphate. Food and beverage plants in the district need food acids, preservatives, sweeteners and gums. Where a plant needs a solvent or an industrial-grade chemical, we say so plainly and suggest a specialist distributor instead.",
    ],
    areas: ["Ankleshwar GIDC", "Panoli GIDC", "Jhagadia", "Dahej", "Bharuch"],
    focus: ["pharma", "food-processing", "beverages"],
    families: ["polyols", "sweeteners", "food-additives", "acids-preservatives", "starch"],
    near: ["vadodara", "surat", "ahmedabad"],
    keywords: ["chemical supplier Ankleshwar", "chemical supplier Bharuch", "chemical trader Ankleshwar", "food grade chemicals Dahej"],
    faqs: [
      {
        q: "Do you supply industrial process chemicals in Ankleshwar?",
        a: "No. We trade food-grade and pharmacopoeia-grade materials listed in our catalogue, such as polyols, sugars, phosphates, food acids and preservatives. For solvents or bulk industrial chemicals, a specialist industrial distributor is a better fit.",
      },
      {
        q: "Do you supply excipient-grade sorbitol and glycerine in Bharuch?",
        a: "Yes. Sorbitol (IP) and glycerine are in our catalogue. The quotation names the grade and comes with the lot's COA.",
      },
    ],
    sources: [GIDC],
  },
  {
    slug: "rajkot",
    name: "Rajkot",
    state: "Gujarat",
    stateSlug: "gujarat",
    region: "West India",
    batch: 1,
    about:
      "Rajkot is the commercial centre of Saurashtra, and its food industry is built on the region's groundnut, cotton seed and spices. Groundnut is the district's One District One Product, and the area's namkeen, khakhra and farsan makers sell across Gujarat and beyond. The district industrial profile also lists mawa, papad and spices among Rajkot's food trades, many of them run by family businesses that have grown into regional brands.",
    local: [
      "Manufacturing sits in GIDC Aji, in the Lodhika estate at Metoda, and in the Shapar-Veraval belt on the Gondal road. The profile names namkeen, khakhra and farsan clusters in Rajkot city, Gondal, Dhoraji and Shapar, alongside oil mills crushing groundnut and cotton seed. Engineering units share the same estates, so food plants are often compact and buy mixed loads.",
      "Namkeen and farsan makers typically buy seasonings, MSG and I+G, antioxidants such as TBHQ for frying oil, and anti-caking agents. Khakhra and papad units need leavening salts, starches and seasonings. Groundnut oil mills and packers buy antioxidants, and peanut-snack makers look for coatings, starches and flavours. Mawa and sweet makers use milk powders, sugars and flavours, while spice packers buy anti-caking agents.",
    ],
    areas: ["Aji GIDC", "Lodhika GIDC (Metoda)", "Shapar-Veraval", "Gondal", "Dhoraji"],
    focus: ["snacks-namkeen", "edible-oil-refining", "indian-sweets", "food-processing"],
    families: ["flavours", "starch", "food-additives", "acids-preservatives", "dairy-ingredients"],
    near: ["ahmedabad", "vadodara", "surat"],
    keywords: ["chemical supplier Rajkot", "namkeen ingredients supplier Rajkot", "food ingredients supplier Saurashtra"],
    faqs: [
      {
        q: "Which ingredients do namkeen and farsan makers in Rajkot buy?",
        a: "Usually seasoning blends, MSG and I+G, antioxidants for the frying oil, anti-caking agents, starches for coatings and flavours. Share the product and process for matching grades.",
      },
      {
        q: "Do you supply antioxidants for groundnut oil packers in Rajkot?",
        a: "Yes. Groundnut and cotton-seed oil packers in Saurashtra can order food-grade TBHQ or BHA from us. Keep the dose within FSSAI limits for edible oils; the certificate of analysis comes with the quotation.",
      },
    ],
    sources: [{ label: "DC-MSME: District Industrial Profile, Rajkot", url: "https://www.dcmsme.gov.in/dips/DIPS%2C%20RAJKOT-guj.pdf" }, GIDC],
  },
  {
    slug: "indore",
    name: "Indore",
    state: "Madhya Pradesh",
    stateSlug: "madhya-pradesh",
    region: "Central India",
    batch: 1,
    about:
      "Indore is the business capital of Madhya Pradesh and the heart of the Malwa plateau, one of India's main soybean and wheat regions. The city is famous for its namkeen and street food, and that taste supports a large snack industry, from small fryers to regional brands. Pharma and FMCG plants in nearby Pithampur and Dewas add to demand for food-grade and pharmacopoeia-grade materials.",
    local: [
      "The district industrial profile lists industrial areas along Sanwer Road and at Pologround in the city, with Pithampur, a large industrial town in Dhar district, and Dewas close by. Dewas and Khargone districts each have a Mega Food Park under the Ministry of Food Processing Industries scheme. Soybean processing plants in the region produce oil, meal and soy flours, and flour mills serve the wheat crop.",
      "Namkeen makers typically buy seasonings, MSG and I+G, antioxidants, anti-caking agents and starches. Soybean processors and plant-protein brands look for soy flours, textured soy protein and isolates. Biscuit and bakery units need leavening agents, emulsifiers and flavours. Pharma and nutraceutical plants in Pithampur and Dewas buy pharmacopoeia-grade sugars, sorbitol, maltodextrin and calcium salts.",
    ],
    areas: ["Sanwer Road", "Pologround", "Pithampur", "Dewas", "Palda", "Rau"],
    focus: ["snacks-namkeen", "plant-based", "pharma", "bakery"],
    families: ["flavours", "starch", "acids-preservatives", "plant-proteins", "sweeteners"],
    near: ["bhopal", "ahmedabad", "jaipur", "vadodara"],
    keywords: ["namkeen ingredients supplier Indore", "food ingredients supplier Madhya Pradesh", "chemical supplier Indore"],
    faqs: [
      {
        q: "Do you supply namkeen ingredients in Indore?",
        a: "Yes. We supply seasoning blends, MSG and I+G, antioxidants, anti-caking agents and starches to snack makers in Indore from Delhi.",
      },
      {
        q: "Do you supply pharma units in Pithampur?",
        a: "Yes, with pharmacopoeia grades where the catalogue lists them, such as sucrose (IP/BP/USP), sorbitol (IP) and sucralose (USP). The lot's COA is shared with the quotation.",
      },
    ],
    sources: [{ label: "DC-MSME: District Industrial Profile, Indore", url: "https://dcmsme.gov.in/dips/frorma%20-%20dips%20-%20Indore.pdf" }, MOFPI_MFP],
  },
  {
    slug: "bhopal",
    name: "Bhopal",
    state: "Madhya Pradesh",
    stateSlug: "madhya-pradesh",
    region: "Central India",
    batch: 1,
    about:
      "Bhopal is the capital of Madhya Pradesh and the administrative centre of a largely farming state that grows wheat, soybean, pulses and gram. Its own industry began with large public-sector engineering, but the region now has a broad food base: flour and dal mills, dairies, bakeries, beverage plants and a growing number of packaged-food makers serving central India.",
    local: [
      "Govindpura, with more than a thousand plots, is the city's main industrial area. The state's land bank lists Mandideep in neighbouring Raisen district as a food-processing area, and a number of the region's larger food, beverage and pharma plants are there. Bagroda and Acharpura add newer estates on the city's edges.",
      "Flour and dal mills typically buy fortification premixes and anti-caking agents. Dairies need cultures, stabilisers and milk powders for dahi, lassi and flavoured milk. Beverage plants buy sweeteners, food acids and preservatives. Bakeries and biscuit units use yeast, leavening agents, emulsifiers and flavours, and pharma units at Mandideep look for pharmacopoeia-grade sugars and excipients.",
    ],
    areas: ["Govindpura", "Mandideep", "Bagroda", "Acharpura", "Raisen"],
    focus: ["dairy", "beverages", "bakery", "food-processing"],
    families: ["dairy-ingredients", "sweeteners", "starch", "acids-preservatives", "food-additives"],
    near: ["indore", "nagpur", "jaipur", "kanpur"],
    keywords: ["chemical supplier Bhopal", "food ingredients supplier Mandideep"],
    faqs: [
      {
        q: "Do you supply Mandideep?",
        a: "Yes. We supply manufacturers in Mandideep and the rest of Raisen district, as well as Govindpura and Bagroda in Bhopal, from Delhi.",
      },
      {
        q: "Do you supply vitamin premix for fortified flour in Bhopal?",
        a: "Yes. Vitamin premix is in our catalogue. Follow FSSAI's fortification standards for the product; documents come with the quotation.",
      },
    ],
    sources: [{ label: "MP Industrial Development Corporation: land bank", url: "https://invest.mp.gov.in/wp-content/uploads/2024/07/Landbank.pdf" }],
  },
];
