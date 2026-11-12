import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { Category, Item } from "@/data/products";
import { getProductImage } from "@/data/productImages";

/** Photo card linking to a product page; also used by the catalog gallery. */
export function MiniCard({ item, category }: { item: Item; category: Category }) {
  return (
    <Link
      to={`/product/${item.id}`}
      className="group card-raised block h-full overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_hsl(210_23%_28%/0.55)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="aspect-[3/2] overflow-hidden bg-secondary">
        <img
          src={getProductImage(item, category)}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />
      </div>
      <div className="p-4">
        {item.group && (
          <p className="text-[11px] font-bold uppercase tracking-widest text-[hsl(209_26%_45%)]">{item.group}</p>
        )}
        <p className="font-display text-base font-bold leading-snug text-foreground group-hover:text-primary">{item.name}</p>
        {item.purpose && <p className="mt-0.5 line-clamp-1 text-sm text-muted-foreground">{item.purpose}</p>}
        <p className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
          <span>{item.origin ? `Origin: ${item.origin}` : "Origin on request"}</span>
          <ArrowRight className="h-4 w-4 text-leaf transition group-hover:translate-x-1" aria-hidden />
        </p>
      </div>
    </Link>
  );
}
