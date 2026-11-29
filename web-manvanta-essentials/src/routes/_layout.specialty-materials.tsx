import { createFileRoute } from "@tanstack/react-router";

import Landing from "@/pages/Landing";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/_layout/specialty-materials")({
  component: Landing,
  head: () => pageHead("/specialty-materials"),
});
