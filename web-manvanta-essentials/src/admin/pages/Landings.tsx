import { useMemo, useState } from "react";
import { ExternalLink, RotateCcw } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import type { LandingOverride } from "@/data/cms";
import { INDUSTRIES, LOCATIONS, SECTORS, landingDefaults, type Landing } from "@/data/landings";
import { api, errorText } from "../api";
import { confirmAction, useAdmin, useUnsaved } from "../context";
import { Counter, Field, Label, ListEditor, PageHeader, PairEditor, Pill, SearchInput } from "../ui";

type Form = Required<LandingOverride>;
const GROUPS = { sector: SECTORS, industry: INDUSTRIES, location: LOCATIONS } as const;
type Kind = keyof typeof GROUPS;
const KIND_TEXT: Record<Kind, string> = {
  sector: "What you supply: food ingredients, chemicals and more.",
  industry: "Pages for the industries you serve.",
  location: "Cities and states across India you deliver to.",
};

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

function defaultsOf(slug: string): Form {
  const d = landingDefaults(slug)!;
  return { eyebrow: d.eyebrow, h1: d.h1, lead: d.lead, intro: [...d.intro], faqs: d.faqs.map((f) => ({ ...f })) };
}

export default function Landings() {
  const { state } = useAdmin();
  const [kind, setKind] = useState<Kind>("sector");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<Landing | null>(null);
  const list = GROUPS[kind].filter((l) => !q || `${l.name} ${l.slug} ${l.group ?? ""}`.toLowerCase().includes(q.toLowerCase()));

  const grouped = useMemo(() => {
    const m = new Map<string, Landing[]>();
    for (const l of list) m.set(l.group ?? "", [...(m.get(l.group ?? "") ?? []), l]);
    return [...m.entries()];
  }, [list]);

  return (
    <>
      <PageHeader
        eyebrow="Pages"
        title="Landing pages"
        description="Headline, introduction and FAQs for sector, industry and location pages. Product lists on these pages fill in from the catalogue automatically. SEO titles are under SEO."
      />
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Tabs value={kind} onValueChange={(v) => setKind(v as Kind)}>
          <TabsList className="bg-[#e8f0f8]">
            <TabsTrigger value="sector">Sectors ({SECTORS.length})</TabsTrigger>
            <TabsTrigger value="industry">Industries ({INDUSTRIES.length})</TabsTrigger>
            <TabsTrigger value="location">Locations ({LOCATIONS.length})</TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="sm:w-64">
          <SearchInput value={q} onChange={setQ} placeholder="Search pages" />
        </div>
      </div>
      <p className="mb-3 text-sm text-[#6A89A7]">{KIND_TEXT[kind]}</p>

      <div className="space-y-5">
        {grouped.map(([group, items]) => (
          <section key={group || "all"}>
            {group && <Label className="mb-2 block">{group}</Label>}
            <ul className="overflow-hidden rounded-md border border-[#dbe6f1] bg-white">
              {items.map((l) => {
                const edited = !!state.site.landings[`/${l.slug}`];
                return (
                  <li key={l.slug} className="border-b border-[#eef3f8] last:border-0">
                    <button onClick={() => setOpen(l)} className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-[#f7fafd]">
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold">{l.name}</p>
                        <p className="truncate text-xs text-[#7d8fa0]">/{l.slug}</p>
                      </div>
                      {edited ? <Pill tone="sky">Edited</Pill> : <Pill tone="muted">Default text</Pill>}
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
        {grouped.length === 0 && <p className="py-8 text-center text-sm text-[#6A89A7]">No page matches.</p>}
      </div>

      {open && <LandingSheet key={open.slug} landing={open} onClose={() => setOpen(null)} />}
    </>
  );
}

function LandingSheet({ landing, onClose }: { landing: Landing; onClose: () => void }) {
  const { state, canEdit, refresh } = useAdmin();
  const path = `/${landing.slug}`;
  const defaults = useMemo(() => defaultsOf(landing.slug), [landing.slug]);
  const override = state.site.landings[path] ?? {};
  const initial: Form = {
    eyebrow: override.eyebrow || defaults.eyebrow,
    h1: override.h1 || defaults.h1,
    lead: override.lead || defaults.lead,
    intro: override.intro?.length ? [...override.intro] : [...defaults.intro],
    faqs: override.faqs?.length ? override.faqs.map((f) => ({ ...f })) : defaults.faqs.map((f) => ({ ...f })),
  };
  const [f, setF] = useState<Form>(initial);
  const [saving, setSaving] = useState(false);
  const dirty = !same(f, initial);
  useUnsaved(dirty && !saving);
  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((x) => ({ ...x, [k]: v }));
  const isDefault = same(f, defaults);
  const disabled = !canEdit;

  const close = async () => {
    if (dirty && !(await confirmAction({ title: "Close without saving?", description: "Your changes to this page have not been saved.", confirmLabel: "Discard changes", danger: true }))) return;
    onClose();
  };

  const save = async () => {
    const data: LandingOverride = {};
    const intro = f.intro.map((s) => s.trim()).filter(Boolean);
    const faqs = f.faqs.map((x) => ({ q: x.q.trim(), a: x.a.trim() })).filter((x) => x.q && x.a);
    if (f.eyebrow.trim() && f.eyebrow.trim() !== defaults.eyebrow) data.eyebrow = f.eyebrow.trim();
    if (f.h1.trim() && f.h1.trim() !== defaults.h1) data.h1 = f.h1.trim();
    if (f.lead.trim() && f.lead.trim() !== defaults.lead) data.lead = f.lead.trim();
    if (intro.length && !same(intro, defaults.intro)) data.intro = intro;
    if (faqs.length && !same(faqs, defaults.faqs)) data.faqs = faqs;
    setSaving(true);
    try {
      await api("PUT", "/admin/landings", { path, data });
      await refresh();
      toast.success(Object.keys(data).length ? "Page saved. Visitors see it within a minute." : "Page reset to its default text");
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
          <SheetTitle className="font-display font-extrabold text-[#384959]">{landing.name}</SheetTitle>
          <SheetDescription>
            <a href={path} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 underline-offset-4 hover:underline">
              {path} <ExternalLink className="h-3 w-3" />
            </a>
          </SheetDescription>
        </SheetHeader>
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
          {!isDefault && canEdit && (
            <div className="flex items-center justify-between gap-3 rounded-md bg-[#f1f7fe] px-3 py-2 text-xs text-[#384959]">
              <span>This page uses your edited text.</span>
              <Button size="sm" variant="ghost" onClick={() => setF(defaultsOf(landing.slug))}>
                <RotateCcw className="h-3.5 w-3.5" /> Reset to default
              </Button>
            </div>
          )}
          <Field label="Eyebrow" hint="The small label above the headline.">
            <Input value={f.eyebrow} disabled={disabled} onChange={(e) => set("eyebrow", e.target.value)} placeholder={defaults.eyebrow} />
          </Field>
          <Field label="Headline (H1)" extra={<Counter value={f.h1} ideal={70} max={160} />}>
            <Input value={f.h1} disabled={disabled} onChange={(e) => set("h1", e.target.value)} placeholder={defaults.h1} />
          </Field>
          <Field label="Lead" extra={<Counter value={f.lead} ideal={240} max={600} />} hint="The sentence under the headline.">
            <Textarea rows={3} value={f.lead} disabled={disabled} onChange={(e) => set("lead", e.target.value)} placeholder={defaults.lead} />
          </Field>
          <div className="space-y-1.5">
            <Label>Introduction paragraphs</Label>
            <ListEditor value={f.intro} multiline disabled={disabled} onChange={(v) => set("intro", v)} addLabel="Add paragraph" />
          </div>
          <div className="space-y-1.5">
            <Label>Frequently asked questions</Label>
            <p className="text-xs text-[#7d8fa0]">Also added to Google as FAQ structured data.</p>
            <PairEditor value={f.faqs} a="q" b="a" labels={["Question", "Answer"]} disabled={disabled} onChange={(v) => set("faqs", v)} addLabel="Add question" />
          </div>
        </div>
        {canEdit && (
          <div className="flex justify-end gap-2 border-t border-[#e8eff6] px-5 py-3">
            <Button variant="ghost" onClick={() => void close()} disabled={saving}>
              Cancel
            </Button>
            <Button onClick={() => void save()} disabled={saving || !dirty}>
              {saving ? "Saving…" : "Save"}
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
