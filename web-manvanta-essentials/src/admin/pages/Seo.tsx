import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowRight, ExternalLink, Lock, Plus, RotateCcw, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import type { SeoOverride } from "@/data/cms";
import { redirectRules } from "@/data/products";
import { api, errorText } from "../api";
import { confirmAction, useAdmin, useUnsaved } from "../context";
import { KIND_LABEL, KIND_ONE, pageDefaults, type PageDefault, type PageKind } from "../defaults";
import { ImageField } from "../media";
import { Counter, Empty, Field, Label, PageHeader, Pill, SearchInput, SerpPreview } from "../ui";

const PAGE_SIZE = 60;

export default function Seo() {
  const [params, setParams] = useSearchParams();
  const tab = params.get("tab") === "redirects" ? "redirects" : "pages";
  return (
    <>
      <PageHeader
        eyebrow="Pages"
        title="SEO and redirects"
        description="What Google shows for each page, and where old addresses forward to. Structured data (products, breadcrumbs, FAQs) stays automatic."
        actions={
          <>
            <Button asChild variant="outline" size="sm">
              <a href="https://search.google.com/search-console?resource_id=sc-domain%3Amanvantaessentials.com" target="_blank" rel="noreferrer">
                Google Search Console <ExternalLink className="ml-1 h-3.5 w-3.5" />
              </a>
            </Button>
            <Button asChild variant="outline" size="sm">
              <a href="https://www.bing.com/webmasters?siteUrl=https://manvantaessentials.com/" target="_blank" rel="noreferrer">
                Bing Webmaster Tools <ExternalLink className="ml-1 h-3.5 w-3.5" />
              </a>
            </Button>
          </>
        }
      />
      <Tabs value={tab} onValueChange={(v) => setParams(v === "pages" ? {} : { tab: v }, { replace: true })}>
        <TabsList className="mb-4 bg-[#e8f0f8]">
          <TabsTrigger value="pages">Pages</TabsTrigger>
          <TabsTrigger value="redirects">Redirects</TabsTrigger>
        </TabsList>
        <TabsContent value="pages">
          <PagesTab />
        </TabsContent>
        <TabsContent value="redirects">
          <RedirectsTab />
        </TabsContent>
      </Tabs>
    </>
  );
}

/* ---------------- pages ---------------- */

