import { useMemo, useState } from "react";
import { ArrowDown, ArrowUp, ExternalLink, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import type { Guide } from "@/data/guides";
import { api, errorText, fileUrl } from "../api";
import { confirmAction, useAdmin, useUnsaved } from "../context";
import { ImageField } from "../media";
import type { AdminCategory } from "../types";
import { Counter, Field, Label, ListEditor, PageHeader, PairEditor, slugify } from "../ui";

type CatForm = { slug: string; name: string; image: string; powder: string; summary: string; guide: Guide };

const emptyGuide = (): Guide => ({ intro: "", choose: [], applications: [], faqs: [] });

export default function Categories() {
  const { state, canEdit, refresh } = useAdmin();
  const [editing, setEditing] = useState<AdminCategory | "new" | null>(null);
  const [busy, setBusy] = useState(false);
  const counts = useMemo(() => {
    const m = new Map<string, { own: number; also: number; hidden: number }>();
    for (const c of state.categories) m.set(c.slug, { own: 0, also: 0, hidden: 0 });
    for (const p of state.products) {
      const r = m.get(p.category);
      if (r) (r.own++, !p.published && r.hidden++);
      for (const a of p.data.also ?? []) {
        const x = m.get(a);
        if (x) x.also++;
      }
    }
    return m;
  }, [state]);

  const moveCat = async (i: number, d: number) => {
    const slugs = state.categories.map((c) => c.slug);
    const j = i + d;
    if (j < 0 || j >= slugs.length) return;
    [slugs[i], slugs[j]] = [slugs[j], slugs[i]];
    setBusy(true);
    try {
      await api("POST", "/admin/categories/reorder", { slugs });
      await refresh();
    } catch (e) {
      toast.error(errorText(e));
    } finally {
      setBusy(false);
    }
  };

  const remove = async (c: AdminCategory) => {
    const n = counts.get(c.slug)?.own ?? 0;
    if (n > 0) {
      toast.error(`${c.name} still has ${n} products. Move them to another category or delete them first.`);
      return;
    }
    const ok = await confirmAction({ title: `Delete ${c.name}?`, description: "Its page stops showing. It can be restored from its saved version.", confirmLabel: "Delete category", danger: true });
    if (!ok) return;
    try {
      await api("DELETE", `/admin/categories/${encodeURIComponent(c.slug)}`);
      await refresh();
      toast.success("Category deleted");
    } catch (e) {
      toast.error(errorText(e));
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Catalogue"
        title="Categories"
        description="Product families, in the order they appear on the website. A product's main category decides its listing; it can also appear in others."
        actions={
          canEdit && (
            <Button onClick={() => setEditing("new")}>
              <Plus className="h-4 w-4" /> Add category
            </Button>
          )
        }
      />
      <ol className="overflow-hidden rounded-md border border-[#dbe6f1] bg-white">
        {state.categories.map((c, i) => {
          const n = counts.get(c.slug)!;
          return (
            <li key={c.slug} className="flex items-center gap-3 border-b border-[#eef3f8] px-3 py-3 last:border-0 sm:gap-4 sm:px-4">
              <span className="w-6 shrink-0 text-right font-mono text-[12px] text-[#9fb1c2]">{String(i + 1).padStart(2, "0")}</span>
              <span className="h-14 w-14 shrink-0 overflow-hidden rounded-[4px] border border-[#e8eff6]" style={{ background: c.powder }}>
                <img src={fileUrl(c.image)} alt="" loading="lazy" className="h-full w-full object-cover" />
              </span>
              <button className="min-w-0 flex-1 text-left" onClick={() => setEditing(c)}>
                <p className="truncate font-semibold">{c.name}</p>
                <p className="truncate text-xs text-[#7d8fa0]">
                  /products/{c.slug} · {n.own} products{n.hidden ? ` (${n.hidden} hidden)` : ""}
                  {n.also ? ` · +${n.also} listed from other families` : ""}
                  {c.guide ? " · buying guide" : ""}
                </p>
              </button>
              {canEdit && (
                <div className="flex shrink-0 items-center">
                  <IconBtn label="Move up" disabled={busy || i === 0} onClick={() => void moveCat(i, -1)}>
                    <ArrowUp className="h-4 w-4" />
                  </IconBtn>
                  <IconBtn label="Move down" disabled={busy || i === state.categories.length - 1} onClick={() => void moveCat(i, 1)}>
                    <ArrowDown className="h-4 w-4" />
                  </IconBtn>
                  <IconBtn label="Edit" onClick={() => setEditing(c)}>
                    <Pencil className="h-4 w-4" />
                  </IconBtn>
                  <IconBtn label="Delete" onClick={() => void remove(c)} danger>
                    <Trash2 className="h-4 w-4" />
                  </IconBtn>
                </div>
              )}
            </li>
          );
        })}
      </ol>
      {editing && <CategorySheet key={editing === "new" ? "new" : editing.slug} cat={editing === "new" ? null : editing} onClose={() => setEditing(null)} />}
    </>
  );
}

function IconBtn({ children, label, onClick, disabled, danger }: { children: React.ReactNode; label: string; onClick: () => void; disabled?: boolean; danger?: boolean }) {
  return (
    <button onClick={onClick} disabled={disabled} aria-label={label} title={label} className={`rounded p-2 text-[#6A89A7] disabled:opacity-30 ${danger ? "hover:bg-[#fbeeee] hover:text-[#b4232a]" : "hover:bg-[#eaf3fd] hover:text-[#384959]"}`}>
      {children}
    </button>
  );
}

function CategorySheet({ cat, onClose }: { cat: AdminCategory | null; onClose: () => void }) {
  const { canEdit, refresh } = useAdmin();
  const initial: CatForm = cat
    ? { slug: cat.slug, name: cat.name, image: cat.image, powder: cat.powder, summary: cat.summary, guide: cat.guide ? structuredClone(cat.guide) : emptyGuide() }
    : { slug: "", name: "", image: "", powder: "#EDE7DA", summary: "", guide: emptyGuide() };
  const [f, setF] = useState<CatForm>(initial);
  const [slugTouched, setSlugTouched] = useState(!!cat);
  const [saving, setSaving] = useState(false);
  const dirty = JSON.stringify(f) !== JSON.stringify(initial);
  useUnsaved(dirty && !saving);
  const disabled = !canEdit;
  const setGuide = <K extends keyof Guide>(k: K, v: Guide[K]) => setF((x) => ({ ...x, guide: { ...x.guide, [k]: v } }));

  const close = async () => {
    if (dirty && !(await confirmAction({ title: "Close without saving?", description: "Your changes to this category have not been saved.", confirmLabel: "Discard changes", danger: true }))) return;
    onClose();
  };

  const save = async () => {
    if (!f.name.trim()) return toast.error("Add a name.");
    if (cat && f.slug !== cat.slug) {
      const ok = await confirmAction({
        title: "Change this category's web address?",
        description: `/products/${cat.slug} will permanently redirect (301) to /products/${f.slug}.`,
        confirmLabel: "Change address",
      });
      if (!ok) return;
    }
    setSaving(true);
    try {
      const g = f.guide;
      const guide = g.intro.trim() || g.choose.length || g.applications.length || g.faqs.length ? g : undefined;
      const body = { ...f, guide };
      if (cat) await api("PUT", `/admin/categories/${encodeURIComponent(cat.slug)}`, body);
      else await api("POST", "/admin/categories", body);
      await refresh();
      toast.success(cat ? "Category saved" : "Category added");
      onClose();
    } catch (e) {
      toast.error(errorText(e));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Sheet open onOpenChange={(o) => !o && void close()}>
      <SheetContent className="flex w-full flex-col gap-0 p-0 sm:max-w-xl">
        <SheetHeader className="border-b border-[#e8eff6] px-5 py-4 text-left">
          <SheetTitle className="font-display font-extrabold text-[#384959]">{cat ? cat.name : "New category"}</SheetTitle>
          <SheetDescription>
            {cat ? (
              <a href={`/products/${cat.slug}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 underline-offset-4 hover:underline">
                /products/{cat.slug} <ExternalLink className="h-3 w-3" />
              </a>
            ) : (
              "Appears at the end of the list. Reorder it afterwards."
            )}
          </SheetDescription>
        </SheetHeader>
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
          <Field label="Name">
            <Input value={f.name} disabled={disabled} onChange={(e) => setF((x) => ({ ...x, name: e.target.value, slug: slugTouched ? x.slug : slugify(e.target.value) }))} />
          </Field>
          <Field label="Web address" hint={cat && f.slug !== cat.slug ? "The old address will redirect here (301)." : undefined}>
            <div className="flex h-10 items-center overflow-hidden rounded-md border border-input bg-white">
              <span className="shrink-0 border-r border-[#e3ecf5] bg-[#f7fafd] px-2 font-mono text-[12px] text-[#6A89A7]">/products/</span>
              <input
                value={f.slug}
                disabled={disabled}
                onChange={(e) => (setSlugTouched(true), setF((x) => ({ ...x, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-") })))}
                className="h-full min-w-0 flex-1 bg-transparent px-2 font-mono text-[13px] outline-none"
              />
            </div>
          </Field>
          <Field label="Summary" extra={<Counter value={f.summary} ideal={220} max={600} />} hint="One or two sentences shown on the category card and page.">
            <Textarea rows={3} value={f.summary} disabled={disabled} onChange={(e) => setF((x) => ({ ...x, summary: e.target.value }))} />
          </Field>
          <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_140px]">
            <Field label="Image">
              <ImageField value={f.image} disabled={disabled} onChange={(v) => setF((x) => ({ ...x, image: v }))} suggestName={f.name || "category"} />
            </Field>
            <Field label="Powder colour" hint="The jar illustration.">
              <div className="flex items-center gap-2">
                <input type="color" value={f.powder} disabled={disabled} onChange={(e) => setF((x) => ({ ...x, powder: e.target.value.toUpperCase() }))} className="h-10 w-10 cursor-pointer rounded border border-[#dbe6f1]" />
                <Input value={f.powder} disabled={disabled} onChange={(e) => setF((x) => ({ ...x, powder: e.target.value }))} className="font-mono text-[13px]" />
              </div>
            </Field>
          </div>

          <div className="space-y-4 border-t border-[#e8eff6] pt-5">
            <div>
              <p className="font-display text-[15px] font-extrabold">Buying guide</p>
              <p className="text-xs text-[#7d8fa0]">Shown on the category page under the products. Leave empty to hide it.</p>
            </div>
            <Field label="Introduction">
              <Textarea rows={4} value={f.guide.intro} disabled={disabled} onChange={(e) => setGuide("intro", e.target.value)} />
            </Field>
            <div className="space-y-1.5">
              <Label>How to choose</Label>
              <PairEditor value={f.guide.choose} a="title" b="text" labels={["Heading", "Text"]} disabled={disabled} onChange={(v) => setGuide("choose", v)} addLabel="Add point" />
            </div>
            <div className="space-y-1.5">
              <Label>Applications</Label>
              <ListEditor value={f.guide.applications} disabled={disabled} onChange={(v) => setGuide("applications", v)} addLabel="Add application" />
            </div>
            <div className="space-y-1.5">
              <Label>Frequently asked questions</Label>
              <PairEditor value={f.guide.faqs} a="q" b="a" labels={["Question", "Answer"]} disabled={disabled} onChange={(v) => setGuide("faqs", v)} addLabel="Add question" />
            </div>
          </div>
        </div>
        {canEdit && (
          <div className="flex justify-end gap-2 border-t border-[#e8eff6] px-5 py-3">
            <Button variant="ghost" onClick={() => void close()} disabled={saving}>
              Cancel
            </Button>
            <Button onClick={() => void save()} disabled={saving || (!dirty && !!cat)}>
              {saving ? "Saving…" : cat ? "Save" : "Add category"}
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
