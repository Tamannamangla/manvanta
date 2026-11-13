import { useState } from "react";
import { useInfiniteQuery, useQuery, useQueryClient } from "@tanstack/react-query";
import { DatabaseBackup, LogOut, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { signOut } from "../auth";
import { api, download, errorText } from "../api";
import { confirmAction, useAdmin } from "../context";
import type { Activity, AdminUser, Role } from "../types";
import { Empty, Label, Loading, PageHeader, Panel, fmtDate, timeAgo } from "../ui";

const ROLES: { value: Role; label: string; text: string }[] = [
  { value: "owner", label: "Owner", text: "Everything, including admins and settings" },
  { value: "editor", label: "Editor", text: "Products, categories, SEO, media and enquiries" },
  { value: "viewer", label: "Viewer", text: "Can look, can't change anything" },
];

export default function Admins() {
  const { me } = useAdmin();
  const qc = useQueryClient();
  const admins = useQuery({ queryKey: ["admin", "admins"], queryFn: () => api<AdminUser[]>("GET", "/admin/admins") });
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("editor");
  const [busy, setBusy] = useState(false);
  const [backingUp, setBackingUp] = useState(false);

  const reload = () => qc.invalidateQueries({ queryKey: ["admin", "admins"] }).then(() => qc.invalidateQueries({ queryKey: ["admin", "activity"] }));

  const add = async () => {
    const e = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) return toast.error("Enter the Google account email they'll sign in with.");
    setBusy(true);
    try {
      await api("POST", "/admin/admins", { email: e, role });
      await reload();
      setEmail("");
      toast.success(`${e} can now sign in at /admin`);
    } catch (err) {
      toast.error(errorText(err));
    } finally {
      setBusy(false);
    }
  };

  const changeRole = async (a: AdminUser, r: Role) => {
    if (r === a.role) return;
    if (a.email === me.email && a.role === "owner") {
      const ok = await confirmAction({ title: "Change your own role?", description: "You'll lose access to Settings and Admins straight away.", confirmLabel: "Change my role" });
      if (!ok) return;
    }
    try {
      await api("PUT", `/admin/admins/${encodeURIComponent(a.email)}`, { role: r });
      await reload();
      if (a.email === me.email) await qc.invalidateQueries({ queryKey: ["admin"] });
      toast.success("Role updated");
    } catch (err) {
      toast.error(errorText(err));
    }
  };

  const remove = async (a: AdminUser) => {
    const ok = await confirmAction({
      title: `Remove ${a.email}?`,
      description: "They lose access immediately, on every device, the next time the panel talks to the server.",
      confirmLabel: "Remove access",
      danger: true,
    });
    if (!ok) return;
    try {
      await api("DELETE", `/admin/admins/${encodeURIComponent(a.email)}`);
      await reload();
      toast.success("Access removed");
    } catch (err) {
      toast.error(errorText(err));
    }
  };

  const backup = async () => {
    setBackingUp(true);
    try {
      await download("/admin/backup", `manvanta-cms-backup-${new Date().toISOString().slice(0, 10)}.json`);
      toast.success("Backup downloaded");
      void qc.invalidateQueries({ queryKey: ["admin", "activity"] });
    } catch (err) {
      toast.error(errorText(err));
    } finally {
      setBackingUp(false);
    }
  };

  const doSignOut = async () => {
    if (!(await confirmAction({ title: "Sign out on this device?", confirmLabel: "Sign out" }))) return;
    await signOut();
    window.location.assign("/admin");
  };

  return (
    <>
      <PageHeader
        eyebrow="Account"
        title="Admins and activity"
        description="Who can sign in to this panel with Google, and what's been changed. Passwords and two-step verification are handled by Google."
      />
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="space-y-5">
          <Panel title="People with access">
            {admins.isLoading ? (
              <Loading />
            ) : admins.isError ? (
              <p className="text-sm text-[#b4232a]">{errorText(admins.error)}</p>
            ) : (
              <ul className="-my-2 divide-y divide-[#eef3f8]">
                {(admins.data ?? []).map((a) => (
                  <li key={a.email} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center">
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#BDDDFC] font-display text-sm font-extrabold uppercase text-[#384959]">
                        {(a.name || a.email).charAt(0)}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-medium">
                          {a.name || a.email}
                          {a.email === me.email && <span className="ml-1.5 text-xs font-normal text-[#6A89A7]">(you)</span>}
                        </p>
                        <p className="truncate text-xs text-[#7d8fa0]">
                          {a.name ? `${a.email} · ` : ""}
                          {a.last_seen ? `active ${timeAgo(a.last_seen)}` : "hasn't signed in yet"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 pl-12 sm:pl-0">
                      <Select value={a.role} onValueChange={(v) => void changeRole(a, v as Role)}>
                        <SelectTrigger className="h-8 w-28 bg-white text-[13px]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {ROLES.map((r) => (
                            <SelectItem key={r.value} value={r.value}>
                              {r.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <button
                        onClick={() => void remove(a)}
                        disabled={a.email === me.email}
                        className="rounded p-2 text-[#6A89A7] hover:bg-[#fbeeee] hover:text-[#b4232a] disabled:opacity-30 disabled:hover:bg-transparent"
                        aria-label="Remove access"
                        title={a.email === me.email ? "You can't remove yourself" : "Remove access"}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Panel>

          <Panel title="Add someone">
            <div className="grid gap-2 sm:grid-cols-[1fr_150px_auto]">
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@gmail.com" onKeyDown={(e) => e.key === "Enter" && void add()} />
              <Select value={role} onValueChange={(v) => setRole(v as Role)}>
                <SelectTrigger className="bg-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ROLES.map((r) => (
                    <SelectItem key={r.value} value={r.value}>
                      {r.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button onClick={() => void add()} disabled={busy}>
                <Plus className="h-4 w-4" /> Add
              </Button>
            </div>
            <ul className="mt-3 space-y-1 text-xs text-[#7d8fa0]">
              {ROLES.map((r) => (
                <li key={r.value}>
                  <span className="font-semibold text-[#384959]">{r.label}:</span> {r.text}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-[#7d8fa0]">They sign in at manvanta-essentials.rork.app/admin with that Google account. No invitation email is sent, so let them know.</p>
          </Panel>

          <div className="grid gap-5 sm:grid-cols-2">
            <Panel title="Backup">
              <p className="mb-3 text-sm text-[#5a6b7b]">A daily snapshot is kept automatically (last 30). Download everything as one file at any time.</p>
              <Button variant="outline" onClick={() => void backup()} disabled={backingUp}>
                <DatabaseBackup className="h-4 w-4" /> {backingUp ? "Preparing…" : "Download full backup"}
              </Button>
            </Panel>
            <Panel title="This device">
              <p className="mb-3 text-sm text-[#5a6b7b]">Signed in as {me.email}. To cut off another device, remove that person's access above.</p>
              <Button variant="outline" onClick={() => void doSignOut()}>
                <LogOut className="h-4 w-4" /> Sign out
              </Button>
            </Panel>
          </div>
        </div>

        <ActivityLog />
      </div>
    </>
  );
}

function ActivityLog() {
  const q = useInfiniteQuery({
    queryKey: ["admin", "activity"],
    queryFn: ({ pageParam }) => api<Activity[]>("GET", `/admin/activity${pageParam ? `?before=${pageParam}` : ""}`),
    initialPageParam: 0,
    getNextPageParam: (last) => (last.length === 100 ? last[last.length - 1].id : undefined),
  });
  const rows = q.data?.pages.flat() ?? [];
  return (
    <Panel title="Activity" description="Who changed what, newest first." className="self-start">
      {q.isLoading ? (
        <Loading />
      ) : rows.length === 0 ? (
        <Empty title="Nothing yet" />
      ) : (
        <>
          <ol className="-my-1 max-h-[70vh] divide-y divide-[#eef3f8] overflow-y-auto pr-1">
            {rows.map((a) => (
              <li key={a.id} className="py-2">
                <p className="text-[13px] text-[#384959]">
                  <span className="font-semibold">{a.email.split("@")[0]}</span> {a.action}
                  {a.target && <span className="break-all font-mono text-[12px] text-[#5a6b7b]"> {a.target}</span>}
                  {a.detail && <span className="text-[#7d8fa0]"> {a.detail}</span>}
                </p>
                <Label className="text-[10px]">{fmtDate(a.at)}</Label>
              </li>
            ))}
          </ol>
          {q.hasNextPage && (
            <Button variant="outline" size="sm" className="mt-3 w-full" disabled={q.isFetchingNextPage} onClick={() => void q.fetchNextPage()}>
              {q.isFetchingNextPage ? "Loading…" : "Load older"}
            </Button>
          )}
        </>
      )}
    </Panel>
  );
}