function PagesTab() {
  const { state } = useAdmin();
  const pages = useMemo(() => pageDefaults(state), [state]);
  const [q, setQ] = useState("");
  const [kind, setKind] = useState<PageKind | "all" | "edited">("all");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [open, setOpen] = useState<PageDefault | null>(null);
  const seo = state.site.seo;

  const list = pages.filter((p) => {
    if (kind === "edited" ? !seo[p.path] : kind !== "all" && p.kind !== kind) return false;
    if (!q) return true;
    const o = seo[p.path];
    return `${p.path} ${o?.title || p.title}`.toLowerCase().includes(q.toLowerCase());
  });
  const editedCount = pages.filter((p) => seo[p.path]).length;
  const noindexCount = pages.filter((p) => seo[p.path]?.noindex ?? p.noindex).length;

  return (
    <>
      <div className="mb-3 flex flex-col gap-2 sm:flex-row">
        <div className="flex-1">
          <SearchInput value={q} onChange={(v) => (setQ(v), setLimit(PAGE_SIZE))} placeholder="Search by title or address" />
        </div>
        <Select value={kind} onValueChange={(v) => (setKind(v as typeof kind), setLimit(PAGE_SIZE))}>
          <SelectTrigger className="h-9 bg-white sm:w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All pages ({pages.length})</SelectItem>
            <SelectItem value="edited">Edited SEO ({editedCount})</SelectItem>
            {(Object.keys(KIND_LABEL) as PageKind[]).map((k) => (
              <SelectItem key={k} value={k}>
                {KIND_LABEL[k]} ({pages.filter((p) => p.kind === k).length})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#6A89A7]">
        {list.length} pages · {editedCount} with custom SEO · {noindexCount} hidden from Google
      </p>

      {list.length === 0 ? (
        <Empty title="No page matches" />
      ) : (
        <ul className="overflow-hidden rounded-md border border-[#dbe6f1] bg-white">
          {list.slice(0, limit).map((p) => {
            const o = seo[p.path];
            const title = o?.title || p.title;
            const noindex = o?.noindex ?? p.noindex;
            return (
              <li key={p.path} className="border-b border-[#eef3f8] last:border-0">
                <button onClick={() => setOpen(p)} className="flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-[#f7fafd]">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14px] font-medium text-[#1f3b70]">{title}</p>
                    <p className="truncate font-mono text-[11.5px] text-[#6A89A7]">{p.path}</p>
                  </div>
                  <div className="flex shrink-0 flex-wrap justify-end gap-1">
                    {noindex && <Pill tone="warn">Noindex</Pill>}
                    {o && <Pill tone="sky">Edited</Pill>}
                    <span className="hidden sm:inline">
                      <Pill tone="muted">{KIND_ONE[p.kind]}</Pill>
                    </span>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      )}
      {list.length > limit && (
        <div className="mt-3 text-center">
          <Button variant="outline" onClick={() => setLimit((n) => n + PAGE_SIZE)}>
            Show more ({list.length - limit} left)
          </Button>
        </div>
      )}
      {open && <SeoSheet key={open.path} page={open} onClose={() => setOpen(null)} />}
    </>
  );
}

type SeoForm = { title: string; description: string; keywords: string; canonical: string; noindex: boolean; ogTitle: string; ogDescription: string; ogImage: string };

function SeoSheet({ page, onClose }: { page: PageDefault; onClose: () => void }) {
  const { state, canEdit, refresh } = useAdmin();
  const o: SeoOverride = state.site.seo[page.path] ?? {};
  const initial: SeoForm = {
    title: o.title ?? "",
    description: o.description ?? "",
    keywords: o.keywords ?? "",
    canonical: o.canonical ?? "",
    noindex: o.noindex ?? !!page.noindex,
    ogTitle: o.ogTitle ?? "",
    ogDescription: o.ogDescription ?? "",
    ogImage: o.ogImage ?? "",
  };
  const [f, setF] = useState<SeoForm>(initial);
  const [saving, setSaving] = useState(false);
  const dirty = JSON.stringify(f) !== JSON.stringify(initial);
  useUnsaved(dirty && !saving);
  const set = <K extends keyof SeoForm>(k: K, v: SeoForm[K]) => setF((x) => ({ ...x, [k]: v }));
  const disabled = !canEdit;
  const title = f.title || page.title;
  const description = f.description || page.description;

  const close = async () => {
    if (dirty && !(await confirmAction({ title: "Close without saving?", description: "Your SEO changes have not been saved.", confirmLabel: "Discard changes", danger: true }))) return;
    onClose();
  };

  const persist = async (data: SeoOverride, msg: string) => {
    setSaving(true);
    try {
      await api("PUT", "/admin/seo", { path: page.path, data });
      await refresh();
      toast.success(msg);
      onClose();
    } catch (e) {
      toast.error(errorText(e));
    } finally {
      setSaving(false);
    }
  };

  const save = async () => {
    const data: SeoOverride = {};
    const keep = (k: "title" | "description" | "keywords", def?: string) => {
      const v = f[k].trim();
      if (v && v !== (def ?? "")) data[k] = v;
    };
    keep("title", page.title);
    keep("description", page.description);
    keep("keywords", page.keywords);
    const canonical = f.canonical.trim();
    if (canonical && canonical !== page.path && canonical !== `https://manvantaessentials.com${page.path}`) {
      if (!/^(\/|https:\/\/)/.test(canonical)) return toast.error("The canonical address must start with / or https://");
      data.canonical = canonical;
    }
    if (f.noindex && !page.noindex) {
      const ok = await confirmAction({
        title: "Hide this page from Google?",
        description: "It will be marked noindex and removed from the sitemap on the next publish. Its rankings will drop out of search over the following weeks.",
        confirmLabel: "Hide from Google",
      });
      if (!ok) return;
      data.noindex = true;
    }
    if (f.ogTitle.trim()) data.ogTitle = f.ogTitle.trim();
    if (f.ogDescription.trim()) data.ogDescription = f.ogDescription.trim();
    if (f.ogImage) data.ogImage = f.ogImage;
    await persist(data, Object.keys(data).length ? "SEO saved" : "SEO reset to defaults");
  };

  const reset = async () => {
    if (!(await confirmAction({ title: "Reset SEO for this page?", description: "Its title, description and other settings go back to the automatic defaults.", confirmLabel: "Reset" }))) return;
    await persist({}, "SEO reset to defaults");
  };

  return (
    <Sheet open onOpenChange={(v) => !v && void close()}>
      <SheetContent className="flex w-full flex-col gap-0 p-0 sm:max-w-xl">
        <SheetHeader className="border-b border-[#e8eff6] px-5 py-4 text-left">
          <SheetTitle className="font-display font-extrabold text-[#384959]">SEO · {KIND_ONE[page.kind]}</SheetTitle>
          <SheetDescription>
            <a href={page.path} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-mono text-[12px] underline-offset-4 hover:underline">
              {page.path} <ExternalLink className="h-3 w-3" />
            </a>
          </SheetDescription>
        </SheetHeader>
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
          <SerpPreview title={title} description={description} path={page.path} />

          <Field label="SEO title" extra={<Counter value={title} ideal={60} max={70} />} hint="Leave empty to use the automatic title shown in grey.">
            <Input value={f.title} disabled={disabled} onChange={(e) => set("title", e.target.value)} placeholder={page.title} />
          </Field>
          <Field label="Meta description" extra={<Counter value={description} ideal={160} max={175} />}>
            <Textarea rows={3} value={f.description} disabled={disabled} onChange={(e) => set("description", e.target.value)} placeholder={page.description} />
          </Field>
          <Field label="Keywords" hint="Comma-separated search phrases. Used in the page and internal search.">
            <Textarea rows={2} value={f.keywords} disabled={disabled} onChange={(e) => set("keywords", e.target.value)} placeholder={page.keywords ?? ""} />
          </Field>

          <div className="space-y-4 border-t border-[#e8eff6] pt-5">
            <Field label="Canonical address" hint="Leave empty to point at this page itself (recommended).">
              <Input value={f.canonical} disabled={disabled} onChange={(e) => set("canonical", e.target.value)} placeholder={`https://manvantaessentials.com${page.path}`} className="font-mono text-[13px]" />
            </Field>
            <div className="flex items-start justify-between gap-4 rounded-md border border-[#e8eff6] p-3">
              <div>
                <p className="text-sm font-medium">Hide from Google (noindex)</p>
                <p className="text-xs text-[#7d8fa0]">Removes the page from search results and the sitemap.</p>
              </div>
              <Switch checked={f.noindex} disabled={disabled || !!page.noindex} onCheckedChange={(v) => set("noindex", v)} />
            </div>
          </div>

          <div className="space-y-4 border-t border-[#e8eff6] pt-5">
            <div>
              <p className="font-display text-[15px] font-extrabold">Social sharing</p>
              <p className="text-xs text-[#7d8fa0]">How the link looks on WhatsApp, LinkedIn and others. Empty fields use the SEO title and description.</p>
            </div>
            <Field label="Share title">
              <Input value={f.ogTitle} disabled={disabled} onChange={(e) => set("ogTitle", e.target.value)} placeholder={title} />
            </Field>
            <Field label="Share description">
              <Textarea rows={2} value={f.ogDescription} disabled={disabled} onChange={(e) => set("ogDescription", e.target.value)} placeholder={description} />
            </Field>
            <div className="space-y-1.5">
              <Label>Share image</Label>
              <ImageField value={f.ogImage} disabled={disabled} onChange={(v) => set("ogImage", v)} suggestName={`${title} share image`} />
            </div>
          </div>
        </div>
        {canEdit && (
          <div className="flex items-center justify-between gap-2 border-t border-[#e8eff6] px-5 py-3">
            {state.site.seo[page.path] ? (
              <Button variant="ghost" size="sm" onClick={() => void reset()} disabled={saving}>
                <RotateCcw className="h-3.5 w-3.5" /> Reset
              </Button>
            ) : (
              <span />
            )}
            <div className="flex gap-2">
              <Button variant="ghost" onClick={() => void close()} disabled={saving}>
                Cancel
              </Button>
              <Button onClick={() => void save()} disabled={saving || !dirty}>
                {saving ? "Saving…" : "Save"}
              </Button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

/* ---------------- redirects ---------------- */

function RedirectsTab() {
  const { state, canEdit, refresh } = useAdmin();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [busy, setBusy] = useState(false);
  const [q, setQ] = useState("");
  const cms = state.site.redirects;

  const builtIn = useMemo(() => {
    pageDefaults(state); // brings the catalogue up to date first
    try {
      const own = new Set(cms.map(([f, t]) => `${f}→${t}`));
      return redirectRules().filter(([f, t]) => !own.has(`${f}→${t}`));
    } catch {
      return [];
    }
  }, [state, cms]);

  const norm = (s: string) => {
    let v = s.trim();
    try {
      if (/^https?:\/\//.test(v)) v = new URL(v).pathname;
    } catch {
      /* keep */
    }
    if (v && !v.startsWith("/")) v = `/${v}`;
    return v.replace(/\/+$/, "") || "/";
  };

  const add = async () => {
    const f = norm(from);
    const t = norm(to);
    if (!from.trim() || !to.trim()) return toast.error("Fill in both addresses.");
    if (f === t) return toast.error("Choose two different addresses.");
    if (builtIn.some(([b]) => b === f)) return toast.error("This old address already has a built-in redirect.");
    setBusy(true);
    try {
      await api("POST", "/admin/redirects", { from: f, to: t });
      await refresh();
      setFrom("");
      setTo("");
      toast.success("Redirect added. It becomes a permanent 301 on the next publish.");
    } catch (e) {
      toast.error(errorText(e));
    } finally {
      setBusy(false);
    }
  };

  const remove = async (f: string, t: string) => {
    const ok = await confirmAction({
      title: "Remove this redirect?",
      description: (
        <>
          Visitors and Google following <code className="font-mono">{f}</code> will no longer be sent to <code className="font-mono">{t}</code>.
        </>
      ),
      confirmLabel: "Remove redirect",
      danger: true,
    });
    if (!ok) return;
    try {
      await api("DELETE", `/admin/redirects?from=${encodeURIComponent(f)}`);
      await refresh();
      toast.success("Redirect removed");
    } catch (e) {
      toast.error(errorText(e));
    }
  };

  const match = ([f, t]: [string, string]) => !q || `${f} ${t}`.toLowerCase().includes(q.toLowerCase());

  return (
    <div className="space-y-6">
      {canEdit && (
        <section className="rounded-md border border-[#dbe6f1] bg-white p-4">
          <p className="mb-3 font-display text-[15px] font-extrabold">Add a redirect</p>
          <div className="grid items-end gap-2 sm:grid-cols-[1fr_auto_1fr_auto]">
            <Field label="Old address">
              <Input value={from} onChange={(e) => setFrom(e.target.value)} placeholder="/product/old-name" className="font-mono text-[13px]" />
            </Field>
            <ArrowRight className="mb-3 hidden h-4 w-4 text-[#6A89A7] sm:block" />
            <Field label="New address">
              <Input value={to} onChange={(e) => setTo(e.target.value)} placeholder="/product/new-name" className="font-mono text-[13px]" />
            </Field>
            <Button onClick={() => void add()} disabled={busy}>
              <Plus className="h-4 w-4" /> Add
            </Button>
          </div>
          <p className="mt-2 text-xs text-[#7d8fa0]">Changing a product or category address adds its redirect automatically. Chains are collapsed so every redirect goes straight to the final page.</p>
        </section>
      )}

      <div className="max-w-sm">
        <SearchInput value={q} onChange={setQ} placeholder="Search redirects" />
      </div>

      <section>
        <Label className="mb-2 block">Your redirects ({cms.length})</Label>
        {cms.length === 0 ? (
          <Empty title="No redirects added yet">Address changes you make in the admin appear here.</Empty>
        ) : (
          <RedirectList rows={cms.filter(match)} onRemove={canEdit ? remove : undefined} />
        )}
      </section>

      <section>
        <Label className="mb-2 flex items-center gap-1.5">
          <Lock className="h-3 w-3" /> Built-in redirects ({builtIn.length})
        </Label>
        <p className="mb-2 text-xs text-[#7d8fa0]">Old product and family links from earlier versions of the site. Kept permanently and can't be removed here.</p>
        <RedirectList rows={builtIn.filter(match)} muted />
      </section>
    </div>
  );
}

function RedirectList({ rows, onRemove, muted }: { rows: [string, string][]; onRemove?: (f: string, t: string) => void; muted?: boolean }) {
  if (rows.length === 0) return <p className="py-4 text-sm text-[#6A89A7]">None match.</p>;
  return (
    <ul className={`overflow-hidden rounded-md border border-[#dbe6f1] ${muted ? "bg-[#fafcfe]" : "bg-white"}`}>
      {rows.map(([f, t]) => (
        <li key={f} className="flex items-center gap-2 border-b border-[#eef3f8] px-4 py-2.5 last:border-0">
          <div className="flex min-w-0 flex-1 flex-col gap-0.5 font-mono text-[12.5px] sm:flex-row sm:items-center sm:gap-2">
            <span className="truncate text-[#5a6b7b]">{f}</span>
            <ArrowRight className="hidden h-3.5 w-3.5 shrink-0 text-[#88BDF2] sm:block" />
            <span className="truncate text-[#384959]">
              <span className="text-[#88BDF2] sm:hidden">→ </span>
              {t}
            </span>
          </div>
          <span className="hidden shrink-0 font-mono text-[10.5px] text-[#9fb1c2] sm:inline">301</span>
          {onRemove && (
            <button onClick={() => onRemove(f, t)} className="rounded p-1.5 text-[#6A89A7] hover:bg-[#fbeeee] hover:text-[#b4232a]" aria-label="Remove redirect" title="Remove">
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}
