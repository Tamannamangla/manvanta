import { useState, type FormEvent } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { CATEGORIES, CONTACT, INDIAN_CITIES, getItem, itemLabel, type Category } from "@/data/products";
import { BACKEND_URL } from "@/lib/backend";
import { visitSource } from "@/lib/source";
import { cn } from "@/lib/utils";
import { WhatsAppButton } from "@/components/WhatsAppPicker";

export interface QuoteLine {
  slug: string;
  qty: string;
  /** Grade or specification the buyer typed, sent with the line */
  note?: string;
}

type Status = "idle" | "sending" | "sent" | "error";

/** Server answered with its own error: show it, don't retry elsewhere. */
export class EnquiryRejected extends Error {}

/** Plain-language message for a failed enquiry. */
export function enquiryErrorText(err: unknown) {
  if (err instanceof EnquiryRejected) return err.message;
  return `Sorry, that didn't send. Please try again, or call ${CONTACT.phone}.`;
}

const ERRORS: Record<string, string> = {
  too_large: "Files must be 10 MB or less in total. Please email larger files.",
  contact_required: "Please add an email or phone number.",
  invalid_email: "Please check the email address.",
  empty: "Please add a product or a note.",
};

/**
 * Sends the enquiry to the private enquiry server, which adds the (confidential) supplier
 * for each product and forwards it to the inbox through FormSubmit. Only product ids,
 * names and quantities leave the browser. If that server can't be reached, the enquiry
 * goes straight to FormSubmit without supplier names, so no enquiry is ever lost.
 */
export async function sendQuote(
  fields: Record<string, string>,
  lines: QuoteLine[],
  opts: { files?: File[]; unit?: string } = {},
) {
  await deliverQuote(fields, lines, opts);
  // Google Analytics 4 conversion (only when the tag is installed: public pages).
  // lead_type groups them in reports: quotation, quote_list, document_request, technical_documents, ...
  const form = fields.subject || "Quote request";
  const gtag = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
  gtag?.("event", "generate_lead", {
    form,
    lead_type: form.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "").slice(0, 40),
    page_path: location.pathname,
  });
}

