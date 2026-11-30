import handler, { createServerEntry } from "@tanstack/react-start/server-entry";

import { redirectRules } from "@/data/redirectRules";
import { pagePath } from "@/lib/seo";

// The Worker's entry: every request that is not a static file comes here.
const RULES = redirectRules();
const EXACT = new Map(RULES.filter(([from]) => !from.endsWith("*")));
const WILDCARD = RULES.filter(([from]) => from.endsWith("*")).map(([from, to]) => [from.slice(0, -1), to] as const);

/** Exact rules first, then wildcard rules (the same order the old _redirects file was served in). */
function redirectFor(pathname: string): string | undefined {
  const exact = EXACT.get(pathname);
  if (exact) return exact;
  for (const [prefix, to] of WILDCARD) if (pathname.startsWith(prefix)) return to;
  return undefined;
}

export default createServerEntry({
  fetch(request, opts) {
    const url = new URL(request.url);
    // www.manvantaessentials.com and manvantaessentials.com are one site: the www host moves to
    // the canonical one permanently (the old client-side script did the same in the browser).
    // The rork.app address is the same site under Rork's default domain: public pages move to the
    // custom domain so search engines (Bing especially) index one copy. Admin and sign-in stay.
    const backupHost = url.hostname === "manvanta-essentials.rork.app" && !/^\/(admin|auth)(\/|$)/.test(url.pathname);
    if (url.hostname === "www.manvantaessentials.com" || backupHost) {
      // The location must name the canonical host: a bare path would keep the visitor on www
      // and loop forever.
      return new Response(null, {
        status: 301,
        headers: { location: `https://manvantaessentials.com${url.pathname}${url.search}` },
      });
    }
    // One address per page: /about/, /about// and //about move permanently to /about. pagePath always
    // starts the location with exactly one slash, so a path such as //evil.com/ never becomes a
    // location another host answers (the same guard as getNormalizedURL in @tanstack/router-core).
    const path = pagePath(url.pathname);
    if (path !== url.pathname) {
      return new Response(null, { status: 308, headers: { location: `${path}${url.search}` } });
    }
    // The old hosting's /index.html short form moves to the bare root address.
    if (path === "/index.html") {
      return new Response(null, { status: 308, headers: { location: `/${url.search}` } });
    }
    // Old product, family and guide addresses: permanent 301 to the current page.
    const to = redirectFor(path);
    if (to) {
      return new Response(null, { status: 301, headers: { location: `${to}${url.search}` } });
    }
    return handler.fetch(request, opts);
  },
});
