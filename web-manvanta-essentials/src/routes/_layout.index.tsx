import { createFileRoute } from "@tanstack/react-router";

import Home from "@/pages/Home";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/_layout/")({
  component: Home,
  head: () => pageHead("/"),
});
