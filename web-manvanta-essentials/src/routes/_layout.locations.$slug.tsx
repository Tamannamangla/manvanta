import { createFileRoute } from "@tanstack/react-router";

import Landing from "@/pages/Landing";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/_layout/locations/$slug")({
  component: Landing,
  head: (ctx) => pageHead(`/locations/${(ctx.params as { slug?: string }).slug ?? ""}`),
});
