import { createFileRoute } from "@tanstack/react-router";

import { Layout } from "@/components/Layout";
import { claritySnippet, gaSnippet, gtmSnippet } from "@/data/seoPages";

// The shared chrome of every public page (header, footer, WhatsApp button). The admin panel and the
// sign-in return page have their own routes and never load it.
export const Route = createFileRoute("/_layout")({
  component: Layout,
  // Analytics 4, Tag Manager and Clarity, from the admin's Settings. Public pages only: the tags
  // never load on /admin. Each loads once the page has finished, so it never slows the first paint.
  head: () => {
    // Each snippet is a full <script> tag (also used by the static pages); the head wants only its code.
    const codes = [gaSnippet(), gtmSnippet(), claritySnippet()].map((s) =>
      s.replace(/^<script[^>]*>/, "").replace(/<\/script>$/, ""),
    );
    return { scripts: codes.filter(Boolean).map((children) => ({ children })) };
  },
});
