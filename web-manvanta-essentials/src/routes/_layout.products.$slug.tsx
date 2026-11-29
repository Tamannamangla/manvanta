import { createFileRoute } from "@tanstack/react-router";

import ProductDetail from "@/pages/ProductDetail";
import { pageHead } from "@/lib/pageHead";

export const Route = createFileRoute("/_layout/products/$slug")({
  component: ProductDetail,
  head: (ctx) => pageHead(`/products/${(ctx.params as { slug?: string }).slug ?? ""}`),
});
