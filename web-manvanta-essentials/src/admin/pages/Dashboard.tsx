import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo } from "react";
import { ArrowUpRight, Clock, MailWarning, MousePointerClick } from "lucide-react";
import { toast } from "sonner";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { completeness } from "@/data/productFields";
import { api, errorText } from "../api";
import { useAdmin, useGuardedNavigate } from "../context";
import { STATUSES, STATUS_LABEL, type Enquiry, type Status } from "../types";
import { Empty, Loading, PageHeader, Panel, StatusBadge, timeAgo } from "../ui";
import MonitorPanel from "./MonitorPanel";

interface ClarityRow {
  label: string;
  traffic: number;
  dead: number;
  rage: number;
}
type ClarityResult = { ok: true; fetchedAt: string; pages: ClarityRow[]; countries: ClarityRow[] } | { ok: false; error: string };

interface DashboardData {
  products: number;
  published: number;
  categories: number;
  enquiries: number;
  week: number;
  month: number;
  byStatus: Partial<Record<Status, number>>;
  byType?: Record<string, number>;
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
  // New enquiries nobody has answered for more than a day.
  const waiting = useQuery({
    queryKey: ["admin", "enquiries", "status=new", 0],
    queryFn: () => api<{ rows: Enquiry[]; total: number }>("GET", "/admin/enquiries?status=new&offset=0"),
    refetchInterval: 60_000,
  });
  const overdue = (waiting.data?.rows ?? []).filter((e) => Date.now() - e.created_at > 86_400_000);
  // Microsoft Clarity insights, cached on the server for six hours (Clarity allows 10 calls a day).
  const clarity = useQuery({
    queryKey: ["admin", "clarity"],
    queryFn: () => api<ClarityResult>("GET", "/admin/clarity"),
    refetchInterval: 600_000,
    retry: false,
  });
  const cl = clarity.data?.ok
    ? {
        sessions: clarity.data.pages.reduce((n, r) => n + r.traffic, 0),
        dead: clarity.data.pages.reduce((n, r) => n + r.dead, 0),
        rage: clarity.data.pages.reduce((n, r) => n + r.rage, 0),
        pages: [...clarity.data.pages].sort((a, b) => b.rage + b.dead - (a.rage + a.dead)).slice(0, 5),
        fetchedAt: clarity.data.fetchedAt,
      }
    : undefined;
  const health = useMemo(() => {
    const scored = state.products.map((p) => ({ p, ...completeness(p.data, p.data.detail) }));
    const live = scored.filter((s) => s.p.published);
    const avg = scored.length ? Math.round(scored.reduce((n, s) => n + s.score, 0) / scored.length) : 0;
    return {
      avg,
      complete: scored.filter((s) => s.score >= 100).length,
      weak: live.filter((s) => s.score < 50).length,
      hidden: scored.length - live.length,
      worst: [...live].sort((a, b) => a.score - b.score).slice(0, 5),
    };
  }, [state.products]);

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

