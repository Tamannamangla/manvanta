import { createFileRoute } from "@tanstack/react-router";

import Applications from "@/pages/Applications";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/_layout/applications/")({
  component: Applications,
  head: () => pageHead("/applications"),
});
