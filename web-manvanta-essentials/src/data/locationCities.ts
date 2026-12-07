/** All city pages, by region, each with its extra local paragraph and FAQ. Relative imports only (loaded by vite.config.ts). */
import type { CityInput } from "./locationTypes";
import { NORTH_CITIES } from "./locationCitiesNorth";
import { WEST_CITIES } from "./locationCitiesWest";
import { SOUTH_EAST_CITIES } from "./locationCitiesSouthEast";
import { CITY_EXTRAS } from "./locationCityExtras";

export const CITIES: CityInput[] = [...NORTH_CITIES, ...WEST_CITIES, ...SOUTH_EAST_CITIES].map((c) => {
  const x = CITY_EXTRAS[c.slug];
  if (!x) throw new Error(`No extra local text for ${c.slug}`);
  return { ...c, local: [...c.local, x.text], faqs: [...c.faqs, x.faq] };
});
