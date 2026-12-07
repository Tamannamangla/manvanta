/**
 * Location landing pages (/locations/<slug>). Each page names the real industrial areas
 * and industries of one city or state, and the families most bought there. Orders are
 * dispatched from Delhi; no delivery-time promises are made.
 * Relative imports only (loaded by vite.config.ts).
 */
import { CONTACT } from "./products";
import { COMMON_FAQS, COMMON_POINTS, fam, type Landing, type LandingSection } from "./landingKit";
import { INDUSTRIES } from "./industries";

type IndustrySlug = "bakery" | "dairy" | "ice-cream" | "beverages" | "confectionery" | "chocolate" | "food-processing" | "pharma";

interface CityInput {
  slug: string;
  name: string;
  state: string;
  type?: "City" | "State";
  group: "Delhi NCR & North India" | "Across India";
  /** One or two unique sentences about this place. */
  about: string;
  areas: string[];
  focus: IndustrySlug[];
  families: string[];
  near: string[];
  h1?: string;
  title?: string;
  keywords?: string[];
  faqs?: { q: string; a: string }[];
}

const industryOf = (s: IndustrySlug) => {
  const l = INDUSTRIES.find((x) => x.slug === `industries/${s}`);
  if (!l) throw new Error(`Unknown industry ${s}`);
  return l;
};

const familySection = (slug: string): LandingSection => {
  const c = fam(slug);
  return { title: c.name, text: c.summary, family: c, items: c.items.map((i) => ({ ...i, category: c })) };
};

const list = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

/** Meta description for a location page: a first sentence under 160 characters (the industry list
 *  is shortened until it fits, so the fitter never cuts it mid-way), then the areas and documents. */
const locationDescription = (c: CityInput, names: string[], delhi: boolean): string => {
  const tail = delhi ? "supplied across Delhi NCR and India" : "supplied wholesale from Delhi";
  const first =
    ([3, 2, 1] as const)
      .map(
        (n) =>
          `Food ingredients, food chemicals and additives for ${list(names.slice(0, n))} manufacturers in ${c.name}, ${tail}.`,
      )
      .find((s) => s.length <= 160) ??
    `Food ingredients, food chemicals and additives supplied wholesale from Delhi to manufacturers in ${c.name}.`;
  const second = `Supplying ${list(c.areas.slice(0, 3))}, with documents and a quotation usually within 24 hours.`;
  return `${first} ${second}`;
};

const city = (c: CityInput): Landing => {
  const industries = c.focus.map(industryOf);
  const names = industries.map((i) => i.name.toLowerCase());
  const delhi = c.slug === "delhi";
  return {
    kind: "location",
    slug: `locations/${c.slug}`,
    name: c.name,
    group: c.group,
    parent: { name: "Locations", path: "/locations" },
    eyebrow: `Location · ${c.type === "State" ? c.name : `${c.name}, ${c.state}`}`,
    h1: c.h1 ?? `Food ingredients and chemical supplier in ${c.name}`,
    lead: `Wholesale food ingredients, food-grade chemicals and specialty materials for manufacturers in ${c.name}${
      delhi ? ", from our base in North-West Delhi" : ", supplied from Delhi"
    }.`,
    title: c.title ?? `Food Ingredients & Chemical Supplier in ${c.name} | Manvanta`,
    description: locationDescription(c, names, delhi),
    keywords: [
      `food ingredients supplier ${c.name}`,
      `food ingredients supplier in ${c.name}`,
      `chemical supplier ${c.name}`,
      `food chemicals supplier ${c.name}`,
      `food additives supplier ${c.name}`,
      `food raw material supplier ${c.name}`,
      `food grade chemicals ${c.name}`,
      `wholesale food ingredients ${c.name}`,
      `food ingredients wholesaler ${c.name}`,
      `chemical dealer ${c.name}`,
      ...industries.slice(0, 3).map((i) => `${i.name.split(/ [&,]/)[0].toLowerCase()} ingredients supplier ${c.name}`),
      ...(c.keywords ?? []),
      "Manvanta Essentials",
    ].join(", "),
    overviewTitle: `Supplying manufacturers in ${c.name}`,
    intro: [
      c.about,
      delhi
        ? `Clients in Delhi and the NCR can collect or arrange delivery from ${CONTACT.addressLines.join(", ")}. Freight and delivery time are confirmed with each quotation, together with the specifications your quality team needs.`
        : `Orders for ${c.name} are dispatched from Delhi. Freight and delivery time to your site are confirmed with each quotation, together with the specifications and documents your quality team needs.`,
    ],
    sections: c.families.map(familySection),
    industriesTitle: `Industries we supply in ${c.name}`,
    industries: industries.map((i) => ({ name: i.name, text: i.lead, to: `/${i.slug}` })),
    areas: { title: `Areas we supply in and around ${c.name}`, list: c.areas },
    place: { type: c.type ?? "City", name: c.name, state: c.type === "State" ? undefined : c.state },
    points: COMMON_POINTS,
    faqs: [
      {
        q: `Do you supply food ingredients and chemicals in ${c.name}?`,
        a: `Yes. Manvanta Essentials supplies manufacturers in ${c.name}, including ${list(c.areas.slice(0, 4))}. Send the grades and quantities you need and we reply with a written quotation, usually within 24 hours.`,
      },
      ...(c.faqs ?? []),
      delhi
        ? {
            q: "Where is Manvanta Essentials located?",
            a: `Our address is ${CONTACT.address}. We supply businesses across Delhi NCR and the rest of India.`,
          }
        : {
            q: `How are orders delivered to ${c.name}?`,
            a: `Orders are dispatched from Delhi. Freight and delivery time to your site in ${c.name} are confirmed with each quotation.`,
          },
      {
        q: `Which industries in ${c.name} do you supply?`,
        a: `Mainly ${list(names)}, as well as other food manufacturers. See the industry pages for the grades each one uses.`,
      },
      ...COMMON_FAQS,
    ],
    related: c.near.map((s) => `locations/${s}`),
  };
};

