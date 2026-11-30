import { createFileRoute } from "@tanstack/react-router";

import Hub from "@/pages/Hub";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/_layout/ingredients/")({
  component: Hub,
  head: () => pageHead("/ingredients"),
});
