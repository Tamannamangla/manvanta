import { createFileRoute } from "@tanstack/react-router";

import TechnicalFaq from "@/pages/TechnicalFaq";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/_layout/technical-faq")({
  component: TechnicalFaq,
  head: () => pageHead("/technical-faq"),
});
