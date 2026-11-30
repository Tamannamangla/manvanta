import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Columns3, FileText, X } from "lucide-react";
import { getItem, itemLabel } from "@/data/products";
import { getProductDetail } from "@/data/productDetails";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Link } from "@/lib/router";
import { COMPARE_MAX, clearCompare, onOpenCompare, openCompare, removeFromCompare, toggleCompare, useCompare } from "@/lib/compare";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";
import { AddToQuoteButton } from "./QuoteList";
import { DocumentRequestButton } from "./DocumentRequest";
import { primaryBtn } from "./fields";

type It = NonNullable<ReturnType<typeof getItem>>;

/** Tick box that adds a grade to the comparison (up to three). */
export function CompareToggle({ id, className, label = "Compare" }: { id: string; className?: string; label?: string }) {
  const list = useCompare();
  const on = list.includes(id);
  return (
    <button
      type="button"
      aria-pressed={on}
      data-testid={`compare-${id}`}
      onClick={() => {
        if (!toggleCompare(id))
          toast(`You can compare up to ${COMPARE_MAX} grades`, {
            description: "Remove one from the comparison bar first.",
            action: { label: "Compare now", onClick: () => openCompare() },
          });
      }}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        on ? "border-primary bg-primary text-white" : "border-primary/25 bg-white text-primary hover:bg-secondary",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn("flex h-3.5 w-3.5 items-center justify-center rounded-[3px] border", on ? "border-white" : "border-primary/50")}
      >
        {on && <span className="h-1.5 w-1.5 rounded-[1px] bg-white" />}
      </span>
      {on ? "Comparing" : label}
    </button>
  );
}

const ASK = "Ask us";

function rows(items: It[]) {
  const base: [string, (i: It) => string][] = [
    ["Family", (i) => i.category.name],
    ["Grade", (i) => i.grade ?? ASK],
    ["INS number", (i) => i.ins ?? "—"],
    ["Assay / purity", (i) => i.purity ?? ASK],
    ["Form", (i) => i.form ?? ASK],
    ["Origin", (i) => i.origin ?? ASK],
    ["Standard pack", (i) => i.pack ?? ASK],
    ["Used in", (i) => (i.uses.length ? i.uses.join(", ") : "—")],
    ["Documents on request", (i) => (i.documents?.length ? i.documents.join(", ") : ASK)],
  ];
  const out: [string, string[]][] = base.map(([k, f]) => [k, items.map(f)]);
  // Typical values from each grade's own spec table; "—" where a grade does not list that value.
  const specs = items.map((i) => new Map(getProductDetail(i)?.specs?.[0]?.rows ?? []));
  const keys: string[] = [];
  for (const m of specs) for (const k of m.keys()) if (!keys.includes(k)) keys.push(k);
  for (const k of keys.slice(0, 12)) out.push([`${k} (typical)`, specs.map((m) => m.get(k) ?? "—")]);
  return { out, specRows: keys.length };
}

