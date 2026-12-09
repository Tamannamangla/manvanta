import { useState } from "react";
import { useInfiniteQuery, useQuery, useQueryClient } from "@tanstack/react-query";
import { DatabaseBackup, Lock, LogOut } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { signOut } from "../auth";
import { api, download, errorText } from "../api";
import { confirmAction, useAdmin } from "../context";
import type { Activity, AdminUser } from "../types";
import { Empty, Label, Loading, PageHeader, Panel, fmtDate, timeAgo } from "../ui";

export default function Admins() {
  const { me } = useAdmin();
  const qc = useQueryClient();
  const admins = useQuery({ queryKey: ["admin", "admins"], queryFn: () => api<AdminUser[]>("GET", "/admin/admins") });
  const [backingUp, setBackingUp] = useState(false);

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
        description="Access is permanently locked to the 4 approved Google owner accounts. Passwords and two-step verification are handled by Google."
      />
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="space-y-5">
          <Panel title="Authorised owners (locked)">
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
                    <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#dbe6f1] bg-[#f6f9fc] px-2.5 py-1 text-xs font-medium text-[#5a6b7b] sm:self-center">
                      <Lock className="h-3 w-3 text-[#6A89A7]" />
                      Owner · Locked
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-4 text-xs text-[#7d8fa0]">
              Admin permissions are fixed in server code and cannot be added, edited, or removed from this panel.
            </p>
          </Panel>

          <div className="grid gap-5 sm:grid-cols-2">
            <Panel title="Backup">
              <p className="mb-3 text-sm text-[#5a6b7b]">A daily snapshot is kept automatically (last 30). Download everything as one file at any time.</p>
              <Button variant="outline" onClick={() => void backup()} disabled={backingUp}>
                <DatabaseBackup className="h-4 w-4" /> {backingUp ? "Preparing…" : "Download full backup"}
              </Button>
            </Panel>
            <Panel title="This device">
              <p className="mb-3 text-sm text-[#5a6b7b]">Signed in as {me.email}.</p>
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
