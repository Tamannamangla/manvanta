import { createFileRoute } from "@tanstack/react-router";

import { Layout } from "@/components/Layout";
import { gaSnippet } from "@/data/seoPages";

// The shared chrome of every public page (header, footer, WhatsApp button). The admin panel and the
// sign-in return page have their own routes and never load it.
export const Route = createFileRoute("/_layout")({
  component: Layout,
  // Google Analytics 4, from the admin's Settings. Public pages only: the tag never loads on /admin.
  // The snippet loads the tag once the page has finished loading, so it never slows the first paint.
  head: () => {
    const ga = gaSnippet();
    return { scripts: ga ? [{ children: ga }] : [] };
  },
});
