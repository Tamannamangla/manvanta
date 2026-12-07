import { createFileRoute } from "@tanstack/react-router";

import { childSitemap } from "@/lib/sitemaps";

// Every other page: home, catalogue, products, guides, industries, tools and the rest.
export const Route = createFileRoute("/sitemap-pages.xml")({
  server: { handlers: { GET: () => childSitemap("pages") } },
});
