import { createFileRoute } from "@tanstack/react-router";

import { childSitemap } from "@/lib/sitemaps";

// City and state pages, plus the /locations hub.
export const Route = createFileRoute("/sitemap-locations.xml")({
  server: { handlers: { GET: () => childSitemap("locations") } },
});
