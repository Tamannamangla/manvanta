/**
 * Every permanent (301) redirect of the public site: old product and family addresses from
 * src/data/products.ts, short guide addresses from src/data/buyerGuides.ts, plus the redirects
 * managed in the admin panel (SITE.redirects, included by products.ts). Served by the site's
 * server (src/server.ts) before any page loads, so search engines move indexing to the new URL.
 */
import { redirectRules as productRedirectRules } from "./products";
import { guideAliasRules } from "./buyerGuides";

export function redirectRules(): [string, string][] {
  const rules = productRedirectRules();
  for (const r of guideAliasRules()) if (!rules.some(([f]) => f === r[0])) rules.push(r);
  return rules;
}
