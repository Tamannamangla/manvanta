import { createFileRoute } from "@tanstack/react-router";

import ProductPage from "@/pages/ProductPage";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/_layout/product/$id")({
  component: ProductPage,
  head: (ctx) => pageHead(`/product/${(ctx.params as { id?: string }).id ?? ""}`),
});
