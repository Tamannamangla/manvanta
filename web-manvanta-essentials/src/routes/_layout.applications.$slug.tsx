import { createFileRoute } from "@tanstack/react-router";

import ApplicationPage from "@/pages/ApplicationPage";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/_layout/applications/$slug")({
  component: ApplicationPage,
  head: (ctx) => pageHead(`/applications/${(ctx.params as { slug?: string }).slug ?? ""}`),
});
