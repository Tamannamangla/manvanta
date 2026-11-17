import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Copy, ExternalLink, FileText, History, LockKeyhole, Plus, Trash2, X } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import type { Use } from "@/data/products";
import type { SpecTable } from "@/data/productDetails";
import { DOCUMENTS, completeness } from "@/data/productFields";
import { api, errorText, fileUrl } from "../api";
import { confirmAction, useAdmin, useGuardedNavigate, useUnsaved } from "../context";
import { ImageField, MediaPicker } from "../media";
import { USES, type AdminProduct, type ProductData, type Version } from "../types";
import { Field, Label, ListEditor, Loading, PageHeader, Panel, SearchInput, fmtDate, slugify } from "../ui";

interface Form {
  id: string;
  category: string;
  published: boolean;
  supplierIds: number[];
  data: ProductData;
}

const blank = (category: string): Form => ({
  id: "",
  category,
  published: false,
  supplierIds: [],
  data: { name: "", uses: [], detail: { overview: [""] } },
});

const toForm = (p: AdminProduct): Form => ({
  id: p.id,
  category: p.category,
  published: p.published,
  supplierIds: [...p.supplierIds].sort((a, b) => a - b),
  data: { ...p.data, detail: p.data.detail ?? { overview: [] } },
});

/** Strips empty rows and fields before saving, so the stored data stays tidy. */
function clean(f: Form): Form {
  const d = f.data;
  const t = (s?: string) => (s ?? "").trim();
  const list = (l?: string[]) => (l ?? []).map((x) => x.trim()).filter(Boolean);
  return {
    ...f,
    id: f.id.trim(),
    data: {
      ...d,
      name: t(d.name),
      purpose: t(d.purpose) || undefined,
      group: t(d.group) || undefined,
      origin: t(d.origin) || undefined,
      pack: t(d.pack) || undefined,
      grade: t(d.grade) || undefined,
      ins: t(d.ins) || undefined,
      purity: t(d.purity) || undefined,
      form: t(d.form) || undefined,
      documents: d.documents?.length ? d.documents : undefined,
      images: (d.images ?? []).filter((m) => m.src),
      downloads: (d.downloads ?? []).filter((m) => m.src),
      detail: {
        overview: list(d.detail.overview),
        benefits: list(d.detail.benefits),
        applications: list(d.detail.applications),
        industries: list(d.detail.industries),
        grades: list(d.detail.grades),
        specs: (d.detail.specs ?? [])
          .map((s) => ({ ...s, title: t(s.title) || undefined, rows: s.rows.filter(([a, b]) => a.trim() || b.trim()) }))
          .filter((s) => s.rows.length),
      },
    },
  };
}

