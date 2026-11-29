import { useEffect, useMemo, useState } from "react";
import { Link } from "@/lib/router";
import { Check, Search, X } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { CATEGORIES, CONTACT, getItem, itemLabel } from "@/data/products";
import { fuzzyMatch } from "@/lib/fuzzy";
import { onOpenWhatsAppPicker, openWhatsApp, openWhatsAppPicker, type WaLine } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

/** WhatsApp's own green: used only for WhatsApp actions so they are recognisable. */
const WA_GREEN = "#25D366";
const WA_DARK = "#128C4A";

export function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M12 2.8a9.2 9.2 0 0 0-7.9 13.9L3 21l4.4-1.1A9.2 9.2 0 1 0 12 2.8Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9.1 7.6c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .5.4l.7 1.7c.1.2.1.4 0 .6l-.5.7c-.1.2-.1.3 0 .5.6 1.1 1.5 2 2.6 2.6.2.1.3.1.5 0l.7-.8c.2-.2.3-.2.5-.1l1.7.8c.2.1.3.2.3.4 0 .5-.2 1.2-.7 1.5-.5.4-1.3.6-2.2.4-1.2-.3-2.6-1-3.8-2.2s-2-2.6-2.2-3.8c-.2-.9 0-1.7.4-2.3Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Button that opens the picker, optionally with products already ticked. */
export function WhatsAppButton({ preselect = [], label = "WhatsApp", className }: { preselect?: string[]; label?: string; className?: string }) {
  return (
    <button
      type="button"
      onClick={() => openWhatsAppPicker(preselect)}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className,
      )}
      style={{ backgroundColor: WA_DARK }}
    >
      <WhatsAppGlyph className="h-5 w-5" /> {label}
    </button>
  );
}

/**
 * Floating WhatsApp button plus the product picker sheet. Visitors tap the products they need,
 * optionally add a quantity and a note, and WhatsApp opens with the list ready to send.
 */
