import { createFileRoute } from "@tanstack/react-router";

import Products from "@/pages/Products";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/_layout/products/")({
  component: Products,
  head: () => pageHead("/products"),
});
