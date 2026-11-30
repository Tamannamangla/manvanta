import { cn } from "@/lib/utils";

export const inputCls =
  "w-full rounded-md border border-border bg-white px-3 py-2.5 text-[15px] text-foreground placeholder:text-muted-foreground/70 focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40";

export const primaryBtn =
  "inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-[15px] font-bold text-white transition hover:bg-[hsl(210_23%_22%)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60";

export const outlineBtn =
  "inline-flex items-center justify-center gap-2 rounded-md border border-primary/25 bg-white px-5 py-3 text-[15px] font-bold text-primary transition hover:border-primary/50 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60";

/** Company, name, phone and email, plus the hidden spam trap. */
export function ContactFields({ idPrefix, className }: { idPrefix: string; className?: string }) {
  const fields = [
    { id: "company", label: "Company name", type: "text", ac: "organization" },
    { id: "name", label: "Contact person", type: "text", ac: "name" },
    { id: "phone", label: "Phone", type: "tel", ac: "tel", ph: "+91 98xxx xxxxx" },
    { id: "email", label: "Email", type: "email", ac: "email" },
  ];
  return (
    <div className={cn("grid gap-4 sm:grid-cols-2", className)}>
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      {fields.map((f) => (
        <label key={f.id} htmlFor={`${idPrefix}-${f.id}`} className="block text-sm font-semibold text-foreground">
          {f.label}
          <input
            id={`${idPrefix}-${f.id}`}
            name={f.id}
            type={f.type}
            autoComplete={f.ac}
            placeholder={f.ph}
            required={f.id === "name"}
            className={cn(inputCls, "mt-1.5 font-normal")}
          />
        </label>
      ))}
      <p className="text-xs text-muted-foreground sm:col-span-2">An email or a phone number is enough for us to reply.</p>
    </div>
  );
}

export function formFields(form: HTMLFormElement) {
  const fd = new FormData(form);
  return Object.fromEntries([...fd.entries()].filter(([, v]) => typeof v === "string").map(([k, v]) => [k, String(v).trim()]));
}