const NORTH = "Delhi NCR & North India" as const;
const INDIA = "Across India" as const;

export const LOCATIONS: Landing[] = [
  city({
    slug: "delhi",
    name: "Delhi",
    state: "Delhi NCR",
    group: NORTH,
    h1: "Food ingredients and chemical supplier in Delhi NCR",
    title: "Food Ingredients & Chemical Supplier in Delhi NCR | Manvanta Essentials",
    about:
      "Manvanta Essentials is based in Budhpur, Bijapur, in North-West Delhi. We supply bakeries, namkeen and snack makers, sweet and confectionery units, beverage plants and food processors across Delhi, from Narela and Bawana to Okhla and Patparganj.",
    areas: ["Narela", "Bawana", "Okhla", "Naraina", "Mayapuri", "Wazirpur", "Badli", "Mangolpuri", "Patparganj", "Lawrence Road"],
    focus: ["bakery", "food-processing", "confectionery", "beverages", "dairy"],
    families: ["bakery-ingredients", "dairy-ingredients", "flavours", "starch", "sweeteners", "acids-preservatives"],
    near: ["gurugram", "noida", "ghaziabad", "faridabad", "sonipat"],
    keywords: [
      "food ingredients supplier Delhi NCR",
      "chemical dealers in Delhi",
      "chemical supplier in Delhi",
      "food chemical dealers Delhi",
      "Manvanta Essentials Delhi",
      "bakery raw material Delhi",
      "cocoa powder supplier Delhi",
      "milk powder supplier Delhi",
    ],
  }),
  city({
    slug: "gurugram",
    name: "Gurugram",
    state: "Haryana",
    group: NORTH,
    about:
      "Gurugram and the Manesar belt host packaged-food, beverage and bakery plants alongside central kitchens. We supply them with dairy and plant proteins, emulsifiers, sweeteners, flavours and food-grade chemicals.",
    areas: ["Udyog Vihar", "IMT Manesar", "Sector 37", "Bilaspur", "Sohna Road", "Pataudi"],
    focus: ["beverages", "bakery", "dairy", "food-processing"],
    families: ["dairy-ingredients", "emulsifiers", "sweeteners", "flavours", "gums", "acids-preservatives"],
    near: ["delhi", "faridabad", "haryana", "jaipur"],
    keywords: ["food ingredients supplier Gurgaon", "chemical supplier Gurgaon", "food ingredients Manesar"],
  }),
  city({
    slug: "noida",
    name: "Noida & Greater Noida",
    state: "Uttar Pradesh",
    group: NORTH,
    about:
      "Noida and Greater Noida have a large base of food processing, bakery, dairy and nutrition units along the Yamuna Expressway. We supply proteins, cocoa, gums, starches, sweeteners and processing chemicals.",
    areas: ["Noida Phase I, II and III", "Sector 63", "Sector 80", "Greater Noida Ecotech", "Kasna", "Yamuna Expressway"],
    focus: ["bakery", "dairy", "food-processing", "pharma"],
    families: ["dairy-ingredients", "plant-proteins", "cocoa-powder", "gums", "starch", "food-additives"],
    near: ["delhi", "ghaziabad", "lucknow"],
    keywords: ["food ingredients supplier Noida", "food ingredients supplier Greater Noida", "chemical supplier Noida"],
  }),
  city({
    slug: "ghaziabad",
    name: "Ghaziabad",
    state: "Uttar Pradesh",
    group: NORTH,
    about:
      "Ghaziabad's industrial areas include bakery, confectionery, namkeen and dairy units close to Delhi. We supply bakery ingredients, sugars and syrups, flavours, emulsifiers and preservatives.",
    areas: ["Sahibabad", "Loni", "Meerut Road Industrial Area", "Bulandshahr Road Industrial Area", "Kavi Nagar", "Masuri"],
    focus: ["bakery", "confectionery", "food-processing", "dairy"],
    families: ["bakery-ingredients", "sweeteners", "flavours", "emulsifiers", "acids-preservatives"],
    near: ["noida", "delhi", "haridwar"],
  }),
  city({
    slug: "faridabad",
    name: "Faridabad",
    state: "Haryana",
    group: NORTH,
    about:
      "Faridabad and Ballabgarh have food, beverage and pharma manufacturers among their industrial sectors. We supply food acids, preservatives, sweeteners, starches and pharmacopoeia-grade sugars.",
    areas: ["Sector 24", "Sector 25", "Sector 27", "Sector 58", "Sector 59", "Ballabgarh", "Palwal"],
    focus: ["beverages", "food-processing", "pharma", "bakery"],
    families: ["acids-preservatives", "sweeteners", "starch", "food-additives", "polyols"],
    near: ["delhi", "gurugram", "haryana"],
  }),
  city({
    slug: "sonipat",
    name: "Sonipat & Kundli",
    state: "Haryana",
    group: NORTH,
    about:
      "Kundli, Rai and Barhi near Sonipat are home to food parks and food processing units on the Delhi border. We supply dairy ingredients, starches, gums, flavours and food-grade chemicals.",
    areas: ["Kundli", "Rai", "Barhi", "Murthal", "Sonipat Industrial Area"],
    focus: ["food-processing", "dairy", "bakery", "beverages"],
    families: ["dairy-ingredients", "starch", "gums", "flavours", "acids-preservatives"],
    near: ["delhi", "haryana", "punjab"],
    keywords: ["food ingredients supplier Kundli", "food ingredients supplier Sonepat"],
  }),
  city({
    slug: "haryana",
    name: "Haryana",
    state: "Haryana",
    type: "State",
    group: NORTH,
    h1: "Food ingredients and chemical supplier in Haryana",
    about:
      "Across Haryana we supply dairy plants, bakeries, beverage units and food processors, from Panipat and Karnal to Bahadurgarh, Rohtak and Yamunanagar. Being next door in Delhi keeps the supply line short.",
    areas: ["Panipat", "Karnal", "Kundli and Rai", "Bahadurgarh", "IMT Rohtak", "Ambala", "Yamunanagar", "Hisar"],
    focus: ["dairy", "bakery", "food-processing", "beverages"],
    families: ["dairy-ingredients", "bakery-ingredients", "gums", "starch", "sweeteners", "acids-preservatives"],
    near: ["sonipat", "gurugram", "faridabad", "chandigarh", "punjab"],
  }),
  city({
    slug: "punjab",
    name: "Punjab",
    state: "Punjab",
    type: "State",
    group: NORTH,
    h1: "Food ingredients and chemical supplier in Punjab",
    about:
      "Punjab's dairy, bakery, biscuit and food processing units, from Ludhiana and Mohali to Jalandhar, Amritsar and Patiala, buy milk solids, cultures, stabilisers, bakery ingredients and preservatives from us.",
    areas: ["Ludhiana", "Mohali", "Jalandhar", "Amritsar", "Patiala", "Rajpura", "Bathinda"],
    focus: ["dairy", "bakery", "food-processing", "confectionery"],
    families: ["dairy-ingredients", "gums", "bakery-ingredients", "emulsifiers", "acids-preservatives"],
    near: ["ludhiana", "chandigarh", "haryana"],
  }),
  city({
    slug: "ludhiana",
    name: "Ludhiana",
    state: "Punjab",
    group: NORTH,
    about:
      "Ludhiana is Punjab's main industrial city, with dairy, bakery, biscuit and namkeen units across Focal Point and the surrounding belts. We supply dairy cultures and stabilisers, emulsifiers, leavening agents and flavours.",
    areas: ["Focal Point", "Industrial Area A and B", "Dhandari Kalan", "Sahnewal", "Doraha", "Gill Road"],
    focus: ["dairy", "bakery", "food-processing"],
    families: ["dairy-ingredients", "gums", "emulsifiers", "bakery-ingredients", "flavours"],
    near: ["punjab", "chandigarh", "baddi"],
  }),
  city({
    slug: "chandigarh",
    name: "Chandigarh Tricity",
    state: "Chandigarh, Mohali and Panchkula",
    group: NORTH,
    about:
      "The Chandigarh tricity and nearby Derabassi and Zirakpur have food, beverage, bakery and pharma manufacturers. We supply sweeteners, polyols, food acids, starches and pharmacopoeia-grade sugars.",
    areas: ["Industrial Area Phase I and II", "Mohali Phases 7 to 9", "Panchkula Industrial Area", "Derabassi", "Zirakpur"],
    focus: ["pharma", "beverages", "bakery", "food-processing"],
    families: ["sweeteners", "polyols", "acids-preservatives", "starch", "food-additives"],
    near: ["punjab", "ludhiana", "baddi", "haryana"],
    keywords: ["food ingredients supplier Mohali", "food ingredients supplier Panchkula"],
  }),
  city({
    slug: "baddi",
    name: "Baddi",
    state: "Himachal Pradesh",
    group: NORTH,
    h1: "Pharma and food raw material supplier in Baddi",
    title: "Pharma & Food Raw Material Supplier in Baddi | Manvanta",
    about:
      "The Baddi–Barotiwala–Nalagarh belt is one of India's largest pharma clusters, with nutraceutical and food plants alongside. We supply IP, BP and USP grade sugars, USP sucralose, IP sorbitol, maltodextrin and calcium salts.",
    areas: ["Baddi", "Barotiwala", "Nalagarh", "Parwanoo", "Kala Amb"],
    focus: ["pharma", "beverages", "confectionery"],
    families: ["sweeteners", "polyols", "starch", "food-additives", "dairy-ingredients"],
    near: ["chandigarh", "ludhiana", "haridwar"],
    keywords: ["pharma raw material supplier Baddi", "IP grade sugar Baddi", "sorbitol supplier Baddi"],
  }),
  city({
    slug: "haridwar",
    name: "Haridwar & Uttarakhand",
    state: "Uttarakhand",
    group: NORTH,
    about:
      "SIDCUL Haridwar, Roorkee, Selaqui and Pantnagar host FMCG, food, beverage and pharma plants. We supply sweeteners, polyols, gums, starches, flavours and food-grade chemicals.",
    areas: ["SIDCUL Haridwar", "Roorkee", "Bhagwanpur", "Selaqui (Dehradun)", "Pantnagar", "Kashipur"],
    focus: ["food-processing", "pharma", "beverages", "confectionery"],
    families: ["sweeteners", "polyols", "gums", "starch", "flavours", "food-additives"],
    near: ["delhi", "ghaziabad", "baddi", "lucknow"],
    keywords: ["food ingredients supplier Uttarakhand", "chemical supplier Haridwar", "food ingredients supplier Dehradun"],
  }),
  city({
    slug: "jaipur",
    name: "Jaipur",
    state: "Rajasthan",
    group: NORTH,
    about:
      "Jaipur's sweets, namkeen, bakery and dairy makers, and the Bhiwadi–Neemrana belt towards Delhi, buy milk solids, sugars, flavours, emulsifiers and preservatives from us.",
    areas: ["Sitapura", "Vishwakarma Industrial Area (VKI)", "Bagru", "Kaladera", "Bhiwadi", "Neemrana"],
    focus: ["confectionery", "food-processing", "bakery", "dairy"],
    families: ["dairy-ingredients", "sweeteners", "flavours", "emulsifiers", "acids-preservatives"],
    near: ["delhi", "gurugram", "ahmedabad", "indore"],
    keywords: ["food ingredients supplier Rajasthan", "chemical supplier Jaipur"],
  }),
  city({
    slug: "lucknow",
    name: "Lucknow",
    state: "Uttar Pradesh",
    group: NORTH,
    about:
      "Lucknow and nearby Unnao have bakery, dairy, confectionery and food processing units. We supply bakery ingredients, milk solids, sweeteners, gums and flavours.",
    areas: ["Chinhat", "Amausi", "Talkatora", "Sarojini Nagar", "Nadarganj", "Unnao"],
    focus: ["bakery", "dairy", "confectionery", "food-processing"],
    families: ["bakery-ingredients", "dairy-ingredients", "sweeteners", "gums", "flavours"],
    near: ["kanpur", "noida", "delhi"],
    keywords: ["food ingredients supplier Uttar Pradesh"],
  }),
  city({
    slug: "kanpur",
    name: "Kanpur",
    state: "Uttar Pradesh",
    group: NORTH,
    about:
      "Kanpur's industrial estates include food processing, bakery and confectionery manufacturers. We supply starches, sweeteners, food acids, preservatives and bakery ingredients.",
    areas: ["Panki", "Dada Nagar", "Fazalganj", "Rooma", "Unnao"],
    focus: ["food-processing", "bakery", "confectionery"],
    families: ["starch", "sweeteners", "acids-preservatives", "bakery-ingredients", "emulsifiers"],
    near: ["lucknow", "delhi"],
  }),
  city({
    slug: "mumbai",
    name: "Mumbai",
    state: "Maharashtra",
    group: INDIA,
    about:
      "Mumbai, Thane and Navi Mumbai, with Bhiwandi, Taloja and Tarapur, host beverage, dairy, confectionery, bakery and pharma plants. We supply them from Delhi with proteins, cocoa, gums, sweeteners and food-grade chemicals.",
    areas: ["Andheri MIDC", "TTC MIDC Navi Mumbai", "Thane", "Bhiwandi", "Vasai-Virar", "Taloja", "Tarapur"],
    focus: ["beverages", "confectionery", "dairy", "pharma"],
    families: ["dairy-ingredients", "cocoa-powder", "gums", "sweeteners", "polyols", "acids-preservatives"],
    near: ["pune", "surat", "ahmedabad"],
    keywords: ["chemical supplier Mumbai", "food ingredients supplier Navi Mumbai", "food ingredients supplier Thane"],
  }),
  city({
    slug: "pune",
    name: "Pune",
    state: "Maharashtra",
    group: INDIA,
    about:
      "Pune's Chakan, Ranjangaon and Pimpri-Chinchwad belts include food, dairy, bakery and beverage plants. We supply dairy proteins, emulsifiers, starches, flavours and preservatives.",
    areas: ["Chakan", "Bhosari", "Pimpri-Chinchwad", "Ranjangaon", "Hadapsar", "Talegaon"],
    focus: ["dairy", "bakery", "beverages", "food-processing"],
    families: ["dairy-ingredients", "emulsifiers", "starch", "flavours", "acids-preservatives"],
    near: ["mumbai", "hyderabad", "indore", "nashik", "nagpur"],
  }),
  city({
    slug: "ahmedabad",
    name: "Ahmedabad",
    state: "Gujarat",
    group: INDIA,
    about:
      "Ahmedabad's food, snack, dairy and pharma manufacturers, from Changodar and Sanand to Vatva and Naroda, buy starches, gums, flavours, food acids and pharmacopoeia-grade sugars from us.",
    areas: ["Changodar", "Sanand", "Vatva GIDC", "Naroda GIDC", "Odhav", "Kathwada", "Bavla"],
    focus: ["food-processing", "dairy", "pharma", "confectionery"],
    families: ["starch", "gums", "flavours", "acids-preservatives", "sweeteners", "food-additives"],
    near: ["surat", "mumbai", "jaipur", "indore", "vadodara"],
    keywords: ["food ingredients supplier Gujarat", "chemical supplier Ahmedabad", "bakery raw material dealers in Ahmedabad", "bakery raw material supplier Ahmedabad"],
    faqs: [
      {
        q: "Do you supply bakery raw materials in Ahmedabad?",
        a: "Yes. We supply bakeries and biscuit units in Ahmedabad, Changodar and Sanand with bakery raw materials: milk powders, sugars and liquid glucose, starches, yeast and baking powder, emulsifiers and cake gels, flavours and bread preservatives. Orders are dispatched from Delhi, with freight confirmed in the quotation.",
      },
    ],
  }),
  city({
    slug: "surat",
    name: "Surat",
    state: "Gujarat",
    group: INDIA,
    about:
      "Surat's GIDC estates and the Hazira–Palsana belt include food, snack and confectionery units. We supply flavours, sweeteners, starches, emulsifiers and food acids.",
    areas: ["Sachin GIDC", "Pandesara GIDC", "Hazira", "Palsana", "Kim"],
    focus: ["food-processing", "confectionery", "bakery"],
    families: ["flavours", "sweeteners", "starch", "emulsifiers", "acids-preservatives"],
    near: ["ahmedabad", "mumbai", "ankleshwar-bharuch", "vadodara"],
  }),
  city({
    slug: "indore",
    name: "Indore",
    state: "Madhya Pradesh",
    group: INDIA,
    about:
      "Indore, Pithampur and Dewas are known for namkeen, snacks, food processing and pharma. We supply seasonings, MSG, starches, antioxidants, anti-caking agents and pharmacopoeia-grade sugars.",
    areas: ["Pithampur", "Sanwer Road", "Palda", "Rau", "Dewas"],
    focus: ["food-processing", "pharma", "bakery"],
    families: ["flavours", "starch", "acids-preservatives", "food-additives", "sweeteners"],
    near: ["ahmedabad", "pune", "jaipur", "bhopal"],
    keywords: ["namkeen ingredients supplier Indore", "food ingredients supplier Madhya Pradesh"],
  }),
  city({
    slug: "hyderabad",
    name: "Hyderabad",
    state: "Telangana",
    group: INDIA,
    about:
      "Hyderabad's pharma and life-science clusters at Jeedimetla, Patancheru and Genome Valley sit alongside food, beverage and bakery plants. We supply pharmacopoeia-grade sugars, polyols, calcium salts, proteins and food ingredients.",
    areas: ["Jeedimetla", "Patancheru", "Genome Valley", "Cherlapally", "Balanagar", "Pashamylaram", "Shamshabad"],
    focus: ["pharma", "beverages", "bakery", "food-processing"],
    families: ["sweeteners", "polyols", "food-additives", "dairy-ingredients", "starch"],
    near: ["bengaluru", "chennai", "pune"],
    keywords: ["pharma raw material supplier Hyderabad", "food ingredients supplier Telangana"],
  }),
  city({
    slug: "bengaluru",
    name: "Bengaluru",
    state: "Karnataka",
    group: INDIA,
    about:
      "Bengaluru's Peenya, Bommasandra and Jigani estates and the Doddaballapur and Hoskote belts include bakery, dairy, beverage and nutrition brands. We supply proteins, cocoa, emulsifiers, sweeteners and flavours.",
    areas: ["Peenya", "Bommasandra", "Jigani", "Whitefield", "Doddaballapur", "Hoskote", "Nelamangala"],
    focus: ["bakery", "beverages", "dairy", "chocolate"],
    families: ["dairy-ingredients", "plant-proteins", "cocoa-powder", "emulsifiers", "sweeteners", "flavours"],
    near: ["chennai", "hyderabad", "kochi"],
    keywords: ["food ingredients supplier Bangalore", "chemical supplier Bangalore"],
  }),
  city({
    slug: "chennai",
    name: "Chennai",
    state: "Tamil Nadu",
    group: INDIA,
    about:
      "Chennai's Ambattur, Guindy and Sriperumbudur–Oragadam belts include food, beverage, confectionery and pharma manufacturers. We supply sweeteners, gums, acids, cocoa and pharmacopoeia-grade sugars.",
    areas: ["Ambattur", "Guindy", "Sriperumbudur", "Irungattukottai", "Oragadam", "Gummidipoondi"],
    focus: ["beverages", "confectionery", "pharma", "food-processing"],
    families: ["sweeteners", "gums", "acids-preservatives", "cocoa-powder", "polyols"],
    near: ["bengaluru", "hyderabad"],
  }),
  city({
    slug: "kolkata",
    name: "Kolkata",
    state: "West Bengal",
    group: INDIA,
    about:
      "Kolkata, Howrah, Dankuni and Kalyani have sweets, bakery, biscuit and food processing units. We supply milk solids, sugars and syrups, bakery ingredients, flavours and preservatives.",
    areas: ["Howrah", "Dankuni", "Kalyani", "Taratala", "Uluberia", "Falta"],
    focus: ["confectionery", "bakery", "food-processing", "dairy"],
    families: ["dairy-ingredients", "sweeteners", "bakery-ingredients", "flavours", "acids-preservatives"],
    near: ["lucknow", "kanpur", "delhi", "patna"],
    keywords: ["food ingredients supplier West Bengal", "bakery raw material dealers in Kolkata", "bakery raw material supplier Kolkata"],
    faqs: [
      {
        q: "Do you supply bakery raw materials in Kolkata?",
        a: "Yes. We are a Delhi-based trader of bakery raw materials and supply bakeries, biscuit and sweets units in Kolkata, Howrah and Dankuni: milk powders, sugars and liquid glucose, yeast and baking powder, emulsifiers and cake gels, flavours and preservatives such as calcium propionate. Freight to Kolkata is confirmed with each quotation.",
      },
    ],
  }),
  city({
    slug: "vadodara",
    name: "Vadodara",
    state: "Gujarat",
    group: INDIA,
    about:
      "Vadodara combines dairy and food processing with a large pharma and chemical base in its GIDC estates, from Makarpura and Nandesari to Savli and Waghodia. Typical needs here are pharmacopoeia-grade sugars and polyols, calcium salts, food acids and preservatives.",
    areas: ["Makarpura GIDC", "Nandesari GIDC", "Savli GIDC", "Waghodia GIDC", "Por", "Manjusar", "Halol"],
    focus: ["pharma", "dairy", "food-processing"],
    families: ["sweeteners", "polyols", "food-additives", "acids-preservatives", "dairy-ingredients"],
    near: ["ankleshwar-bharuch", "ahmedabad", "surat"],
    keywords: ["chemical supplier Vadodara", "chemical supplier Baroda", "pharma excipient supplier Vadodara", "chemical trader Vadodara", "dextrose supplier in Vadodara", "dextrose monohydrate supplier Vadodara"],
    faqs: [
      {
        q: "Do you supply dextrose in Vadodara?",
        a: "Yes. We supply glucose powder (dextrose) to food, dairy and pharma units in Vadodara and its GIDC estates. Tell us the form (monohydrate or anhydrous) and grade you need, and we confirm what we can supply, with the COA and TDS, in the quotation.",
      },
      {
        q: "Do you supply IP/BP grades to pharma units in Vadodara?",
        a: "Yes, where the catalogue lists a pharmacopoeia grade, for example sucrose and pulverised or icing sugar (IP/BP/USP), sorbitol (IP) and sucralose (USP). Each grade page shows its grade and country of origin, and a certificate of analysis is shared with the quotation.",
      },
    ],
  }),
  city({
    slug: "ankleshwar-bharuch",
    name: "Ankleshwar & Bharuch",
    state: "Gujarat",
    group: INDIA,
    h1: "Food-grade chemical supplier in Ankleshwar and Bharuch",
    title: "Food-Grade Chemical Supplier in Ankleshwar & Bharuch | Manvanta",
    about:
      "Ankleshwar, Panoli, Jhagadia and Dahej form one of India's best-known chemical and pharma corridors. Our role here is narrow and clear: we are a trader of food-grade and pharmacopoeia-grade materials, such as sugars, polyols, phosphates, food acids and preservatives, not of bulk industrial or speciality process chemicals.",
    areas: ["Ankleshwar GIDC", "Panoli GIDC", "Jhagadia GIDC", "Dahej", "Bharuch"],
    focus: ["pharma", "food-processing"],
    families: ["polyols", "sweeteners", "food-additives", "acids-preservatives", "starch"],
    near: ["vadodara", "surat", "ahmedabad"],
    keywords: ["chemical supplier Ankleshwar", "chemical supplier Bharuch", "chemical trader Ankleshwar", "food grade chemicals Dahej"],
    faqs: [
      {
        q: "Do you supply industrial process chemicals in Ankleshwar?",
        a: "No. We trade food-grade and pharmacopoeia-grade materials listed in our catalogue, such as polyols, sugars, phosphates, food acids and preservatives. For solvents or bulk industrial chemicals, a specialist industrial distributor is a better fit.",
      },
    ],
  }),
  city({
    slug: "nagpur",
    name: "Nagpur",
    state: "Maharashtra",
    group: INDIA,
    about:
      "Nagpur sits at the centre of India, with food processing, snack, bakery and confectionery plants at MIDC Butibori and MIDC Hingna and smaller units towards Kalmeshwar and Wadi. We supply starches, flavours and seasonings, sweeteners, bakery ingredients and preservatives.",
    areas: ["MIDC Butibori", "MIDC Hingna", "Kalmeshwar", "Wadi", "Kamptee"],
    focus: ["food-processing", "bakery", "confectionery"],
    families: ["starch", "flavours", "sweeteners", "bakery-ingredients", "acids-preservatives"],
    near: ["bhopal", "pune", "hyderabad", "nashik"],
    keywords: ["chemical supplier Nagpur", "food ingredients supplier Vidarbha", "namkeen ingredients supplier Nagpur", "food grade chemicals Nagpur", "food grade chemicals supplier near Nagpur"],
    faqs: [
      {
        q: "Where can I buy food-grade chemicals near Nagpur?",
        a: "We supply food-grade chemicals to manufacturers in Nagpur, Butibori and Hingna, dispatched from Delhi: food acids such as citric and lactic acid, preservatives such as sodium benzoate, potassium sorbate and calcium propionate, phosphates, starches and sweeteners. Each grade is food grade, with a COA, and freight is confirmed in the quotation.",
      },
    ],
  }),
  city({
    slug: "nashik",
    name: "Nashik",
    state: "Maharashtra",
    group: INDIA,
    about:
      "Nashik is known for grapes, wine and fruit processing, with food, beverage and pharma units in MIDC Satpur, Ambad and Sinnar. Beverage and fruit processors here typically buy food acids, preservatives, sweeteners and stabilisers.",
    areas: ["MIDC Satpur", "MIDC Ambad", "Sinnar", "Dindori", "Gonde", "Igatpuri"],
    focus: ["beverages", "food-processing", "pharma"],
    families: ["acids-preservatives", "sweeteners", "gums", "flavours", "food-additives"],
    near: ["mumbai", "pune", "nagpur"],
    keywords: ["chemical supplier Nashik", "citric acid supplier Nashik", "fruit processing ingredients Nashik"],
    faqs: [
      {
        q: "Which ingredients do fruit and beverage processors in Nashik buy from you?",
        a: "Mostly food acids (citric, malic, ascorbic), preservatives such as potassium sorbate, sodium benzoate and sodium metabisulphite, sugars and syrups, and gums for body. Each grade shows its INS number and country of origin.",
      },
    ],
  }),
  city({
    slug: "bhopal",
    name: "Bhopal",
    state: "Madhya Pradesh",
    group: INDIA,
    about:
      "Bhopal's main manufacturing base is Mandideep, alongside Govindpura and Bagroda, with food, dairy, beverage and pharma units. We supply dairy and plant proteins, sweeteners, starches, food acids and pharmacopoeia-grade sugars.",
    areas: ["Mandideep", "Govindpura", "Bagroda", "Bhopal city", "Raisen"],
    focus: ["food-processing", "dairy", "pharma", "beverages"],
    families: ["dairy-ingredients", "sweeteners", "starch", "acids-preservatives", "food-additives"],
    near: ["indore", "nagpur", "jaipur"],
    keywords: ["chemical supplier Bhopal", "food ingredients supplier Mandideep"],
  }),
  city({
    slug: "patna",
    name: "Patna",
    state: "Bihar",
    group: INDIA,
    about:
      "Patna, Hajipur, Fatuha and Bihta are Bihar's main food manufacturing belts, with bakeries, biscuit units, sweet makers, dairies and namkeen producers. We supply them with bakery ingredients, milk solids, sugars and syrups, flavours and preservatives.",
    areas: ["Patliputra Industrial Area", "Hajipur", "Fatuha", "Bihta", "Danapur"],
    focus: ["bakery", "confectionery", "dairy", "food-processing"],
    families: ["bakery-ingredients", "dairy-ingredients", "sweeteners", "flavours", "acids-preservatives"],
    near: ["kolkata", "lucknow", "kanpur"],
    keywords: ["chemical supplier Patna", "food ingredients supplier Bihar", "bakery raw material Patna"],
  }),
  city({
    slug: "kochi",
    name: "Kochi",
    state: "Kerala",
    group: INDIA,
    about:
      "Kochi is Kerala's food export and processing centre, with seafood, spice, coconut and bakery units around Kakkanad, Kalamassery, Edayar, Aroor and Angamaly. We supply these units within India with phosphates, preservatives, starches, gums and bakery ingredients.",
    areas: ["Kakkanad", "Kalamassery", "Edayar", "Aroor", "Angamaly"],
    focus: ["food-processing", "bakery", "beverages"],
    families: ["food-additives", "acids-preservatives", "starch", "gums", "bakery-ingredients"],
    near: ["bengaluru", "chennai"],
    keywords: ["chemical supplier Kochi", "chemical supplier Kerala", "STPP supplier Kerala", "food ingredients supplier Kerala"],
    faqs: [
      {
        q: "Do you supply STPP to processors in Kerala?",
        a: "Yes. Sodium tripolyphosphate (STPP, INS 451(i)) is in our catalogue as a food-grade phosphate. We sell to businesses in India only; usage levels must follow FSSAI rules for your product.",
      },
    ],
  }),
];
