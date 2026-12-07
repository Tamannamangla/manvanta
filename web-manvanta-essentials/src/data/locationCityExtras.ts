/**
 * One more paragraph and one more local FAQ for each city page, written for that city only,
 * so every page carries at least 300 words of its own text (owner's spec, 7 Dec 2026).
 * Food facts are well-documented local specialities; no customers, companies or delivery times.
 * Relative imports only (loaded by vite.config.ts).
 */
import type { FAQ } from "./locationTypes";

export const CITY_EXTRAS: Record<string, { text: string; faq: FAQ }> = {
  delhi: {
    text: "Delhi's food trade is shaped by Old Delhi's wholesale markets, from Khari Baoli for spices and dry fruit to the grain and sugar markets nearby, and by a huge daily demand for bread, sweets, namkeen and dairy across the capital. Many NCR manufacturers produce for national brands as well as their own labels, so the same buyer may need a pharmacopoeia sugar one week and a bakery emulsifier the next. Because our base is in the city, Delhi buyers can discuss grades, documents and schedules with us directly before they order.",
    faq: {
      q: "Do you supply the Old Delhi markets and small units in Delhi?",
      a: "Yes. We supply manufacturers and small food units across Delhi, including the areas around Khari Baoli, Lawrence Road and Wazirpur. Share your requirement for a quotation.",
    },
  },
  ludhiana: {
    text: "Punjab's pinni, panjiri and other winter sweets, its lassi and its tandoori breads all depend on the wheat, ghee and milk that surround Ludhiana. The city's bakeries supply rusks and biscuits to towns across the state, and many of them work on thin margins, so getting the leavening balance and fat right on every batch matters. Punjab Agricultural University, also in Ludhiana, runs food-technology courses, and graduates from it work in many of the district's plants.",
    faq: {
      q: "Do you supply leavening agents for rusk makers in Ludhiana?",
      a: "Yes. Sodium bicarbonate, ammonium bicarbonate, SAPP and baking powder are in our catalogue. Send your rusk and biscuit volumes for a quotation with documents.",
    },
  },
  amritsar: {
    text: "Amritsari kulcha, papad and wadiyan, pinni and the city's famous lassi are known across India, and many of these products are now packed for sale beyond Punjab. Moving from a shop kitchen to packed retail usually raises new questions about shelf life, moisture and labelling. Papad and wadiyan makers, for example, look at drying, salts and spice treatment, while packed sweets need careful control of water activity and approved preservatives within FSSAI limits.",
    faq: {
      q: "Do you supply papad makers in Amritsar?",
      a: "Yes. Papad and wadiyan makers can order sodium bicarbonate, starches and preservatives from our catalogue, used within FSSAI limits. Send your recipe needs for matching grades.",
    },
  },
  chandigarh: {
    text: "The tricity has one of North India's highest concentrations of gyms, cafes and health-food stores, and Panjab University and the institutes in Mohali add a steady stream of food-technology and nutrition graduates. That combination has produced many small protein, snack-bar and beverage brands that start with contract manufacturing in Mohali, Derabassi or Baddi before moving to their own plants. Such brands often need several grades in small first lots while their recipes are still changing.",
    faq: {
      q: "Do you supply sweeteners for protein bars and drinks in Mohali?",
      a: "Yes. Sucralose, stevia, erythritol, sorbitol and maltitol are in our catalogue, along with whey and plant proteins. Send your formula needs for grades and a quotation.",
    },
  },
  karnal: {
    text: "Karnal's basmati country around Taraori is one of the best-known rice regions in India, and the town also hosts national research institutes for dairy and wheat. Paneer, khoya and ghee from Karnal's dairies reach Delhi daily, and highway dhabas and sweet shops along the GT Road create steady local demand. Because Karnal is close to Delhi, many buyers combine several small lines, such as cultures, flavours and preservatives, into one order to keep stock low.",
    faq: {
      q: "Do you supply ghee flavour and paneer coagulants in Karnal?",
      a: "Ghee flavours and food acids such as citric acid, used to set paneer, are in our catalogue. We confirm the grade and documents with your quotation.",
    },
  },
  panipat: {
    text: "Panipat's pickles, murabba and papad are sold in many North Indian markets, and the district's small food units often grow out of family recipes. As these makers move into supermarkets and online sales, they need consistent acidity, longer shelf life and clear ingredient labels. The city's mills also grind atta and besan for the NCR, and some pack them under their own brand, which brings fortification and packaging questions of its own.",
    faq: {
      q: "Do you supply ingredients for murabba and squash makers in Panipat?",
      a: "Yes. Citric acid, potassium sorbate, sodium benzoate, sugars and pectin are in our catalogue. Use preservatives within FSSAI limits for the product.",
    },
  },
  baddi: {
    text: "Many Baddi plants make products for several brand owners at once under loan-licence or contract arrangements, so the same unit may run a cough syrup, an effervescent sachet and a nutraceutical powder in one month. That makes documentation as important as price: buyers ask for the grade standard, the certificate of analysis for each lot and the country of origin before they approve a material. Seasonal snow on the hill roads also makes some buyers plan stock earlier in winter.",
    faq: {
      q: "Can you send a certificate of analysis before a Baddi plant approves a material?",
      a: "Yes. We share the specification and the certificate of analysis for the lot with the quotation, so your quality team can approve it before the purchase order.",
    },
  },
  haridwar: {
    text: "Haridwar's estates grew quickly after Uttarakhand's industrial policy brought national brands to the state, and the district now makes toothpaste, biscuits, noodles, juices, ayurvedic tonics and herbal products side by side. Roorkee, home to IIT Roorkee, adds technical talent and its own industrial estate. Ayurvedic tonics and herbal syrups use large volumes of sugar, glycerine and sorbitol, while oral-care and confectionery lines lean on polyols and sweeteners.",
    faq: {
      q: "Do you supply sorbitol and glycerine to ayurvedic syrup makers in Haridwar?",
      a: "Yes. IP-grade sorbitol and glycerine are in our catalogue, along with pharmacopoeia sugars. The lot's certificate of analysis comes with the quotation.",
    },
  },
  jaipur: {
    text: "Jaipur's sweet calendar peaks around Teej, Raksha Bandhan, Diwali and Makar Sankranti, when ghewar, feeni, gajak and mawa sweets are made in large volumes for a few weeks. Seasonal peaks like these mean many units plan ingredient stock well before the festival rather than buying weekly. The city's dry-fruit and spice trade also supplies namkeen makers across the state, and Jaipur is a major tourist market for packed sweets and snacks.",
    faq: {
      q: "Can Jaipur sweet makers order ahead of the festival season?",
      a: "Yes. Send your festival requirement early with quantities and the dates you need the material. Dispatch timing is as per your requirement and confirmed with your quotation.",
    },
  },
  lucknow: {
    text: "Lucknow is known for Awadhi cooking: kebabs, biryani, kulfi, malai makhan and sweets such as revri, and many of these dishes are now sold as frozen, ready-to-cook or packed products. Turning a slow-cooked gravy or a kebab into something that survives freezing, reheating or a shelf needs the right starches, gums and stabilisers. The CSIR Central Institute of Medicinal and Aromatic Plants and other research bodies in the city also support herbal and nutraceutical start-ups.",
    faq: {
      q: "Do you supply ingredients for frozen kebabs and snacks in Lucknow?",
      a: "Yes. Binders, modified starches, gums, food-grade phosphates and savoury flavours are in our catalogue. Share your product and process for matching grades.",
    },
  },
  kanpur: {
    text: "Kanpur's trading markets, such as the Collectorganj grain market, have long supplied food materials to the wider Ganga plain, and the city is home to the National Sugar Institute and the Harcourt Butler Technical University, both with food-technology roots. Its confectionery, pan masala, mouth-freshener and edible-oil makers work at high volumes, so steady quality from lot to lot matters more than anything else.",
    faq: {
      q: "Do you supply sweeteners and flavours for mouth-freshener makers in Kanpur?",
      a: "Yes. Sucralose, menthol, other flavours and sugars are in our catalogue. Use sweeteners within FSSAI limits for the product category.",
    },
  },
  mumbai: {
    text: "Mumbai's food culture, from vada pav and pav bhaji to its Irani bakeries and modern cafe chains, keeps bakeries and snack makers busy across the region. The city is also where many food brands keep their head offices, purchase teams and quality laboratories, even when the plant is in Gujarat or the Deccan. Space is short in the island city, so buyers usually keep tight stock and order on a regular schedule.",
    faq: {
      q: "Do you supply ingredients for pav and bread bakeries in Mumbai?",
      a: "Yes. Yeast, bread improvers, emulsifiers such as SSL and DATEM, and calcium propionate are in our catalogue. Send your daily volumes for a quotation.",
    },
  },
  pune: {
    text: "Pune's bakeries are famous for Shrewsbury biscuits, nankhatai and mawa cakes, and the city's sweet makers produce bakarwadi, chikki and shrikhand for markets across Maharashtra. Lonavala chikki and fudge are sold to travellers on the Mumbai–Pune road. Many newer brands in Pune sell online first, so shelf life, packaging and consistent taste from batch to batch matter from the start.",
    faq: {
      q: "Do you supply liquid glucose for chikki makers near Pune?",
      a: "Yes. Liquid glucose and sugars are in our catalogue, along with flavours. Send your monthly volumes for grades and a quotation.",
    },
  },
  nashik: {
    text: "Nashik's grape harvest runs mostly from January to April, and the onion crop is traded through Lasalgaon, one of Asia's largest onion markets. Raisin making, wine, juice, dehydrated onion and vegetable powders all follow this calendar, so plants buy acids, preservatives and processing aids in seasonal peaks. The wineries have also made Nashik a tourist destination, which has added cafes, bakeries and packed-snack makers.",
    faq: {
      q: "Do you supply sodium metabisulphite in Nashik?",
      a: "Yes. Food-grade sodium metabisulphite is in our catalogue. Use it within FSSAI limits for the product; the certificate of analysis comes with the quotation.",
    },
  },
  nagpur: {
    text: "Nagpur oranges carry a GI tag, and the season brings a burst of juice, squash, barfi and candy production. The city's famous santra barfi and sweet makers, along with namkeen and bakery units, serve Vidarbha and neighbouring states. Being at the centre of India's road and rail network, Nagpur is also a stocking point for distributors, so some buyers here purchase for resale to smaller manufacturers in surrounding districts.",
    faq: {
      q: "Do you supply flavours for orange barfi and sweets in Nagpur?",
      a: "Yes. Fruit flavours, sugars and milk powders are in our catalogue. Send your product details for matching grades.",
    },
  },
  ahmedabad: {
    text: "Gujarati snacks such as khaman, dhokla, thepla, fafda and chakri are now made in large volumes for packed retail brands. Dhokla and khaman depend on precise leavening with sodium bicarbonate and citric acid, and packed thepla and khakhra need the right fats and preservatives for shelf life. Ahmedabad's Manek Chowk and other food markets keep the street-food tradition alive alongside the factories.",
    faq: {
      q: "Do you supply citric acid and soda for dhokla and khaman makers in Ahmedabad?",
      a: "Yes. Citric acid, sodium bicarbonate and other leavening agents are in our catalogue. Send your monthly volumes for a quotation.",
    },
  },
  surat: {
    text: "Surat is known for its own food culture: locho, ghari, undhiyu and Surati farsan, with ghari sweets made in large quantities around Chandani Padvo. The city's fast-growing population has drawn many packed-food and bakery brands, and the textile trade means buyers are used to quick decisions and regular schedules. South Gujarat's sugar cooperatives and mango orchards around Valsad and Navsari add seasonal processing work.",
    faq: {
      q: "Do you supply ingredients for ghari and Surati sweets?",
      a: "Yes. Milk powders, sugars, ghee flavour and preservatives used within FSSAI limits are in our catalogue. Share your recipe needs for matching grades.",
    },
  },
  vadodara: {
    text: "Vadodara is known for its sev usal, and the city's Maharaja Sayajirao University runs food and nutrition programmes that feed the region's industry. With Anand's dairy institutions close by, many quality professionals in the area have a dairy background, and they bring the same document-first approach to the pharma and food units they now work in.",
    faq: {
      q: "Do you supply stabilisers for ice-cream plants around Vadodara?",
      a: "Yes. Stabiliser and emulsifier systems, gums such as guar and CMC, and milk powders are in our catalogue. Send your mix details for matching grades.",
    },
  },
  "ankleshwar-bharuch": {
    text: "Bharuch district's industry spreads well beyond Ankleshwar: Dahej has one of Gujarat's biggest petrochemical and chemical regions, Jhagadia hosts large chemical and pharma plants, and Panoli adds smaller units. For food-grade and excipient buyers in this mixed environment, segregation and documents matter: they want each material clearly labelled with its grade, standard and lot number, kept apart from technical-grade chemicals.",
    faq: {
      q: "Do you supply Dahej and Jhagadia?",
      a: "Yes. We supply food-grade and pharmacopoeia-grade materials to units in Dahej, Jhagadia and Panoli, as well as Ankleshwar, from Delhi.",
    },
  },
  rajkot: {
    text: "Gondal, near Rajkot, is known for namkeen and snacks, and Saurashtra's groundnut chikki, ganthiya and chevdo are sold across Gujarat. The region's farmers also grow cumin, sesame and cotton, and Gondal's agricultural market is one of the largest in the state. Many snack makers here fry in groundnut or cotton-seed oil, so shelf life depends heavily on keeping that oil from turning rancid.",
    faq: {
      q: "Do you supply seasonings for ganthiya and chevdo makers in Rajkot?",
      a: "Yes. Seasoning blends, MSG, I+G and anti-caking agents are in our catalogue. Send your flavour needs for matching grades.",
    },
  },
  indore: {
    text: "Indore's Sarafa and Chappan Dukan food streets are famous for poha, jalebi, sabudana khichdi and garadu, and the city's sev and namkeen are sold across India. Ratlam's GI-tagged Ratlami sev is made about 130 km away. Many namkeen makers in the region use sev made from besan, so the right raising agents, seasonings and frying-oil antioxidants make a direct difference to crunch and shelf life.",
    faq: {
      q: "Do you supply antioxidants for sev makers in Indore and Ratlam?",
      a: "Yes. Food-grade TBHQ and BHA are in our catalogue for frying oil, used within FSSAI limits. The certificate of analysis comes with the quotation.",
    },
  },
  bhopal: {
    text: "Bhopal's food tradition mixes Mughlai cooking with Malwa's poha and jalebi, and the city's markets around Chowk Bazaar sell sweets and snacks made locally. Madhya Pradesh is one of India's largest wheat and soybean states, so flour, dal and soy processing dominate the wider region. Many dairies across the state collect milk through cooperatives, and the capital's growing population supports bakeries and beverage plants.",
    faq: {
      q: "Do you supply soy proteins in Bhopal?",
      a: "Yes. Soy flours, textured soy protein and soy protein isolate are in our catalogue. Send your application for matching grades and documents.",
    },
  },
  bengaluru: {
    text: "Bengaluru's darshinis, coffee culture and bakeries, with their famous honey cakes, puffs and Mysore pak, sit alongside India's largest cluster of food start-ups. The Indian Institute of Science and many food-technology programmes support product development, and the city has many cloud kitchens and quick-commerce dark stores. Brands launching online often run small batches first, so they value suppliers who can supply trial lots alongside full orders.",
    faq: {
      q: "Can Bengaluru food start-ups order trial quantities?",
      a: "Yes. Best pricing applies to purchase orders of 100 kg or more, and smaller quantities can be arranged on request for trials. Share your requirement for a quotation.",
    },
  },
  mysuru: {
    text: "Mysuru is the home of Mysore pak, and the city's Devaraja Market sells sweets, spices, sandalwood and silk to visitors from across India. Mysuru district grows paddy, coconut and sugarcane, and the nearby hill districts grow coffee and spices. The presence of CFTRI means many local food entrepreneurs have tested their products in its pilot plants, so they often know exactly which ingredient grade they need.",
    faq: {
      q: "Do you supply ingredients for Mysore pak makers?",
      a: "Yes. Ghee flavour from our Indian ethnic flavours range, sugars and liquid glucose are in our catalogue. Send your batch sizes for a quotation.",
    },
  },
  chennai: {
    text: "Chennai's food habits shape its factories: idli and dosa batter, filter-coffee decoction, murukku, pickles, podi and sweets such as Mysore pak and badam halwa are all made at industrial scale for the city's homes and offices. Ready batters and chutneys are especially sensitive to spoilage, so acidity, preservatives and cold-chain handling are central. The city's many hotels, restaurants and caterers also buy bakery and dessert ingredients.",
    faq: {
      q: "Do you supply ingredients for idli and dosa batter makers in Chennai?",
      a: "Yes. Food acids, approved preservatives used within FSSAI limits and starches are in our catalogue. Share your product and shelf-life target for matching grades.",
    },
  },
  coimbatore: {
    text: "Coimbatore's vegetarian restaurants, its sweets and its coconut-based snacks reflect the farm country around it. Tiruppur's knitwear industry nearby brings a large working population, and Pollachi and Udumalpet supply coconuts, vegetables and milk. Egg and poultry production in the wider Kongu region is among the largest in India, which supports feed mills, egg-powder and meat-processing units.",
    faq: {
      q: "Do you supply desiccated coconut and coconut milk processors near Coimbatore?",
      a: "Yes. Stabilisers, emulsifiers and preservatives used within FSSAI limits are in our catalogue for coconut milk and powder. Share your process for matching grades.",
    },
  },
  hyderabad: {
    text: "Hyderabad's Irani cafes made Osmania biscuits and chai famous, and its bakeries produce fruit biscuits, dil-khush and puffs at scale. Haleem season during Ramzan brings a sharp rise in demand for meat, wheat, ghee and spices. Genome Valley and the city's pharma clusters add a large demand for excipient-grade materials, so many local suppliers serve both food and pharma buyers.",
    faq: {
      q: "Do you supply ingredients for Osmania and fruit biscuit makers in Hyderabad?",
      a: "Yes. Leavening agents, emulsifiers, milk powders, invert syrup and fruit flavours are in our catalogue. Send your monthly volumes for a quotation.",
    },
  },
  visakhapatnam: {
    text: "Visakhapatnam's coast lands fish and shrimp that feed processors across the district, and the Araku valley in the hills grows coffee that has gained recognition across India. The city's sweets include Andhra specialities such as pootharekulu from nearby Atreyapuram and kaja from Kakinada. Seafood plants here work in seasons, with peaks after the fishing ban each year, so planning stock around the season is common.",
    faq: {
      q: "Do you supply antioxidants for seafood and fish processors in Visakhapatnam?",
      a: "Yes. Food-grade antioxidants and phosphates are in our catalogue for products sold in India, used within FSSAI limits. Documents come with the quotation.",
    },
  },
  vijayawada: {
    text: "Andhra pickles such as avakaya, gongura and lemon pickle are made in large volumes around Vijayawada and Guntur, and the region's sweets include bobbatlu and kaja. Guntur sannam chillies carry a GI tag, and Krishna district's mangoes, including the Banginapalli variety, feed pulp and pickle units. The pickle season peaks in April and May when raw mangoes arrive, so buyers plan acids, salt and oil-friendly preservatives in advance.",
    faq: {
      q: "Do you supply ingredients for mango pickle makers in Vijayawada?",
      a: "Yes. Acetic and citric acid, sodium benzoate and antioxidants are in our catalogue. Use preservatives within FSSAI limits for pickles; documents come with the quotation.",
    },
  },
  kochi: {
    text: "Kerala's food industry is closely tied to its spices: pepper, cardamom, nutmeg and ginger from the hill districts are traded through Kochi, and the Spices Board is headquartered in the city. Coconut oil, banana chips, halwa and appam batter are made for markets across the state and for Malayali communities elsewhere in India. Monsoon humidity makes moisture control and anti-caking especially important for powders and spice blends.",
    faq: {
      q: "Do you supply anti-caking agents for spice blends in Kochi?",
      a: "Yes. Silica powder and tricalcium phosphate are in our catalogue for powders and masalas. Use them within FSSAI limits for the product.",
    },
  },
  kolkata: {
    text: "Kolkata's sweet shops make rasogolla, sandesh, mishti doi and nolen gur sweets, which peak in winter when date-palm jaggery arrives. The city also has a long tradition of biscuits, cakes and Christmas plum cakes around Bow Barracks and New Market, and its street foods, such as phuchka and kathi rolls, support makers of sauces, chutneys and breads. Many sweet makers now pack tinned and vacuum-packed rasogolla for longer shelf life.",
    faq: {
      q: "Do you supply ingredients for packed rasogolla makers in Kolkata?",
      a: "Yes. Sugars, liquid glucose, milk powders and food acids are in our catalogue. Use any preservative within FSSAI limits for the product category.",
    },
  },
  bhubaneswar: {
    text: "Odisha's food culture includes chhena poda, rasagola from Pahala on the Bhubaneswar–Cuttack road, and the mahaprasad of Puri's Jagannath temple. Odisha rasagola carries a GI tag. The state is a major rice and seafood producer, and Bhubaneswar's growth as a capital and education centre has drawn bakeries, dairies and packed-food makers that serve the eastern coast.",
    faq: {
      q: "Do you supply sweet makers at Pahala near Bhubaneswar?",
      a: "Yes. We supply sweet makers on the Bhubaneswar–Cuttack road, including Pahala, with sugars, milk powders and flavours from Delhi.",
    },
  },
  guwahati: {
    text: "Assam's tea gardens make Guwahati a major tea auction centre, and the city is the main market for packed foods across the North-East. Local foods such as pitha, laru, jolpan and Assamese pickles are increasingly sold packed, and the region's ginger, pineapple, oranges and joha rice offer processing opportunities. Heavy monsoon rain and humidity make moisture-proof packing and preservation a constant concern.",
    faq: {
      q: "Do you supply ingredients for pickle and fruit processors in Assam?",
      a: "Yes. Food acids, sugars, pectin and preservatives used within FSSAI limits are in our catalogue. Share your product for matching grades.",
    },
  },
  patna: {
    text: "Bihar's food traditions include litti chokha, khaja from Silao, tilkut from Gaya and the thekua made for Chhath Puja, when demand for flour, jaggery and ghee peaks across the state. Patna is the main trading city, and its markets supply sweet, bakery and namkeen makers in smaller towns. Makhana from the Mithila region is now roasted and flavoured for packed snacks sold across India.",
    faq: {
      q: "Do you supply ingredients for thekua and tilkut makers in Bihar?",
      a: "Yes. Sugars, ghee flavours, leavening agents and milk powders are in our catalogue. Send your festival requirement early so dispatch can be planned with your quotation.",
    },
  },
};
