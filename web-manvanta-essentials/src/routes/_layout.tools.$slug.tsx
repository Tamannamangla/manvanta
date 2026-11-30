import { createFileRoute } from "@tanstack/react-router";

import ToolPage from "@/pages/ToolPage";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/_layout/tools/$slug")({
  component: ToolPage,
  head: (ctx) => pageHead(`/tools/${(ctx.params as { slug?: string }).slug ?? ""}`),
});
