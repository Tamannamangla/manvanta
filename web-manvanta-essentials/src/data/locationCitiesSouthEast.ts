/**
 * City pages, South, East and North-East India (batch 1). Written per city from the official sources
 * listed; no company names and no claims about existing customers. Relative imports only.
 */
import type { CityInput } from "./locationTypes";
import { MOFPI_MFP } from "./locationCitiesNorth";

export const SOUTH_EAST_CITIES: CityInput[] = [
  {
    slug: "bengaluru",
    name: "Bengaluru",
    state: "Karnataka",
    stateSlug: "karnataka",
    region: "South India",
    batch: 1,
    about:
      "Bengaluru is India's start-up capital, and that shows in its food industry as much as in software. Alongside long-established bakeries, dairies and coffee roasters, the city has become a base for health-food, protein, plant-based and ready-to-cook brands, many of which use contract manufacturers in the surrounding estates. Buyers here often want clean-label options, clear documents and small first orders that can scale.",
    local: [
      "The district industrial profile lists Peenya Phases I to IV, one of the largest industrial areas in the south, along with Bommasandra, Jigani, Attibele, Doddanakundi, Kumbalagodu and Veerasandra. Food plants sit alongside engineering and electronics units, and larger plants have moved out towards Doddaballapur, Hoskote and Nelamangala. Tumakuru, about 70 km away, has a Mega Food Park under the Ministry of Food Processing Industries scheme.",
      "Protein and health-food brands typically buy whey, milk and plant proteins, sucralose, stevia and polyols, and functional flavours. Bakeries and cafe chains need cocoa, cake gels, emulsifiers, margarines and yeast. Plant-based and ready-to-cook makers look for textured soy protein, methylcellulose, modified starches and savoury flavours. Dairies and coffee-drink makers buy stabilisers, milk powders and non-dairy creamers.",
    ],
    areas: ["Peenya Phases I to IV", "Bommasandra", "Jigani", "Attibele", "Doddanakundi", "Kumbalagodu", "Veerasandra"],
    focus: ["nutrition", "plant-based", "bakery", "beverages", "dairy"],
    families: ["dairy-ingredients", "plant-proteins", "cocoa-powder", "emulsifiers", "sweeteners", "flavours"],
    near: ["mysuru", "chennai", "hyderabad", "coimbatore"],
    keywords: ["food ingredients supplier Bangalore", "chemical supplier Bangalore", "protein supplier Bengaluru"],
    faqs: [
      {
        q: "Do you supply methylcellulose for plant-based meat in Bengaluru?",
        a: "Yes. Methylcellulose grades, textured soy protein and pea and soy isolates are in our catalogue. Smaller trial quantities can be arranged on request.",
      },
      {
        q: "Do you supply Peenya and Bommasandra?",
        a: "Yes. We supply manufacturers across Bengaluru's estates, including Peenya, Bommasandra, Jigani and Attibele, from Delhi.",
      },
    ],
    sources: [{ label: "DC-MSME: District Industrial Profile, Bangalore Urban", url: "https://dcmsme.gov.in/dips/Bangalore%20Urban%20District.pdf" }, MOFPI_MFP],
  },
  {
    slug: "mysuru",
    name: "Mysuru",
    state: "Karnataka",
    stateSlug: "karnataka",
    region: "South India",
    batch: 1,
    about:
      "Mysuru is Karnataka's second city and the centre of a farming region that grows paddy, sugarcane, coconut and vegetables. It is also home to the CSIR Central Food Technological Research Institute, which has shaped the region's food-processing culture for decades. Mysore pak and other local sweets, coffee, and the city's sandalwood and silk trades give it a distinct industrial mix.",
    local: [
      "Karnataka's industries department lists KIADB areas at Hebbal, Hootagalli, Belavadi and Belagola, and the Kooragalli area is being developed as a special investment region. Food units in these estates range from bakeries and sweet makers to spice, coffee and coconut processors, with larger plants spread along the Bengaluru road. Food technologists trained in the city often start their own small processing units nearby.",
      "Sweet makers typically buy milk powders, ghee flavours, sugars and liquid glucose. Coconut processors making desiccated coconut, coconut milk or coconut powder may need stabilisers, emulsifiers and preservatives. Bakeries buy yeast, emulsifiers and cake gels; spice and masala packers need anti-caking agents. Small food-tech start-ups often order a range of gums, starches and proteins in trial quantities to test recipes.",
    ],
    areas: ["Hebbal", "Hootagalli", "Belavadi", "Belagola", "Kooragalli"],
    focus: ["indian-sweets", "bakery", "food-processing"],
    families: ["dairy-ingredients", "sweeteners", "gums", "emulsifiers", "flavours"],
    near: ["bengaluru", "coimbatore", "kochi"],
    keywords: ["food ingredients supplier Mysore", "chemical supplier Mysuru"],
    faqs: [
      {
        q: "Do you supply ghee flavour for sweets in Mysuru?",
        a: "Yes. Ghee flavour is part of our Indian ethnic flavours range, alongside milk powders and sugars for sweets. Tell us the product and we suggest the form (liquid or powder) to trial.",
      },
      {
        q: "Can food-tech start-ups in Mysuru order small quantities?",
        a: "Yes. Best pricing applies to purchase orders of 100 kg or more, and smaller quantities can be arranged on request for trials.",
      },
    ],
    sources: [{ label: "Karnataka Industries Department: industrial areas", url: "https://industry.karnataka.gov.in/uploads/media_to_upload1744089164.pdf" }],
  },
  {
    slug: "chennai",
    name: "Chennai",
    state: "Tamil Nadu",
    stateSlug: "tamil-nadu",
    region: "South India",
    batch: 1,
    about:
      "Chennai is South India's biggest port and one of the country's oldest manufacturing cities. The Guindy Industrial Estate, set up in 1958, is often described as India's first, and the city has kept a strong base of food, beverage, confectionery and pharma plants alongside its automobile industry. Filter coffee, idli and dosa batters, pickles and snacks are all made on an industrial scale here.",
    local: [
      "SIDCO estates at Guindy, Ambattur, Thirumazhisai, Kakkalur and Perungudi hold many small and medium food units. SIPCOT's larger parks at Irungattukottai, Sriperumbudur, Oragadam and Gummidipoondi host bigger plants along the highways to Bengaluru and Andhra Pradesh. Port access makes Chennai a gateway for imported ingredients into the south.",
      "Beverage and confectionery plants typically buy sweeteners, food acids, gums and flavours. Batter, pickle and ready-to-cook makers need preservatives, acidity regulators, starches and gums. Bakeries and biscuit lines use leavening agents, emulsifiers and cocoa. Coffee and tea brands buy non-dairy creamers and milk powders, and pharma units look for pharmacopoeia-grade sugars and polyols.",
    ],
    areas: ["Guindy", "Ambattur", "Thirumazhisai", "Kakkalur", "Perungudi", "SIPCOT Irungattukottai", "SIPCOT Sriperumbudur", "SIPCOT Oragadam", "SIPCOT Gummidipoondi"],
    focus: ["beverages", "confectionery", "ready-to-eat", "sauces-condiments", "pharma"],
    families: ["sweeteners", "gums", "acids-preservatives", "cocoa-powder", "polyols"],
    near: ["bengaluru", "coimbatore", "vijayawada", "hyderabad"],
    keywords: ["chemical supplier Chennai", "food ingredients supplier Tamil Nadu"],
    faqs: [
      {
        q: "Which preservatives do pickle and batter makers in Chennai use?",
        a: "Pickle makers commonly use sodium benzoate, acetic or citric acid; batter makers sometimes use acidity regulators and preservatives permitted for the category. Check FSSAI limits for your product; we supply food-grade grades with their COA.",
      },
      {
        q: "Do you supply SIPCOT Sriperumbudur and Oragadam?",
        a: "Yes. We supply manufacturers in Chennai's SIDCO estates and the SIPCOT parks at Irungattukottai, Sriperumbudur, Oragadam and Gummidipoondi.",
      },
    ],
    sources: [{ label: "SIPCOT: industrial parks", url: "https://sipcotweb.tn.gov.in/industrial-parks" }],
  },
  {
    slug: "coimbatore",
    name: "Coimbatore",
    state: "Tamil Nadu",
    stateSlug: "tamil-nadu",
    region: "South India",
    batch: 1,
    about:
      "Coimbatore is western Tamil Nadu's industrial centre, best known for textiles, pumps and engineering. Its food economy is just as distinctive: the district industrial profile notes that the region accounts for about half of Tamil Nadu's poultry, and lists flour mills, coconut processing and dairy among its industries. The nearby Namakkal and Tiruppur belts strengthen the poultry and feed trades further.",
    local: [
      "SIDCO estates at Kurichi, Malumichampatti and Kalapatti hold many small manufacturers, and SIPCOT's park at Pollachi lies to the south, in the middle of the coconut country. Food plants include flour and rava mills, poultry and egg processors, coconut-oil and desiccated-coconut units, dairies and bakeries. Pollachi is one of India's main coconut markets.",
      "Poultry and meat processors typically buy food-grade phosphates such as STPP, binders, starches and savoury flavours. Flour mills need fortification premixes and gluten. Coconut processors may use stabilisers, emulsifiers and preservatives for coconut milk and powder. Dairies buy cultures, stabilisers and milk powders, and bakeries use yeast, emulsifiers and leavening agents.",
    ],
    areas: ["SIDCO Kurichi", "SIDCO Malumichampatti", "SIDCO Kalapatti", "SIPCOT Pollachi"],
    focus: ["meat-poultry", "dairy", "bakery", "food-processing"],
    families: ["food-additives", "starch", "dairy-ingredients", "bakery-ingredients", "flavours"],
    near: ["kochi", "mysuru", "bengaluru", "chennai"],
    keywords: ["chemical supplier Coimbatore", "food ingredients supplier Coimbatore"],
    faqs: [
      {
        q: "Do you supply STPP to poultry processors in Coimbatore?",
        a: "Yes. Sodium tripolyphosphate (STPP, INS 451(i)) is in our catalogue as a food-grade phosphate. Use it within FSSAI limits for meat and poultry products.",
      },
      {
        q: "Do you supply Pollachi coconut processors?",
        a: "Yes. We supply stabilisers, emulsifiers, preservatives and other food ingredients to processors in Pollachi from Delhi.",
      },
    ],
    sources: [{ label: "DC-MSME: District Industrial Profile, Coimbatore", url: "https://dcmsme.gov.in/dips/2016-17/dip.coimbatore.2015.16.pdf" }],
  },
  {
    slug: "hyderabad",
    name: "Hyderabad",
    state: "Telangana",
    stateSlug: "telangana",
    region: "South India",
    batch: 1,
    about:
      "Hyderabad is one of India's main pharma and life-science centres, and it also has a large and varied food industry. Biryani, haleem, pickles and bakery biscuits give the city its own food identity, while poultry, rice and spice farming across Telangana feed processing plants. Buyers here often handle both pharmacopoeia and food grades, sometimes in the same plant.",
    local: [
      "The Rangareddy district profile lists the industrial development areas at Patancheru, Jeedimetla, Cherlapally, Nacharam, Uppal, Mallapur, Kukatpally and Kattedan, with Kattedan noted for food processing. Pharma clusters spread along the Patancheru and Bollaram belt. Nizamabad, known for turmeric, has a Mega Food Park under the Ministry of Food Processing Industries scheme.",
      "Pharma and nutraceutical units typically buy pharmacopoeia-grade sucrose, sorbitol, maltodextrin and calcium salts. Bakeries, including the city's famous biscuit makers, need leavening agents, emulsifiers, milk powders and flavours. Pickle and masala makers buy preservatives, acids and anti-caking agents. Poultry and ready-meal processors look for phosphates, starches and savoury flavours.",
    ],
    areas: ["IDA Patancheru", "IDA Jeedimetla", "IDA Cherlapally", "IDA Nacharam", "IDA Uppal", "IDA Mallapur", "IDA Kattedan", "IDA Kukatpally"],
    focus: ["pharma", "bakery", "sauces-condiments", "meat-poultry"],
    families: ["sweeteners", "polyols", "food-additives", "dairy-ingredients", "starch"],
    near: ["vijayawada", "bengaluru", "nagpur", "pune"],
    keywords: ["pharma raw material supplier Hyderabad", "food ingredients supplier Telangana", "chemical supplier Hyderabad"],
    faqs: [
      {
        q: "Do you supply food processors in Kattedan?",
        a: "Yes. We supply food units in Kattedan and Hyderabad's other industrial areas with bakery ingredients, preservatives, starches, gums and flavours, from Delhi.",
      },
      {
        q: "Do you supply pharmacopoeia grades in Hyderabad?",
        a: "Yes, where the catalogue lists them, such as sucrose (IP/BP/USP), sorbitol (IP) and sucralose (USP). The lot's COA is shared with the quotation.",
      },
    ],
    sources: [{ label: "Telangana Industries: Rangareddy district profile", url: "https://industries.telangana.gov.in/Library/District/rangareddy.pdf" }, MOFPI_MFP],
  },
  {
    slug: "visakhapatnam",
    name: "Visakhapatnam",
    state: "Andhra Pradesh",
    stateSlug: "andhra-pradesh",
    region: "South India",
    batch: 1,
    about:
      "Visakhapatnam is Andhra Pradesh's largest city and a major port on the east coast. Its economy is built on steel, shipbuilding, pharma and the sea, and the coast between Vizag and Kakinada is one of India's busiest seafood and aquaculture belts. Food plants here process shrimp and fish, cashew, rice and fruit, and supply the city's growing consumer market.",
    local: [
      "APIIC's list of industrial parks names Autonagar, IDA Parawada, the Jawaharlal Nehru Pharma City at Parawada, the APSEZ at Atchutapuram and Pedagantyada. Pharma units are concentrated around Parawada, while seafood processors and cold stores sit closer to the fishing harbour and along the coast. The port also handles food commodities for the region.",
      "Seafood and shrimp processors typically buy food-grade phosphates, salt blends and antioxidants. Units in the pharma city look for pharmacopoeia-grade sugars, polyols and excipients. Bakeries and snack makers in the city need leavening agents, emulsifiers and seasonings, and beverage and fruit units buy acids, preservatives and sweeteners. Cashew processors may need antioxidants and seasonings for flavoured nuts.",
    ],
    areas: ["Autonagar", "IDA Parawada", "JN Pharma City", "APSEZ Atchutapuram", "Pedagantyada"],
    focus: ["meat-poultry", "pharma", "snacks-namkeen", "beverages"],
    families: ["food-additives", "polyols", "sweeteners", "acids-preservatives", "flavours"],
    near: ["vijayawada", "bhubaneswar", "hyderabad"],
    keywords: ["chemical supplier Vizag", "food ingredients supplier Visakhapatnam"],
    faqs: [
      {
        q: "Do you supply phosphates to seafood processors in Visakhapatnam?",
        a: "Yes. Food-grade STPP and other phosphates are in our catalogue for processors in India. Use them within FSSAI limits for fish and seafood products.",
      },
      {
        q: "Do you supply JN Pharma City, Parawada?",
        a: "Yes. We supply pharmacopoeia-grade sugars, sorbitol and other catalogue grades to units in Parawada, with the lot's COA.",
      },
    ],
    sources: [{ label: "APIIC: list of industrial parks", url: "https://apiic.in/plug-and-play-infrastructure-policy/assets/images/List%20of%20IPs.pdf" }],
  },
  {
    slug: "vijayawada",
    name: "Vijayawada",
    state: "Andhra Pradesh",
    stateSlug: "andhra-pradesh",
    region: "South India",
    batch: 1,
    about:
      "Vijayawada sits on the Krishna river at the centre of Andhra Pradesh's richest farming delta. Rice, chillies, mangoes, turmeric and aquaculture all come from the surrounding districts, and nearby Guntur is one of the world's best-known chilli markets. The city is a trading hub, and its food plants process these crops for markets across South India.",
    local: [
      "Manufacturing is spread across Jawahar Autonagar, the industrial parks at Kondapalli and Vijayawada, and the Mallavalli Model Industrial Park in Krishna district, which also has a Mega Food Park under the Ministry of Food Processing Industries scheme. Jaggaiahpeta and Nuzvid, known for mangoes, add more units, and West Godavari district has an aqua-focused Mega Food Park.",
      "Rice mills and packers typically buy anti-caking agents and fortification premixes. Pickle makers, a big local trade, need preservatives, acetic and citric acid, and antioxidants for the oil. Mango pulp and fruit units buy acids, ascorbic acid and pectin. Aquaculture processors need phosphates, and snack makers buy seasonings, starches and antioxidants.",
    ],
    areas: ["Jawahar Autonagar", "IP Kondapalli", "IP Vijayawada", "Mallavalli", "Jaggaiahpeta", "Nuzvid"],
    focus: ["sauces-condiments", "fruit-processing", "food-processing", "snacks-namkeen"],
    families: ["acids-preservatives", "food-additives", "gums", "flavours", "starch"],
    near: ["visakhapatnam", "hyderabad", "chennai"],
    keywords: ["chemical supplier Vijayawada", "food ingredients supplier Andhra Pradesh"],
    faqs: [
      {
        q: "Which preservatives do pickle makers in Vijayawada use?",
        a: "Most often sodium benzoate with acetic or citric acid, chosen for the pickle's acidity and oil content. Use them within FSSAI limits; we supply food-grade grades with their COA.",
      },
      {
        q: "Do you supply the Mallavalli industrial park?",
        a: "Yes. We supply manufacturers in Mallavalli, Kondapalli and Vijayawada's other industrial areas from Delhi.",
      },
    ],
    sources: [
      { label: "APIIC: list of industrial parks", url: "https://apiic.in/plug-and-play-infrastructure-policy/assets/images/List%20of%20IPs.pdf" },
      MOFPI_MFP,
    ],
  },
  {
    slug: "kochi",
    name: "Kochi",
    state: "Kerala",
    stateSlug: "kerala",
    region: "South India",
    batch: 1,
    about:
      "Kochi is Kerala's commercial capital and the historic centre of the spice trade. Seafood, spices, coconut and bakery are its main food industries, and the city's port has made it the base for many of the state's processors. Kerala's bakery culture, with its plum cakes, rusks and puffs, also supports a large number of local bakery manufacturers.",
    local: [
      "Ernakulam district's main industrial areas include the KINFRA Export Promotion Industrial Park and Cochin SEZ at Kakkanad, KINFRA's park at Kalamassery and its food-focused park at Nellad. Seafood processors cluster around Aroor, which has a KINFRA Seafood Park, and along the backwaters. Alappuzha and Palakkad districts each have a Mega Food Park under the Ministry of Food Processing Industries scheme.",
      "Seafood processors selling in India typically buy food-grade phosphates, antioxidants and preservatives. Spice and masala makers need anti-caking agents and seasonings. Coconut processors use stabilisers and emulsifiers for coconut milk and powder. Bakeries buy yeast, cake gels, margarines, cocoa, tutti frutti and flavours, and banana-chip and snack makers look for antioxidants for their frying oil.",
    ],
    areas: ["KINFRA EPIP Kakkanad", "Cochin SEZ", "KINFRA Kalamassery", "KINFRA Nellad", "Aroor"],
    focus: ["meat-poultry", "bakery", "food-processing", "snacks-namkeen"],
    families: ["food-additives", "acids-preservatives", "starch", "gums", "bakery-ingredients"],
    near: ["coimbatore", "mysuru", "bengaluru", "chennai"],
    keywords: ["chemical supplier Kochi", "chemical supplier Kerala", "STPP supplier Kerala", "food ingredients supplier Kerala"],
    faqs: [
      {
        q: "Do you supply STPP to processors in Kerala?",
        a: "Yes. Sodium tripolyphosphate (STPP, INS 451(i)) is in our catalogue as a food-grade phosphate. We sell to businesses in India only; usage levels must follow FSSAI rules for your product.",
      },
      {
        q: "Do you supply bakery ingredients for plum cakes in Kochi?",
        a: "Yes: cake gels and emulsifiers, margarines, invert syrup, caramel (burnt sugar), tutti frutti, cocoa and flavours. The quotation confirms grades and documents.",
      },
    ],
    sources: [
      { label: "District Ernakulam: infrastructure", url: "https://ernakulam.nic.in/en/infrastructure/" },
      { label: "KINFRA: industrial park, Nellad", url: "https://kinfra.org/departments/industrial-park-nelladernakulam" },
      MOFPI_MFP,
    ],
  },
  {
    slug: "kolkata",
    name: "Kolkata",
    state: "West Bengal",
    stateSlug: "west-bengal",
    region: "East and North-East India",
    batch: 1,
    about:
      "Kolkata is eastern India's largest city and its sweets capital: rasogolla, sandesh and mishti doi are made in thousands of shops and, increasingly, in licensed factories that pack for national sale. The city also has a long history of biscuit, bakery, tea and confectionery manufacturing, and it remains the main trading hub for the east and North-East.",
    local: [
      "WBSIDCL lists industrial estates at Taratala, Howrah and Kalyani among others, and the state's Sankrail food parks, Sudha Ras, Kandua and a third phase, are planned specifically for food processing in Howrah district. Biscuit, sweets and bakery plants are spread across Howrah, Dankuni and the northern suburbs, and the port at Kolkata handles food commodities for the region.",
      "Sweet makers typically buy milk powders, sugars, liquid glucose, cardamom and other flavours, and preservatives for packed sweets. Biscuit and bakery units need leavening agents, emulsifiers, cocoa and invert syrup. Tea and beverage brands look for flavours, sweeteners and acids. Mishti doi and dairy producers buy cultures and stabilisers, and snack makers need seasonings and antioxidants.",
    ],
    areas: ["Taratala", "Howrah", "Kalyani", "Sankrail Food Parks", "Dankuni"],
    focus: ["indian-sweets", "bakery", "dairy", "beverages"],
    families: ["dairy-ingredients", "sweeteners", "bakery-ingredients", "flavours", "acids-preservatives"],
    near: ["bhubaneswar", "patna", "guwahati"],
    keywords: ["food ingredients supplier West Bengal", "bakery raw material dealers in Kolkata", "bakery raw material supplier Kolkata", "chemical supplier Kolkata"],
    faqs: [
      {
        q: "Do you supply bakery raw materials in Kolkata?",
        a: "Yes. We are a Delhi-based trader of bakery raw materials and supply bakeries, biscuit and sweets units in Kolkata, Howrah and Dankuni: milk powders, sugars and liquid glucose, yeast and baking powder, emulsifiers and cake gels, flavours and preservatives such as calcium propionate.",
      },
      {
        q: "Do you supply cultures for mishti doi in Kolkata?",
        a: "Yes. Curd and yogurt cultures, stabilisers and milk powders are in our catalogue. Cultures need cold handling, so packing and dispatch details are confirmed with the quotation.",
      },
    ],
    sources: [
      { label: "WBSIDCL: industrial parks", url: "https://www.wbsidcl.in/index.php/parks/industrial-parks" },
      { label: "WBIDC: Sudha Ras food park, Sankrail", url: "https://www.wbidc.com/home/industrial-parks/sudha-ras-food-park" },
    ],
  },
  {
    slug: "bhubaneswar",
    name: "Bhubaneswar",
    state: "Odisha",
    stateSlug: "odisha",
    region: "East and North-East India",
    batch: 1,
    about:
      "Bhubaneswar is Odisha's capital and, with Cuttack next door, the centre of the state's consumer market. Odisha grows rice across most of its land and has a long coastline with fisheries and shrimp farming, so the food industry is built on rice mills, seafood, dairy and a growing packaged-food and bakery trade. The city's chhena-based sweets, such as rasagola and chhena poda, are a local speciality.",
    local: [
      "Khordha district lists industrial estates at Mancheswar, Rasulgarh, Bhagabanpur and Chandaka, the Khurda Industrial Estate, and a food park at Khurda. The district also has a Mega Food Park listed as under implementation in the Ministry of Food Processing Industries list, and Rayagada district in the south has another. Cuttack's estates add more food and bakery units.",
      "Sweet makers typically buy milk powders, sugars and flavours. Bakeries need yeast, emulsifiers, leavening agents and cake gels. Rice processors and flaked-rice makers may need anti-caking agents and fortification premixes. Seafood processors buy phosphates and preservatives, dairies look for cultures and stabilisers, and snack makers need seasonings and antioxidants.",
    ],
    areas: ["Mancheswar", "Rasulgarh", "Bhagabanpur", "Chandaka", "Khurda Industrial Estate", "Khurda Food Park"],
    focus: ["indian-sweets", "bakery", "dairy", "food-processing"],
    families: ["dairy-ingredients", "bakery-ingredients", "sweeteners", "food-additives", "flavours"],
    near: ["visakhapatnam", "kolkata", "vijayawada"],
    keywords: ["chemical supplier Bhubaneswar", "food ingredients supplier Odisha"],
    faqs: [
      {
        q: "Do you supply Cuttack as well as Bhubaneswar?",
        a: "Yes. We supply manufacturers in Bhubaneswar, Cuttack and the rest of Odisha from Delhi.",
      },
      {
        q: "Which ingredients do chhena sweet makers in Bhubaneswar buy?",
        a: "Usually milk powders, sugars, cardamom and other flavours, and, for packed sweets, preservatives within FSSAI limits. We confirm grades and documents with the quotation.",
      },
    ],
    sources: [{ label: "District Khordha: industries", url: "https://khordha.odisha.gov.in/node/108676" }, MOFPI_MFP],
  },
  {
    slug: "guwahati",
    name: "Guwahati",
    state: "Assam",
    stateSlug: "assam",
    region: "East and North-East India",
    batch: 1,
    about:
      "Guwahati is the gateway to the North-East and the main trading centre for eight states. Assam is India's largest tea-growing state, and the region also produces rice, fruit, ginger and other spices. The city's food industry includes tea packers, bakeries, biscuit and noodle plants, beverage bottlers and fruit processors serving the North-East market, where long supply lines make dependable sourcing important.",
    local: [
      "Assam's industries department lists the Bamunimaidam Industrial Estate, set up in 1958, Kalapahar, and the Export Promotion Industrial Park at Amingaon on the north bank among the state's existing industrial infrastructure. Nalbari district, west of the city, has a Mega Food Park under the Ministry of Food Processing Industries scheme. Many units also sit along the national highway towards Jorabat and Sonapur.",
      "Bakeries and biscuit units typically buy leavening agents, emulsifiers, milk powders and flavours. Noodle makers need gums, emulsifiers and seasonings. Beverage and juice units buy sweeteners, acids and preservatives. Tea packers and ready-tea brands may look for flavours, milk powders and non-dairy creamers. Fruit, ginger and pickle processors use acids, preservatives and pectin.",
    ],
    areas: ["Bamunimaidam", "Kalapahar", "EPIP Amingaon", "Jorabat", "Sonapur"],
    focus: ["bakery", "noodles-pasta", "beverages", "fruit-processing"],
    families: ["bakery-ingredients", "emulsifiers", "sweeteners", "acids-preservatives", "flavours"],
    near: ["kolkata", "patna", "bhubaneswar"],
    keywords: ["chemical supplier Guwahati", "food ingredients supplier Assam", "food ingredients supplier North East India"],
    faqs: [
      {
        q: "Do you supply other North-Eastern states from Guwahati?",
        a: "We supply businesses across the North-East from Delhi, not from a Guwahati stock point. Delivery time depends on your location. We confirm it with your quotation.",
      },
      {
        q: "Which ingredients do noodle makers in Guwahati buy?",
        a: "Typically gums such as guar or CMC, emulsifiers, potassium carbonate, seasoning blends and flavours. Share the noodle type for matching grades.",
      },
    ],
    sources: [{ label: "Assam Industries: existing industrial infrastructure", url: "https://industries.assam.gov.in/portlet-innerpage/existing-industrial-infrastructure-in-assam" }, MOFPI_MFP],
  },
  {
    slug: "patna",
    name: "Patna",
    state: "Bihar",
    stateSlug: "bihar",
    region: "East and North-East India",
    batch: 1,
    about:
      "Patna is Bihar's capital and its largest consumer market. Bihar is known for makhana and Shahi litchi, both with GI tags, and for a strong dairy cooperative network. The city's food makers produce biscuits, bread, sweets such as khaja and thekua, namkeen and packaged dairy, and increasingly makhana snacks sold across India.",
    local: [
      "BIADA, the state's industrial development authority, runs the Patliputra Industrial Area of about 104 acres in the city, with estates at Fatuha and Bihta and the Mega Industrial Park at Bihta, about 704 acres. Hajipur, across the Ganga, has another industrial area and food units of its own. Many plants here are new, and they often look for one supplier who can cover several product families.",
      "Bakeries and biscuit units typically buy yeast, leavening agents, emulsifiers, milk powders and flavours. Makhana snack makers need seasonings, flavours and antioxidants for roasting oil. Dairies buy cultures, stabilisers and milk powders. Sweet makers use sugars, liquid glucose and flavours, and litchi and fruit processors buy citric acid, preservatives and pectin.",
    ],
    areas: ["Patliputra Industrial Area", "Fatuha", "Bihta", "Mega Industrial Park Bihta", "Hajipur"],
    focus: ["bakery", "snacks-namkeen", "dairy", "fruit-processing"],
    families: ["bakery-ingredients", "dairy-ingredients", "sweeteners", "flavours", "acids-preservatives"],
    near: ["kolkata", "lucknow", "kanpur"],
    keywords: ["chemical supplier Patna", "food ingredients supplier Bihar", "bakery raw material Patna"],
    faqs: [
      {
        q: "Do you supply seasonings for makhana snacks in Patna?",
        a: "Yes. We supply seasoning blends, savoury and Indian ethnic flavours, MSG and I+G, and antioxidants to snack makers in Bihar from Delhi.",
      },
      {
        q: "Do you supply Bihta and Hajipur?",
        a: "Yes. We supply manufacturers in Bihta, Hajipur, Fatuha and the Patliputra Industrial Area.",
      },
    ],
    sources: [{ label: "BIADA: industrial areas", url: "https://biada1.bihar.gov.in/" }],
  },
];
