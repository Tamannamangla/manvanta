import { createFileRoute } from "@tanstack/react-router";

import About from "@/pages/About";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/_layout/about")({
  component: About,
  head: () => pageHead("/about"),
});
