import { createFileRoute } from "@tanstack/react-router";

import TermsOfBusiness from "@/pages/TermsOfBusiness";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/_layout/terms-of-business")({
  component: TermsOfBusiness,
  head: () => pageHead("/terms-of-business"),
});
