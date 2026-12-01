import type React from "react";
import { createFileRoute } from "@tanstack/react-router";

import ProductPage from "@/pages/ProductPage";
import { pageHead } from "@/lib/pageHead";
import { getItem } from "@/data/products";
import { getProductImage, phoneUrl } from "@/data/productImages";

/**
 * The hero photo is the largest thing on a product page. React skips its automatic early fetch for
 * images inside <picture>, so the head asks for it here: the 800 px copy on phones, the full photo above.
 */
function heroPreload(id: string): Array<React.LinkHTMLAttributes<HTMLLinkElement>> {
  const item = getItem(id);
  if (!item || item.id !== id) return [];
  const src = getProductImage(item, item.category);
  const phone = phoneUrl(src);
  if (!phone) return [{ rel: "preload", as: "image", href: src, fetchPriority: "high" }];
  return [
    { rel: "preload", as: "image", href: phone, media: "(max-width: 767px)", fetchPriority: "high" },
    { rel: "preload", as: "image", href: src, media: "(min-width: 768px)", fetchPriority: "high" },
  ];
}

export const Route = createFileRoute("/_layout/product/$id")({
  component: ProductPage,
  head: (ctx) => {
    const id = (ctx.params as { id?: string }).id ?? "";
    return { ...pageHead(`/product/${id}`), links: heroPreload(id) };
  },
});
