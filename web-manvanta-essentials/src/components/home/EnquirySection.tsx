import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, Check, Loader2, Mail, MapPin, Paperclip, Phone, Plus, X } from "lucide-react";
import { Reveal } from "@/components/motion";
import { sendQuote, type QuoteLine } from "@/components/QuoteForm";
import { CATEGORIES, CONTACT, INDIAN_CITIES, itemLabel } from "@/data/products";
import { cn } from "@/lib/utils";
import { SectionHead } from "./SectionHead";

const TYPES = ["Quotation", "Technical documents", "Regular supply"] as const;
const MAX_BYTES = 10 * 1024 * 1024;
const fmtSize = (b: number) => (b < 1024 * 1024 ? `${Math.max(1, Math.round(b / 1024))} KB` : `${(b / 1024 / 1024).toFixed(1)} MB`);
type EnquiryType = (typeof TYPES)[number];

const INCLUDE = [
  "The product you are making",
  "Grade or target specification, if known",
  "Expected monthly volume",
  "Delivery city",
];

const field =
  "w-full rounded-md border border-rule bg-white px-3.5 py-3 text-[15px] text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/40";

function Label({ htmlFor, children, optional }: { htmlFor: string; children: string; optional?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 flex items-baseline justify-between text-sm font-semibold text-primary">
      {children}
      {optional && <span className="eyebrow text-[10px] text-muted-foreground">Optional</span>}
    </label>
  );
}

