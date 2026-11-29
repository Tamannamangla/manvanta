import { createFileRoute } from "@tanstack/react-router";

import WhyManvanta from "@/pages/WhyManvanta";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/_layout/why-manvanta")({
  component: WhyManvanta,
  head: () => pageHead("/why-manvanta"),
});