export function WhatsAppPicker() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState<WaLine[]>([]);
  const [note, setNote] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(
    () =>
      onOpenWhatsAppPicker((pre) => {
        setPicked((cur) => {
          const have = new Set(cur.map((l) => l.slug));
          return [...cur, ...pre.filter((s) => s && !have.has(s) && getItem(s)).map((slug) => ({ slug, qty: "" }))];
        });
        setQuery("");
        setOpen(true);
      }),
    [],
  );

  const groups = useMemo(() => {
    const q = query.trim();
    return CATEGORIES.map((c) => ({
      cat: c,
      items: q ? c.items.filter((i) => fuzzyMatch(q, `${itemLabel(i)} ${c.name} ${i.group ?? ""}`)) : c.items,
    })).filter((g) => g.items.length);
    // CATEGORIES can change after live admin updates; recompute when the sheet opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, open]);

  const isPicked = (slug: string) => picked.some((l) => l.slug === slug);
  const toggle = (slug: string) =>
    setPicked((cur) => (cur.some((l) => l.slug === slug) ? cur.filter((l) => l.slug !== slug) : [...cur, { slug, qty: "" }]));
  const setQty = (slug: string, qty: string) => setPicked((cur) => cur.map((l) => (l.slug === slug ? { ...l, qty } : l)));

  const canSend = picked.length > 0 || note.trim().length > 0;
  const send = () => {
    if (!canSend) return;
    openWhatsApp(picked, note, phone);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => openWhatsAppPicker()}
        aria-label="Enquire on WhatsApp"
        className="group fixed bottom-5 right-5 z-40 flex h-14 items-center gap-2 rounded-full pl-4 pr-4 text-white shadow-[0_14px_30px_-12px_rgba(18,140,74,0.7)] transition hover:-translate-y-0.5 hover:pr-5 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:bottom-7 md:right-7"
        style={{ backgroundColor: WA_GREEN }}
      >
        <WhatsAppGlyph className="h-7 w-7" />
        <span className="hidden text-sm font-bold sm:inline">WhatsApp us</span>
      </button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
          <div className="border-b border-border px-5 pb-4 pt-5">
            <div className="flex items-center gap-3 pr-8">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white" style={{ backgroundColor: WA_GREEN }}>
                <WhatsAppGlyph className="h-6 w-6" />
              </span>
              <div>
                <SheetTitle className="font-display text-lg font-extrabold text-primary">Enquire on WhatsApp</SheetTitle>
                <SheetDescription className="text-[13px] leading-snug text-muted-foreground">
                  Tap the products you need. WhatsApp opens with your list ready to send to {CONTACT.name}.
                </SheetDescription>
              </div>
            </div>
            <label className="relative mt-4 block">
              <span className="sr-only">Search products</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search, e.g. casein, cocoa, pectin"
                className="w-full rounded-xl border border-input bg-white py-2.5 pl-9 pr-3 text-[15px] outline-none focus:border-primary focus:ring-2 focus:ring-ring/30"
              />
            </label>
          </div>

          {picked.length > 0 && (
            <div className="max-h-[32vh] overflow-y-auto border-b border-border bg-secondary/50 px-5 py-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">Your list · {picked.length}</p>
              <ul className="mt-2 space-y-2">
                {picked.map((l) => {
                  const it = getItem(l.slug);
                  return (
                    <li key={l.slug} className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 shadow-sm">
                      <span className="min-w-0 flex-1 truncate text-sm font-semibold text-primary">{it ? itemLabel(it) : l.slug}</span>
                      <label className="sr-only" htmlFor={`wa-qty-${l.slug}`}>
                        Quantity in kg
                      </label>
                      <input
                        id={`wa-qty-${l.slug}`}
                        type="number"
                        min={1}
                        inputMode="numeric"
                        placeholder="kg"
                        value={l.qty}
                        onChange={(e) => setQty(l.slug, e.target.value)}
                        className="w-20 rounded-md border border-input px-2 py-1 text-sm outline-none focus:border-primary"
                      />
                      <button
                        type="button"
                        onClick={() => toggle(l.slug)}
                        aria-label={`Remove ${it ? itemLabel(it) : l.slug}`}
                        className="rounded-md p-1 text-muted-foreground hover:bg-secondary hover:text-primary"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          <div className="flex-1 overflow-y-auto px-2 py-2">
            {groups.length === 0 && (
              <p className="px-3 py-6 text-sm text-muted-foreground">
                No product matches “{query}”. Add it as a note below and we'll check availability.
              </p>
            )}
            {groups.map(({ cat, items }) => (
              <section key={cat.slug} className="py-1">
                <h3 className="sticky top-0 z-[1] bg-white/95 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground backdrop-blur">
                  {cat.name}
                </h3>
                <ul>
                  {items.map((i) => {
                    const on = isPicked(i.id);
                    return (
                      <li key={i.id}>
                        <button
                          type="button"
                          onClick={() => toggle(i.id)}
                          aria-pressed={on}
                          className={cn(
                            "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition active:scale-[0.99]",
                            on ? "bg-secondary" : "hover:bg-secondary/60",
                          )}
                        >
                          <span
                            className={cn(
                              "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition",
                              on ? "border-transparent text-white" : "border-primary/30 bg-white",
                            )}
                            style={on ? { backgroundColor: WA_DARK } : undefined}
                          >
                            {on && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-[14px] font-semibold leading-snug text-primary">{itemLabel(i)}</span>
                            {i.origin && <span className="block text-xs text-muted-foreground">Origin: {i.origin}</span>}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>

          <div className="border-t border-border bg-white px-5 pb-5 pt-3">
            <label htmlFor="wa-phone" className="mt-3 block text-xs font-semibold text-muted-foreground">
              Your number (optional) — so Manvanta can call or WhatsApp you back
            </label>
            <input
              id="wa-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              maxLength={20}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. 98765 43210"
              className="mt-1 w-full rounded-xl border border-input bg-white px-3 py-2 text-[15px] outline-none focus:border-primary focus:ring-2 focus:ring-ring/30"
            />
            <label htmlFor="wa-note" className="mt-3 block text-xs font-semibold text-muted-foreground">
              Note (optional): city, grade, packaging…
            </label>
            <textarea
              id="wa-note"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="mt-1 w-full resize-none rounded-xl border border-input px-3 py-2 text-[15px] outline-none focus:border-primary focus:ring-2 focus:ring-ring/30"
            />
            <button
              type="button"
              onClick={send}
              disabled={!canSend}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-base font-bold text-white transition hover:brightness-110 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
              style={{ backgroundColor: WA_DARK }}
            >
              <WhatsAppGlyph className="h-5 w-5" />
              {picked.length ? `Send ${picked.length} product${picked.length > 1 ? "s" : ""} on WhatsApp` : "Open WhatsApp"}
            </button>
            <p className="mt-2 text-center text-xs text-muted-foreground">
              Prefer email?{" "}
              <Link
                to={picked.length ? `/contact?product=${encodeURIComponent(picked[0].slug)}` : "/contact"}
                onClick={() => setOpen(false)}
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                Send an enquiry form
              </Link>
            </p>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
