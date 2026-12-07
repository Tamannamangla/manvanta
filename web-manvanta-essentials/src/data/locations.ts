/**
 * Location landing pages (/locations/<slug>): state and union territory pages, and city pages.
 * Every page is written for its own place: industrial areas and food parks come from the official
 * sources listed on the page, and no paragraph is shared between cities. Orders are supplied from
 * Delhi; delivery time is never promised, only confirmed with each quotation.
 * Pages are published in weekly batches (LIVE_BATCH). Relative imports only (loaded by vite.config.ts).
 */
import { CONTACT, ORDER_TERMS } from "./products";
import { COMMON_FAQS, COMMON_POINTS, fam, type Landing, type LandingSection } from "./landingKit";
import { INDUSTRIES } from "./industries";
import type { CityInput, IndustrySlug, StateInput } from "./locationTypes";
import { CITIES } from "./locationCities";
import { STATES } from "./locationStates";

/** Highest batch that is live. Batch 1: week of 7 December 2026. */
export const LIVE_BATCH = 1;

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

/** The owner's delivery wording for a place. */
export const deliveryLine = (place: string) => `We supply ${place} from Delhi. ${ORDER_TERMS.delivery}`;

const MIN_ORDER_FAQ = {
  q: "What is the minimum order quantity?",
  a: "Best pricing applies to purchase orders of 100 kg or more. Smaller quantities can also be arranged on request; share your requirement for a quotation.",
};

/** Meta description: first sentence under 160 characters (industry list shortened until it fits), then the areas. */
const description = (name: string, names: string[], places: string[], delhi: boolean): string => {
  const tail = delhi ? "supplied across Delhi NCR and India" : "supplied wholesale from Delhi";
  const first =
    ([3, 2, 1] as const)
      .map((n) => `Food ingredients, food chemicals and additives for ${list(names.slice(0, n))} manufacturers in ${name}, ${tail}.`)
      .find((s) => s.length <= 160) ?? `Food ingredients, food chemicals and additives supplied wholesale from Delhi to manufacturers in ${name}.`;
  return `${first} Supplying ${list(places.slice(0, 3))}, with documents and a quotation usually within 24 hours.`;
};

const keywordsFor = (name: string, extra: string[] = [], industryNames: string[] = []) =>
  [
    `food ingredients supplier ${name}`,
    `food ingredients supplier in ${name}`,
    `chemical supplier ${name}`,
    `food chemicals supplier ${name}`,
    `food additives supplier ${name}`,
    `food raw material supplier ${name}`,
    `food grade chemicals ${name}`,
    `wholesale food ingredients ${name}`,
    ...industryNames.slice(0, 3).map((i) => `${i.split(/ [&,]/)[0].toLowerCase()} ingredients supplier ${name}`),
    ...extra,
    "Manvanta Essentials",
  ].join(", ");

const city = (c: CityInput, stateName: (slug: string) => string): Landing => {
  const industries = c.focus.map(industryOf);
  const names = industries.map((i) => i.name.toLowerCase());
  const delhi = c.slug === "delhi";
  return {
    kind: "location",
    slug: `locations/${c.slug}`,
    name: c.name,
    group: c.region,
    parent: { name: "Locations", path: "/locations" },
    eyebrow: `Location · ${c.name === c.state ? c.name : `${c.name}, ${c.state}`}`,
    h1: c.h1 ?? `Food ingredients and chemical supplier in ${c.name}`,
    lead: delhi
      ? `Wholesale food ingredients, food-grade chemicals and specialty materials for manufacturers across Delhi NCR, from our base in North-West Delhi.`
      : `Wholesale food ingredients, food-grade chemicals and specialty materials for manufacturers in ${c.name}, supplied from Delhi.`,
    title: c.title ?? `Food Ingredients Supplier in ${c.name} | Manvanta`,
    description: description(c.name, names, c.areas, delhi),
    keywords: keywordsFor(c.name, c.keywords, industries.map((i) => i.name)),
    overviewTitle: `Supplying manufacturers in ${c.name}`,
    intro: [
      c.about,
      ...c.local,
      delhi
        ? `We supply Delhi NCR from our base at ${CONTACT.addressLines.join(", ")}. ${ORDER_TERMS.delivery} ${ORDER_TERMS.quantity}`
        : `${deliveryLine(c.name)} ${ORDER_TERMS.quantity}`,
    ],
    sections: c.families.map(familySection),
    industriesTitle: `Industries we supply in ${c.name}`,
    industries: industries.map((i) => ({ name: i.name, text: i.lead, to: `/${i.slug}` })),
    areas: { title: `Industrial areas we supply in and around ${c.name}`, list: c.areas },
    place: { type: "City", name: c.name, state: c.state },
    points: COMMON_POINTS,
    faqs: [
      ...c.faqs,
      {
        q: `How long does delivery to ${c.name} take?`,
        a: delhi
          ? `We supply Delhi NCR from our base in North-West Delhi. ${ORDER_TERMS.delivery}`
          : deliveryLine(c.name),
      },
      MIN_ORDER_FAQ,
      ...COMMON_FAQS,
    ],
    related: [...(c.stateSlug ? [`locations/${c.stateSlug}`] : []), ...c.near.map((s) => `locations/${s}`)],
    relatedTitle: c.stateSlug ? `${stateName(c.stateSlug)} and nearby cities` : "Nearby locations",
    sources: c.sources,
  };
};

