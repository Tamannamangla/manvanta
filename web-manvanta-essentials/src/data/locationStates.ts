/**
 * State pages (batch 1). Main food industries are widely documented facts about each state, stated
 * without company names; food parks are named by district and scheme from the MoFPI list.
 * Relative imports only (loaded by vite.config.ts).
 */
import type { StateInput } from "./locationTypes";
import { MOFPI_MFP } from "./locationCitiesNorth";

export const STATES: StateInput[] = [
  {
    slug: "haryana",
    name: "Haryana",
    kind: "State",
    batch: 1,
    about: [
      "Haryana wraps around Delhi on three sides, so much of the state is within easy reach of our base. Its food economy rests on milk, wheat and rice: Karnal hosts the National Dairy Research Institute, the belt from Karnal to Kaithal is known for basmati rice milling, and dairies operate across the state.",
      "The NCR districts of Gurugram, Faridabad and Sonipat add bakery, beverage and packaged-food plants that serve the Delhi market, and these areas are covered by our Delhi NCR page. Further north and west, Panipat, Karnal, Ambala, Yamunanagar, Rohtak and Hisar each have their own food units.",
    ],
    foodIndustries: [
      { name: "Dairy", text: "Milk processing, paneer, ghee and dahi across the state, with Karnal as a dairy research centre.", to: "dairy" },
      { name: "Rice milling and packing", text: "Basmati and non-basmati rice mills around Karnal, Taraori and Kaithal.", to: "food-processing" },
      { name: "Bakery and packaged foods", text: "Bakeries, biscuit and snack plants in the NCR districts and along the GT Road.", to: "bakery" },
    ],
    families: ["dairy-ingredients", "bakery-ingredients", "gums", "starch", "acids-preservatives"],
    cities: ["karnal", "panipat", "delhi"],
    towns: ["Gurugram", "Faridabad", "Sonipat", "Rohtak", "Hisar", "Ambala", "Yamunanagar", "Bahadurgarh", "Rewari"],
    faqs: [
      {
        q: "Do you supply Gurugram, Faridabad and Sonipat?",
        a: "Yes. These NCR districts are supplied from our Delhi base and covered on the Delhi NCR page, including IMT Manesar, Ballabgarh, Kundli and Rai.",
      },
      {
        q: "Which ingredients do Haryana dairies usually buy?",
        a: "Cultures, stabilisers, milk powders and flavours for dahi, paneer, lassi and flavoured milk. The quotation confirms grades and documents.",
      },
    ],
    sources: [{ label: "DC-MSME: District Industrial Profile, Karnal", url: "https://dcmsme.gov.in/dips/har_karnal.pdf" }],
    keywords: ["chemical supplier Haryana"],
  },
  {
    slug: "punjab",
    name: "Punjab",
    kind: "State",
    batch: 1,
    about: [
      "Punjab is one of India's main wheat and rice states and has a large dairy sector, so its food industry is dominated by flour milling, rice milling, dairy and biscuit and bakery manufacturing. Ludhiana is the industrial centre, Amritsar is known for biscuits, bakery and milk products, and Mohali and Rajpura have newer food plants.",
      "Ludhiana district has the Ladhowal Mega Food Park, listed as under implementation in the Ministry of Food Processing Industries list. Material from Delhi reaches the state along the Grand Trunk Road corridor through Haryana.",
    ],
    foodIndustries: [
      { name: "Biscuits and bakery", text: "Biscuit, rusk and bread units in Ludhiana, Amritsar, Jalandhar and Mohali.", to: "bakery" },
      { name: "Dairy", text: "Milk processing, paneer, ghee, lassi and ice cream across the state.", to: "dairy" },
      { name: "Flour and rice milling", text: "Wheat flour and rice mills throughout the Malwa and Doaba regions.", to: "food-processing" },
    ],
    families: ["dairy-ingredients", "bakery-ingredients", "gums", "emulsifiers", "acids-preservatives"],
    cities: ["ludhiana", "amritsar", "chandigarh"],
    towns: ["Jalandhar", "Patiala", "Bathinda", "Mohali", "Rajpura", "Kapurthala", "Hoshiarpur"],
    faqs: [
      {
        q: "Do you supply Jalandhar and Patiala?",
        a: "Yes. We supply manufacturers across Punjab, including Jalandhar, Patiala, Bathinda and Rajpura, from Delhi.",
      },
      {
        q: "Which ingredients do Punjab biscuit units buy?",
        a: "Typically leavening agents, emulsifiers such as GMS and SSL, milk powders, invert syrup or liquid glucose, cocoa and flavours.",
      },
    ],
    sources: [MOFPI_MFP, { label: "DC-MSME: District Industrial Profile, Amritsar", url: "https://dcmsme.gov.in/dips/Amritsar.pdf" }],
    keywords: ["chemical supplier Punjab"],
  },
  {
    slug: "maharashtra",
    name: "Maharashtra",
    kind: "State",
    batch: 1,
    about: [
      "Maharashtra has one of India's largest food-processing sectors. Its farms supply milk, sugarcane, grapes and onions (Nashik), oranges (Nagpur) and pulses, and the Mumbai region has a dense cluster of bakery, chocolate, confectionery and beverage plants. Pune's belts add dairy, snacks and ready-to-eat foods.",
      "Satara district has a Mega Food Park under the Ministry of Food Processing Industries scheme. MIDC runs industrial areas across the state, from Taloja and Tarapur near Mumbai to Chakan near Pune, Satpur and Ambad in Nashik, and Butibori and Hingna in Nagpur.",
    ],
    foodIndustries: [
      { name: "Bakery, chocolate and confectionery", text: "Concentrated in the Mumbai Metropolitan Region and Pune.", to: "confectionery" },
      { name: "Dairy", text: "Milk processing, shrikhand, dahi and flavoured milk, especially in western Maharashtra.", to: "dairy" },
      { name: "Fruit and beverages", text: "Grapes and wine around Nashik, oranges around Nagpur, and juice and drink plants.", to: "fruit-processing" },
      { name: "Sugar", text: "Sugar mills across western Maharashtra and Marathwada." },
    ],
    families: ["dairy-ingredients", "cocoa-powder", "sweeteners", "acids-preservatives", "emulsifiers"],
    cities: ["mumbai", "pune", "nashik", "nagpur"],
    towns: ["Kolhapur", "Chhatrapati Sambhajinagar", "Solapur", "Satara", "Sangli", "Jalgaon", "Amravati"],
    faqs: [
      {
        q: "Do you supply Kolhapur and Chhatrapati Sambhajinagar?",
        a: "Yes. We supply manufacturers across Maharashtra, including Kolhapur, Chhatrapati Sambhajinagar (Aurangabad), Solapur and Jalgaon, from Delhi.",
      },
      {
        q: "Which ingredients do fruit processors in Maharashtra buy?",
        a: "Typically food acids such as citric and malic acid, preservatives such as potassium sorbate and sodium metabisulphite, sugars and pectin.",
      },
    ],
    sources: [MOFPI_MFP, { label: "MIDC: industrial areas", url: "https://eodb.midcindia.org/TypeofTrees.aspx" }],
  },
  {
    slug: "gujarat",
    name: "Gujarat",
    kind: "State",
    batch: 1,
    about: [
      "Gujarat is home to India's best-known dairy cooperatives, centred on Anand, and to a huge snack and farsan industry. Groundnut is Rajkot's One District One Product, Saurashtra has many namkeen and oil mills, and north Gujarat grows much of India's cumin and fennel. Vadodara, Ankleshwar and Ahmedabad also have large pharma bases.",
      "GIDC runs estates across the state, and Mehsana district has a Mega Food Park under the Ministry of Food Processing Industries scheme.",
    ],
    foodIndustries: [
      { name: "Dairy and ice cream", text: "Cooperative and private dairies across central Gujarat, with ice-cream plants around Ahmedabad.", to: "dairy" },
      { name: "Namkeen and farsan", text: "Farsan, khakhra and papad makers in Ahmedabad, Rajkot, Gondal and Surat.", to: "snacks-namkeen" },
      { name: "Edible oils", text: "Groundnut and cotton-seed oil mills, especially in Saurashtra.", to: "edible-oil-refining" },
      { name: "Pharma", text: "Formulation and nutraceutical plants in Ahmedabad, Vadodara and Ankleshwar.", to: "pharma" },
    ],
    families: ["dairy-ingredients", "flavours", "starch", "acids-preservatives", "polyols"],
    cities: ["ahmedabad", "surat", "vadodara", "rajkot", "ankleshwar-bharuch"],
    towns: ["Mehsana", "Anand", "Gandhinagar", "Bhavnagar", "Jamnagar", "Junagadh", "Vapi"],
    faqs: [
      {
        q: "Do you supply Anand and Mehsana?",
        a: "Yes. We supply manufacturers across Gujarat, including Anand, Mehsana, Gandhinagar, Jamnagar and Vapi, from Delhi.",
      },
      {
        q: "Do you supply pharma grades in Gujarat?",
        a: "Yes, where the catalogue lists a pharmacopoeia grade, such as sucrose (IP/BP/USP), sorbitol (IP) and sucralose (USP). The lot's COA comes with the quotation.",
      },
    ],
    sources: [MOFPI_MFP, { label: "GIDC: industrial estates", url: "https://gidc.gujarat.gov.in/Pages/Contents/Allotment%20of%20properties" }],
  },
  {
    slug: "rajasthan",
    name: "Rajasthan",
    kind: "State",
    batch: 1,
    about: [
      "Rajasthan is one of India's largest milk-producing states, and its food industry is built on dairy, sweets and namkeen. Bikaneri bhujia carries a GI tag, Jaipur and Jodhpur are known for mawa sweets, and the state grows much of India's coriander seed and other spices. The Bhiwadi and Neemrana belt near Delhi adds packaged-food plants.",
      "RIICO runs industrial areas across the state, and Ajmer district has a Mega Food Park under the Ministry of Food Processing Industries scheme.",
    ],
    foodIndustries: [
      { name: "Sweets and mithai", text: "Mawa and milk sweets in Jaipur, Jodhpur, Bikaner and Ajmer.", to: "indian-sweets" },
      { name: "Namkeen and bhujia", text: "Bhujia and namkeen makers, with Bikaner the best-known centre.", to: "snacks-namkeen" },
      { name: "Dairy", text: "Milk processing across the state through cooperative and private dairies.", to: "dairy" },
    ],
    families: ["dairy-ingredients", "flavours", "sweeteners", "acids-preservatives", "food-additives"],
    cities: ["jaipur"],
    towns: ["Jodhpur", "Udaipur", "Kota", "Bikaner", "Ajmer", "Alwar", "Bhiwadi", "Neemrana"],
    faqs: [
      {
        q: "Do you supply bhujia makers in Bikaner?",
        a: "Yes. We supply seasonings, antioxidants, anti-caking agents and flavours to namkeen makers in Bikaner and the rest of Rajasthan from Delhi.",
      },
      {
        q: "Do you supply Bhiwadi and Neemrana?",
        a: "Yes. These belts are close to Delhi, and we supply food plants there with the full catalogue.",
      },
    ],
    sources: [MOFPI_MFP, { label: "RIICO: industrial areas", url: "https://riico.rajasthan.gov.in/LA.aspx?menu_id=95" }],
  },
  {
    slug: "uttar-pradesh",
    name: "Uttar Pradesh",
    kind: "State",
    batch: 1,
    about: [
      "Uttar Pradesh is India's largest producer of milk and sugarcane and its most populous consumer market. Its food industry spans dairies, sugar mills, flour and rice mills, bakeries and biscuit plants, namkeen and sweets makers, and edible oil refiners, from Noida and Ghaziabad in the west to Lucknow, Kanpur and Varanasi further east.",
      "Noida, Greater Noida and Ghaziabad are part of Delhi NCR and covered on our Delhi NCR page. Lucknow and Kanpur have their own pages, and towns such as Agra, Meerut, Varanasi and Bareilly are supplied from Delhi as well.",
    ],
    foodIndustries: [
      { name: "Dairy", text: "Milk processing, ghee, paneer and sweets across western and central UP.", to: "dairy" },
      { name: "Bakery and biscuits", text: "Bread, rusk and biscuit plants in NCR, Lucknow, Kanpur and Agra.", to: "bakery" },
      { name: "Namkeen and sweets", text: "Snack and sweet makers in Agra, Mathura, Lucknow and Varanasi.", to: "snacks-namkeen" },
      { name: "Sugar", text: "Sugar mills across western UP and the Terai." },
    ],
    families: ["dairy-ingredients", "bakery-ingredients", "sweeteners", "flavours", "acids-preservatives"],
    cities: ["lucknow", "kanpur", "delhi"],
    towns: ["Agra", "Meerut", "Varanasi", "Prayagraj", "Bareilly", "Moradabad", "Noida", "Greater Noida", "Ghaziabad", "Gorakhpur", "Unnao"],
    faqs: [
      {
        q: "Do you supply Noida and Ghaziabad?",
        a: "Yes. Noida, Greater Noida and Ghaziabad are part of Delhi NCR and are supplied from our Delhi base; see the Delhi NCR page.",
      },
      {
        q: "Do you supply Agra and Varanasi?",
        a: "Yes. We supply manufacturers across Uttar Pradesh, including Agra, Meerut, Varanasi, Prayagraj and Bareilly, from Delhi.",
      },
    ],
    sources: [{ label: "DC-MSME: District Industrial Profile, Lucknow", url: "https://dcmsme.gov.in/dips/DIP%20Lucknow.pdf" }],
    keywords: ["chemical supplier Uttar Pradesh"],
  },
  {
    slug: "madhya-pradesh",
    name: "Madhya Pradesh",
    kind: "State",
    batch: 1,
    about: [
      "Madhya Pradesh is India's largest soybean producer and a major wheat and pulse state. Its food industry includes soybean processing, flour and dal milling, dairy, and a large namkeen trade led by Indore; Ratlami sev carries a GI tag. Pithampur, Dewas and Mandideep add pharma and FMCG plants.",
      "Dewas and Khargone districts each have a Mega Food Park under the Ministry of Food Processing Industries scheme.",
    ],
    foodIndustries: [
      { name: "Namkeen and snacks", text: "Indore, Ratlam and Ujjain are known for sev and namkeen.", to: "snacks-namkeen" },
      { name: "Soybean processing", text: "Soy oil, meal and soy flours across the Malwa plateau.", to: "plant-based" },
      { name: "Dairy and flour milling", text: "Dairies and wheat and dal mills across the state.", to: "dairy" },
    ],
    families: ["flavours", "plant-proteins", "starch", "dairy-ingredients", "acids-preservatives"],
    cities: ["indore", "bhopal"],
    towns: ["Gwalior", "Jabalpur", "Dewas", "Pithampur", "Ujjain", "Ratlam"],
    faqs: [
      {
        q: "Do you supply Gwalior and Jabalpur?",
        a: "Yes. We supply manufacturers across Madhya Pradesh, including Gwalior, Jabalpur, Ujjain and Ratlam, from Delhi.",
      },
      {
        q: "Do you supply soy proteins in Madhya Pradesh?",
        a: "Yes. Our catalogue has soy flours, textured soy protein, soy protein concentrate and isolate. The quotation confirms grade and documents.",
      },
    ],
    sources: [MOFPI_MFP, { label: "DC-MSME: District Industrial Profile, Indore", url: "https://dcmsme.gov.in/dips/frorma%20-%20dips%20-%20Indore.pdf" }],
  },
  {
    slug: "telangana",
    name: "Telangana",
    kind: "State",
    batch: 1,
    about: [
      "Telangana combines Hyderabad's pharma and food manufacturing with a farm economy built on rice, poultry and spices. Nizamabad is one of India's main turmeric markets, and the state has a large poultry and egg industry. Hyderabad's bakeries, biscuit makers, pickle and masala brands and ready-meal plants serve the whole region.",
      "Nizamabad district has a Mega Food Park under the Ministry of Food Processing Industries scheme.",
    ],
    foodIndustries: [
      { name: "Pharma and nutraceuticals", text: "Clusters around Hyderabad, Patancheru and Bollaram.", to: "pharma" },
      { name: "Poultry", text: "Poultry farming and processing across the state.", to: "meat-poultry" },
      { name: "Bakery, pickles and masalas", text: "Bakeries, pickle and masala makers centred on Hyderabad.", to: "bakery" },
    ],
    families: ["sweeteners", "polyols", "food-additives", "acids-preservatives", "bakery-ingredients"],
    cities: ["hyderabad"],
    towns: ["Warangal", "Nizamabad", "Karimnagar", "Khammam", "Sangareddy"],
    faqs: [
      {
        q: "Do you supply Nizamabad and Warangal?",
        a: "Yes. We supply manufacturers across Telangana, including Nizamabad, Warangal, Karimnagar and Sangareddy, from Delhi.",
      },
      {
        q: "Do you supply anti-caking agents for spice processors in Telangana?",
        a: "Yes. Silica powder, tricalcium phosphate and other anti-caking agents are in our catalogue. Use them within FSSAI limits for the product.",
      },
    ],
    sources: [MOFPI_MFP, { label: "Telangana Industries: Rangareddy district profile", url: "https://industries.telangana.gov.in/Library/District/rangareddy.pdf" }],
  },
  {
    slug: "karnataka",
    name: "Karnataka",
    kind: "State",
    batch: 1,
    about: [
      "Karnataka grows most of India's coffee and has one of the country's largest dairy cooperatives. Bengaluru is a centre for bakery, health-food and start-up food brands, Mysuru is home to the CSIR Central Food Technological Research Institute, and coastal Mangaluru adds seafood and cashew processing.",
      "Tumakuru district has a Mega Food Park under the Ministry of Food Processing Industries scheme, and KIADB runs industrial areas across the state.",
    ],
    foodIndustries: [
      { name: "Coffee and beverages", text: "Coffee processing and drink brands across the state.", to: "beverages" },
      { name: "Dairy", text: "A large cooperative dairy network and private dairies.", to: "dairy" },
      { name: "Bakery and health foods", text: "Bakeries, protein and plant-based brands in Bengaluru.", to: "bakery" },
    ],
    families: ["dairy-ingredients", "plant-proteins", "cocoa-powder", "emulsifiers", "sweeteners"],
    cities: ["bengaluru", "mysuru"],
    towns: ["Mangaluru", "Hubballi-Dharwad", "Belagavi", "Tumakuru", "Davanagere", "Shivamogga"],
    faqs: [
      {
        q: "Do you supply Mangaluru and Hubballi?",
        a: "Yes. We supply manufacturers across Karnataka, including Mangaluru, Hubballi-Dharwad, Belagavi and Tumakuru, from Delhi.",
      },
      {
        q: "Do you supply non-dairy creamer for coffee brands in Karnataka?",
        a: "Yes. Non-dairy creamer (36% and 75% fat) and milk powders are in our catalogue. The quotation confirms grade and documents.",
      },
    ],
    sources: [MOFPI_MFP, { label: "DC-MSME: District Industrial Profile, Bangalore Urban", url: "https://dcmsme.gov.in/dips/Bangalore%20Urban%20District.pdf" }],
  },
  {
    slug: "tamil-nadu",
    name: "Tamil Nadu",
    kind: "State",
    batch: 1,
    about: [
      "Tamil Nadu is one of India's most industrialised states and has a broad food sector. The Namakkal and Coimbatore belts are major poultry and egg centres, the state has large dairy, coconut and flour-milling industries, and Chennai hosts beverage, confectionery, pickle and ready-to-cook plants.",
      "SIDCO and SIPCOT run industrial estates and parks across the state, from Guindy and Ambattur in Chennai to Kurichi in Coimbatore and Pollachi in the coconut belt.",
    ],
    foodIndustries: [
      { name: "Poultry and eggs", text: "Namkkal, Coimbatore and Tiruppur are major poultry centres.", to: "meat-poultry" },
      { name: "Dairy", text: "Cooperative and private dairies across the state.", to: "dairy" },
      { name: "Beverages and confectionery", text: "Drink, toffee and confectionery plants around Chennai.", to: "beverages" },
      { name: "Ready-to-cook foods", text: "Batters, pickles and masalas made in Chennai and Coimbatore.", to: "ready-to-eat" },
    ],
    families: ["food-additives", "sweeteners", "acids-preservatives", "starch", "gums"],
    cities: ["chennai", "coimbatore"],
    towns: ["Madurai", "Tiruchirappalli", "Salem", "Erode", "Tiruppur", "Hosur", "Thoothukudi", "Namakkal"],
    faqs: [
      {
        q: "Do you supply Madurai and Salem?",
        a: "Yes. We supply manufacturers across Tamil Nadu, including Madurai, Tiruchirappalli, Salem, Erode and Hosur, from Delhi.",
      },
      {
        q: "Do you supply phosphates for poultry processors in Tamil Nadu?",
        a: "Yes. Food-grade STPP and other phosphates are in our catalogue. Use them within FSSAI limits for meat and poultry products.",
      },
    ],
    sources: [{ label: "SIPCOT: industrial parks", url: "https://sipcotweb.tn.gov.in/industrial-parks" }, { label: "DC-MSME: District Industrial Profile, Coimbatore", url: "https://dcmsme.gov.in/dips/2016-17/dip.coimbatore.2015.16.pdf" }],
  },
  {
    slug: "west-bengal",
    name: "West Bengal",
    kind: "State",
    batch: 1,
    about: [
      "West Bengal's food industry is built on sweets, biscuits, rice and tea. Banglar rasogolla carries a GI tag, Kolkata and Howrah have long-established biscuit and bakery plants, and the state is a large rice producer. Darjeeling and the Dooars add tea, and Siliguri is the gateway to the North-East.",
      "The Sankrail food parks in Howrah district are planned specifically for food processing, alongside WBSIDCL estates at Taratala, Howrah and Kalyani.",
    ],
    foodIndustries: [
      { name: "Sweets", text: "Rasogolla, sandesh and mishti doi, increasingly made in licensed units.", to: "indian-sweets" },
      { name: "Biscuits and bakery", text: "Biscuit and bread plants around Kolkata and Howrah.", to: "bakery" },
      { name: "Tea and beverages", text: "Tea packing and drink brands across the state.", to: "beverages" },
    ],
    families: ["dairy-ingredients", "sweeteners", "bakery-ingredients", "flavours", "acids-preservatives"],
    cities: ["kolkata"],
    towns: ["Howrah", "Siliguri", "Durgapur", "Asansol", "Kharagpur", "Haldia", "Kalyani"],
    faqs: [
      {
        q: "Do you supply Siliguri and Durgapur?",
        a: "Yes. We supply manufacturers across West Bengal, including Siliguri, Durgapur, Asansol and Haldia, from Delhi.",
      },
      {
        q: "Which ingredients do sweet makers in West Bengal buy?",
        a: "Usually milk powders, sugars and liquid glucose, flavours, cultures for mishti doi, and preservatives for packed sweets within FSSAI limits.",
      },
    ],
    sources: [{ label: "WBIDC: Sudha Ras food park, Sankrail", url: "https://www.wbidc.com/home/industrial-parks/sudha-ras-food-park" }, { label: "WBSIDCL: industrial parks", url: "https://www.wbsidcl.in/index.php/parks/industrial-parks" }],
  },
  {
    slug: "bihar",
    name: "Bihar",
    kind: "State",
    batch: 1,
    about: [
      "Bihar produces most of India's makhana (fox nut), which carries a GI tag as Mithila makhana, and Muzaffarpur's Shahi litchi is also GI-tagged. The state has a strong dairy cooperative network, and Patna, Hajipur and Bihta are its main food manufacturing centres, with bakeries, biscuit units, dairies, sweet makers and namkeen producers.",
      "BIADA runs the state's industrial areas, including Patliputra in Patna, Fatuha, Bihta with its Mega Industrial Park, and Hajipur.",
    ],
    foodIndustries: [
      { name: "Makhana and snacks", text: "Makhana processing in the Mithila region and flavoured makhana snacks.", to: "snacks-namkeen" },
      { name: "Dairy", text: "A large cooperative dairy network across the state.", to: "dairy" },
      { name: "Fruit processing", text: "Litchi and mango processing around Muzaffarpur and Hajipur.", to: "fruit-processing" },
      { name: "Bakery", text: "Bread, biscuit and rusk units around Patna.", to: "bakery" },
    ],
    families: ["flavours", "dairy-ingredients", "bakery-ingredients", "acids-preservatives", "sweeteners"],
    cities: ["patna"],
    towns: ["Hajipur", "Muzaffarpur", "Bhagalpur", "Gaya", "Darbhanga", "Begusarai"],
    faqs: [
      {
        q: "Do you supply Muzaffarpur and Darbhanga?",
        a: "Yes. We supply manufacturers across Bihar, including Muzaffarpur, Darbhanga, Bhagalpur and Gaya, from Delhi.",
      },
      {
        q: "Which ingredients do litchi processors in Bihar buy?",
        a: "Typically citric acid, preservatives such as potassium sorbate or sodium benzoate, sugars and pectin, used within FSSAI limits.",
      },
    ],
    sources: [{ label: "BIADA: industrial areas", url: "https://biada1.bihar.gov.in/" }],
  },
  {
    slug: "kerala",
    name: "Kerala",
    kind: "State",
    batch: 1,
    about: [
      "Kerala's food industry is built on seafood, spices and coconut, with a bakery culture of its own. Kochi is the commercial and processing centre, Alappuzha and Kollam have seafood and cashew units, and the hill districts grow pepper, cardamom and other spices.",
      "Alappuzha and Palakkad districts each have a Mega Food Park under the Ministry of Food Processing Industries scheme, and KINFRA runs a seafood park at Aroor and a food park at Nellad.",
    ],
    foodIndustries: [
      { name: "Seafood", text: "Processing around Kochi, Aroor, Alappuzha and Kollam.", to: "meat-poultry" },
      { name: "Spices and coconut", text: "Spice processing and coconut products across the state.", to: "food-processing" },
      { name: "Bakery", text: "Cakes, rusks and puffs made by bakeries across Kerala.", to: "bakery" },
    ],
    families: ["food-additives", "acids-preservatives", "bakery-ingredients", "gums", "starch"],
    cities: ["kochi"],
    towns: ["Thiruvananthapuram", "Kozhikode", "Thrissur", "Kollam", "Kannur", "Palakkad", "Alappuzha"],
    faqs: [
      {
        q: "Do you supply Thiruvananthapuram and Kozhikode?",
        a: "Yes. We supply manufacturers across Kerala, including Thiruvananthapuram, Kozhikode, Thrissur and Kollam, from Delhi.",
      },
      {
        q: "Do you supply seafood processors in Kerala?",
        a: "Yes, for products sold in India: food-grade phosphates, antioxidants and preservatives, used within FSSAI limits.",
      },
    ],
    sources: [MOFPI_MFP, { label: "District Ernakulam: infrastructure", url: "https://ernakulam.nic.in/en/infrastructure/" }],
  },
  {
    slug: "odisha",
    name: "Odisha",
    kind: "State",
    batch: 1,
    about: [
      "Odisha is a major rice state with a long coastline, so its food industry is led by rice milling, shrimp and fish processing, and dairy. Chhena-based sweets are a local speciality, and Bhubaneswar and Cuttack have bakeries and packaged-food makers serving the state.",
      "Khordha district has a Mega Food Park listed as under implementation, and Rayagada district has another, under the Ministry of Food Processing Industries scheme.",
    ],
    foodIndustries: [
      { name: "Rice milling", text: "Rice mills across the coastal and western districts.", to: "food-processing" },
      { name: "Seafood", text: "Shrimp and fish processing along the coast.", to: "meat-poultry" },
      { name: "Dairy and sweets", text: "Milk processing and chhena sweets.", to: "indian-sweets" },
    ],
    families: ["dairy-ingredients", "food-additives", "bakery-ingredients", "acids-preservatives", "sweeteners"],
    cities: ["bhubaneswar"],
    towns: ["Cuttack", "Rourkela", "Sambalpur", "Berhampur", "Balasore", "Rayagada"],
    faqs: [
      {
        q: "Do you supply Cuttack and Rourkela?",
        a: "Yes. We supply manufacturers across Odisha, including Cuttack, Rourkela, Sambalpur and Berhampur, from Delhi.",
      },
      {
        q: "Do you supply fortification premix for rice in Odisha?",
        a: "Vitamin premix is in our catalogue. Follow FSSAI's fortification standards for the product; we confirm grade and documents with the quotation.",
      },
    ],
    sources: [MOFPI_MFP, { label: "District Khordha: industries", url: "https://khordha.odisha.gov.in/node/108676" }],
  },
  {
    slug: "assam",
    name: "Assam",
    kind: "State",
    batch: 1,
    about: [
      "Assam is India's largest tea-growing state, and tea processing and packing are its best-known food industry. The state also grows rice, fruit, ginger and other spices, and Guwahati has bakeries, biscuit and noodle plants, beverage bottlers and fruit processors serving the North-East.",
      "Nalbari district has a Mega Food Park under the Ministry of Food Processing Industries scheme.",
    ],
    foodIndustries: [
      { name: "Tea", text: "Tea gardens, factories and packers across the Brahmaputra valley.", to: "beverages" },
      { name: "Bakery and noodles", text: "Biscuit, bread and noodle plants around Guwahati.", to: "bakery" },
      { name: "Fruit processing", text: "Pineapple, ginger and other produce processed into juices and pickles.", to: "fruit-processing" },
    ],
    families: ["bakery-ingredients", "emulsifiers", "flavours", "acids-preservatives", "sweeteners"],
    cities: ["guwahati"],
    towns: ["Dibrugarh", "Jorhat", "Tezpur", "Silchar", "Nalbari", "Tinsukia"],
    faqs: [
      {
        q: "Do you supply Dibrugarh and Silchar?",
        a: "Yes. We supply manufacturers across Assam, including Dibrugarh, Jorhat, Tezpur and Silchar, from Delhi.",
      },
      {
        q: "Do you supply flavours for tea brands in Assam?",
        a: "Yes. Our flavour range includes cardamom and other flavours used in flavoured tea and premixes. Share your product for matching grades.",
      },
    ],
    sources: [MOFPI_MFP, { label: "Assam Industries: existing industrial infrastructure", url: "https://industries.assam.gov.in/portlet-innerpage/existing-industrial-infrastructure-in-assam" }],
  },
  {
    slug: "andhra-pradesh",
    name: "Andhra Pradesh",
    kind: "State",
    batch: 1,
    about: [
      "Andhra Pradesh leads India in aquaculture, especially shrimp, and Guntur is one of the world's best-known chilli markets. The state also grows rice, mangoes and turmeric, and its pickles are known across India. Visakhapatnam adds a large pharma base at Parawada.",
      "Krishna and West Godavari districts each have a Mega Food Park under the Ministry of Food Processing Industries scheme, and APIIC runs industrial parks across the state.",
    ],
    foodIndustries: [
      { name: "Aquaculture and seafood", text: "Shrimp and fish processing along the coast from Nellore to Visakhapatnam.", to: "meat-poultry" },
      { name: "Pickles and spices", text: "Pickle makers and chilli processing around Guntur and Vijayawada.", to: "sauces-condiments" },
      { name: "Fruit processing", text: "Mango pulp and fruit units around Nuzvid, Chittoor and Krishna district.", to: "fruit-processing" },
      { name: "Pharma", text: "Pharma clusters at Parawada near Visakhapatnam.", to: "pharma" },
    ],
    families: ["food-additives", "acids-preservatives", "polyols", "sweeteners", "flavours"],
    cities: ["visakhapatnam", "vijayawada"],
    towns: ["Guntur", "Nellore", "Tirupati", "Kakinada", "Rajamahendravaram", "Kurnool"],
    faqs: [
      {
        q: "Do you supply Guntur and Nellore?",
        a: "Yes. We supply manufacturers across Andhra Pradesh, including Guntur, Nellore, Tirupati and Kakinada, from Delhi.",
      },
      {
        q: "Do you supply mango pulp processors in Andhra Pradesh?",
        a: "Yes: citric and ascorbic acid, preservatives, sugars and pectin, used within FSSAI limits for the product.",
      },
    ],
    sources: [MOFPI_MFP, { label: "APIIC: list of industrial parks", url: "https://apiic.in/plug-and-play-infrastructure-policy/assets/images/List%20of%20IPs.pdf" }],
  },
  {
    slug: "himachal-pradesh",
    name: "Himachal Pradesh",
    kind: "State",
    batch: 1,
    about: [
      "Himachal Pradesh is India's best-known apple state and grows other temperate fruit, which supports juice, jam and fruit-processing units. Its industry, though, is concentrated in the Baddi–Barotiwala–Nalagarh belt in Solan district, one of India's largest pharma hubs, with food, beverage and nutraceutical plants alongside. Kala Amb and Paonta Sahib in Sirmaur add more units.",
      "Una district has a Mega Food Park under the Ministry of Food Processing Industries scheme.",
    ],
    foodIndustries: [
      { name: "Pharma and nutraceuticals", text: "Concentrated in Baddi, Barotiwala and Nalagarh.", to: "pharma" },
      { name: "Fruit processing", text: "Apple and fruit juices, jams and concentrates.", to: "fruit-processing" },
      { name: "Beverages and food", text: "Drink and food plants in the Baddi belt and Kala Amb.", to: "beverages" },
    ],
    families: ["sweeteners", "polyols", "starch", "acids-preservatives", "food-additives"],
    cities: ["baddi"],
    towns: ["Nalagarh", "Barotiwala", "Parwanoo", "Kala Amb", "Una", "Solan", "Paonta Sahib"],
    faqs: [
      {
        q: "Do you supply Kala Amb and Paonta Sahib?",
        a: "Yes. We supply manufacturers across Himachal Pradesh, including Kala Amb, Paonta Sahib, Parwanoo and Una, from Delhi.",
      },
      {
        q: "Do you supply apple juice and jam makers in Himachal?",
        a: "Yes: citric and malic acid, preservatives, sugars and pectin, used within FSSAI limits for the product.",
      },
    ],
    sources: [MOFPI_MFP, { label: "DC-MSME: Brief Industrial Profile of Solan", url: "https://dcmsme.gov.in/dips/2016-17/Brief%20Industries%20Profile%20of%20%20Solan%20%28H.P.%29.pdf" }],
  },
  {
    slug: "uttarakhand",
    name: "Uttarakhand",
    kind: "State",
    batch: 1,
    about: [
      "Uttarakhand's industry grew around the Integrated Industrial Estates developed by SIIDCUL at Haridwar, Pantnagar and Sitarganj, with Selaqui near Dehradun and Kashipur adding more. These estates hold FMCG, food, pharma and ayurvedic plants, many producing for national brands.",
      "Haridwar and Udham Singh Nagar districts each have a Mega Food Park under the Ministry of Food Processing Industries scheme.",
    ],
    foodIndustries: [
      { name: "Packaged foods and FMCG", text: "Biscuit, noodle, snack and confectionery plants in the SIIDCUL estates.", to: "food-processing" },
      { name: "Pharma and ayurveda", text: "Formulation and ayurvedic plants in Haridwar and Selaqui.", to: "pharma" },
      { name: "Confectionery", text: "Toffee and confectionery lines in Haridwar and Pantnagar.", to: "confectionery" },
    ],
    families: ["sweeteners", "polyols", "gums", "starch", "flavours"],
    cities: ["haridwar"],
    towns: ["Dehradun", "Selaqui", "Rudrapur", "Pantnagar", "Kashipur", "Sitarganj", "Roorkee", "Kotdwar"],
    faqs: [
      {
        q: "Do you supply Pantnagar and Selaqui?",
        a: "Yes. We supply manufacturers across Uttarakhand, including Pantnagar, Rudrapur, Sitarganj, Kashipur and Selaqui, from Delhi.",
      },
      {
        q: "Do you supply pharmacopoeia grades in Uttarakhand?",
        a: "Yes, where the catalogue lists them, such as sucrose (IP/BP/USP), sorbitol (IP) and sucralose (USP). The lot's COA comes with the quotation.",
      },
    ],
    sources: [MOFPI_MFP, { label: "SIIDCUL: industrial estates", url: "https://siidcul.com/" }],
  },
];
