import { createFileRoute } from "@tanstack/react-router";

import PrivacyPolicy from "@/pages/PrivacyPolicy";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/_layout/privacy-policy")({
  component: PrivacyPolicy,
  head: () => pageHead("/privacy-policy"),
});
