/**
 * Build-time renderer: turns each URL into the real page markup, written into its HTML file by the
 * `seo()` step in vite.config.ts. Visitors see the page before any JavaScript runs; the browser app
 * then takes it over (src/main.tsx hydrates it). Not shipped to the browser.
 */
import { prerender } from "react-dom/static";
import { StaticRouter } from "react-router-dom/server";

import { AppProviders, AppRoutes } from "./App";

export async function render(url: string): Promise<string> {
  const { prelude } = await prerender(
    <AppProviders>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </AppProviders>,
    // Keep every section inline in the HTML (no hidden blocks revealed later by a script), so the page
    // paints in one go and reads fully without JavaScript.
    { progressiveChunkSize: Number.MAX_SAFE_INTEGER },
  );
  const html = await new Response(prelude).text();
  // React adds a preload hint for every image; those compete with the main photo for bandwidth.
  // The page head already preloads what matters (logo, homepage hero photo).
  return html.replace(/<link rel="preload" as="image"[^>]*\/?>/g, "");
}

// The build step (vite.config.ts) takes the page list, SEO and redirects from this same bundle, so
// they always match the content snapshot the pages were rendered from.
export { prerenderPages, renderHtml, llmsTxt, llmsFullTxt, SITE_URL } from "./data/seoPages";
import { redirectRules as productRedirectRules } from "./data/products";
import { guideAliasRules } from "./data/buyerGuides";
/** Product / admin redirects plus short guide addresses (all permanent 301s). */
export const redirectRules = (): [string, string][] => {
  const rules = productRedirectRules();
  for (const r of guideAliasRules()) if (!rules.some(([f]) => f === r[0])) rules.push(r);
  return rules;
};
export { withSeo } from "./data/cms";
