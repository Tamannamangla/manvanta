import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { AlertCircle, Check, CheckCircle2, ClipboardList, Loader2, Plus, Send, Trash2 } from "lucide-react";
import { CONTACT, INDIAN_CITIES, getItem, itemLabel } from "@/data/products";
import { enquiryErrorText, sendQuote } from "@/components/QuoteForm";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Link } from "@/lib/router";
import {
  addToQuoteList,
  clearQuoteList,
  onOpenQuoteList,
  openQuoteList,
  removeFromQuoteList,
  updateQuoteLine,
  useQuoteList,
} from "@/lib/quoteList";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";
import { ContactFields, formFields, inputCls, outlineBtn, primaryBtn } from "./fields";

/** Adds a grade to the visitor's quote list (or shows it is already there). */
export function AddToQuoteButton({
  id,
  from = "button",
  compact = false,
  className,
}: {
  id: string;
  from?: string;
  compact?: boolean;
  className?: string;
}) {
  const list = useQuoteList();
  const added = list.some((l) => l.id === id);
  const it = getItem(id);
  const onClick = () => {
    if (added) return openQuoteList();
    if (addToQuoteList(id, from) && it)
      toast.success("Added to your quote list", {
        description: itemLabel(it),
        action: { label: "View list", onClick: () => openQuoteList() },
      });
  };
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={added}
      data-testid={`add-to-quote-${id}`}
      className={cn(
        compact
          ? "inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2.5 py-1.5 text-xs font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          : outlineBtn,
        compact && (added ? "border-primary bg-secondary text-primary" : "border-primary/25 bg-white text-primary hover:bg-secondary"),
        className,
      )}
    >
      {added ? <Check className="h-4 w-4" aria-hidden /> : <Plus className="h-4 w-4" aria-hidden />}
      {added ? (compact ? "In list" : "In your quote list") : compact ? "Quote list" : "Add to quote list"}
    </button>
  );
}

