import { createFileRoute } from "@tanstack/react-router";

import { llmsTxt } from "@/data/seoPages";

// Plain-text summary of the company and catalogue for AI assistants.
export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: () => new Response(llmsTxt(), { headers: { "content-type": "text/plain; charset=utf-8" } }),
    },
  },
});
