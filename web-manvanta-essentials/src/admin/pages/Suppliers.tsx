import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Lock, Pencil, Plus, Trash2, TriangleAlert } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { api, errorText } from "../api";
import { confirmAction, useAdmin } from "../context";
import type { Supplier } from "../types";
import { Empty, Field, PageHeader, SearchInput, fmtDay } from "../ui";

export default function Suppliers() {
  const { state, canEdit, refresh } = useAdmin();
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState<Supplier | "new" | null>(null);

  const linked = useMemo(() => {
    const m = new Map<number, { key: string; name: string }[]>();
    for (const p of state.products) for (const id of p.supplierIds) m.set(id, [...(m.get(id) ?? []), { key: p.key, name: p.data.name }]);
    return m;
  }, [state.products]);
  const unassigned = state.products.filter((p) => p.supplierIds.length === 0).length;

  const list = state.suppliers.filter((s) => !q || `${s.name} ${s.notes}`.toLowerCase().includes(q.toLowerCase()));

  const remove = async (s: Supplier) => {
    const n = linked.get(s.id)?.length ?? 0;
    const ok = await confirmAction({
      title: `Delete ${s.name}?`,
      description: n ? `It is assigned to ${n} product${n === 1 ? "" : "s"}. Those products will have no supplier recorded.` : "This can't be undone.",
      confirmLabel: "Delete supplier",
      danger: true,
    });
    if (!ok) return;
    try {
      await api("DELETE", `/admin/suppliers/${s.id}`);
      await refresh();
      toast.success("Supplier deleted");
    } catch (e) {
      toast.error(errorText(e));
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Catalogue · private"
        title="Suppliers"
        description="Who you buy each grade from. Kept on the private server only: never shown on the website, in its data or in page source."
        actions={
          canEdit && (
            <Button onClick={() => setEditing("new")}>
              <Plus className="h-4 w-4" /> Add supplier
            </Button>
          )
        }
      />

      <div className="mb-4 flex flex-col gap-3 rounded-md border border-[#BDDDFC] bg-[#f1f7fe] px-4 py-3 text-sm text-[#384959] sm:flex-row sm:items-center">
        <Lock className="h-4 w-4 shrink-0 text-[#6A89A7]" />
        <p className="flex-1">
          Assign suppliers on each product's edit page. They appear in your enquiry emails and enquiry details, so you know who to call.
          {unassigned > 0 && <span className="text-[#6A89A7]"> {unassigned} products have no supplier yet.</span>}
        </p>
      </div>

      <div className="mb-3 max-w-sm">
        <SearchInput value={q} onChange={setQ} placeholder="Search suppliers" />
      </div>

      {list.length === 0 ? (
        <Empty title={q ? "No supplier matches" : "No suppliers yet"}>{!q && "Add the companies you source from, then assign them to products."}</Empty>
      ) : (
        <div className="overflow-hidden rounded-md border border-[#dbe6f1] bg-white">
          <table className="w-full text-sm">
            <thead className="hidden bg-[#f7fafd] text-left sm:table-header-group">
              <tr className="border-b border-[#e8eff6]">
                <th className="px-4 py-2.5 font-mono text-[11px] font-normal uppercase tracking-[0.12em] text-[#6A89A7]">Supplier</th>
                <th className="px-4 py-2.5 font-mono text-[11px] font-normal uppercase tracking-[0.12em] text-[#6A89A7]">Products</th>
                <th className="w-24" />
              </tr>
            </thead>
            <tbody>
              {list.map((s) => {
                const prods = linked.get(s.id) ?? [];
                return (
                  <tr key={s.id} className="flex flex-col border-b border-[#eef3f8] last:border-0 sm:table-row">
                    <td className="px-4 pt-3 align-top sm:py-3">
                      <p className="font-semibold">{s.name}</p>
                      {s.notes && <p className="mt-0.5 line-clamp-2 whitespace-pre-line text-xs text-[#6A89A7]">{s.notes}</p>}
                      <p className="mt-0.5 font-mono text-[10.5px] uppercase tracking-wider text-[#9fb1c2]">Added {fmtDay(s.created_at)}</p>
                    </td>
                    <td className="px-4 py-2 align-top sm:py-3">
                      {prods.length === 0 ? (
                        <span className="text-xs text-[#9fb1c2]">Not assigned</span>
                      ) : (
                        <div className="flex flex-wrap gap-1">
                          {prods.slice(0, 6).map((p) => (
                            <Link key={p.key} to={`/admin/products/${encodeURIComponent(p.key)}`} className="rounded-[3px] bg-[#eaf3fd] px-1.5 py-0.5 text-[11.5px] text-[#384959] hover:bg-[#BDDDFC]">
                              {p.name}
                            </Link>
                          ))}
                          {prods.length > 6 && <span className="px-1 py-0.5 text-[11.5px] text-[#6A89A7]">+{prods.length - 6} more</span>}
                        </div>
                      )}
                    </td>
                    <td className="px-2 pb-2 text-right align-top sm:py-2">
                      {canEdit && (
                        <div className="flex justify-end">
                          <button onClick={() => setEditing(s)} className="rounded p-2 text-[#6A89A7] hover:bg-[#eaf3fd] hover:text-[#384959]" aria-label="Edit" title="Edit">
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button onClick={() => void remove(s)} className="rounded p-2 text-[#6A89A7] hover:bg-[#fbeeee] hover:text-[#b4232a]" aria-label="Delete" title="Delete">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {editing && <SupplierDialog supplier={editing === "new" ? null : editing} onClose={() => setEditing(null)} />}
    </>
  );
}

function SupplierDialog({ supplier, onClose }: { supplier: Supplier | null; onClose: () => void }) {
  const { refresh } = useAdmin();
  const [name, setName] = useState(supplier?.name ?? "");
  const [notes, setNotes] = useState(supplier?.notes ?? "");
  const [busy, setBusy] = useState(false);
  const [warning, setWarning] = useState("");

  const save = async () => {
    if (name.trim().length < 2) return toast.error("Add the supplier's name.");
    setBusy(true);
    try {
      const r = await api<{ id: number; warning: string }>(supplier ? "PUT" : "POST", supplier ? `/admin/suppliers/${supplier.id}` : "/admin/suppliers", {
        name: name.trim(),
        notes: notes.trim(),
      });
      await refresh();
      toast.success(supplier ? "Supplier saved" : "Supplier added");
      if (r.warning) setWarning(r.warning);
      else onClose();
    } catch (e) {
      toast.error(errorText(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md rounded-md">
        <DialogHeader>
          <DialogTitle className="font-display font-extrabold text-[#384959]">{supplier ? "Edit supplier" : "Add supplier"}</DialogTitle>
          <DialogDescription>Private. Only admins see this.</DialogDescription>
        </DialogHeader>
        {warning ? (
          <div className="flex gap-3 rounded-md border border-[#f0d58a] bg-[#fff8e3] p-3 text-sm text-[#6b4a00]">
            <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
            <p>{warning}</p>
          </div>
        ) : (
          <div className="space-y-4">
            <Field label="Name">
              <Input value={name} onChange={(e) => setName(e.target.value)} autoFocus maxLength={120} />
            </Field>
            <Field label="Notes" hint="Contact person, phone, lead times, minimum order. Private.">
              <Textarea rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={2000} />
            </Field>
          </div>
        )}
        <DialogFooter>
          {warning ? (
            <Button onClick={onClose}>Understood</Button>
          ) : (
            <>
              <Button variant="ghost" onClick={onClose} disabled={busy}>
                Cancel
              </Button>
              <Button onClick={() => void save()} disabled={busy}>
                {busy ? "Saving…" : supplier ? "Save" : "Add supplier"}
              </Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