/** Header button with the number of grades in the list. */
export function QuoteListButton({ className }: { className?: string }) {
  const list = useQuoteList();
  // Shown once the visitor has added something, so the header stays as it is for everyone else.
  if (!list.length) return null;
  return (
    <button
      type="button"
      onClick={() => openQuoteList()}
      aria-label={`Quote list, ${list.length} ${list.length === 1 ? "product" : "products"}`}
      data-testid="quote-list-button"
      className={cn(
        "relative inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-white text-primary transition hover:border-primary/40 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <ClipboardList className="h-5 w-5" aria-hidden />
      <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[11px] font-bold text-white tabular">
        {list.length}
      </span>
    </button>
  );
}

type Status = "idle" | "sending" | "sent";

/** The slide-in list: grades, grade notes and quantities, contact details, one combined enquiry. */
export function QuoteListSheet() {
  const list = useQuoteList();
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [unit, setUnit] = useState("kg");
  const [sent, setSent] = useState<string[]>([]);

  useEffect(() => onOpenQuoteList(() => setOpen(true)), []);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const fields = formFields(e.currentTarget);
    if (!list.length) return setError("Your list is empty. Add products from the catalogue first.");
    if (!fields.email && !fields.phone) return setError("Please add an email or phone number.");
    setError("");
    setStatus("sending");
    try {
      await sendQuote(
        { ...fields, subject: "Quote list request" },
        list.map((l) => ({ slug: l.id, qty: l.qty.trim(), note: l.grade })),
        { unit },
      );
      track("quote_list_submit", { items: list.length, unit });
      setSent(list.map((l) => (getItem(l.id) ? itemLabel(getItem(l.id)!) : l.id)));
      clearQuoteList();
      setStatus("sent");
    } catch (err) {
      setStatus("idle");
      setError(enquiryErrorText(err));
    }
  };

  return (
    <Sheet
      open={open}
      onOpenChange={(o) => {
        setOpen(o);
        if (!o && status === "sent") setStatus("idle");
      }}
    >
      <SheetContent side="right" className="flex w-full flex-col gap-0 overflow-y-auto p-0 sm:max-w-lg" data-testid="quote-list-sheet">
        <SheetHeader className="border-b border-border px-5 py-5 text-left">
          <SheetTitle className="font-display text-2xl font-extrabold text-primary">Your quote list</SheetTitle>
          <SheetDescription>One enquiry for every grade below. We reply within 24 hours with pricing and availability.</SheetDescription>
        </SheetHeader>

        {status === "sent" ? (
          <div role="status" className="px-5 py-8" data-testid="quote-list-sent">
            <CheckCircle2 className="h-10 w-10 text-primary" aria-hidden />
            <h3 className="mt-4 font-display text-2xl font-extrabold text-primary">Thank you, your quote request is on its way</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-foreground/85">
              {CONTACT.name} has your list of {sent.length} {sent.length === 1 ? "product" : "products"} and will reply within 24
              hours. For anything urgent, call{" "}
              <a href={CONTACT.phoneHref} className="font-bold text-primary underline-offset-4 hover:underline">
                {CONTACT.phone}
              </a>
              .
            </p>
            <ul className="mt-5 space-y-1.5 border-t border-border pt-4 text-sm">
              {sent.map((s) => (
                <li key={s} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden /> {s}
                </li>
              ))}
            </ul>
            <button type="button" onClick={() => setOpen(false)} className={cn(outlineBtn, "mt-6")}>
              Close
            </button>
          </div>
        ) : !list.length ? (
          <div className="px-5 py-8">
            <p className="text-[15px] text-foreground/85">
              Your list is empty. Use <strong>Add to quote list</strong> on any product to collect several grades, then send one
              enquiry.
            </p>
            <Link to="/products" onClick={() => setOpen(false)} className={cn(primaryBtn, "mt-5")}>
              Browse the catalogue
            </Link>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="flex flex-1 flex-col">
            <ol className="divide-y divide-border border-b border-border">
              {list.map((l, n) => {
                const it = getItem(l.id);
                if (!it) return null;
                return (
                  <li key={l.id} className="px-5 py-4" data-testid="quote-list-line">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 font-mono text-xs text-muted-foreground tabular">{String(n + 1).padStart(2, "0")}</span>
                      <div className="min-w-0 flex-1">
                        <span className="block text-xs text-muted-foreground">{it.category.name}</span>
                        <Link
                          to={`/product/${it.id}`}
                          onClick={() => setOpen(false)}
                          className="font-display text-[15px] font-bold leading-snug text-foreground hover:text-primary hover:underline"
                        >
                          {itemLabel(it)}
                        </Link>
                        {it.origin && <span className="block text-xs text-muted-foreground">Origin: {it.origin}</span>}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromQuoteList(l.id)}
                        aria-label={`Remove ${itemLabel(it)}`}
                        className="rounded-md p-1.5 text-muted-foreground hover:bg-secondary hover:text-primary"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden />
                      </button>
                    </div>
                    <div className="mt-3 grid grid-cols-1 gap-2 pl-7 min-[400px]:grid-cols-[minmax(0,1fr)_7.5rem]">
                      <label className="block text-xs font-semibold text-muted-foreground">
                        Grade or spec
                        <input
                          value={l.grade}
                          onChange={(e) => updateQuoteLine(l.id, { grade: e.target.value })}
                          placeholder={it.grade ?? "Optional"}
                          maxLength={80}
                          className={cn(inputCls, "mt-1 py-2 text-sm")}
                        />
                      </label>
                      <label className="block text-xs font-semibold text-muted-foreground">
                        Quantity ({unit === "kg" ? "kg" : "tonnes"})
                        <input
                          value={l.qty}
                          onChange={(e) => updateQuoteLine(l.id, { qty: e.target.value.replace(/[^\d.]/g, "").slice(0, 8) })}
                          inputMode="decimal"
                          placeholder="e.g. 100"
                          className={cn(inputCls, "mt-1 py-2 text-sm tabular")}
                        />
                      </label>
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="space-y-4 px-5 py-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Link to="/products" onClick={() => setOpen(false)} className="text-sm font-bold text-primary underline-offset-4 hover:underline">
                  + Add more products
                </Link>
                <label className="flex items-center gap-2 text-sm font-semibold">
                  Quantities in
                  <select value={unit} onChange={(e) => setUnit(e.target.value)} className={cn(inputCls, "w-auto py-1.5 text-sm")}>
                    <option value="kg">kg</option>
                    <option value="MT">tonnes</option>
                  </select>
                </label>
              </div>

              <ContactFields idPrefix="ql" />
              <label htmlFor="ql-city" className="block text-sm font-semibold">
                Delivery city
                <input id="ql-city" name="city" list="ql-cities" autoComplete="address-level2" className={cn(inputCls, "mt-1.5 font-normal")} />
                <datalist id="ql-cities">
                  {INDIAN_CITIES.map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
              </label>
              <label htmlFor="ql-notes" className="block text-sm font-semibold">
                Notes <span className="font-normal text-muted-foreground">(optional)</span>
                <textarea id="ql-notes" name="notes" rows={2} placeholder="Delivery timing, packing, documents you need" className={cn(inputCls, "mt-1.5 font-normal")} />
              </label>

              {error && (
                <p role="alert" className="flex items-start gap-2 text-sm font-semibold text-destructive">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {error}
                </p>
              )}
              <button type="submit" disabled={status === "sending"} className={cn(primaryBtn, "w-full")}>
                {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />}
                {status === "sending" ? "Sending…" : `Send quote request (${list.length})`}
              </button>
            </div>
          </form>
        )}
      </SheetContent>
    </Sheet>
  );
}
