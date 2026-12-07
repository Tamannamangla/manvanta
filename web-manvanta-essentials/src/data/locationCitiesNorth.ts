/**
 * City pages, North India (batch 1). Every paragraph is written for its own city; industrial areas
 * and food parks are named from the official sources listed with each city. No company names, and
 * no claims about who we already supply: the text describes what local plants typically buy.
 * Relative imports only (loaded by vite.config.ts).
 */
import type { CityInput, Source } from "./locationTypes";

export const MOFPI_MFP: Source = {
  label: "Ministry of Food Processing Industries: Mega Food Parks list (as on 30.09.2026)",
  url: "https://mofpi.gov.in/api/documents/file/41%20MFP%20AS%20ON%2030.09.2026.pdf",
};

export const NORTH_CITIES: CityInput[] = [
  {
    slug: "delhi",
    name: "Delhi NCR",
    state: "Delhi",
    region: "North India",
    batch: 1,
    h1: "Food ingredients and chemical supplier in Delhi NCR",
    title: "Food Ingredients & Chemical Supplier in Delhi NCR | Manvanta",
    about:
      "Manvanta Essentials is based in Budhpur, Bijapur, in North-West Delhi, a short drive from the Narela and Bawana industrial estates. Delhi NCR is our home market: a dense mix of bakeries, biscuit lines, namkeen and sweet makers, beverage bottlers, dairies and contract food processors, most of them buying in regular, repeat volumes rather than once a year. Being in the same city means a buyer can talk to us directly about a grade, compare documents before ordering and plan purchases around their own production calendar.",
    local: [
      "Delhi's approved industrial areas are spread across the city. Narela, developed by DSIIDC on about 612 acres, and Bawana sit in the north-west; Okhla Phases I to III in the south; Mayapuri and Naraina in the west; Badli, Wazirpur and Lawrence Road in the north; and Patparganj and Jhilmil across the Yamuna. Food units in these estates are typically small and medium plants: rusk and bread bakeries, namkeen fryers, sweets and mithai kitchens, spice and seasoning packers, and makers of jams, sauces and squashes for the city's wholesale markets.",
      "The wider NCR adds larger plants. Noida and Greater Noida, Gurugram and IMT Manesar, Ghaziabad and Sahibabad, Faridabad and Ballabgarh, and Sonipat with Kundli and Rai all have packaged-food, dairy, beverage and bakery manufacturers. These are the places our former NCR city pages covered, and they are now served from this page. A bakery or biscuit unit here usually needs milk powders, yeast, leavening acids, emulsifiers and cake gels; a beverage plant buys sweeteners, food acids, preservatives and gums; a dairy or ice-cream line looks for milk solids, stabiliser systems and cultures.",
    ],
    areas: [
      "Narela",
      "Bawana",
      "Okhla Phases I to III",
      "Mayapuri",
      "Naraina",
      "Badli",
      "Wazirpur",
      "Lawrence Road",
      "Patparganj",
      "Jhilmil",
      "Noida and Greater Noida",
      "Gurugram and IMT Manesar",
      "Ghaziabad and Sahibabad",
      "Faridabad and Ballabgarh",
      "Sonipat, Kundli and Rai",
    ],
    focus: ["bakery", "snacks-namkeen", "indian-sweets", "beverages", "dairy"],
    families: ["bakery-ingredients", "dairy-ingredients", "flavours", "starch", "sweeteners", "acids-preservatives"],
    near: ["haryana", "uttar-pradesh", "panipat", "karnal", "jaipur"],
    keywords: [
      "food ingredients supplier Delhi NCR",
      "chemical dealers in Delhi",
      "chemical supplier in Delhi",
      "food chemical dealers Delhi",
      "Manvanta Essentials Delhi",
      "bakery raw material Delhi",
      "cocoa powder supplier Delhi",
      "milk powder supplier Delhi",
      "food ingredients supplier Noida",
      "food ingredients supplier Gurgaon",
      "food ingredients supplier Ghaziabad",
      "food ingredients supplier Faridabad",
      "food ingredients supplier Kundli",
    ],
    faqs: [
      {
        q: "Where is Manvanta Essentials located?",
        a: "Our address is Kh. No. 152/1, Ground Floor, Budhpur, Bijapur, Delhi 110036, in North-West Delhi near the Narela and Bawana industrial areas. We supply businesses across Delhi NCR and the rest of India from here.",
      },
      {
        q: "Do you supply Noida, Gurugram, Ghaziabad, Faridabad and Sonipat?",
        a: "Yes. These are part of Delhi NCR and are supplied from our Delhi base, including Greater Noida, IMT Manesar, Sahibabad, Ballabgarh, Kundli and Rai. Send your requirement and delivery address for a quotation.",
      },
    ],
    sources: [
      { label: "Department of Labour, Delhi: approved industrial areas of NCT of Delhi", url: "https://labour.delhi.gov.in/labour/list-approved-industrial-areas-nct-delhi" },
      { label: "DSIIDC: Narela Industrial Area", url: "https://dsiidc.delhi.gov.in/narela-industrial-area" },
    ],
  },
  {
    slug: "ludhiana",
    name: "Ludhiana",
    state: "Punjab",
    stateSlug: "punjab",
    region: "North India",
    batch: 1,
    about:
      "Ludhiana is Punjab's largest industrial city and sits in the middle of the state's wheat and milk belt. Alongside its well-known hosiery and engineering trades, the district has a large base of flour mills, biscuit and rusk bakeries, dairies, sweet shops that make on an industrial scale, and namkeen and snack units supplying markets across North India. Raw materials for these plants often travel the Grand Trunk Road corridor from Delhi, which keeps the supply line simple.",
    local: [
      "Most manufacturing sits around the Focal Point and Industrial Estate areas developed in the city, with further units along the roads towards Sahnewal, Doraha and Dhandari Kalan. On the food side, the district is also home to the Ladhowal Mega Food Park, listed as under implementation in the Ministry of Food Processing Industries Mega Food Park list. Food parks of this kind are planned around primary processing of farm produce, so they tend to bring in more cold storage, milk and fruit handling, and packaged-food lines over time.",
      "What plants here buy follows the local raw materials. Biscuit and rusk lines need leavening agents such as sodium bicarbonate, ammonium bicarbonate and SAPP, emulsifiers such as GMS and SSL, and flavours. Dairies making paneer, dahi, lassi and flavoured milk look for cultures, stabilisers and milk powders to balance seasonal milk supply. Sweet and namkeen makers buy milk and mawa compounds, sugars, colours and antioxidants that help fried snacks keep longer.",
    ],
    areas: ["Focal Point", "Industrial Estate", "Sahnewal", "Doraha", "Dhandari Kalan", "Ladhowal"],
    focus: ["bakery", "dairy", "snacks-namkeen", "indian-sweets"],
    families: ["bakery-ingredients", "dairy-ingredients", "emulsifiers", "gums", "flavours"],
    near: ["amritsar", "chandigarh", "baddi", "karnal"],
    keywords: ["food ingredients supplier Punjab", "bakery raw material Ludhiana", "chemical supplier Ludhiana"],
    faqs: [
      {
        q: "Which ingredients do biscuit and rusk units in Ludhiana usually buy?",
        a: "Typically leavening agents (sodium bicarbonate, ammonium bicarbonate, SAPP), emulsifiers such as GMS and SSL, milk powders, invert syrup or liquid glucose, and flavours. Share your recipe needs and we quote the matching grades with their documents.",
      },
      {
        q: "Can you supply dairy cultures and stabilisers to Ludhiana?",
        a: "Yes. Our catalogue has curd, yogurt and cheese cultures and dairy stabiliser systems, along with SMP and other milk powders. Cultures need cold handling, so we confirm packing and dispatch details with the quotation.",
      },
    ],
    sources: [
      { label: "District Ludhiana: Focal Point", url: "https://ludhiana.nic.in/public-utility/focal-point/" },
      MOFPI_MFP,
    ],
  },
  {
    slug: "amritsar",
    name: "Amritsar",
    state: "Punjab",
    stateSlug: "punjab",
    region: "North India",
    batch: 1,
    about:
      "Amritsar is best known for its food culture, and that shows in its industry. The district's MSME profile lists biscuits, bakery, confectionery, milk products and ice cream among its food units, built on a farm economy of wheat and paddy. Many of these plants are family businesses that have grown from local bakeries and dairies into brands sold across Punjab and neighbouring states, and they buy ingredients in steady monthly volumes.",
    local: [
      "Manufacturing is concentrated in the city's Focal Points, the old Focal Point, its Extension and the newer Focal Point, and in the Industrial Estate at Chheharta on the Attari road. Food units here sit next to textile and engineering workshops, so plots are compact and stock is usually bought to cover a few weeks of production rather than held in large warehouses. That makes reliable re-ordering more important than one-off bulk deals.",
      "For biscuit and confectionery makers, the usual list is leavening agents, emulsifiers, invert syrup and liquid glucose, cocoa powder and flavours. Ice-cream and kulfi producers look for milk powders, stabiliser and emulsifier systems, and flavours that hold up when frozen. Milk-product units making paneer, khoa and lassi buy cultures and sometimes milk powders to even out seasonal milk. Rice and wheat processors may need food-grade starches and anti-caking agents for packed flours.",
    ],
    areas: ["Focal Point (Old)", "Focal Point Extension", "New Focal Point", "Industrial Estate Chheharta"],
    focus: ["bakery", "confectionery", "dairy", "ice-cream"],
    families: ["bakery-ingredients", "dairy-ingredients", "cocoa-powder", "emulsifiers", "flavours"],
    near: ["ludhiana", "chandigarh", "baddi"],
    keywords: ["chemical supplier Amritsar", "bakery raw material Amritsar"],
    faqs: [
      {
        q: "Do you supply ice-cream stabilisers in Amritsar?",
        a: "Yes. We supply ice-cream stabiliser and emulsifier systems, milk powders and flavours to manufacturers in Amritsar from Delhi. Tell us your mix and freezer type and we suggest grades to trial.",
      },
      {
        q: "Can I buy cocoa powder for biscuits in Amritsar?",
        a: "Yes. The catalogue has natural and alkalised cocoa powders in several colours, from light brown to black. Each grade page lists its type, and the quotation confirms grade, origin and documents.",
      },
    ],
    sources: [
      { label: "DC-MSME: District Industrial Profile, Amritsar", url: "https://dcmsme.gov.in/dips/Amritsar.pdf" },
      { label: "District Amritsar: Agriculture", url: "https://amritsar.nic.in/agriculture/" },
    ],
  },
  {
    slug: "chandigarh",
    name: "Chandigarh",
    state: "Chandigarh",
    region: "North India",
    batch: 1,
    about:
      "Chandigarh is a planned city with a compact industrial core, and it works as the business centre for a wider belt that takes in Mohali in Punjab and Panchkula in Haryana. The Chandigarh administration counts about 2,950 small-scale units in the union territory. Food businesses here range from bakeries and confectioners serving the tricity's large urban market to beverage and packaged-food plants supplying the hill states beyond.",
    local: [
      "Within the city, manufacturing sits in Industrial Area Phases I to III. Across the border in Mohali, GMADA's Industrial Area Phases and the newer Sector 73 have added larger plots, and the road to Zirakpur and Derabassi carries more units. Because the tricity is the gateway to Himachal Pradesh, many suppliers to the Baddi and Parwanoo belt also keep offices or stock points here.",
      "Bakeries and cake shops that operate central kitchens buy cake gels, emulsifiers, cocoa, baking powder and bread improvers. Beverage, juice and squash units need sweeteners, food acids such as citric and malic acid, and preservatives like sodium benzoate and potassium sorbate. Nutrition and sports-food brands, which have grown around the tricity's gyms and colleges, look for whey and plant proteins, sucralose and stevia, and polyols for sugar-free products.",
    ],
    areas: ["Industrial Area Phase I", "Industrial Area Phase II", "Industrial Area Phase III", "Mohali Industrial Area Phases", "Mohali Sector 73", "Panchkula", "Zirakpur and Derabassi"],
    focus: ["bakery", "beverages", "nutrition", "sugar-free"],
    families: ["sweeteners", "polyols", "acids-preservatives", "dairy-ingredients", "bakery-ingredients"],
    near: ["baddi", "ludhiana", "karnal", "amritsar"],
    keywords: ["food ingredients supplier Mohali", "food ingredients supplier Panchkula", "chemical supplier Chandigarh"],
    faqs: [
      {
        q: "Do you supply Mohali and Panchkula as well as Chandigarh?",
        a: "Yes. We supply manufacturers across the tricity, including Mohali's industrial phases, Panchkula, Zirakpur and Derabassi. The quotation confirms delivery to your exact address.",
      },
      {
        q: "Which proteins do nutrition brands in Chandigarh buy?",
        a: "Usually whey protein concentrate and isolate, milk protein concentrate, and plant proteins such as pea and soy isolates. Each grade page shows its protein level and form, and the COA comes with the quotation.",
      },
    ],
    sources: [
      { label: "Chandigarh Administration: Department of Industries", url: "https://chandigarh.gov.in/departments/other-departments/industries" },
    ],
  },
  {
    slug: "karnal",
    name: "Karnal",
    state: "Haryana",
    stateSlug: "haryana",
    region: "North India",
    batch: 1,
    about:
      "Karnal sits on the national highway between Delhi and Chandigarh and is one of Haryana's main food towns. It is home to the National Dairy Research Institute, and dairying runs through the district's economy, from village collection centres to processing plants. The district is equally known for rice: the Taraori area is a major basmati milling and trading centre, and the MSME profile lists rice milling among Karnal's leading industries.",
    local: [
      "Organised industry sits in the HSIIDC estates at Sectors 3, 3 Extension and 37, with more units along the highway and towards Taraori and Gharaunda. Rice mills, dairy plants, agro-processing units and a growing number of packaged-food makers share the district with engineering works. Many buy from Delhi because the drive is short, and a single load can carry several product families at once.",
      "Dairy plants making paneer, dahi, ghee and flavoured milk typically buy cultures, stabilisers, milk powders and flavours. Bakeries and rusk makers along the highway use leavening agents, emulsifiers and bread preservatives such as calcium propionate. Rice processors and packers may need food-grade starches, anti-caking agents and processing aids, and snack makers buy seasonings, antioxidants and flavours. Food scientists and start-ups around the dairy institute also order smaller trial quantities.",
    ],
    areas: ["HSIIDC Sector 3", "HSIIDC Sector 3 Extension", "HSIIDC Sector 37", "Taraori", "Gharaunda", "Nilokheri"],
    focus: ["dairy", "food-processing", "bakery"],
    families: ["dairy-ingredients", "gums", "bakery-ingredients", "starch", "acids-preservatives"],
    near: ["panipat", "chandigarh", "delhi", "ludhiana"],
    keywords: ["food ingredients supplier Haryana", "dairy ingredients supplier Karnal"],
    faqs: [
      {
        q: "Do you supply small trial quantities in Karnal?",
        a: "Yes. Best pricing applies to purchase orders of 100 kg or more, but smaller quantities can be arranged on request, which suits product trials and start-ups. Share the grade and quantity for a quotation.",
      },
      {
        q: "Which ingredients do dairy plants in Karnal buy from a supplier?",
        a: "Most often curd and yogurt cultures, stabilisers for dahi and flavoured milk, SMP or other milk powders to standardise milk, and flavours. We confirm grade, documents and dispatch details with the quotation.",
      },
    ],
    sources: [{ label: "DC-MSME: District Industrial Profile, Karnal", url: "https://dcmsme.gov.in/dips/har_karnal.pdf" }],
  },
  {
    slug: "panipat",
    name: "Panipat",
    state: "Haryana",
    stateSlug: "haryana",
    region: "North India",
    batch: 1,
    about:
      "Panipat is about 90 km north of Delhi on the Grand Trunk Road, close enough that it often shares suppliers with the capital. The city is famous for textiles and handloom, but the district also has a food sector built on the wheat, paddy and milk of the surrounding villages: flour and rice mills, dairies, bakeries and a growing number of snack, pickle and packaged-food makers selling into the Delhi market.",
    local: [
      "Industry is organised in the old Panipat Industrial Area, in HUDA Sectors 25 and 29, and at the HSIIDC estate in Samalkha towards Delhi. Food units are usually small and medium plants on mixed-use estates, and they tend to buy in mixed loads: a little of several ingredients rather than a lot of one. Supplying from Delhi suits that pattern.",
      "A bakery or rusk unit in Panipat will typically need yeast, baking powder, emulsifiers and preservatives. Pickle and chutney makers buy acetic and citric acid, sodium benzoate and spice-friendly preservatives. Flour mills packing atta or maida for retail sometimes add vital wheat gluten, enzymes or vitamin premixes for fortified flour. Snack and namkeen units look for seasonings, MSG and I+G, anti-caking agents and antioxidants such as TBHQ to slow rancidity in fried products.",
    ],
    areas: ["Panipat Industrial Area", "HUDA Sector 25", "HUDA Sector 29", "HSIIDC Samalkha"],
    focus: ["bakery", "snacks-namkeen", "sauces-condiments", "food-processing"],
    families: ["bakery-ingredients", "acids-preservatives", "flavours", "plant-proteins", "food-additives"],
    near: ["karnal", "delhi", "chandigarh"],
    keywords: ["chemical supplier Panipat", "food ingredients supplier Samalkha"],
    faqs: [
      {
        q: "Do you supply vitamin premix and gluten for flour mills in Panipat?",
        a: "Yes. Vitamin premix and vital wheat gluten are in our catalogue. For fortified flour, follow FSSAI's fortification standards; we share the grade documents with the quotation.",
      },
      {
        q: "Which preservatives do pickle makers in Panipat use?",
        a: "Commonly sodium benzoate, potassium sorbate and acetic acid, chosen for the product's acidity and FSSAI limits. We supply food-grade grades with their COA.",
      },
    ],
    sources: [{ label: "DC-MSME: District Industrial Profile, Panipat", url: "https://dcmsme.gov.in/dips/har_panipat.pdf" }],
  },
  {
    slug: "baddi",
    name: "Baddi",
    state: "Himachal Pradesh",
    stateSlug: "himachal-pradesh",
    region: "North India",
    batch: 1,
    h1: "Pharma and food raw material supplier in Baddi",
    title: "Pharma & Food Raw Material Supplier in Baddi | Manvanta",
    about:
      "Baddi, in Solan district, is one of India's largest pharmaceutical manufacturing hubs, and the Baddi–Barotiwala–Nalagarh belt also holds food, beverage, nutraceutical and FMCG plants. Many of these units make both regulated medicines and food or health products, so they need suppliers who understand the difference between IP, BP or USP pharmacopoeia grades and food grades, and who send the right documents with every lot.",
    local: [
      "The state's industrial profile for Solan lists the Baddi Industrial Area, the Export Promotion Industrial Parks I and II, Barotiwala and Nalagarh, with food and beverages named among the industries in the Nalagarh area. Further afield, Una district has a Mega Food Park under the Ministry of Food Processing Industries scheme. The belt sits just across the border from Chandigarh and Pinjore, so material from Delhi comes up through the tricity.",
      "Pharma and nutraceutical units here typically buy pharmacopoeia-grade sucrose and pulverised sugar, IP sorbitol, USP sucralose, maltodextrin and dextrose for syrups, tablets and sachets, and calcium salts such as calcium carbonate and tricalcium phosphate. Food and beverage plants in the same belt need food acids, sweeteners and stabilisers, while protein and health-drink makers buy whey, milk and plant proteins, cocoa and flavours.",
    ],
    areas: ["Baddi Industrial Area", "EPIP Phase I", "EPIP Phase II", "Barotiwala", "Nalagarh", "Parwanoo", "Kala Amb"],
    focus: ["pharma", "nutrition", "beverages", "sugar-free"],
    families: ["sweeteners", "polyols", "starch", "food-additives", "dairy-ingredients"],
    near: ["chandigarh", "ludhiana", "haridwar"],
    keywords: ["pharma raw material supplier Baddi", "IP grade sugar Baddi", "sorbitol supplier Baddi", "food ingredients supplier Himachal Pradesh"],
    faqs: [
      {
        q: "Do you supply IP, BP and USP grades in Baddi?",
        a: "Yes, where the catalogue lists a pharmacopoeia grade, for example sucrose and pulverised or icing sugar (IP/BP/USP), sorbitol (IP) and sucralose (USP). The certificate of analysis for the lot is shared with the quotation.",
      },
      {
        q: "Can you supply Nalagarh and Barotiwala?",
        a: "Yes. We supply the whole Baddi–Barotiwala–Nalagarh belt, along with Parwanoo and Kala Amb, from Delhi.",
      },
    ],
    sources: [
      { label: "DC-MSME: Brief Industrial Profile of Solan", url: "https://dcmsme.gov.in/dips/2016-17/Brief%20Industries%20Profile%20of%20%20Solan%20%28H.P.%29.pdf" },
      { label: "BBNDA: Development Plan 2025", url: "https://bbnda.hp.gov.in/DevPlan2025_A1b.pdf" },
      MOFPI_MFP,
    ],
  },
  {
    slug: "haridwar",
    name: "Haridwar",
    state: "Uttarakhand",
    stateSlug: "uttarakhand",
    region: "North India",
    batch: 1,
    about:
      "Haridwar became a major manufacturing centre after Uttarakhand's state industrial corporation, SIIDCUL, developed its Integrated Industrial Estate at Ranipur. Today the district holds FMCG, personal-care, pharma, ayurvedic and packaged-food plants, many of them producing for national brands. These plants work to tight specifications and buy large volumes of a small number of ingredients, often with strict documentation for each lot.",
    local: [
      "The district's industrial profile lists the Integrated Industrial Estate at Haridwar (Ranipur), Bahadrabad, the older Industrial Area Haridwar, Landhaura and the Industrial Estate at Roorkee, with more units around Bhagwanpur. On the food side, Haridwar district has a Mega Food Park under the Ministry of Food Processing Industries scheme, and Udham Singh Nagar district, home to the Pantnagar and Sitarganj estates, has another.",
      "Food and FMCG plants here typically buy sweeteners and polyols for confectionery and oral-care products, starches and maltodextrin for powders and blends, gums and stabilisers for sauces and drinks, and flavours. Ayurvedic and nutraceutical makers need pharmacopoeia-grade sugars, glycerine, sorbitol and excipient-grade calcium salts. Biscuit, noodle and snack units in the estates look for emulsifiers, leavening agents, seasonings and antioxidants.",
    ],
    areas: ["IIE Haridwar (Ranipur)", "Bahadrabad", "Industrial Area Haridwar", "Landhaura", "Industrial Estate Roorkee", "Bhagwanpur"],
    focus: ["food-processing", "pharma", "confectionery", "noodles-pasta"],
    families: ["sweeteners", "polyols", "gums", "starch", "flavours", "food-additives"],
    near: ["delhi", "baddi", "chandigarh", "lucknow"],
    keywords: ["food ingredients supplier Uttarakhand", "chemical supplier Haridwar", "food ingredients supplier SIDCUL"],
    faqs: [
      {
        q: "Do you supply SIIDCUL Haridwar and Roorkee?",
        a: "Yes. We supply manufacturers in the Ranipur integrated estate, Bahadrabad, Roorkee and Bhagwanpur from Delhi. Delivery time depends on your location. We confirm it with your quotation.",
      },
      {
        q: "Which grades do ayurvedic and nutraceutical units in Haridwar buy?",
        a: "Often pharmacopoeia-grade sucrose, sorbitol and glycerine, maltodextrin, and calcium salts such as calcium carbonate. Each quotation names the grade and comes with the lot's COA.",
      },
    ],
    sources: [
      { label: "DC-MSME: District Industrial Profile, Haridwar", url: "https://dcmsme.gov.in/dips/DIPSR%20-%20HARIDWAR.pdf" },
      { label: "SIIDCUL: industrial estates", url: "https://siidcul.com/" },
      MOFPI_MFP,
    ],
  },
  {
    slug: "jaipur",
    name: "Jaipur",
    state: "Rajasthan",
    stateSlug: "rajasthan",
    region: "North India",
    batch: 1,
    about:
      "Jaipur is Rajasthan's capital and its largest market for sweets, namkeen and bakery products. The city's ghewar, mawa sweets and dry snacks are sold well beyond the state, and much of that is now made in licensed units rather than shop kitchens. Dairy is strong across the state, so milk-based sweets and fermented products are a large share of local food manufacturing.",
    local: [
      "RIICO, the state's industrial corporation, runs a long list of estates in and around the city: Sitapura Phases I to III with its EPIP and SEZ, the Vishwakarma Industrial Area (VKIA), Jhotwara, Kaladera, Bagru, Bindayaka, Mansarovar and Malviya Nagar. Food, agro-processing and bakery units share these estates with gem, textile and engineering firms. Ajmer district, a short drive away, has a Mega Food Park under the Ministry of Food Processing Industries scheme.",
      "Sweet makers here typically buy milk and mawa compounds, SMP, sugars, cardamom and other flavours, and preservatives for longer shelf life. Namkeen and bhujia units need seasonings, antioxidants such as TBHQ, and anti-caking agents. Bakeries and cake shops buy cake gels, cocoa, emulsifiers and leavening. Dairies making lassi and chaach look for cultures and stabilisers, and spice packers order anti-caking agents.",
    ],
    areas: ["Sitapura Phases I to III", "EPIP and SEZ Sitapura", "Vishwakarma Industrial Area (VKIA)", "Jhotwara", "Kaladera", "Bagru", "Bindayaka", "Mansarovar", "Malviya Nagar"],
    focus: ["indian-sweets", "snacks-namkeen", "bakery", "dairy"],
    families: ["dairy-ingredients", "sweeteners", "flavours", "emulsifiers", "acids-preservatives"],
    near: ["delhi", "ahmedabad", "indore", "bhopal"],
    keywords: ["food ingredients supplier Rajasthan", "chemical supplier Jaipur", "mithai ingredients supplier Jaipur"],
    faqs: [
      {
        q: "Do you supply mawa compound and milk powder to sweet makers in Jaipur?",
        a: "Yes. Our catalogue has milk and mawa compound, SMP, whole milk powder and dairy whitener, plus cardamom and other flavours. The quotation confirms the grade and documents.",
      },
      {
        q: "Which antioxidants do namkeen makers in Jaipur use?",
        a: "Commonly TBHQ or BHA in the frying oil, used within FSSAI limits for the product category. We supply food-grade TBHQ/BHA with its COA.",
      },
    ],
    sources: [
      { label: "RIICO: industrial areas", url: "https://riico.rajasthan.gov.in/LA.aspx?menu_id=95" },
      { label: "Rajasthan single window: industrial areas of Jaipur", url: "https://swcs.rajasthan.gov.in/documents/Q12_50.pdf" },
      MOFPI_MFP,
    ],
  },
  {
    slug: "lucknow",
    name: "Lucknow",
    state: "Uttar Pradesh",
    stateSlug: "uttar-pradesh",
    region: "North India",
    batch: 1,
    about:
      "Lucknow is the capital of Uttar Pradesh, the state with India's largest milk and sugarcane output, and the city's food industry reflects both. Bakeries, dairies, sweet makers and a fast-growing packaged-snacks trade serve one of the country's biggest consumer markets. The Awadhi food tradition has also created a market for ready gravies, kebab masalas and frozen snacks.",
    local: [
      "The district's industrial profile lists the city's older estates at Talkatora, Chinhat, Sarojini Nagar and Amausi, near the airport. Larger food plants have also come up towards Unnao and along the Kanpur road. Units in Lucknow are typically small and medium, buying a mix of ingredients rather than full truckloads of one, and many sell into eastern Uttar Pradesh and Bihar as well as the city.",
      "Bread, rusk and cake bakeries buy yeast, bread improvers, emulsifiers, cake gels and calcium propionate. Dairies and sweet makers look for milk powders, cultures and stabilisers for dahi, paneer and flavoured milk. Makers of ready gravies, pastes and frozen snacks need starches, gums such as xanthan and guar, savoury flavours, yeast extract and preservatives, and ice-cream and kulfi units buy stabiliser systems.",
    ],
    areas: ["Talkatora", "Chinhat", "Sarojini Nagar", "Amausi", "Unnao"],
    focus: ["bakery", "dairy", "indian-sweets", "ready-to-eat"],
    families: ["bakery-ingredients", "dairy-ingredients", "sweeteners", "gums", "flavours"],
    near: ["kanpur", "delhi", "patna"],
    keywords: ["food ingredients supplier Uttar Pradesh", "chemical supplier Lucknow"],
    faqs: [
      {
        q: "Do you supply bread improvers and preservatives in Lucknow?",
        a: "Yes. We supply yeast, bread improvers, emulsifiers such as SSL and DATEM, and calcium propionate to bakeries in Lucknow. Use preservatives within FSSAI limits for bread.",
      },
      {
        q: "Which gums suit ready gravies made in Lucknow?",
        a: "Xanthan and guar gum are the common choices for gravies and pastes, often with a modified starch for body. Tell us the process (retort, frozen or chilled) and we suggest grades to trial.",
      },
    ],
    sources: [{ label: "DC-MSME: District Industrial Profile, Lucknow", url: "https://dcmsme.gov.in/dips/DIP%20Lucknow.pdf" }],
  },
  {
    slug: "kanpur",
    name: "Kanpur",
    state: "Uttar Pradesh",
    stateSlug: "uttar-pradesh",
    region: "North India",
    batch: 1,
    about:
      "Kanpur is one of North India's oldest industrial cities. It grew on leather and textiles, but its position on the Ganga plain, between wheat, rice and sugarcane country, also made it a centre for flour milling, edible oils, confectionery and packaged foods. Its traders supply large parts of central and eastern Uttar Pradesh, so manufacturers here often buy for distribution as well as for their own production.",
    local: [
      "The district's industrial profile lists the Panki industrial site in five phases, Dada Nagar and Rooma, with more units in Fazalganj and across the river in Unnao district. Food units range from biscuit and confectionery plants to oil mills, spice grinders, namkeen fryers and pan masala and mouth-freshener makers, which are a notable local trade. The Grand Trunk Road and rail links keep material moving between Kanpur and Delhi.",
      "Confectionery and toffee makers typically buy liquid glucose, sugars, flavours, colours and acids. Biscuit units need leavening agents, emulsifiers and invert syrup. Edible oil refiners and packers buy antioxidants such as TBHQ to slow rancidity. Mouth-freshener and supari makers look for sweeteners, flavours and anti-caking agents. Spice and seasoning packers need anti-caking agents and seasonings, and flour mills buy fortification premixes.",
    ],
    areas: ["Panki Industrial Site (Phases 1 to 5)", "Dada Nagar", "Rooma", "Fazalganj", "Unnao"],
    focus: ["confectionery", "bakery", "edible-oil-refining", "food-processing"],
    families: ["sweeteners", "starch", "acids-preservatives", "bakery-ingredients", "flavours"],
    near: ["lucknow", "delhi", "bhopal"],
    keywords: ["chemical supplier Kanpur", "liquid glucose supplier Kanpur"],
    faqs: [
      {
        q: "Do you supply liquid glucose to confectioners in Kanpur?",
        a: "Yes. Liquid glucose, invert sugar syrup, sugars and flavours are in our catalogue. The quotation confirms the DE range, packing and documents for your order.",
      },
      {
        q: "Do you supply antioxidants to oil refiners in Kanpur?",
        a: "Yes. We supply food-grade TBHQ/BHA. Use it within FSSAI limits for edible oils; the COA comes with the quotation.",
      },
    ],
    sources: [{ label: "DC-MSME: District Industrial Profile, Kanpur Nagar", url: "https://dcmsme.gov.in/dips/DIP%20Kanpur%20Nagar.pdf" }],
  },
];