const state = (s: StateInput, cityName: (slug: string) => string): Landing => {
  const linked = s.foodIndustries.filter((x) => x.to).map((x) => industryOf(x.to!));
  return {
    kind: "location",
    slug: `locations/${s.slug}`,
    name: s.name,
    group: "States and union territories",
    parent: { name: "Locations", path: "/locations" },
    eyebrow: `Location · ${s.kind === "State" ? "State" : "Union territory"} · ${s.name}`,
    h1: `Food ingredients and chemical supplier in ${s.name}`,
    lead: `Wholesale food ingredients, food-grade chemicals and specialty materials for manufacturers across ${s.name}, supplied from Delhi.`,
    title: `Food Ingredients Supplier in ${s.name} | Manvanta`,
    description: description(
      s.name,
      linked.map((i) => i.name.toLowerCase()),
      [...s.cities.map(cityName), ...s.towns],
      false,
    ),
    keywords: keywordsFor(s.name, s.keywords, linked.map((i) => i.name)),
    overviewTitle: `Food manufacturing in ${s.name}`,
    intro: [...s.about, `${deliveryLine(s.name)} ${ORDER_TERMS.quantity}`],
    sections: s.families.map(familySection),
    industriesTitle: `Main food industries in ${s.name}`,
    industries: s.foodIndustries.map((x) => ({ name: x.name, text: x.text, to: x.to ? `/industries/${x.to}` : undefined })),
    areas: s.towns.length ? { title: `Other towns we supply in ${s.name}`, list: s.towns } : undefined,
    place: { type: "State", name: s.name },
    points: COMMON_POINTS,
    faqs: [
      ...s.faqs,
      { q: `How long does delivery to ${s.name} take?`, a: deliveryLine(s.name) },
      MIN_ORDER_FAQ,
      ...COMMON_FAQS,
    ],
    related: s.cities.map((c) => `locations/${c}`),
    relatedTitle: `Cities we supply in ${s.name}`,
    sources: s.sources,
  };
};

const liveCities = CITIES.filter((c) => c.batch <= LIVE_BATCH);
const liveStates = STATES.filter((s) => s.batch <= LIVE_BATCH);

const stateNameOf = (slug: string) => {
  const s = STATES.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unknown state ${slug}`);
  return s.name;
};
const cityNameOf = (slug: string) => {
  const c = CITIES.find((x) => x.slug === slug);
  if (!c) throw new Error(`Unknown city ${slug}`);
  return c.name;
};

// Build-time checks: links only point at live pages, cities belong to live states.
for (const c of liveCities) {
  if (c.stateSlug && !liveStates.some((s) => s.slug === c.stateSlug)) throw new Error(`${c.slug}: state ${c.stateSlug} not live`);
  for (const n of c.near)
    if (!liveCities.some((x) => x.slug === n) && !liveStates.some((x) => x.slug === n)) throw new Error(`${c.slug}: near ${n} not live`);
}
for (const s of liveStates) for (const n of s.cities) if (!liveCities.some((x) => x.slug === n)) throw new Error(`${s.slug}: city ${n} not live`);

/** State and union territory pages, then city pages. */
export const STATE_PAGES: Landing[] = liveStates.map((s) => state(s, cityNameOf));
export const CITY_PAGES: Landing[] = liveCities.map((c) => city(c, stateNameOf));
export const LOCATIONS: Landing[] = [...STATE_PAGES, ...CITY_PAGES];

/** Short list for the footer and homepage: state pages plus Delhi NCR and Chandigarh, by name. */
export const MAIN_LOCATIONS: Landing[] = [
  ...STATE_PAGES,
  ...CITY_PAGES.filter((p) => p.slug === "locations/delhi" || p.slug === "locations/chandigarh"),
].sort((a, b) => a.name.localeCompare(b.name));

/** All 28 states and 8 union territories, for the /locations hub. A region with a page links to it. */
export const REGIONS: { name: string; kind: "State" | "Union Territory"; page?: string }[] = [
  ...[
    "Andhra Pradesh",
    "Arunachal Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Manipur",
    "Meghalaya",
    "Mizoram",
    "Nagaland",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Sikkim",
    "Tamil Nadu",
    "Telangana",
    "Tripura",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal",
  ].map((name) => ({ name, kind: "State" as const })),
  ...[
    "Andaman and Nicobar Islands",
    "Chandigarh",
    "Dadra and Nagar Haveli and Daman and Diu",
    "Delhi",
    "Jammu and Kashmir",
    "Ladakh",
    "Lakshadweep",
    "Puducherry",
  ].map((name) => ({ name, kind: "Union Territory" as const })),
].map((r) => {
  const page =
    r.name === "Delhi"
      ? "locations/delhi"
      : r.name === "Chandigarh"
        ? "locations/chandigarh"
        : STATE_PAGES.find((p) => p.name === r.name)?.slug;
  return { ...r, page };
});

/** Text of the /locations hub, shared by the page and its pre-built HTML. */
export const LOCATIONS_HUB = {
  h1: "We supply food ingredients across India",
  lead: `Manvanta Essentials supplies manufacturers in every state and union territory from our base in Delhi. ${ORDER_TERMS.delivery} ${ORDER_TERMS.quantity}`,
  statesTitle: "States and union territories",
  citiesTitle: "City pages",
  otherTitle: "Other regions we supply",
  otherText:
    "We also supply businesses in these states and union territories from Delhi. Send your requirement and delivery address for a quotation.",
};