async function deliverQuote(
  fields: Record<string, string>,
  lines: QuoteLine[],
  opts: { files?: File[]; unit?: string },
) {
  const unit = opts.unit ?? "kg";
  const resolved = lines
    .filter((l) => l.slug)
    .map((l) => {
      const it = getItem(l.slug);
      return {
        id: it?.id ?? l.slug,
        label: `${it ? `${it.category.name}: ${itemLabel(it)}` : l.slug}${l.note?.trim() ? ` · Grade: ${l.note.trim().slice(0, 80)}` : ""}`,
        origin: it?.origin ?? "",
        qty: l.qty,
      };
    });

  try {
    await sendViaServer(fields, resolved, unit, opts.files);
    return;
  } catch (err) {
    if (err instanceof EnquiryRejected) throw err;
    // Server unreachable: fall through to the direct route.
  }

  const products = resolved
    .map((l) => `${l.label}${l.origin ? ` · Origin: ${l.origin}` : ""} — ${l.qty || "?"} ${unit}`)
    .join("\n");
  const payload: Record<string, string> = {
    _subject: `${fields.subject || "Quote request"} — ${fields.company || fields.name || "New enquiry"}${fields.email ? ` (${fields.email})` : ""}`,
    _template: "table",
    _captcha: "false",
    Company: fields.company ?? "",
    "Contact person": fields.name ?? "",
    // FormSubmit uses a field named "email" as the Reply-To address
    email: fields.email ?? "",
    Phone: fields.phone ?? "",
    "Delivery city": fields.city ?? "",
    Products: products,
    Notes: fields.notes ?? "",
    Page: window.location.href,
  };
  if (fields.email) payload._replyto = fields.email;
  for (const k of Object.keys(payload)) if (!payload[k]) delete payload[k];

  if (opts.files?.length) return postWithFiles(payload, opts.files);

  const res = await fetch(`https://formsubmit.co/ajax/${CONTACT.email}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload),
  });
  const data = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
  if (!res.ok || String(data.success) !== "true") throw new Error(data.message || `Request failed (${res.status})`);
}

async function sendViaServer(
  fields: Record<string, string>,
  lines: { id: string; label: string; origin: string; qty: string }[],
  unit: string,
  files?: File[],
) {
  const src = visitSource();
  const body: Record<string, string> = {
    ...fields,
    page: window.location.href,
    unit,
    // How the visitor arrived, shown with the enquiry in the admin panel.
    landing: src?.landing ?? "",
    referrer: src?.referrer ?? "",
    utm: src && Object.keys(src.utm).length ? JSON.stringify(src.utm) : "",
  };
  let init: RequestInit;
  if (files?.length) {
    const form = new FormData();
    for (const [k, v] of Object.entries(body)) if (v) form.append(k, v);
    form.append("lines", JSON.stringify(lines));
    files.forEach((f) => form.append("attachment", f, f.name));
    init = { method: "POST", body: form };
  } else {
    init = { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...body, lines }) };
  }
  const res = await fetch(`${BACKEND_URL}/enquiry`, init);
  const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
  if (res.ok && data?.ok) return;
  // A known validation error from our server is final; anything else (unpublished, down, send failed) falls back.
  if (data?.error && ERRORS[data.error]) throw new EnquiryRejected(ERRORS[data.error]);
  throw new Error(data?.error || `Enquiry server ${res.status}`);
}

/**
 * FormSubmit only attaches files on a normal multipart form post (its AJAX endpoint drops them),
 * so post a hidden form into a hidden iframe to stay on the page.
 */
function postWithFiles(payload: Record<string, string>, files: File[]) {
  return new Promise<void>((resolve, reject) => {
    const name = `fs-${Date.now()}`;
    const frame = document.createElement("iframe");
    frame.name = name;
    frame.title = "Upload";
    frame.style.display = "none";
    const form = document.createElement("form");
    form.action = `https://formsubmit.co/${CONTACT.email}`;
    form.method = "POST";
    form.enctype = "multipart/form-data";
    form.target = name;
    form.style.display = "none";
    for (const [k, v] of Object.entries(payload)) {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = k;
      input.value = v;
      form.appendChild(input);
    }
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.name = "attachment";
    fileInput.multiple = true;
    const dt = new DataTransfer();
    files.forEach((f) => dt.items.add(f));
    fileInput.files = dt.files;
    form.appendChild(fileInput);

    const cleanup = () => {
      window.clearTimeout(timer);
      setTimeout(() => {
        frame.remove();
        form.remove();
      }, 1000);
    };
    const timer = window.setTimeout(() => {
      cleanup();
      reject(new Error("Upload timed out"));
    }, 60_000);
    frame.addEventListener("load", () => {
      cleanup();
      resolve();
    });
    document.body.appendChild(frame);
    document.body.appendChild(form);
    form.submit();
  });
}

function ErrorNote({ dark }: { dark?: boolean }) {
  return (
    <p role="alert" className={cn("mt-4 flex gap-2 text-sm", dark ? "text-white/90" : "text-destructive")}>
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
      <span>
        We couldn't send your enquiry. Please try again, or call{" "}
        <a href={CONTACT.phoneHref} className="font-bold underline">
          {CONTACT.phone}
        </a>{" "}
        or email{" "}
        <a href={`mailto:${CONTACT.email}`} className="font-bold underline">
          {CONTACT.email}
        </a>
        .
      </span>
    </p>
  );
}

const inputCls =
  "w-full rounded-xl border border-input bg-white px-4 py-3 text-[15px] text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/30";

