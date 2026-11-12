import { Candy, Croissant, CupSoda, Milk, Pill, Sandwich, Soup, type LucideIcon } from "lucide-react";
import { USES, type Use } from "@/data/products";
import { cn } from "@/lib/utils";

export const USE_ICONS: Record<Use, LucideIcon> = {
  Bakery: Croissant,
  Beverages: CupSoda,
  Confectionery: Candy,
  Dairy: Milk,
  Savoury: Soup,
  Spreads: Sandwich,
  Pharma: Pill,
};

export const useFromParam = (v: string | null): Use | "All" =>
  (USES.find((u) => u.toLowerCase() === v?.toLowerCase()) as Use | undefined) ?? "All";

/** Small pill chips listing where an ingredient is used. */
export function UseChips({ uses, highlight }: { uses: Use[]; highlight?: Use | "All" }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Used in">
      {uses.map((u) => {
        const Icon = USE_ICONS[u];
        const hot = highlight === u;
        return (
          <li
            key={u}
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold",
              hot ? "bg-accent text-accent-foreground" : "bg-secondary text-primary",
            )}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden /> {u}
          </li>
        );
      })}
    </ul>
  );
}
