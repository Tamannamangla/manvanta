import { useState, type FormEvent, type ReactNode } from "react";
import { AlertCircle, CheckCircle2, FileText, Loader2 } from "lucide-react";
import { ALL_ITEMS, CONTACT, getItem, itemLabel } from "@/data/products";
import { enquiryErrorText, sendQuote } from "@/components/QuoteForm";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { track } from "@/lib/track";
import { cn } from "@/lib/utils";
import { ContactFields, formFields, inputCls, outlineBtn, primaryBtn } from "./fields";

export const DOCUMENTS = [
  { id: "COA", label: "COA", hint: "Certificate of Analysis: test results for a batch" },
  { id: "TDS", label: "TDS", hint: "Technical Data Sheet: specification and typical use" },
  { id: "MSDS", label: "MSDS / SDS", hint: "Safety Data Sheet: handling, storage and safety" },
] as const;

type Status = "idle" | "sending" | "sent";

/**
 * Request for COA, TDS or MSDS. Saved by the enquiry server as its own type
 * ("Document request") and emailed like any enquiry.
 */
export function DocumentRequestForm({
  productId,
  options,
  idPrefix = "doc",
  onSent,
}: {
  /** Preselected grade */
  productId?: string;
  /** Grades to choose from; all grades when left out */
  options?: string[];
  idPrefix?: string;
  onSent?: () => void;
}) {
  const choices = (options?.length ? options.map((id) => getItem(id)).filter((i) => !!i) : ALL_ITEMS).slice(0, 400);
  const fixed = productId && !options ? getItem(productId) : undefined;
  const [product, setProduct] = useState(getItem(productId)?.id ?? (choices.length === 1 ? choices[0].id : ""));
  const [docs, setDocs] = useState<string[]>(["COA", "TDS"]);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const fields = formFields(e.currentTarget);
    if (!docs.length) return setError("Please tick at least one document.");
    if (!product && !fields.notes) return setError("Please choose a product, or tell us which one in the notes.");
    if (!fields.email && !fields.phone) return setError("Please add an email or phone number.");
    setError("");
    setStatus("sending");
    const list = DOCUMENTS.filter((d) => docs.includes(d.id)).map((d) => d.id);
    try {
      await sendQuote(
        {
          ...fields,
          subject: `Document request: ${list.join(", ")}`,
          notes: [`Documents requested: ${list.join(", ")}`, fields.notes].filter(Boolean).join("\n"),
        },
        product ? [{ slug: product, qty: "" }] : [],
      );
      const it = getItem(product);
      track("document_request", { documents: list.join(","), item_id: it?.id ?? "", item_name: it?.name ?? "" });
      setStatus("sent");
      onSent?.();
    } catch (err) {
      setStatus("idle");
      setError(enquiryErrorText(err));
    }
  };

  if (status === "sent")
    return (
      <div role="status" className="py-2" data-testid="doc-request-sent">
        <CheckCircle2 className="h-9 w-9 text-primary" aria-hidden />
        <h3 className="mt-3 font-display text-xl font-extrabold text-primary">Request received</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-foreground/85">
          We'll send the {docs.join(", ")} for {getItem(product) ? itemLabel(getItem(product)!) : "your product"} within 24 hours,
          by email where you gave one. Documents are shared for the grade and batch we can supply. For anything urgent,
          call{" "}
          <a href={CONTACT.phoneHref} className="font-bold text-primary underline-offset-4 hover:underline">
            {CONTACT.phone}
          </a>
          .
        </p>
      </div>
    );

  return (
    <form onSubmit={submit} noValidate className="space-y-5" aria-label="Request documents">
      <fieldset>
        <legend className="text-sm font-semibold text-foreground">Which documents do you need?</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-3">
          {DOCUMENTS.map((d) => {
            const on = docs.includes(d.id);
            return (
              <label
                key={d.id}
                className={cn(
                  "flex cursor-pointer items-start gap-2.5 rounded-md border p-3 text-sm transition",
                  on ? "border-primary bg-secondary/60" : "border-border bg-white hover:border-primary/40",
                )}
              >
                <input
                  type="checkbox"
                  value={d.id}
                  checked={on}
                  onChange={() => setDocs(on ? docs.filter((x) => x !== d.id) : [...docs, d.id])}
                  className="mt-0.5 h-4 w-4 accent-[hsl(210_23%_28%)]"
                />
                <span>
                  <span className="block font-bold text-primary">{d.label}</span>
                  <span className="block text-xs leading-snug text-muted-foreground">{d.hint}</span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {fixed ? (
        <p className="rounded-md border border-border bg-secondary/40 px-3 py-2.5 text-sm">
          <span className="block text-xs text-muted-foreground">{fixed.category.name}</span>
          <span className="font-semibold">{itemLabel(fixed)}</span>
        </p>
      ) : (
        <label htmlFor={`${idPrefix}-product`} className="block text-sm font-semibold">
          Product or grade
          <select
            id={`${idPrefix}-product`}
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            className={cn(inputCls, "mt-1.5 font-normal")}
          >
            <option value="">Choose a grade…</option>
            {choices.map((i) => (
              <option key={i.id} value={i.id}>
                {i.category.name}: {itemLabel(i)}
              </option>
            ))}
          </select>
        </label>
      )}

      <ContactFields idPrefix={idPrefix} />

      <label htmlFor={`${idPrefix}-notes`} className="block text-sm font-semibold">
        Notes <span className="font-normal text-muted-foreground">(optional)</span>
        <textarea
          id={`${idPrefix}-notes`}
          name="notes"
          rows={2}
          placeholder="e.g. Halal certificate too, or the application you are testing"
          className={cn(inputCls, "mt-1.5 font-normal")}
        />
      </label>

      {error && (
        <p role="alert" className="flex items-start gap-2 text-sm font-semibold text-destructive">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {error}
        </p>
      )}
      <button type="submit" disabled={status === "sending"} className={cn(primaryBtn, "w-full sm:w-auto")}>
        {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <FileText className="h-4 w-4" aria-hidden />}
        {status === "sending" ? "Sending…" : "Request documents"}
      </button>
    </form>
  );
}

/** "Request COA / TDS" button that opens the request form in a dialog. */
export function DocumentRequestButton({
  productId,
  options,
  className,
  children,
}: {
  productId?: string;
  options?: string[];
  className?: string;
  children?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [key, setKey] = useState(0);
  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        setOpen(o);
        if (o) setKey((k) => k + 1);
      }}
    >
      <DialogTrigger asChild>
        <button type="button" className={className ?? outlineBtn}>
          {children ?? (
            <>
              <FileText className="h-4 w-4" aria-hidden /> Request COA / TDS
            </>
          )}
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[92vh] max-w-2xl overflow-y-auto rounded-lg p-5 sm:p-7">
        <DialogHeader className="text-left">
          <DialogTitle className="font-display text-2xl font-extrabold text-primary">Request COA, TDS or MSDS</DialogTitle>
          <DialogDescription>Choose the documents you need. We reply within 24 hours.</DialogDescription>
        </DialogHeader>
        <DocumentRequestForm key={key} productId={productId} options={options} idPrefix={`dd${key}`} />
      </DialogContent>
    </Dialog>
  );
}