/** Compact quote panel used on product pages. */
export function QuickQuote({ category, initial, id }: { category: Category; initial?: string; id?: string }) {
  const [slug, setSlug] = useState(initial ?? category.items[0]?.id ?? "");
  const [qty, setQty] = useState("500");
  const [city, setCity] = useState("Mumbai");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      const fd = new FormData(e.currentTarget as HTMLFormElement);
      await sendQuote({ city, phone, company, email: email.trim(), _honey: String(fd.get("_honey") ?? "") }, [
        { slug, qty },
      ]);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent")
    return (
      <div
        role="status"
        className="rounded-3xl bg-primary p-7 text-white shadow-[0_30px_60px_-30px_hsl(210_23%_20%/0.7)]"
      >
        <CheckCircle2 className="h-12 w-12 text-accent" aria-hidden />
        <h2 className="mt-4 text-3xl font-extrabold">Enquiry sent</h2>
        <p className="mt-2 text-white/85">
          Thank you. We have your request and will call you on {phone} within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-full border border-white/30 px-5 py-2.5 text-sm font-bold hover:bg-white/10"
        >
          Send another
        </button>
      </div>
    );

  return (
    <form
      onSubmit={submit}
      id={id}
      className="rounded-3xl bg-primary p-7 text-white shadow-[0_30px_60px_-30px_hsl(210_23%_20%/0.7)]"
    >
      <h2 className="text-3xl font-extrabold">Request a quote</h2>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <label className="mt-6 block text-sm font-semibold" htmlFor="qq-item">
        Product
      </label>
      <select id="qq-item" value={slug} onChange={(e) => setSlug(e.target.value)} className={cn(inputCls, "mt-2")}>
        {category.items.map((i) => (
          <option key={i.id} value={i.id}>
            {itemLabel(i)}
          </option>
        ))}
      </select>
      <label className="mt-5 block text-sm font-semibold" htmlFor="qq-qty">
        Quantity (kg)
      </label>
      <input
        id="qq-qty"
        type="number"
        min={1}
        required
        value={qty}
        onChange={(e) => setQty(e.target.value)}
        className={cn(inputCls, "mt-2")}
      />
      <label className="mt-5 block text-sm font-semibold" htmlFor="qq-city">
        Delivery city
      </label>
      <select id="qq-city" value={city} onChange={(e) => setCity(e.target.value)} className={cn(inputCls, "mt-2")}>
        {INDIAN_CITIES.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>
      <label className="mt-5 block text-sm font-semibold" htmlFor="qq-company">
        Company or your name
      </label>
      <input
        id="qq-company"
        type="text"
        required
        autoComplete="organization"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        className={cn(inputCls, "mt-2")}
      />
      <label className="mt-5 block text-sm font-semibold" htmlFor="qq-phone">
        Phone
      </label>
      <input
        id="qq-phone"
        type="tel"
        required
        autoComplete="tel"
        minLength={8}
        placeholder="+91 98xxx xxxxx"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className={cn(inputCls, "mt-2")}
      />
      <label className="mt-5 block text-sm font-semibold" htmlFor="qq-email">
        Email
      </label>
      <input
        id="qq-email"
        type="email"
        required
        autoComplete="email"
        placeholder="you@company.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={cn(inputCls, "mt-2")}
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-accent px-6 py-4 text-lg font-bold text-accent-foreground transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:translate-y-0 disabled:opacity-80"
      >
        {status === "sending" ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> Sending…
          </>
        ) : (
          <>
            Send enquiry <ArrowRight className="h-5 w-5" aria-hidden />
          </>
        )}
      </button>
      {status === "error" && <ErrorNote dark />}
    </form>
  );
}

