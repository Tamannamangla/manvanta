import { createFileRoute } from "@tanstack/react-router";

import Guides from "@/pages/Guides";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/_layout/guides/")({
  component: Guides,
  head: () => pageHead("/guides"),
});