export function EnquirySection() {
  const [type, setType] = useState<EnquiryType>("Quotation");
  const [families, setFamilies] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [sentTo, setSentTo] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState("");
  const [lines, setLines] = useState<QuoteLine[]>([{ slug: "", qty: "" }]);
  const [lineError, setLineError] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const addFiles = (list: FileList | null) => {
    if (!list) return;
    const next = [...files, ...Array.from(list)].filter(
      (f, i, arr) => arr.findIndex((g) => g.name === f.name && g.size === f.size) === i,
    );
    const total = next.reduce((s, f) => s + f.size, 0);
    if (total > MAX_BYTES) {
      setFileError("Files must be 10 MB or less in total. Please email larger files.");
      return;
    }
    setFileError("");
    setFiles(next);
  };
  const updateLine = (i: number, patch: Partial<QuoteLine>) =>
    setLines((ls) => ls.map((l, n) => (n === i ? { ...l, ...patch } : l)));

  const toggle = (name: string) =>
    setFamilies((f) => (f.includes(name) ? f.filter((x) => x !== name) : [...f, name]));

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const supply = type === "Regular supply";
    const chosen = supply ? lines.filter((l) => l.slug) : [];
    if (supply && chosen.length === 0) {
      setLineError(true);
      document.getElementById("enq-line-p-0")?.focus();
      return;
    }
    const notes = [
      `Enquiry type: ${type}`,
      !supply && families.length ? `Interested in: ${families.join(", ")}` : "",
      type === "Technical documents" && files.length ? `Attached: ${files.map((f) => f.name).join(", ")}` : "",
      get("message") ? `\n${get("message")}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    setStatus("sending");
    try {
      await sendQuote(
        {
          subject: supply ? "Regular supply enquiry" : type === "Technical documents" ? "Technical documents request" : "Quote request",
          company: get("company"),
          name: get("name"),
          email: get("email"),
          phone: get("phone"),
          city: get("city"),
          notes,
          type,
          interests: !supply ? families.join(", ") : "",
          attachments: type === "Technical documents" ? files.map((f) => f.name).join(", ") : "",
          message: get("message"),
        },
        chosen,
        { unit: "kg per month", files: type === "Technical documents" ? files : [] },
      );
      setSentTo(get("phone"));
      setStatus("sent");
      form.reset();
      setFamilies([]);
      setFiles([]);
      setLines([{ slug: "", qty: "" }]);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="enquiry" aria-labelledby="enquiry-title" className="mt-20 scroll-mt-20 bg-paper lg:mt-28">
      <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-24">
        <SectionHead
          index="07"
          label="Enquiry"
          id="enquiry-title"
          title="Tell us what you're making"
          intro="Send a short brief and we will come back with suitable grades, specification sheets and a quotation."
        />

        <div className="mt-12 grid gap-12 md:ml-[200px] lg:ml-[240px] lg:grid-cols-[1fr_1.5fr]">
          {/* Direct contact */}
          <Reveal>
            <p className="eyebrow text-[hsl(209_26%_42%)]">Speak to us directly</p>
            <p className="mt-3 font-display text-xl font-bold text-primary">{CONTACT.name}</p>
            <ul className="mt-4 divide-y divide-rule border-y border-rule text-[15px]">
              <li>
                <a href={CONTACT.phoneHref} className="group flex items-center gap-3 py-3.5 font-semibold text-primary">
                  <Phone className="h-[18px] w-[18px] text-leaf" strokeWidth={1.75} aria-hidden />
                  <span className="tabular">{CONTACT.phone}</span>
                  <ArrowRight className="ml-auto h-4 w-4 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden />
                </a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`} className="group flex items-center gap-3 py-3.5 font-semibold text-primary">
                  <Mail className="h-[18px] w-[18px] text-leaf" strokeWidth={1.75} aria-hidden />
                  <span className="break-all">{CONTACT.email}</span>
                  <ArrowRight className="ml-auto h-4 w-4 shrink-0 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden />
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.mapsHref}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-start gap-3 py-3.5 font-semibold text-primary"
                >
                  <MapPin className="mt-0.5 h-[18px] w-[18px] shrink-0 text-leaf" strokeWidth={1.75} aria-hidden />
                  <span className="leading-snug">
                    {CONTACT.addressLines[0]}
                    <br />
                    <span className="font-medium text-foreground/80">{CONTACT.addressLines[1]}</span>
                  </span>
                  <ArrowRight className="ml-auto mt-0.5 h-4 w-4 shrink-0 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden />
                </a>
              </li>
            </ul>
            <p className="mt-3 text-sm text-muted-foreground">{CONTACT.reply}.</p>

            <p className="eyebrow mt-10 text-[hsl(209_26%_42%)]">Helpful to include</p>
            <ul className="mt-3 space-y-2.5 text-[15px] text-foreground/85">
              {INCLUDE.map((t) => (
                <li key={t} className="flex gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-leaf" strokeWidth={2.25} aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.06}>
            {status === "sent" ? (
              <div role="status" className="rounded-md border border-primary bg-white p-8">
                <p className="eyebrow text-[hsl(209_26%_42%)]">Received</p>
                <p className="mt-3 font-display text-2xl font-extrabold text-primary">Thank you. Your enquiry is with us.</p>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                  We will reply within 24 hours{sentTo ? `, or call you on ${sentTo}` : ""}.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-6 border-b border-primary/30 pb-1 text-[15px] font-bold text-primary hover:border-primary"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="rounded-md border border-rule bg-white p-6 md:p-8">
                <fieldset>
                  <legend className="mb-2 text-sm font-semibold text-primary">I need</legend>
                  <div className="grid grid-cols-3 gap-px overflow-hidden rounded-md border border-rule bg-rule">
                    {TYPES.map((t) => (
                      <button
                        key={t}
                        type="button"
                        aria-pressed={type === t}
                        onClick={() => setType(t)}
                        className={cn(
                          "px-3 py-2.5 text-[13px] font-semibold transition-colors focus-visible:relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                          type === t ? "bg-primary text-white" : "bg-white text-foreground/80 hover:bg-paper hover:text-primary",
                        )}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </fieldset>

                {type === "Regular supply" ? (
                  <fieldset className="mt-6">
                    <legend className="mb-2 flex w-full items-baseline justify-between text-sm font-semibold text-primary">
                      Products and monthly quantity
                      <span className="eyebrow text-[10px] text-muted-foreground">kg per month</span>
                    </legend>
                    <ol className="space-y-2.5">
                      {lines.map((l, i) => (
                        <li key={i} className="grid grid-cols-[1fr_120px_auto] gap-2 sm:grid-cols-[1fr_140px_auto]">
                          <label className="sr-only" htmlFor={`enq-line-p-${i}`}>
                            Product {i + 1}
                          </label>
                          <select
                            id={`enq-line-p-${i}`}
                            value={l.slug}
                            onChange={(e) => {
                              updateLine(i, { slug: e.target.value });
                              setLineError(false);
                            }}
                            aria-invalid={i === 0 && lineError}
                            className={cn(field, "min-w-0", i === 0 && lineError && "border-destructive")}
                          >
                            <option value="">Choose a product</option>
                            {CATEGORIES.map((c) => (
                              <optgroup key={c.slug} label={c.name}>
                                {c.items.map((it) => (
                                  <option key={it.id} value={it.id}>
                                    {itemLabel(it)}
                                  </option>
                                ))}
                              </optgroup>
                            ))}
                          </select>
                          <label className="sr-only" htmlFor={`enq-line-q-${i}`}>
                            Kilograms per month for product {i + 1}
                          </label>
                          <div className="relative">
                            <input
                              id={`enq-line-q-${i}`}
                              type="number"
                              inputMode="numeric"
                              min={1}
                              step="any"
                              required={!!l.slug}
                              value={l.qty}
                              onChange={(e) => updateLine(i, { qty: e.target.value })}
                              placeholder="500"
                              className={cn(field, "tabular pr-10")}
                            />
                            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 font-mono text-[11px] uppercase text-muted-foreground">
                              kg
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setLines((ls) => (ls.length === 1 ? [{ slug: "", qty: "" }] : ls.filter((_, n) => n !== i)))}
                            aria-label={`Remove product ${i + 1}`}
                            className="inline-flex w-10 items-center justify-center rounded-md border border-rule text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                          >
                            <X className="h-4 w-4" aria-hidden />
                          </button>
                        </li>
                      ))}
                    </ol>
                    {lineError && (
                      <p role="alert" className="mt-2 text-sm text-destructive">
                        Choose at least one product.
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={() => setLines((ls) => [...ls, { slug: "", qty: "" }])}
                      className="mt-3 inline-flex items-center gap-1.5 border-b border-primary/30 pb-0.5 text-sm font-bold text-primary hover:border-primary"
                    >
                      <Plus className="h-4 w-4" aria-hidden /> Add another product
                    </button>
                  </fieldset>
                ) : (
                <fieldset className="mt-6">
                  <legend className="mb-2 flex w-full items-baseline justify-between text-sm font-semibold text-primary">
                    Product families
                    <span className="eyebrow text-[10px] text-muted-foreground">Select any</span>
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map((c) => {
                      const on = families.includes(c.name);
                      return (
                        <button
                          key={c.slug}
                          type="button"
                          aria-pressed={on}
                          onClick={() => toggle(c.name)}
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-sm border px-3 py-1.5 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                            on
                              ? "border-primary bg-secondary text-primary"
                              : "border-rule text-foreground/75 hover:border-primary/50 hover:text-primary",
                          )}
                        >
                          {on && <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />}
                          {c.name}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
                )}

                {type === "Technical documents" && (
                  <div className="mt-6">
                    <p className="mb-1.5 flex items-baseline justify-between text-sm font-semibold text-primary">
                      Attach documents
                      <span className="eyebrow text-[10px] text-muted-foreground">Optional</span>
                    </p>
                    <label
                      htmlFor="enq-files"
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        addFiles(e.dataTransfer.files);
                      }}
                      className="flex cursor-pointer items-center gap-3 rounded-md border border-dashed border-rule bg-paper px-4 py-4 text-sm transition-colors hover:border-primary/50 focus-within:ring-2 focus-within:ring-ring/40"
                    >
                      <Paperclip className="h-5 w-5 shrink-0 text-leaf" aria-hidden />
                      <span>
                        <span className="font-semibold text-primary">Choose files</span>{" "}
                        <span className="text-muted-foreground">or drop them here. Your spec, format or checklist. PDF, Word, Excel or images, up to 10 MB in total.</span>
                      </span>
                      <input
                        ref={fileRef}
                        id="enq-files"
                        type="file"
                        multiple
                        accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.png,.jpg,.jpeg"
                        className="sr-only"
                        onChange={(e) => {
                          addFiles(e.target.files);
                          if (fileRef.current) fileRef.current.value = "";
                        }}
                      />
                    </label>
                    {fileError && (
                      <p role="alert" className="mt-2 text-sm text-destructive">
                        {fileError}
                      </p>
                    )}
                    {files.length > 0 && (
                      <ul className="mt-2 divide-y divide-rule border-y border-rule text-sm">
                        {files.map((f) => (
                          <li key={f.name + f.size} className="flex items-center gap-3 py-2">
                            <span className="min-w-0 flex-1 truncate font-semibold text-primary">{f.name}</span>
                            <span className="tabular font-mono text-[11px] text-muted-foreground">{fmtSize(f.size)}</span>
                            <button
                              type="button"
                              onClick={() => setFiles((fs) => fs.filter((x) => x !== f))}
                              aria-label={`Remove ${f.name}`}
                              className="text-muted-foreground hover:text-primary"
                            >
                              <X className="h-4 w-4" aria-hidden />
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="enq-company">Company</Label>
                    <input id="enq-company" name="company" required autoComplete="organization" className={field} />
                  </div>
                  <div>
                    <Label htmlFor="enq-name" optional>Your name</Label>
                    <input id="enq-name" name="name" autoComplete="name" className={field} />
                  </div>
                  <div>
                    <Label htmlFor="enq-email">Email</Label>
                    <input id="enq-email" name="email" type="email" required autoComplete="email" className={field} />
                  </div>
                  <div>
                    <Label htmlFor="enq-phone">Phone</Label>
                    <input
                      id="enq-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="+91"
                      className={cn(field, "tabular")}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="enq-city" optional>Delivery city</Label>
                    <select id="enq-city" name="city" defaultValue="" className={field}>
                      <option value="">Select a city</option>
                      {INDIAN_CITIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="enq-message" optional>Message</Label>
                    <textarea
                      id="enq-message"
                      name="message"
                      rows={4}
                      placeholder="For example: a stabiliser for 500 kg a month of flavoured milk, delivered to Pune."
                      className={cn(field, "resize-y")}
                    />
                  </div>
                </div>

                {status === "error" && (
                  <p role="alert" className="mt-5 rounded-md border border-destructive/40 bg-destructive/5 px-4 py-3 text-sm text-foreground">
                    The enquiry could not be sent. Please call{" "}
                    <a href={CONTACT.phoneHref} className="font-semibold text-primary underline">
                      {CONTACT.phone}
                    </a>{" "}
                    or email{" "}
                    <a href={`mailto:${CONTACT.email}`} className="font-semibold text-primary underline">
                      {CONTACT.email}
                    </a>
                    .
                  </p>
                )}

                <div className="mt-6 flex flex-col-reverse gap-4 border-t border-rule pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[13px] text-muted-foreground">Business enquiries only. We supply within India.</p>
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-[15px] font-bold text-white transition-colors hover:bg-[hsl(210_23%_22%)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-70"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending
                      </>
                    ) : (
                      <>
                        Send enquiry <ArrowRight className="h-4 w-4" aria-hidden />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