function CompareTable({ items, onNavigate }: { items: It[]; onNavigate: () => void }) {
  const { out, specRows } = rows(items);
  return (
    <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0" data-testid="compare-table">
      <table className="w-full min-w-[560px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-border">
            <th scope="col" className="w-36 py-3 pr-3 align-bottom">
              <span className="eyebrow text-muted-foreground">Side by side</span>
            </th>
            {items.map((i) => (
              <th key={i.id} scope="col" className="min-w-[170px] py-3 pr-3 align-top font-normal">
                <div className="flex items-start justify-between gap-2">
                  <Link
                    to={`/product/${i.id}`}
                    onClick={onNavigate}
                    className="font-display text-[15px] font-bold leading-snug text-foreground hover:text-primary hover:underline"
                  >
                    {itemLabel(i)}
                  </Link>
                  <button
                    type="button"
                    onClick={() => removeFromCompare(i.id)}
                    aria-label={`Remove ${itemLabel(i)} from comparison`}
                    className="rounded p-1 text-muted-foreground hover:bg-secondary hover:text-primary"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden />
                  </button>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {out.map(([label, vals]) => {
            const same = vals.every((v) => v === vals[0]);
            return (
              <tr key={label} className="border-b border-border/70">
                <th scope="row" className="py-2.5 pr-3 align-top text-xs font-semibold text-muted-foreground">
                  {label}
                </th>
                {vals.map((v, n) => (
                  <td
                    key={n}
                    className={cn(
                      "py-2.5 pr-3 align-top",
                      v === ASK || v === "—" ? "text-muted-foreground" : same ? "text-foreground/80" : "font-semibold text-foreground",
                    )}
                  >
                    {v}
                  </td>
                ))}
              </tr>
            );
          })}
          <tr>
            <th scope="row" className="py-3 pr-3" />
            {items.map((i) => (
              <td key={i.id} className="space-y-2 py-3 pr-3 align-top">
                <AddToQuoteButton id={i.id} compact from="compare" />
                <DocumentRequestButton
                  productId={i.id}
                  className="flex items-center gap-1.5 text-xs font-bold text-primary underline-offset-4 hover:underline"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden /> Request COA / TDS
                </DocumentRequestButton>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
        {specRows ? "Typical values come from each grade's spec sheet; the COA for your batch is final. " : ""}
        "Ask us" means we confirm it for the batch we can supply. Values that differ are in bold.
      </p>
    </div>
  );
}

/** Bar at the bottom of the screen while grades are picked, and the comparison dialog. */
export function CompareTray() {
  const ids = useCompare();
  const items = ids.map((id) => getItem(id)).filter((i): i is It => !!i);
  const [open, setOpen] = useState(false);

  useEffect(
    () =>
      onOpenCompare(() => {
        setOpen(true);
      }),
    [],
  );
  useEffect(() => {
    if (open) track("compare", { items: items.length, item_ids: items.map((i) => i.id).join(",") });
    // Track once per opening.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  useEffect(() => {
    if (open && !items.length) setOpen(false);
  }, [open, items.length]);

  return (
    <>
      {items.length > 0 && !open && (
        <div
          role="region"
          aria-label="Comparison"
          data-testid="compare-tray"
          className="fixed bottom-5 left-4 right-[5.5rem] z-40 rounded-lg border border-border bg-white/95 p-2.5 shadow-[0_12px_32px_-12px_hsl(210_23%_28%/0.35)] backdrop-blur md:bottom-7 md:left-1/2 md:right-auto md:w-[min(720px,calc(100vw-12rem))] md:-translate-x-1/2"
        >
          <div className="flex items-center gap-2">
            <ul className="hidden min-w-0 flex-1 gap-1.5 overflow-hidden sm:flex">
              {items.map((i) => (
                <li key={i.id} className="flex min-w-0 items-center gap-1 rounded-md bg-secondary px-2 py-1 text-xs font-semibold text-primary">
                  <span className="truncate">{itemLabel(i)}</span>
                  <button type="button" onClick={() => removeFromCompare(i.id)} aria-label={`Remove ${itemLabel(i)}`} className="shrink-0">
                    <X className="h-3 w-3" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
            <span className="flex-1 text-xs font-semibold text-primary sm:hidden">
              {items.length} of {COMPARE_MAX} grades picked
            </span>
            <button type="button" onClick={clearCompare} className="shrink-0 px-1.5 text-xs font-semibold text-muted-foreground hover:text-primary">
              Clear
            </button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              disabled={items.length < 2}
              data-testid="compare-open"
              className={cn(primaryBtn, "shrink-0 px-3.5 py-2 text-sm")}
            >
              <Columns3 className="h-4 w-4" aria-hidden />
              {items.length < 2 ? "Pick one more" : `Compare ${items.length}`}
            </button>
          </div>
        </div>
      )}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[92vh] max-w-4xl overflow-y-auto rounded-lg p-5 sm:p-7" data-testid="compare-dialog">
          <DialogHeader className="text-left">
            <DialogTitle className="font-display text-2xl font-extrabold text-primary">Compare grades</DialogTitle>
            <DialogDescription>
              Up to {COMPARE_MAX} grades side by side. Add the ones you want priced to your quote list.
            </DialogDescription>
          </DialogHeader>
          {items.length < 2 && (
            <p className="text-sm text-muted-foreground">Pick at least two grades with the Compare buttons to see them side by side.</p>
          )}
          {items.length > 0 && <CompareTable items={items} onNavigate={() => setOpen(false)} />}
        </DialogContent>
      </Dialog>
    </>
  );
}
