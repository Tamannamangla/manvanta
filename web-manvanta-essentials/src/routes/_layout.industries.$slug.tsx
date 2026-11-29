import { createFileRoute } from "@tanstack/react-router";

import Landing from "@/pages/Landing";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/_layout/industries/$slug")({
  component: Landing,
  head: (ctx) => pageHead(`/industries/${(ctx.params as { slug?: string }).slug ?? ""}`),
});
