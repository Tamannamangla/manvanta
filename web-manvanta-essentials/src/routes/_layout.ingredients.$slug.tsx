import { createFileRoute } from "@tanstack/react-router";

import Landing from "@/pages/Landing";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/_layout/ingredients/$slug")({
  component: Landing,
  head: (ctx) => pageHead(`/ingredients/${(ctx.params as { slug?: string }).slug ?? ""}`),
});
