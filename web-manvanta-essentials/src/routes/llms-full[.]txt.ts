import { createFileRoute } from "@tanstack/react-router";

import { llmsFullTxt } from "@/data/seoPages";

// Full catalogue in one plain-text file for AI assistants.
export const Route = createFileRoute("/llms-full.txt")({
  server: {
    handlers: {
      GET: () => new Response(llmsFullTxt(), { headers: { "content-type": "text/plain; charset=utf-8" } }),
    },
  },
});