export default function ProductEdit() {
  const { key: rawKey } = useParams();
  const key = rawKey ? decodeURIComponent(rawKey) : null;
  const { state, canEdit, refresh } = useAdmin();
  const go = useGuardedNavigate();
  const product = key ? state.products.find((p) => p.key === key) : undefined;
  const initial = useMemo(() => (product ? toForm(product) : blank(state.categories[0]?.slug ?? "")), [product, state.categories]);
  const [form, setForm] = useState<Form>(initial);
  const [base, setBase] = useState<Form>(initial);
  const [idTouched, setIdTouched] = useState(!!product);
  const [saving, setSaving] = useState(false);
  const [loadedAt, setLoadedAt] = useState(product?.updatedAt);

  // When another save reloads the product (and this form has no edits), show the new data.
  useEffect(() => {
    if (JSON.stringify(form) === JSON.stringify(base)) {
      setForm(initial);
      setBase(initial);
      setLoadedAt(product?.updatedAt);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initial]);

  const dirty = JSON.stringify(form) !== JSON.stringify(base);
  useUnsaved(dirty && !saving);

  if (key && !product) {
    return (
      <div className="py-16 text-center">
        <p className="font-display text-xl font-extrabold">Product not found</p>
        <p className="mt-1 text-sm text-[#6A89A7]">It may have been deleted. Deleted products can be restored from a saved version.</p>
        <Button className="mt-5" variant="outline" onClick={() => void go("/admin/products")}>
          Back to products
        </Button>
      </div>
    );
  }

  const set = <K extends keyof ProductData>(k: K, v: ProductData[K]) => setForm((f) => ({ ...f, data: { ...f.data, [k]: v } }));
  const setDetail = <K extends keyof ProductData["detail"]>(k: K, v: ProductData["detail"][K]) =>
    setForm((f) => ({ ...f, data: { ...f.data, detail: { ...f.data.detail, [k]: v } } }));
  const setName = (name: string) =>
    setForm((f) => ({ ...f, id: idTouched ? f.id : slugify(`${name} ${f.data.purpose ?? ""}`), data: { ...f.data, name } }));
  const setPurpose = (purpose: string) =>
    setForm((f) => ({ ...f, id: idTouched ? f.id : slugify(`${f.data.name} ${purpose}`), data: { ...f.data, purpose } }));

  const cat = state.categories.find((c) => c.slug === form.category);
  const label = form.data.name || "New product";
  const addressChanged = !!product && form.id.trim() !== product.id;

  const save = async () => {
    const body = clean(form);
    if (!body.data.name) return toast.error("Add a product name.");
    if (!body.id) return toast.error("Add a web address.");
    if (!/^[a-z0-9]+(?:-{1,2}[a-z0-9]+)*$/.test(body.id)) return toast.error("The web address may use lower-case letters, numbers and hyphens only.");
    if (addressChanged) {
      const ok = await confirmAction({
        title: "Change this product's web address?",
        description: (
          <>
            <p>
              <code className="font-mono text-xs">/product/{product!.id}</code> will permanently redirect (301) to{" "}
              <code className="font-mono text-xs">/product/{body.id}</code>, and its SEO settings move with it.
            </p>
            <p className="mt-2">Google keeps the ranking, but only change addresses when there is a good reason.</p>
          </>
        ),
        confirmLabel: "Change address",
      });
      if (!ok) return;
    }
    setSaving(true);
    try {
      if (product) {
        await api("PUT", `/admin/products/${encodeURIComponent(product.key)}`, { ...body, expectedUpdatedAt: loadedAt });
        setBase(form);
        await refresh();
        toast.success(body.published ? "Saved. Visitors see the change within a minute." : "Saved (hidden from the website)");
      } else {
        const r = await api<{ key: string }>("POST", "/admin/products", body);
        setBase(form);
        await refresh();
        toast.success(body.published ? "Product added and published" : "Product added (hidden until you publish it)");
        // The form is no longer dirty, so this does not ask.
        setTimeout(() => void go(`/admin/products/${encodeURIComponent(r.key)}`), 0);
      }
    } catch (e) {
      toast.error(errorText(e));
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!product) return;
    const ok = await confirmAction({
      title: `Delete ${product.data.name}?`,
      description: "The page stops showing straight away. You can restore it later from its saved versions.",
      confirmLabel: "Delete product",
      danger: true,
    });
    if (!ok) return;
    try {
      await api("DELETE", `/admin/products/${encodeURIComponent(product.key)}`);
      setBase(form);
      await refresh();
      toast.success("Product deleted");
      setTimeout(() => void go("/admin/products"), 0);
    } catch (e) {
      toast.error(errorText(e));
    }
  };

  const duplicate = async () => {
    if (!product) return;
    try {
      const r = await api<{ key: string }>("POST", `/admin/products/${encodeURIComponent(product.key)}/duplicate`);
      await refresh();
      toast.success("Copy created (hidden until you publish it)");
      void go(`/admin/products/${encodeURIComponent(r.key)}`);
    } catch (e) {
      toast.error(errorText(e));
    }
  };

  const disabled = !canEdit;

  return (
    <div className="pb-24">
      <button onClick={() => void go("/admin/products")} className="mb-4 inline-flex items-center gap-1.5 text-[13px] text-[#6A89A7] hover:text-[#384959]">
        <ArrowLeft className="h-3.5 w-3.5" /> All products
      </button>
      <PageHeader
        eyebrow={product ? `${cat?.name ?? form.category} · product` : "New product"}
        title={label}
        description={product ? `Last saved ${fmtDate(product.updatedAt)}${product.updatedBy ? ` by ${product.updatedBy}` : ""}` : "Fill in the details, then save. New products stay hidden until you publish them."}
        actions={
          product && (
            <>
              <Button variant="outline" size="sm" asChild>
                <a href={`/product/${product.id}`} target="_blank" rel="noreferrer">
                  <ExternalLink className="h-3.5 w-3.5" /> View
                </a>
              </Button>
              {canEdit && (
                <Button variant="outline" size="sm" onClick={() => void duplicate()}>
                  <Copy className="h-3.5 w-3.5" /> Duplicate
                </Button>
              )}
            </>
          )
        }
      />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-6">
          <Panel title="Basics">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" className="sm:col-span-2">
                <Input value={form.data.name} disabled={disabled} onChange={(e) => setName(e.target.value)} placeholder="e.g. Carrageenan Ricogel 83209" />
              </Field>
              <Field label="Purpose" hint="What this grade is made for. Shown after the name in brackets.">
                <Input value={form.data.purpose ?? ""} disabled={disabled} onChange={(e) => setPurpose(e.target.value)} placeholder="e.g. Water jelly" />
              </Field>
              <Field label="Subcategory" hint="Groups grades inside the category, e.g. Carrageenan.">
                <Input value={form.data.group ?? ""} disabled={disabled} onChange={(e) => set("group", e.target.value)} />
              </Field>
              <Field label="Country of origin" hint="Shown publicly. Separate several with commas.">
                <Input value={form.data.origin ?? ""} disabled={disabled} onChange={(e) => set("origin", e.target.value)} placeholder="e.g. Germany" />
              </Field>
              <Field label="Grade" hint="Leave empty for Food grade.">
                <Input value={form.data.grade ?? ""} disabled={disabled} onChange={(e) => set("grade", e.target.value)} placeholder="Food grade, IP/BP/USP…" />
              </Field>
              <Field label="Pack size" hint="Only sizes you actually supply. Several: separate with commas.">
                <Input value={form.data.pack ?? ""} disabled={disabled} onChange={(e) => set("pack", e.target.value)} placeholder="e.g. 25 kg bag" />
              </Field>
              <Field label="Purity / assay" hint="Exactly as the supplier's COA or spec sheet states it.">
                <Input value={form.data.purity ?? ""} disabled={disabled} onChange={(e) => set("purity", e.target.value)} placeholder="e.g. Min. 99%" />
              </Field>
              <Field label="Physical form">
                <Input value={form.data.form ?? ""} disabled={disabled} onChange={(e) => set("form", e.target.value)} placeholder="Powder, granules, liquid…" />
              </Field>
              <Field label="INS number" hint="Only when certain.">
                <Input value={form.data.ins ?? ""} disabled={disabled} onChange={(e) => set("ins", e.target.value)} placeholder="e.g. 407" />
              </Field>
              <div className="space-y-2 sm:col-span-2">
                <Label>Documents you can send on request</Label>
                <p className="text-xs text-[#7d8fa0]">Tick only documents you can actually provide for this grade. Shown on the product page as "on request".</p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {DOCUMENTS.map((doc) => {
                    const on = !!form.data.documents?.includes(doc);
                    return (
                      <label key={doc} className="flex items-center gap-2 text-sm">
                        <Checkbox
                          checked={on}
                          disabled={disabled}
                          onCheckedChange={() =>
                            set("documents", on ? form.data.documents!.filter((x) => x !== doc) : DOCUMENTS.filter((x) => x === doc || form.data.documents?.includes(x)))
                          }
                        />
                        {doc}
                      </label>
                    );
                  })}
                </div>
              </div>
              <label className="flex items-center gap-3 sm:col-span-2">
                <Switch checked={!!form.data.isNew} disabled={disabled} onCheckedChange={(v) => set("isNew", v || undefined)} />
                <span className="text-sm">Show a "New" badge</span>
              </label>
            </div>
          </Panel>

          <Panel title="Description" description="What buyers read on the product page.">
            <div className="space-y-5">
              <Field label="Overview paragraphs">
                <ListEditor multiline value={form.data.detail.overview} disabled={disabled} onChange={(v) => setDetail("overview", v)} addLabel="Add paragraph" />
              </Field>
              <div className="grid gap-5 xl:grid-cols-2">
                <Field label="Benefits">
                  <ListEditor value={form.data.detail.benefits ?? []} disabled={disabled} onChange={(v) => setDetail("benefits", v)} addLabel="Add benefit" />
                </Field>
                <Field label="Applications">
                  <ListEditor value={form.data.detail.applications ?? []} disabled={disabled} onChange={(v) => setDetail("applications", v)} addLabel="Add application" />
                </Field>
              </div>
              <Field label="Industries / buyers" hint="Manufacturers and businesses that buy this grade. Shown in the product page's Industries tab.">
                <ListEditor value={form.data.detail.industries ?? []} disabled={disabled} onChange={(v) => setDetail("industries", v)} addLabel="Add industry" />
              </Field>
              <Field label="Available grades and forms">
                <ListEditor value={form.data.detail.grades ?? []} disabled={disabled} onChange={(v) => setDetail("grades", v)} addLabel="Add grade or form" />
              </Field>
            </div>
          </Panel>

          <Panel title="Specifications" description="Typical values. Add a table per set of values.">
            <SpecsEditor value={form.data.detail.specs ?? []} disabled={disabled} onChange={(v) => setDetail("specs", v)} />
          </Panel>

          <Panel title="Photos" description="Uploaded photos are resized and converted to WebP. Every photo needs alt text.">
            <div className="space-y-5">
              <Field label="Main photo" hint="Used on cards and at the top of the page. Without one, the category image is used.">
                <ImageField value={form.data.image ?? ""} disabled={disabled} onChange={(v) => set("image", v || undefined)} suggestName={label} fallback={cat?.image} />
              </Field>
              <Gallery value={form.data.images ?? []} disabled={disabled} onChange={(v) => set("images", v)} suggestName={label} />
            </div>
          </Panel>

          <Panel title="Downloads" description="Specification sheets, catalogues and certificates (PDF, up to 20 MB).">
            <Downloads value={form.data.downloads ?? []} disabled={disabled} onChange={(v) => set("downloads", v)} suggestName={label} />
          </Panel>
        </div>

        <aside className="space-y-6">
          <Panel title="Visibility">
            <label className="flex items-center justify-between gap-3">
              <span>
                <span className="block text-sm font-semibold">{form.published ? "Published" : "Hidden"}</span>
                <span className="block text-xs text-[#7d8fa0]">{form.published ? "Shown on the website" : "Only visible here"}</span>
              </span>
              <Switch checked={form.published} disabled={disabled} onCheckedChange={(v) => setForm((f) => ({ ...f, published: v }))} />
            </label>
          </Panel>

          <Completeness data={form.data} />

          <Panel title="Web address">
            <Field label="Address" hint={addressChanged ? "The old address will redirect here (301)." : "Lower-case letters, numbers and hyphens."}>
              <div className="flex h-10 items-center overflow-hidden rounded-md border border-input bg-white focus-within:ring-2 focus-within:ring-ring">
                <span className="shrink-0 border-r border-[#e3ecf5] bg-[#f7fafd] px-2 font-mono text-[12px] text-[#6A89A7]">/product/</span>
                <input
                  value={form.id}
                  disabled={disabled}
                  onChange={(e) => (setIdTouched(true), setForm((f) => ({ ...f, id: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-") })))}
                  className="h-full min-w-0 flex-1 bg-transparent px-2 font-mono text-[13px] outline-none"
                />
              </div>
            </Field>
          </Panel>

          <Panel title="Categories">
            <div className="space-y-4">
              <Field label="Main category" hint="Decides where the product is listed first.">
                <Select value={form.category} disabled={disabled} onValueChange={(v) => setForm((f) => ({ ...f, category: v, data: { ...f.data, also: f.data.also?.filter((a) => a !== v) } }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose" />
                  </SelectTrigger>
                  <SelectContent>
                    {state.categories.map((c) => (
                      <SelectItem key={c.slug} value={c.slug}>
                        {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <div className="space-y-2">
                <Label>Also listed under</Label>
                <div className="max-h-56 space-y-1.5 overflow-y-auto pr-1">
                  {state.categories
                    .filter((c) => c.slug !== form.category)
                    .map((c) => {
                      const on = !!form.data.also?.includes(c.slug);
                      return (
                        <label key={c.slug} className="flex items-center gap-2.5 text-sm">
                          <Checkbox
                            checked={on}
                            disabled={disabled}
                            onCheckedChange={() => set("also", on ? form.data.also!.filter((a) => a !== c.slug) : [...(form.data.also ?? []), c.slug])}
                          />
                          {c.name}
                        </label>
                      );
                    })}
                </div>
              </div>
            </div>
          </Panel>

          <Panel title="Industries">
            <div className="grid grid-cols-2 gap-2">
              {USES.map((u) => {
                const on = form.data.uses.includes(u);
                return (
                  <label key={u} className="flex items-center gap-2 text-sm">
                    <Checkbox
                      checked={on}
                      disabled={disabled}
                      onCheckedChange={() => set("uses", (on ? form.data.uses.filter((x) => x !== u) : [...form.data.uses, u]) as Use[])}
                    />
                    {u}
                  </label>
                );
              })}
            </div>
          </Panel>

          <SupplierPicker value={form.supplierIds} disabled={disabled} onChange={(v) => setForm((f) => ({ ...f, supplierIds: v }))} />

          {product && <Versions productKey={product.key} disabled={disabled || dirty} />}

          {product && canEdit && (
            <Button variant="outline" className="w-full text-[#b4232a]" onClick={() => void remove()}>
              <Trash2 className="h-4 w-4" /> Delete product
            </Button>
          )}
        </aside>
      </div>

      {canEdit && (
        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-[#dbe6f1] bg-white/95 backdrop-blur lg:left-64">
          <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-10">
            <span className="flex items-center gap-2 text-[13px] text-[#6A89A7]">
              <span className={`h-2 w-2 rounded-full ${dirty ? "bg-[#e0a100]" : "bg-[#8fc7a0]"}`} />
              {dirty ? "Unsaved changes" : "All changes saved"}
            </span>
            <div className="flex gap-2">
              {dirty && (
                <Button variant="ghost" onClick={() => setForm(base)} disabled={saving}>
                  Undo changes
                </Button>
              )}
              <Button onClick={() => void save()} disabled={saving || (!dirty && !!product)} className="min-w-[110px]">
                {saving ? "Saving…" : product ? "Save" : "Add product"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- pieces ---------- */

function Completeness({ data }: { data: ProductData }) {
  const { score, missing } = completeness(data, data.detail);
  const tone = score >= 80 ? "#3f8f5a" : score >= 50 ? "#c08a00" : "#b4232a";
  return (
    <Panel title="Data completeness">
      <div className="flex items-center gap-3">
        <span className="font-display text-2xl font-extrabold" style={{ color: tone }}>
          {score}%
        </span>
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#eef3f8]">
          <div className="h-full rounded-full transition-all" style={{ width: `${score}%`, background: tone }} />
        </div>
      </div>
      {missing.length ? (
        <>
          <p className="mt-3 text-xs text-[#7d8fa0]">Missing (only fill in what you can confirm):</p>
          <ul className="mt-1.5 flex flex-wrap gap-1.5">
            {missing.map((m) => (
              <li key={m} className="rounded-[4px] bg-[#f3f6f9] px-2 py-0.5 text-xs text-[#384959]">
                {m}
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="mt-3 text-xs text-[#3f8f5a]">Every buyer-facing field is filled in.</p>
      )}
    </Panel>
  );
}

function SpecsEditor({ value, onChange, disabled }: { value: SpecTable[]; onChange: (v: SpecTable[]) => void; disabled?: boolean }) {
  const setTable = (i: number, t: SpecTable) => onChange(value.map((x, j) => (j === i ? t : x)));
  return (
    <div className="space-y-5">
      {value.map((t, i) => (
        <div key={i} className="rounded-md border border-[#e3ecf5]">
          <div className="flex items-center gap-2 border-b border-[#eef3f8] bg-[#f7fafd] p-2">
            <Input value={t.title ?? ""} disabled={disabled} placeholder="Table title (optional), e.g. Typical analysis" onChange={(e) => setTable(i, { ...t, title: e.target.value })} className="h-9 bg-white" />
            <button type="button" disabled={disabled} onClick={() => onChange(value.filter((_, j) => j !== i))} className="rounded p-2 text-[#6A89A7] hover:bg-[#fbeeee] hover:text-[#b4232a]" aria-label="Remove table">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
          <div className="space-y-1.5 p-2">
            {t.rows.map(([a, b], r) => (
              <div key={r} className="flex gap-1.5">
                <Input value={a} disabled={disabled} placeholder="Parameter" className="h-9" onChange={(e) => setTable(i, { ...t, rows: t.rows.map((x, k) => (k === r ? [e.target.value, x[1]] : x)) })} />
                <Input value={b} disabled={disabled} placeholder="Value" className="h-9" onChange={(e) => setTable(i, { ...t, rows: t.rows.map((x, k) => (k === r ? [x[0], e.target.value] : x)) })} />
                <button type="button" disabled={disabled} onClick={() => setTable(i, { ...t, rows: t.rows.filter((_, k) => k !== r) })} className="rounded px-1.5 text-[#9fb1c2] hover:text-[#b4232a]" aria-label="Remove row">
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
            <Button type="button" size="sm" variant="ghost" disabled={disabled} onClick={() => setTable(i, { ...t, rows: [...t.rows, ["", ""]] })}>
              <Plus className="h-3.5 w-3.5" /> Add row
            </Button>
          </div>
        </div>
      ))}
      <Button type="button" variant="outline" size="sm" disabled={disabled} onClick={() => onChange([...value, { rows: [["", ""]] }])}>
        <Plus className="h-3.5 w-3.5" /> Add table
      </Button>
    </div>
  );
}

function Gallery({ value, onChange, suggestName, disabled }: { value: { src: string; alt: string }[]; onChange: (v: { src: string; alt: string }[]) => void; suggestName: string; disabled?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="space-y-2">
      <Label>More photos</Label>
      {value.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2">
          {value.map((m, i) => (
            <div key={i} className="flex gap-3 rounded-md border border-[#e3ecf5] p-2">
              <img src={fileUrl(m.src)} alt={m.alt} className="h-16 w-16 shrink-0 rounded-[4px] object-cover" />
              <div className="min-w-0 flex-1 space-y-1">
                <Input value={m.alt} disabled={disabled} placeholder="Alt text (required)" className={`h-8 text-[13px] ${!m.alt.trim() ? "border-[#e0a100]" : ""}`} onChange={(e) => onChange(value.map((x, j) => (j === i ? { ...x, alt: e.target.value } : x)))} />
                <button type="button" disabled={disabled} onClick={() => onChange(value.filter((_, j) => j !== i))} className="text-xs text-[#6A89A7] hover:text-[#b4232a]">
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      <Button type="button" variant="outline" size="sm" disabled={disabled || value.length >= 12} onClick={() => setOpen(true)}>
        <Plus className="h-3.5 w-3.5" /> Add photo
      </Button>
      <MediaPicker open={open} onOpenChange={setOpen} kind="image" suggestName={suggestName} onPick={(m) => onChange([...value, { src: m.src, alt: m.alt || suggestName }])} />
    </div>
  );
}

function Downloads({ value, onChange, suggestName, disabled }: { value: { src: string; label: string }[]; onChange: (v: { src: string; label: string }[]) => void; suggestName: string; disabled?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="space-y-2">
      {value.map((d, i) => (
        <div key={i} className="flex items-center gap-2 rounded-md border border-[#e3ecf5] p-2">
          <FileText className="h-5 w-5 shrink-0 text-[#6A89A7]" />
          <Input value={d.label} disabled={disabled} className="h-8 text-[13px]" onChange={(e) => onChange(value.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))} />
          <a href={fileUrl(d.src)} target="_blank" rel="noreferrer" className="shrink-0 text-xs underline">
            Open
          </a>
          <button type="button" disabled={disabled} onClick={() => onChange(value.filter((_, j) => j !== i))} className="rounded p-1.5 text-[#9fb1c2] hover:text-[#b4232a]" aria-label="Remove file">
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
      <Button type="button" variant="outline" size="sm" disabled={disabled || value.length >= 12} onClick={() => setOpen(true)}>
        <Plus className="h-3.5 w-3.5" /> Add PDF
      </Button>
      <MediaPicker
        open={open}
        onOpenChange={setOpen}
        kind="pdf"
        suggestName={`${suggestName} specification sheet`}
        onPick={(m) => onChange([...value, { src: m.src, label: m.alt || "Specification sheet" }])}
      />
    </div>
  );
}

function SupplierPicker({ value, onChange, disabled }: { value: number[]; onChange: (v: number[]) => void; disabled?: boolean }) {
  const { state } = useAdmin();
  const go = useGuardedNavigate();
  const [q, setQ] = useState("");
  const chosen = state.suppliers.filter((s) => value.includes(s.id));
  const options = state.suppliers.filter((s) => !value.includes(s.id) && (!q || s.name.toLowerCase().includes(q.toLowerCase()))).slice(0, 8);
  return (
    <section className="rounded-md border border-[#384959]/25 bg-[#f3f6f9]">
      <div className="flex items-center gap-2 border-b border-[#384959]/10 px-4 py-3">
        <LockKeyhole className="h-4 w-4 text-[#384959]" />
        <h2 className="font-display text-[15px] font-extrabold">Supplier</h2>
        <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.14em] text-[#6A89A7]">Private</span>
      </div>
      <div className="space-y-3 p-4">
        <p className="text-xs text-[#5a6b7b]">Never shown on the website. Only admins and your enquiry emails see it.</p>
        {chosen.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {chosen.map((s) => (
              <span key={s.id} className="inline-flex items-center gap-1 rounded-[4px] bg-[#384959] py-1 pl-2 pr-1 text-[13px] text-white">
                {s.name}
                <button type="button" disabled={disabled} onClick={() => onChange(value.filter((v) => v !== s.id))} className="rounded p-0.5 hover:bg-white/15" aria-label={`Remove ${s.name}`}>
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
        )}
        {!disabled && (
          <>
            <SearchInput value={q} onChange={setQ} placeholder="Find a supplier" />
            {(q || chosen.length === 0) && (
              <ul className="max-h-48 overflow-y-auto rounded-md border border-[#dbe6f1] bg-white">
                {options.length === 0 ? (
                  <li className="px-3 py-2 text-xs text-[#7d8fa0]">No match.</li>
                ) : (
                  options.map((s) => (
                    <li key={s.id}>
                      <button type="button" onClick={() => (onChange([...value, s.id].sort((a, b) => a - b)), setQ(""))} className="w-full px-3 py-1.5 text-left text-[13px] hover:bg-[#eaf3fd]">
                        {s.name}
                      </button>
                    </li>
                  ))
                )}
              </ul>
            )}
            <button type="button" onClick={() => void go("/admin/suppliers")} className="text-xs font-semibold underline-offset-4 hover:underline">
              Manage suppliers
            </button>
          </>
        )}
      </div>
    </section>
  );
}

function Versions({ productKey, disabled }: { productKey: string; disabled?: boolean }) {
  const { refresh } = useAdmin();
  const [open, setOpen] = useState(false);
  const q = useQuery({
    queryKey: ["admin", "versions", "product", productKey],
    queryFn: () => api<Version<{ id: string; data: { name: string }; published: boolean }>[]>("GET", `/admin/versions?kind=product&ref=${encodeURIComponent(productKey)}`),
    enabled: open,
  });
  const restore = async (v: Version) => {
    const ok = await confirmAction({
      title: "Restore this version?",
      description: `The product goes back to how it was before ${fmtDate(v.at)}. The current version is kept in the history too.`,
      confirmLabel: "Restore",
    });
    if (!ok) return;
    try {
      await api("POST", `/admin/versions/${v.id}/restore`);
      await refresh();
      toast.success("Version restored");
    } catch (e) {
      toast.error(errorText(e));
    }
  };
  return (
    <Panel
      title="History"
      actions={
        <button onClick={() => setOpen((o) => !o)} className="inline-flex items-center gap-1.5 text-[13px] font-semibold">
          <History className="h-3.5 w-3.5" /> {open ? "Hide" : "Show"}
        </button>
      }
    >
      {!open ? (
        <p className="text-xs text-[#7d8fa0]">The last 25 versions are kept, so a bad edit can be undone.</p>
      ) : q.isLoading ? (
        <Loading />
      ) : !q.data?.length ? (
        <p className="text-xs text-[#7d8fa0]">No earlier versions yet.</p>
      ) : (
        <ul className="space-y-2">
          {q.data.map((v) => (
            <li key={v.id} className="flex items-center justify-between gap-2 text-[13px]">
              <span className="min-w-0">
                <span className="block">{fmtDate(v.at)}</span>
                <span className="block truncate text-xs text-[#7d8fa0]">
                  before an edit by {v.by} · /product/{v.data.id}
                </span>
              </span>
              <Button size="sm" variant="outline" disabled={disabled} onClick={() => void restore(v)} title={disabled ? "Save or undo your changes first" : undefined}>
                Restore
              </Button>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
