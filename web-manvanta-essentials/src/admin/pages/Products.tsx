import { useMemo, useState } from "react";
import { Copy, Download, Eye, EyeOff, MoreHorizontal, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { api, errorText, fileUrl } from "../api";
import { confirmAction, useAdmin, useGuardedNavigate } from "../context";
import type { AdminProduct } from "../types";
import { COMPLETENESS_CHECKS, completeness } from "@/data/productFields";
import { Empty, PageHeader, Pill, SearchInput, timeAgo } from "../ui";

const ALL = "__all";

export default function Products() {
  const { state, canEdit, refresh } = useAdmin();
  const go = useGuardedNavigate();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState(ALL);
  const [vis, setVis] = useState(ALL);
  const [origin, setOrigin] = useState(ALL);
  const [gap, setGap] = useState(ALL);
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [busy, setBusy] = useState(false);

  const catName = useMemo(() => new Map(state.categories.map((c) => [c.slug, c])), [state.categories]);
  const origins = useMemo(
    () => [...new Set(state.products.flatMap((p) => (p.data.origin ? p.data.origin.split(/,\s*/) : [])))].sort((a, b) => a.localeCompare(b)),
    [state.products],
  );
  const supplierCount = useMemo(() => new Map(state.products.map((p) => [p.key, p.supplierIds.length])), [state.products]);
  const scores = useMemo(() => new Map(state.products.map((p) => [p.key, completeness(p.data, p.data.detail)])), [state.products]);
  const avg = state.products.length ? Math.round([...scores.values()].reduce((s, x) => s + x.score, 0) / state.products.length) : 0;

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const order = new Map(state.categories.map((c, i) => [c.slug, i]));
    return state.products
      .filter((p) => cat === ALL || p.category === cat || p.data.also?.includes(cat))
      .filter((p) => vis === ALL || (vis === "published" ? p.published : !p.published))
      .filter((p) => origin === ALL || (p.data.origin ?? "").split(/,\s*/).includes(origin))
      .filter((p) => {
        if (gap === ALL) return true;
        const s = scores.get(p.key)!;
        if (gap === "low") return s.score < 50;
        return s.missing.includes(gap);
      })
      .filter((p) => !needle || `${p.data.group ?? ""} ${p.data.name} ${p.data.purpose ?? ""} ${p.id} ${p.data.ins ?? ""}`.toLowerCase().includes(needle))
      .sort((a, b) => (order.get(a.category) ?? 99) - (order.get(b.category) ?? 99) || a.position - b.position);
  }, [state.products, state.categories, q, cat, vis, origin, gap, scores]);

  /** Every product (or the filtered list) with its missing fields, for working through in a spreadsheet. */
  const exportGaps = () => {
    const esc = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
    const head = ["Product", "Address", "Category", "Published", "Score %", "Missing", "INS", "Origin", "Pack", "Purity", "Form"];
    const rows = list.map((p) => {
      const s = scores.get(p.key)!;
      return [
        [p.data.name, p.data.purpose].filter(Boolean).join(" – "),
        `/product/${p.id}`,
        catName.get(p.category)?.name ?? p.category,
        p.published ? "yes" : "no",
        s.score,
        s.missing.join("; "),
        p.data.ins ?? "",
        p.data.origin ?? "",
        p.data.pack ?? "",
        p.data.purity ?? "",
        p.data.form ?? "",
      ];
    });
    const csv = [head, ...rows].map((r) => r.map(esc).join(",")).join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }));
    a.download = `product-data-gaps-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const allPicked = list.length > 0 && list.every((p) => picked.has(p.key));
  const togglePick = (k: string) => setPicked((s) => (s.has(k) ? (s.delete(k), new Set(s)) : new Set(s.add(k))));

  const bulk = async (action: "publish" | "unpublish" | "delete") => {
    const keys = [...picked];
    if (!keys.length) return;
    if (action === "delete") {
      const ok = await confirmAction({
        title: `Delete ${keys.length} product${keys.length === 1 ? "" : "s"}?`,
        description: "Their pages stop showing straight away. Each one keeps its history, so it can be restored later from a saved version.",
        confirmLabel: "Delete",
        danger: true,
      });
      if (!ok) return;
    }
    setBusy(true);
    try {
      await api("POST", "/admin/products/bulk", { keys, action });
      await refresh();
      setPicked(new Set());
      toast.success(action === "publish" ? `${keys.length} published` : action === "unpublish" ? `${keys.length} hidden from the website` : `${keys.length} deleted`);
    } catch (e) {
      toast.error(errorText(e));
    } finally {
      setBusy(false);
    }
  };

  const duplicate = async (p: AdminProduct) => {
    try {
      const r = await api<{ key: string }>("POST", `/admin/products/${encodeURIComponent(p.key)}/duplicate`);
      await refresh();
      toast.success("Copy created (hidden until you publish it)");
      void go(`/admin/products/${encodeURIComponent(r.key)}`);
    } catch (e) {
      toast.error(errorText(e));
    }
  };

  const remove = async (p: AdminProduct) => {
    const ok = await confirmAction({
      title: `Delete ${p.data.name}?`,
      description: "The product page stops showing straight away. You can restore it later from its saved versions.",
      confirmLabel: "Delete product",
      danger: true,
    });
    if (!ok) return;
    try {
      await api("DELETE", `/admin/products/${encodeURIComponent(p.key)}`);
      await refresh();
      toast.success("Product deleted");
    } catch (e) {
      toast.error(errorText(e));
    }
  };

  const toggle = async (p: AdminProduct) => {
    try {
      await api("POST", "/admin/products/bulk", { keys: [p.key], action: p.published ? "unpublish" : "publish" });
      await refresh();
      toast.success(p.published ? "Hidden from the website" : "Published");
    } catch (e) {
      toast.error(errorText(e));
    }
  };

  const published = state.products.filter((p) => p.published).length;

  return (
    <>
      <PageHeader
        eyebrow="Catalogue"
        title="Products"
        description={`${state.products.length} grades · ${published} on the website · ${state.products.length - published} hidden · average data completeness ${avg}%`}
        actions={
          <>
            <Button variant="outline" onClick={exportGaps}>
              <Download className="h-4 w-4" /> Missing data (CSV)
            </Button>
            {canEdit && (
              <Button onClick={() => void go("/admin/products/new")}>
                <Plus className="h-4 w-4" /> Add product
              </Button>
            )}
          </>
        }
      />

      <div className="mb-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_repeat(4,minmax(0,1fr))]">
        <SearchInput value={q} onChange={setQ} placeholder="Search name, address, INS…" />
        <Select value={cat} onValueChange={setCat}>
          <SelectTrigger className="h-9">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>All categories</SelectItem>
            {state.categories.map((c) => (
              <SelectItem key={c.slug} value={c.slug}>
                {c.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={vis} onValueChange={setVis}>
          <SelectTrigger className="h-9">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>Published and hidden</SelectItem>
            <SelectItem value="published">Published only</SelectItem>
            <SelectItem value="hidden">Hidden only</SelectItem>
          </SelectContent>
        </Select>
        <Select value={origin} onValueChange={setOrigin}>
          <SelectTrigger className="h-9">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>Any origin</SelectItem>
            {origins.map((o) => (
              <SelectItem key={o} value={o}>
                {o}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={gap} onValueChange={setGap}>
          <SelectTrigger className="h-9">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>Any data completeness</SelectItem>
            <SelectItem value="low">Under 50% complete</SelectItem>
            {COMPLETENESS_CHECKS.map((c) => (
              <SelectItem key={c.key} value={c.label}>
                Missing: {c.label.toLowerCase()}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {picked.size > 0 && canEdit && (
        <div className="sticky top-14 z-10 mb-3 flex flex-wrap items-center gap-2 rounded-md border border-[#88BDF2] bg-[#eaf3fd] px-3 py-2 lg:top-2">
          <span className="mr-2 text-sm font-semibold">{picked.size} selected</span>
          <Button size="sm" variant="outline" disabled={busy} onClick={() => void bulk("publish")}>
            <Eye className="h-3.5 w-3.5" /> Publish
          </Button>
          <Button size="sm" variant="outline" disabled={busy} onClick={() => void bulk("unpublish")}>
            <EyeOff className="h-3.5 w-3.5" /> Hide
          </Button>
          <Button size="sm" variant="outline" disabled={busy} onClick={() => void bulk("delete")} className="text-[#b4232a]">
            <Trash2 className="h-3.5 w-3.5" /> Delete
          </Button>
          <button className="ml-auto text-[13px] underline" onClick={() => setPicked(new Set())}>
            Clear
          </button>
        </div>
      )}

      {list.length === 0 ? (
        <Empty title="No products match">Try a different search or filter.</Empty>
      ) : (
        <div className="overflow-hidden rounded-md border border-[#dbe6f1] bg-white">
          <div className="hidden grid-cols-[36px_56px_minmax(0,2.4fr)_minmax(0,1.2fr)_minmax(0,1fr)_110px_44px] items-center gap-3 border-b border-[#e8eff6] bg-[#f7fafd] px-3 py-2 md:grid">
            <Checkbox checked={allPicked} onCheckedChange={() => setPicked(allPicked ? new Set() : new Set(list.map((p) => p.key)))} aria-label="Select all" />
            <span />
            <HeadCell>Product</HeadCell>
            <HeadCell>Category</HeadCell>
            <HeadCell>Origin</HeadCell>
            <HeadCell>Status</HeadCell>
            <span />
          </div>
          <ul className="divide-y divide-[#eef3f8]">
            {list.map((p) => {
              const c = catName.get(p.category);
              const img = p.data.image || p.data.images?.[0]?.src || c?.image || "";
              return (
                <li key={p.key} className="grid grid-cols-[28px_48px_minmax(0,1fr)_36px] items-center gap-3 px-3 py-2.5 hover:bg-[#fafcfe] md:grid-cols-[36px_56px_minmax(0,2.4fr)_minmax(0,1.2fr)_minmax(0,1fr)_110px_44px]">
                  <Checkbox checked={picked.has(p.key)} onCheckedChange={() => togglePick(p.key)} aria-label={`Select ${p.data.name}`} />
                  <span className="h-12 w-12 overflow-hidden rounded-[4px] border border-[#e8eff6] bg-[#f4f9fe]">
                    {img && <img src={fileUrl(img)} alt="" loading="lazy" className="h-full w-full object-cover" />}
                  </span>
                  <button onClick={() => void go(`/admin/products/${encodeURIComponent(p.key)}`)} className="min-w-0 text-left">
                    <p className="truncate font-semibold text-[#384959]">
                      {p.data.group && !p.data.name.toLowerCase().includes(p.data.group.toLowerCase().split(" ")[0]) ? `${p.data.group} ` : ""}
                      {p.data.name}
                      {p.data.isNew && <span className="ml-2 align-middle"><Pill tone="sky">New</Pill></span>}
                    </p>
                    <p className="truncate text-xs text-[#7d8fa0]">
                      {p.data.purpose ? `${p.data.purpose} · ` : ""}/product/{p.id}
                    </p>
                    <p className="mt-1 flex flex-wrap gap-1 md:hidden">
                      {!p.published && <Pill tone="muted">Hidden</Pill>}
                      <Pill>{c?.name ?? p.category}</Pill>
                    </p>
                  </button>
                  <span className="hidden truncate text-[13px] md:block">
                    {c?.name ?? p.category}
                    {!!p.data.also?.length && <span className="text-[#7d8fa0]"> +{p.data.also.length}</span>}
                  </span>
                  <span className="hidden truncate text-[13px] md:block">{p.data.origin || <span className="text-[#b9c7d4]">—</span>}</span>
                  <span className="hidden md:block">
                    {p.published ? <Pill tone="ok">Published</Pill> : <Pill tone="muted">Hidden</Pill>}
                    {!supplierCount.get(p.key) && <span className="mt-1 block text-[11px] text-[#9fb1c2]">no supplier set</span>}
                    <span className="mt-1 block text-[11px] text-[#6A89A7]" title={scores.get(p.key)!.missing.join(", ") || "Complete"}>
                      {scores.get(p.key)!.score}% complete
                    </span>
                  </span>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="rounded p-2 text-[#6A89A7] hover:bg-[#eaf3fd]" aria-label="More actions">
                        <MoreHorizontal className="h-4 w-4" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => void go(`/admin/products/${encodeURIComponent(p.key)}`)}>
                        <Pencil className="h-4 w-4" /> Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <a href={`/product/${p.id}`} target="_blank" rel="noreferrer">
                          <Eye className="h-4 w-4" /> View on website
                        </a>
                      </DropdownMenuItem>
                      {canEdit && (
                        <>
                          <DropdownMenuItem onClick={() => void toggle(p)}>
                            {p.published ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />} {p.published ? "Hide from website" : "Publish"}
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => void duplicate(p)}>
                            <Copy className="h-4 w-4" /> Duplicate
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem onClick={() => void remove(p)} className="text-[#b4232a] focus:text-[#b4232a]">
                            <Trash2 className="h-4 w-4" /> Delete
                          </DropdownMenuItem>
                        </>
                      )}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </li>
              );
            })}
          </ul>
          <p className="border-t border-[#eef3f8] px-4 py-2.5 text-xs text-[#7d8fa0]">
            Showing {list.length} of {state.products.length}. Last change {timeAgo(Math.max(0, ...state.products.map((p) => p.updatedAt)))}.
          </p>
        </div>
      )}
    </>
  );
}

const HeadCell = ({ children }: { children: string }) => <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#6A89A7]">{children}</span>;
