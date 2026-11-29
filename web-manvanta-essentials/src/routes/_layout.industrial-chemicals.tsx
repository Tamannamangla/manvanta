import { createFileRoute } from "@tanstack/react-router";

import Landing from "@/pages/Landing";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/_layout/industrial-chemicals")({
  component: Landing,
  head: () => pageHead("/industrial-chemicals"),
});
