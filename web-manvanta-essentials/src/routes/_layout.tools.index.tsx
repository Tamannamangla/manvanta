import { createFileRoute } from "@tanstack/react-router";

import Tools from "@/pages/Tools";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/_layout/tools/")({
  component: Tools,
  head: () => pageHead("/tools"),
});
