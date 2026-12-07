import { createFileRoute } from "@tanstack/react-router";

import { sitemapIndex } from "@/lib/sitemaps";

// Sitemap index: one child sitemap per kind of page (see src/lib/sitemaps.ts).
export const Route = createFileRoute("/sitemap.xml")({
  server: { handlers: { GET: () => sitemapIndex() } },
});
