import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowUpRight, MailWarning } from "lucide-react";
import { toast } from "sonner";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { api, errorText } from "../api";
import { useAdmin, useGuardedNavigate } from "../context";
import { STATUSES, STATUS_LABEL, type Enquiry, type Status } from "../types";
import { Empty, Loading, PageHeader, Panel, StatusBadge, timeAgo } from "../ui";

interface DashboardData {
  products: number;
  published: number;
  categories: number;
  enquiries: number;
  week: number;
  month: number;
  byStatus: Partial<Record<Status, number>>;
  latest: Enquiry[];
  byPage: { page: string; n: number }[];
  byProduct: { id: string; label: string; n: number }[];
  emailFailed: number;
}

export default function Dashboard() {
  const { me, canEdit, state } = useAdmin();
  const go = useGuardedNavigate();
  const qc = useQueryClient();
  const q = useQuery({ queryKey: ["admin", "dashboard"], queryFn: () => api<DashboardData>("GET", "/admin/dashboard"), refetchInterval: 60_000 });
  const ga = state.site.settings.ga4;

  const setStatus = async (id: number, status: Status) => {
    try {
      await api("PATCH", `/admin/enquiries/${id}`, { status });
      await qc.invalidateQueries({ queryKey: ["admin"] });
      toast.success(`Enquiry #${id} marked ${STATUS_LABEL[status].toLowerCase()}`);
    } catch (e) {
      toast.error(errorText(e));
    }
  };

  const hello = new Date().getHours() < 12 ? "Good morning" : new Date().getHours() < 17 ? "Good afternoon" : "Good evening";
  const d = q.data;

  return (
    <>
      <PageHeader eyebrow="Dashboard" title={`${hello}${me.email === "manthanmangla@gmail.com" ? ", Manthan" : ""}`} description="Enquiries that need you, and how the catalogue is doing." />
      {!d ? (
        <Loading />
      ) : (
        <div className="space-y-6">
          {d.emailFailed > 0 && (
            <button
              onClick={() => void go("/admin/enquiries")}
              className="flex w-full items-center gap-3 rounded-md border border-[#f2dca2] bg-[#fff8e6] px-4 py-3 text-left text-sm text-[#6b4a00]"
            >
              <MailWarning className="h-4 w-4 shrink-0" />
              {d.emailFailed} recent {d.emailFailed === 1 ? "enquiry was" : "enquiries were"} saved but the email notification failed. Open Enquiries to
              follow up.
            </button>
          )}

          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-[#dbe6f1] bg-[#dbe6f1] lg:grid-cols-4">
            <Stat label="New enquiries" value={d.byStatus.new ?? 0} accent onClick={() => void go("/admin/enquiries?status=new")} />
            <Stat label="This week" value={d.week} sub={`${d.month} this month`} />
            <Stat label="Products" value={d.products} sub={`${d.published} published · ${d.products - d.published} hidden`} onClick={() => void go("/admin/products")} />
            <Stat label="Categories" value={d.categories} sub={`${d.enquiries} enquiries in total`} onClick={() => void go("/admin/categories")} />
          </div>

          <div className="grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
            <Panel
              title="Latest enquiries"
              actions={
                <button onClick={() => void go("/admin/enquiries")} className="text-[13px] font-semibold text-[#384959] underline-offset-4 hover:underline">
                  View all
                </button>
              }
              className="min-w-0"
            >
              {d.latest.length === 0 ? (
                <Empty title="No enquiries yet">New enquiries from the website appear here the moment they arrive.</Empty>
              ) : (
                <ul className="-my-2 divide-y divide-[#eef3f8]">
                  {d.latest.map((e) => (
                    <li key={e.id} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center">
                      <button onClick={() => void go(`/admin/enquiries/${e.id}`)} className="min-w-0 flex-1 text-left">
                        <p className="flex items-center gap-2">
                          <span className="truncate font-semibold">{e.company || e.name || e.email}</span>
                          {e.status === "new" && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#88BDF2]" />}
                        </p>
                        <p className="truncate text-[13px] text-[#6A89A7]">
                          {e.type} · {e.lines.length ? e.lines.map((l) => l.label).join(", ") : "No products listed"} · {timeAgo(e.created_at)}
                        </p>
                      </button>
                      <Select value={e.status} onValueChange={(v) => void setStatus(e.id, v as Status)} disabled={!canEdit}>
                        <SelectTrigger className="h-8 w-full text-[13px] sm:w-[140px]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {STATUSES.map((s) => (
                            <SelectItem key={s} value={s}>
                              {STATUS_LABEL[s]}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </li>
                  ))}
                </ul>
              )}
            </Panel>

            <div className="space-y-6">
              <Panel title="Pipeline">
                <div className="space-y-2.5">
                  {STATUSES.map((s) => {
                    const n = d.byStatus[s] ?? 0;
                    const pct = d.enquiries ? (n / d.enquiries) * 100 : 0;
                    return (
                      <button key={s} onClick={() => void go(`/admin/enquiries?status=${s}`)} className="flex w-full items-center gap-3 text-left">
                        <span className="w-24 shrink-0">
                          <StatusBadge status={s} />
                        </span>
                        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#eef3f8]">
                          <span className="block h-full rounded-full bg-[#6A89A7]" style={{ width: `${pct}%` }} />
                        </span>
                        <span className="w-8 text-right font-mono text-[13px] tabular-nums">{n}</span>
                      </button>
                    );
                  })}
                </div>
              </Panel>

              <Panel title="Website traffic" description="Opens in Google's own tools.">
                <div className="grid gap-2">
                  <ExtLink href="https://analytics.google.com/analytics/web/" label="Google Analytics 4" sub={ga ? `Measurement ID ${ga}` : "No ID set yet (Settings)"} />
                  <ExtLink href="https://search.google.com/search-console?resource_id=sc-domain%3Amanvantaessentials.com" label="Search Console" sub="Searches, clicks and indexing" />
                </div>
              </Panel>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <Panel title="Enquiries by page" description="Last 90 days. The page each enquiry was sent from.">
              <Ranked rows={d.byPage.map((r) => ({ label: r.page, n: r.n }))} empty="No enquiries in the last 90 days." />
            </Panel>
            <Panel title="Most requested products" description="Last 90 days.">
              <Ranked rows={d.byProduct.map((r) => ({ label: r.label, n: r.n }))} empty="No products requested yet." />
            </Panel>
          </div>
        </div>
      )}
    </>
  );
}

function Stat({ label, value, sub, accent, onClick }: { label: string; value: number; sub?: string; accent?: boolean; onClick?: () => void }) {
  return (
    <button onClick={onClick} disabled={!onClick} className={`p-4 text-left transition-colors sm:p-5 ${accent ? "bg-[#384959] text-white" : "bg-white hover:bg-[#f7fafd]"} disabled:cursor-default`}>
      <p className={`font-mono text-[10.5px] uppercase tracking-[0.14em] ${accent ? "text-[#88BDF2]" : "text-[#6A89A7]"}`}>{label}</p>
      <p className="mt-2 font-display text-[34px] font-extrabold leading-none tabular-nums">{value}</p>
      {sub && <p className={`mt-2 text-xs ${accent ? "text-[#BDDDFC]" : "text-[#7d8fa0]"}`}>{sub}</p>}
    </button>
  );
}

function Ranked({ rows, empty }: { rows: { label: string; n: number }[]; empty: string }) {
  if (!rows.length) return <p className="text-sm text-[#7d8fa0]">{empty}</p>;
  const max = Math.max(...rows.map((r) => r.n));
  return (
    <ul className="space-y-2.5">
      {rows.map((r) => (
        <li key={r.label} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1">
          <span className="truncate text-[13.5px]">{r.label}</span>
          <span className="font-mono text-[13px] tabular-nums">{r.n}</span>
          <span className="col-span-2 h-1 overflow-hidden rounded-full bg-[#eef3f8]">
            <span className="block h-full rounded-full bg-[#88BDF2]" style={{ width: `${(r.n / max) * 100}%` }} />
          </span>
        </li>
      ))}
    </ul>
  );
}

function ExtLink({ href, label, sub }: { href: string; label: string; sub: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="group flex items-center justify-between rounded-md border border-[#e3ecf5] px-3.5 py-3 hover:border-[#88BDF2]">
      <span>
        <span className="block text-sm font-semibold">{label}</span>
        <span className="block text-xs text-[#7d8fa0]">{sub}</span>
      </span>
      <ArrowUpRight className="h-4 w-4 text-[#6A89A7] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}
