import { useState, type ReactNode } from "react";
import { ArrowDown, ArrowUp, Plus, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { STATUS_LABEL, type Status } from "./types";

/* ---------- formatting ---------- */

export const fmtDate = (t: number) =>
  t ? new Date(t).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "—";
export const fmtDay = (t: number) => (t ? new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—");
export const fmtBytes = (n: number) => (n < 1024 ? `${n} B` : n < 1048576 ? `${Math.round(n / 1024)} KB` : `${(n / 1048576).toFixed(1)} MB`);
export function timeAgo(t: number) {
  if (!t) return "never";
  const s = Math.round((Date.now() - t) / 1000);
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.round(s / 60)} min ago`;
  if (s < 86400) return `${Math.round(s / 3600)} h ago`;
  if (s < 86400 * 14) return `${Math.round(s / 86400)} days ago`;
  return fmtDay(t);
}
export const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 100);

/* ---------- layout pieces ---------- */

export function PageHeader({ eyebrow, title, description, actions }: { eyebrow?: string; title: string; description?: ReactNode; actions?: ReactNode }) {
  return (
    <header className="mb-6 flex flex-col gap-4 border-b border-[#dbe6f1] pb-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        {eyebrow && <p className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#6A89A7]">{eyebrow}</p>}
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#384959] sm:text-[28px]">{title}</h1>
        {description && <p className="mt-1.5 max-w-2xl text-sm text-[#5a6b7b]">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}

export function Panel({ title, description, actions, children, className }: { title?: string; description?: ReactNode; actions?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn("rounded-md border border-[#dbe6f1] bg-white", className)}>
      {(title || actions) && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e8eff6] px-4 py-3 sm:px-5">
          <div>
            {title && <h2 className="font-display text-[15px] font-extrabold text-[#384959]">{title}</h2>}
            {description && <p className="mt-0.5 text-xs text-[#6A89A7]">{description}</p>}
          </div>
          {actions}
        </div>
      )}
      <div className="p-4 sm:p-5">{children}</div>
    </section>
  );
}

export function Label({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("font-mono text-[11px] uppercase tracking-[0.12em] text-[#6A89A7]", className)}>{children}</span>;
}

/** Live length counter: steel when fine, amber near the limit, deep red past it. */
export function Counter({ value, ideal, max }: { value: string; ideal: number; max: number }) {
  const n = value.length;
  const tone = n === 0 ? "text-[#9fb1c2]" : n > max ? "text-[#b4232a]" : n > ideal ? "text-[#a86a00]" : "text-[#3d7a4f]";
  return (
    <span className={cn("font-mono text-[11px] tabular-nums", tone)}>
      {n}/{ideal}
    </span>
  );
}

export function Field({ label, hint, extra, children, className }: { label: string; hint?: ReactNode; extra?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <label className={cn("block space-y-1.5", className)}>
      <span className="flex items-center justify-between gap-2">
        <Label>{label}</Label>
        {extra}
      </span>
      {children}
      {hint && <span className="block text-xs text-[#7d8fa0]">{hint}</span>}
    </label>
  );
}

export function StatusBadge({ status }: { status: Status }) {
  const tone: Record<Status, string> = {
    new: "bg-[#88BDF2] text-[#1f2d3a]",
    contacted: "bg-[#BDDDFC] text-[#384959]",
    in_progress: "bg-[#fff1cc] text-[#6b4a00]",
    converted: "bg-[#d9f0df] text-[#22573a]",
    closed: "bg-[#eef2f6] text-[#5a6b7b]",
  };
  return <span className={cn("inline-flex items-center rounded-[3px] px-1.5 py-0.5 font-mono text-[10.5px] uppercase tracking-wider", tone[status])}>{STATUS_LABEL[status]}</span>;
}

export function Pill({ children, tone = "mist" }: { children: ReactNode; tone?: "mist" | "sky" | "muted" | "warn" | "ok" }) {
  const t = {
    mist: "bg-[#eaf3fd] text-[#384959]",
    sky: "bg-[#88BDF2] text-[#1f2d3a]",
    muted: "bg-[#eef2f6] text-[#6A89A7]",
    warn: "bg-[#fff1cc] text-[#6b4a00]",
    ok: "bg-[#d9f0df] text-[#22573a]",
  }[tone];
  return <span className={cn("inline-flex items-center gap-1 rounded-[3px] px-1.5 py-0.5 text-[11px] font-medium", t)}>{children}</span>;
}

export function Empty({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="rounded-md border border-dashed border-[#c9d8e7] bg-[#f7fafd] px-6 py-10 text-center">
      <p className="font-display text-base font-extrabold text-[#384959]">{title}</p>
      {children && <div className="mt-1.5 text-sm text-[#6A89A7]">{children}</div>}
    </div>
  );
}

export function Loading({ label = "Loading…" }: { label?: string }) {
  return (
    <div className="flex items-center gap-3 py-16 text-sm text-[#6A89A7]">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#BDDDFC] border-t-[#384959]" />
      {label}
    </div>
  );
}

/* ---------- list editors ---------- */

const move = <T,>(list: T[], i: number, d: number) => {
  const j = i + d;
  if (j < 0 || j >= list.length) return list;
  const out = [...list];
  [out[i], out[j]] = [out[j], out[i]];
  return out;
};

function RowTools({ i, n, onMove, onRemove, disabled }: { i: number; n: number; onMove: (d: number) => void; onRemove: () => void; disabled?: boolean }) {
  return (
    <div className="flex shrink-0 items-start gap-0.5 pt-1">
      <button type="button" disabled={disabled || i === 0} onClick={() => onMove(-1)} className="rounded p-1 text-[#6A89A7] hover:bg-[#eaf3fd] disabled:opacity-30" aria-label="Move up">
        <ArrowUp className="h-3.5 w-3.5" />
      </button>
      <button type="button" disabled={disabled || i === n - 1} onClick={() => onMove(1)} className="rounded p-1 text-[#6A89A7] hover:bg-[#eaf3fd] disabled:opacity-30" aria-label="Move down">
        <ArrowDown className="h-3.5 w-3.5" />
      </button>
      <button type="button" disabled={disabled} onClick={onRemove} className="rounded p-1 text-[#6A89A7] hover:bg-[#fbeeee] hover:text-[#b4232a] disabled:opacity-30" aria-label="Remove">
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

/** Edits a list of short texts or paragraphs. */
export function ListEditor({
  value,
  onChange,
  placeholder,
  multiline,
  addLabel = "Add",
  disabled,
}: {
  value: string[];
  onChange: (v: string[]) => void;
  placeholder?: string;
  multiline?: boolean;
  addLabel?: string;
  disabled?: boolean;
}) {
  return (
    <div className="space-y-2">
      {value.map((v, i) => (
        <div key={i} className="flex gap-2">
          {multiline ? (
            <Textarea value={v} disabled={disabled} rows={3} placeholder={placeholder} onChange={(e) => onChange(value.map((x, j) => (j === i ? e.target.value : x)))} />
          ) : (
            <Input value={v} disabled={disabled} placeholder={placeholder} onChange={(e) => onChange(value.map((x, j) => (j === i ? e.target.value : x)))} />
          )}
          <RowTools i={i} n={value.length} disabled={disabled} onMove={(d) => onChange(move(value, i, d))} onRemove={() => onChange(value.filter((_, j) => j !== i))} />
        </div>
      ))}
      <Button type="button" variant="outline" size="sm" disabled={disabled} onClick={() => onChange([...value, ""])}>
        <Plus className="h-3.5 w-3.5" /> {addLabel}
      </Button>
    </div>
  );
}

/** Edits pairs such as questions and answers. */
export function PairEditor<A extends string, B extends string>({
  value,
  onChange,
  a,
  b,
  labels,
  addLabel = "Add",
  disabled,
}: {
  value: Record<A | B, string>[];
  onChange: (v: Record<A | B, string>[]) => void;
  a: A;
  b: B;
  labels: [string, string];
  addLabel?: string;
  disabled?: boolean;
}) {
  const set = (i: number, k: A | B, v: string) => onChange(value.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  return (
    <div className="space-y-3">
      {value.map((row, i) => (
        <div key={i} className="flex gap-2 rounded-md border border-[#e8eff6] bg-[#fafcfe] p-3">
          <div className="min-w-0 flex-1 space-y-2">
            <Input value={row[a]} disabled={disabled} placeholder={labels[0]} onChange={(e) => set(i, a, e.target.value)} className="font-medium" />
            <Textarea value={row[b]} disabled={disabled} placeholder={labels[1]} rows={3} onChange={(e) => set(i, b, e.target.value)} />
          </div>
          <RowTools i={i} n={value.length} disabled={disabled} onMove={(d) => onChange(move(value, i, d))} onRemove={() => onChange(value.filter((_, j) => j !== i))} />
        </div>
      ))}
      <Button type="button" variant="outline" size="sm" disabled={disabled} onClick={() => onChange([...value, { [a]: "", [b]: "" } as Record<A | B, string>])}>
        <Plus className="h-3.5 w-3.5" /> {addLabel}
      </Button>
    </div>
  );
}

/** Google-style search result preview. */
export function SerpPreview({ title, description, path }: { title: string; description: string; path: string }) {
  const t = title.length > 62 ? `${title.slice(0, 60)}…` : title;
  const d = description.length > 162 ? `${description.slice(0, 158)}…` : description;
  return (
    <div className="rounded-md border border-[#e8eff6] bg-white p-4">
      <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#9fb1c2]">Google preview</p>
      <div className="flex items-center gap-2">
        <img src="/images/manvanta-seal.png" alt="" className="h-6 w-6 rounded-full border border-[#e8eff6] object-contain" />
        <div className="min-w-0 leading-tight">
          <p className="text-[13px] text-[#202124]">Manvanta Essentials</p>
          <p className="truncate text-[12px] text-[#4d5156]">manvantaessentials.com{path === "/" ? "" : path.replace(/\//g, " › ").replace(/^ › /, " › ")}</p>
        </div>
      </div>
      <p className="mt-1.5 text-[19px] leading-snug text-[#1a0dab]">{t || "Untitled page"}</p>
      <p className="mt-0.5 text-[13.5px] leading-relaxed text-[#4d5156]">{d || "No description yet."}</p>
    </div>
  );
}

/** Small search box used above lists. */
export function SearchInput({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  const [focus, setFocus] = useState(false);
  return (
    <div className={cn("flex h-9 items-center gap-2 rounded-md border bg-white px-3 transition-colors", focus ? "border-[#88BDF2]" : "border-[#d4e1ee]")}>
      <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-[#6A89A7]" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        placeholder={placeholder}
        className="h-full w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-[#9fb1c2]"
      />
      {value && (
        <button type="button" onClick={() => onChange("")} className="text-[#9fb1c2] hover:text-[#384959]" aria-label="Clear search">
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
