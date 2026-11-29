import { createFileRoute } from "@tanstack/react-router";

import GuidePage from "@/pages/GuidePage";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/_layout/guides/$slug")({
  component: GuidePage,
  head: (ctx) => pageHead(`/guides/${(ctx.params as { slug?: string }).slug ?? ""}`),
});
