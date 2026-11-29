import { createFileRoute } from "@tanstack/react-router";

import VisitingCard from "@/pages/VisitingCard";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/_layout/visiting-card")({
  component: VisitingCard,
  head: () => pageHead("/visiting-card"),
});