          {overdue.length > 0 && (
            <Panel
              title="Waiting for a reply"
              description="Still marked New more than a day after they arrived. A quick reply usually wins the order."
              actions={
                <button onClick={() => void go("/admin/enquiries?status=new")} className="text-[13px] font-semibold text-[#384959] underline-offset-4 hover:underline">
                  All new
                </button>
              }
            >
              <ul className="-my-2 divide-y divide-[#eef3f8]">
                {overdue.slice(0, 6).map((e) => (
                  <li key={e.id}>
                    <button onClick={() => void go(`/admin/enquiries/${e.id}`)} className="flex w-full items-center gap-3 py-2.5 text-left">
                      <Clock className="h-4 w-4 shrink-0 text-[#b07a00]" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold">{e.company || e.name || e.email || e.phone}</span>
                        <span className="block truncate text-[12.5px] text-[#6A89A7]">
                          {e.lines.length ? e.lines.map((l) => l.label).join(", ") : e.type}
                        </span>
                      </span>
                      <span className="shrink-0 font-mono text-[12px] text-[#b07a00]">{timeAgo(e.created_at)}</span>
                    </button>
                  </li>
                ))}
              </ul>
              {overdue.length > 6 && <p className="mt-3 text-xs text-[#7d8fa0]">And {overdue.length - 6} more.</p>}
            </Panel>
          )}

          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-[#dbe6f1] bg-[#dbe6f1] lg:grid-cols-4">
            <Stat label="New enquiries" value={d.byStatus.new ?? 0} accent onClick={() => void go("/admin/enquiries?status=new")} />
            <Stat label="This week" value={d.week} sub={`${d.month} this month`} />
            <Stat label="Products" value={d.products} sub={`${d.published} published · ${d.products - d.published} hidden`} onClick={() => void go("/admin/products")} />
            <Stat label="Categories" value={d.categories} sub={`${d.enquiries} enquiries in total`} onClick={() => void go("/admin/categories")} />
          </div>

          {Date.now() < Date.parse("2026-12-16T00:00:00+05:30") && <MonitorPanel canEdit={canEdit} />}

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
                  {state.site.settings.clarity?.trim() && (
                    <ExtLink href="https://clarity.microsoft.com/" label="Microsoft Clarity" sub="Heatmaps and visitor recordings" />
                  )}
                  <ExtLink href="https://lookerstudio.google.com/" label="Looker Studio" sub="Free dashboards over Analytics and Search Console" />
                </div>
              </Panel>

              <Panel
                title="Microsoft Clarity"
                description="Visitor behaviour over the last 3 days. Updated at most every 6 hours."
                actions={
                  <a href="https://clarity.microsoft.com/" target="_blank" rel="noreferrer" className="text-[13px] font-semibold text-[#384959] underline-offset-4 hover:underline">
                    Open Clarity
                  </a>
                }
              >
                {clarity.isLoading ? (
                  <Loading />
                ) : clarity.data && !clarity.data.ok ? (
                  <p className="text-sm text-[#6A89A7]">Clarity data is not available right now ({clarity.data.error}). It usually appears within a day of the tracking starting.</p>
                ) : cl && cl.sessions > 0 ? (
                  <>
                    <div className="grid grid-cols-3 gap-px overflow-hidden rounded-md border border-[#dbe6f1] bg-[#dbe6f1]">
                      <Stat label="Sessions" value={cl.sessions} />
                      <Stat label="Dead clicks" value={cl.dead} sub="Clicked nothing" />
                      <Stat label="Rage clicks" value={cl.rage} sub="Rapid repeated clicks" />
                    </div>
                    {cl.pages.length > 0 && (
                      <ul className="mt-4 -my-1 divide-y divide-[#eef3f8]">
                        {cl.pages.map((p) => (
                          <li key={p.label} className="flex items-center gap-3 py-2 text-sm">
                            <MousePointerClick className="h-4 w-4 shrink-0 text-[#6A89A7]" />
                            <span className="min-w-0 flex-1 truncate font-medium">{p.label}</span>
                            <span className="shrink-0 text-[12.5px] text-[#6A89A7]">
                              {p.traffic} visits{p.dead + p.rage > 0 ? ` · ${p.dead + p.rage} problem clicks` : ""}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <p className="text-sm text-[#6A89A7]">No Clarity data in the last 3 days yet. Once the tracking tag has been live for a while, visitor behaviour appears here.</p>
                )}
              </Panel>
            </div>
          </div>

          <Panel title="Enquiries by type" description="Last 90 days. Quote lists and document requests are counted separately from single quotations.">
            {d.byType && Object.keys(d.byType).length ? (
              <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-[#dbe6f1] bg-[#dbe6f1] sm:grid-cols-3 lg:grid-cols-6">
                {Object.entries(d.byType)
                  .sort((a, b) => b[1] - a[1])
                  .map(([t, n]) => (
                    <li key={t}>
                      <button onClick={() => void go(`/admin/enquiries?type=${encodeURIComponent(t)}`)} className="block w-full bg-white px-4 py-3 text-left hover:bg-[#f7fafd]">
                        <span className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#6A89A7]">{t}</span>
                        <span className="mt-1 block font-mono text-[22px] font-semibold tabular-nums text-[#384959]">{n}</span>
                      </button>
                    </li>
                  ))}
              </ul>
            ) : (
              <p className="text-sm text-[#7d8fa0]">No enquiries in the last 90 days.</p>
            )}
          </Panel>

          <div className="grid gap-6 lg:grid-cols-2">
            <Panel title="Enquiries by page" description="Last 90 days. The page each enquiry was sent from.">
              <Ranked rows={d.byPage.map((r) => ({ label: r.page, n: r.n }))} empty="No enquiries in the last 90 days." />
            </Panel>
            <Panel title="Most requested products" description="Last 90 days.">
              <Ranked rows={d.byProduct.map((r) => ({ label: r.label, n: r.n }))} empty="No products requested yet." />
            </Panel>
          </div>

          <Panel
            title="Catalogue health"
            description="How complete each product page is: description, specifications, origin, pack size and the other details buyers and Google look for."
            actions={
              <button onClick={() => void go("/admin/products")} className="text-[13px] font-semibold text-[#384959] underline-offset-4 hover:underline">
                All products
              </button>
            }
          >
            <div className="grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
              <div className="grid grid-cols-2 gap-3 self-start">
                <MiniStat label="Average" value={`${health.avg}%`} />
                <MiniStat label="Fully complete" value={String(health.complete)} />
                <MiniStat label="Live but under 50%" value={String(health.weak)} warn={health.weak > 0} />
                <MiniStat label="Hidden" value={String(health.hidden)} />
              </div>
              <div className="min-w-0">
                <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#6A89A7]">Improve these first</p>
                {health.worst.length === 0 ? (
                  <p className="text-sm text-[#7d8fa0]">No published products yet.</p>
                ) : (
                  <ul className="divide-y divide-[#eef3f8]">
                    {health.worst.map(({ p, score, missing }) => (
                      <li key={p.key}>
                        <button onClick={() => void go(`/admin/products/${encodeURIComponent(p.key)}`)} className="flex w-full items-center gap-3 py-2 text-left hover:bg-[#f7fafd]">
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-semibold">{p.data.name}</span>
                            <span className="block truncate text-[12.5px] text-[#7d8fa0]">Missing: {missing.join(", ") || "nothing"}</span>
                          </span>
                          <span className="w-11 shrink-0 text-right font-mono text-[13px] tabular-nums">{score}%</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </Panel>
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

function MiniStat({ label, value, warn }: { label: string; value: string; warn?: boolean }) {
  return (
    <div className={`rounded-md border px-3.5 py-3 ${warn ? "border-[#f2dca2] bg-[#fff8e6]" : "border-[#e3ecf5] bg-[#f7fafd]"}`}>
      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6A89A7]">{label}</p>
      <p className="mt-1 font-display text-2xl font-extrabold tabular-nums">{value}</p>
    </div>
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