/** Full quote request form for the Contact page. */
export function FullQuoteForm({ lines, setLines }: { lines: QuoteLine[]; setLines: (l: QuoteLine[]) => void }) {
  const [status, setStatus] = useState<Status>("idle");
  const [lineError, setLineError] = useState(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    if (!lines.some((l) => l.slug)) {
      setLineError(true);
      document.getElementById("line-p-0")?.focus();
      return;
    }
    setLineError(false);
    const form = e.currentTarget;
    const fd = new FormData(form);
    const fields = Object.fromEntries([...fd.entries()].map(([k, v]) => [k, String(v).trim()]));
    setStatus("sending");
    try {
      await sendQuote(fields, lines);
      setStatus("sent");
      form.reset();
      setLines([{ slug: "", qty: "" }]);
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent")
    return (
      <div role="status" className="card-raised flex flex-col items-start p-6 md:p-10">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary">
          <CheckCircle2 className="h-9 w-9 text-primary" aria-hidden />
        </span>
        <h2 className="mt-5 text-2xl font-extrabold text-primary md:text-3xl">Thank you, your enquiry is on its way</h2>
        <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-foreground/85">
          {CONTACT.name} has received your request and will reply within 24 hours with pricing and availability.
          For anything urgent, call{" "}
          <a href={CONTACT.phoneHref} className="font-bold text-primary underline-offset-4 hover:underline">
            {CONTACT.phone}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-full border border-primary/20 px-5 py-2.5 text-sm font-bold text-primary hover:bg-secondary"
        >
          Send another enquiry
        </button>
      </div>
    );

  const update = (i: number, patch: Partial<QuoteLine>) =>
    setLines(lines.map((l, idx) => (idx === i ? { ...l, ...patch } : l)));

  return (
    <form onSubmit={submit} className="card-raised p-6 md:p-8" aria-labelledby="quote-title">
      <h2 id="quote-title" className="text-2xl font-extrabold text-primary md:text-3xl">
        Your details
      </h2>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {[
          { id: "company", label: "Company name", type: "text", ac: "organization" },
          { id: "name", label: "Contact person", type: "text", ac: "name" },
          { id: "phone", label: "Phone", type: "tel", ac: "tel", ph: "+91 98xxx xxxxx" },
          { id: "email", label: "Email", type: "email", ac: "email" },
        ].map((f) => (
          <div key={f.id}>
            <label htmlFor={f.id} className="text-sm font-semibold text-foreground">
              {f.label}
            </label>
            <input
              id={f.id}
              name={f.id}
              type={f.type}
              autoComplete={f.ac}
              placeholder={f.ph}
              minLength={f.type === "tel" ? 8 : undefined}
              required
              className={cn(inputCls, "mt-2")}
            />
          </div>
        ))}
        <div className="sm:col-span-2">
          <label htmlFor="city" className="text-sm font-semibold text-foreground">
            Delivery city
          </label>
          <select id="city" name="city" required defaultValue="" className={cn(inputCls, "mt-2")}>
            <option value="" disabled>
              Select a city in India
            </option>
            {INDIAN_CITIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      <fieldset className="mt-7">
        <legend className="text-sm font-semibold text-foreground">Products and quantity (kg)</legend>
        <div className="mt-2 space-y-3">
          {lines.map((l, i) => (
            <div key={i} className="flex gap-3">
              <label className="sr-only" htmlFor={`line-p-${i}`}>
                Product {i + 1}
              </label>
              <select
                id={`line-p-${i}`}
                value={l.slug}
                onChange={(e) => {
                  update(i, { slug: e.target.value });
                  setLineError(false);
                }}
                aria-invalid={i === 0 && lineError}
                className={cn(inputCls, "min-w-0 flex-1", i === 0 && lineError && "border-destructive")}
              >
                <option value="">Choose a product</option>
                {CATEGORIES.map((c) => (
                  <optgroup key={c.slug} label={c.name}>
                    {c.items.map((i) => (
                      <option key={i.id} value={i.id}>
                        {itemLabel(i)}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              <label className="sr-only" htmlFor={`line-q-${i}`}>
                Quantity in kg for product {i + 1}
              </label>
              <input
                id={`line-q-${i}`}
                type="number"
                min={1}
                placeholder="kg"
                value={l.qty}
                onChange={(e) => update(i, { qty: e.target.value })}
                className={cn(inputCls, "w-28")}
              />
              {lines.length > 1 && (
                <button
                  type="button"
                  onClick={() => setLines(lines.filter((_, idx) => idx !== i))}
                  className="rounded-xl px-3 text-sm font-semibold text-muted-foreground hover:bg-secondary hover:text-primary"
                  aria-label={`Remove product ${i + 1}`}
                >
                  Remove
                </button>
              )}
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setLines([...lines, { slug: "", qty: "" }])}
          className="mt-3 text-sm font-semibold text-primary hover:underline"
        >
          + Add another product
        </button>
        {lineError && (
          <p role="alert" className="mt-2 text-sm font-semibold text-destructive">
            Choose at least one product.
          </p>
        )}
      </fieldset>

      <div className="mt-6">
        <label htmlFor="notes" className="text-sm font-semibold text-foreground">
          Notes (optional)
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          placeholder="Delivery schedule, packaging needs, specifications…"
          className={cn(inputCls, "mt-2 resize-y")}
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-7 inline-flex items-center gap-2 rounded-2xl bg-accent px-8 py-4 text-lg font-bold text-accent-foreground shadow-[0_14px_30px_-14px_hsl(210_80%_55%/0.6)] transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:translate-y-0 disabled:opacity-80"
      >
        {status === "sending" ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> Sending…
          </>
        ) : (
          <>
            Send enquiry <ArrowRight className="h-5 w-5" aria-hidden />
          </>
        )}
      </button>
      <WhatsAppButton
        preselect={lines.map((l) => l.slug).filter(Boolean)}
        label="Or send this on WhatsApp"
        className="ml-0 mt-3 sm:ml-3"
      />
      {status === "error" && <ErrorNote />}
    </form>
  );
}
