import { createFileRoute } from "@tanstack/react-router";

import Glossary from "@/pages/Glossary";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/_layout/glossary")({
  component: Glossary,
  head: () => pageHead("/glossary"),
});
