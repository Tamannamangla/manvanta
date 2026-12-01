import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { ArrowUpRight, Check, Pencil, RefreshCw, X } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { api, errorText } from "../api";
import { Loading, Panel, Pill } from "../ui";

/** 7-day check of the deferred Microsoft Clarity loading (2–8 December 2026). */

interface PageCheck {
  path: string;
  status: number;
  ms: number;
  deferredClarity: boolean;
  oldClarity: boolean;
  ga4: boolean;
}
interface MonitorDay {
  date: string;
  auto?: { at: string; ok: boolean; pages: PageCheck[]; claritySessions: number | null; clarityError?: string };
  agent?: { at: string; lighthouse?: { pages: number; runs: number; score: number; lcp: number; tbt: number } | null; visitorErrors?: number | null; clarityErrors?: number | null; note?: string };
  manual?: { at: string; by: string; claritySessions: number | null; ga4Sessions: number | null; enquiries: number | null; recordingsOk: boolean | null; note: string };
}
interface MonitorData {
  window: { from: string; to: string };
  baseline: { claritySessions: number | null; ga4Sessions: number | null; by?: string; at?: string };
  days: Record<string, MonitorDay>;
  enquiries: Record<string, number>;
}

const DROP_LIMIT = 0.25;
const dayLabel = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
const datesBetween = (from: string, to: string) => {
  const out: string[] = [];
  for (let t = Date.parse(`${from}T00:00:00Z`); t <= Date.parse(`${to}T00:00:00Z`); t += 86_400_000) out.push(new Date(t).toISOString().slice(0, 10));
  return out;
};
const todayIST = () => new Date(Date.now() + 5.5 * 3600_000).toISOString().slice(0, 10);
const numOrNull = (s: string) => (s.trim() === "" || !isFinite(Number(s)) ? null : Math.max(0, Math.round(Number(s))));
const pct = (x: number) => `${x > 0 ? "+" : ""}${Math.round(x * 100)}%`;

export default function MonitorPanel({ canEdit }: { canEdit: boolean }) {
  const qc = useQueryClient();
  const q = useQuery({ queryKey: ["admin", "monitor"], queryFn: () => api<MonitorData>("GET", "/admin/monitor"), refetchInterval: 300_000 });
  const [editing, setEditing] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const d = q.data;
  const refresh = () => qc.invalidateQueries({ queryKey: ["admin", "monitor"] });

  const runNow = async () => {
    setBusy(true);
    try {
      const r = await api<{ ok: boolean }>("POST", "/admin/monitor/run", {});
      toast[r.ok ? "success" : "error"](r.ok ? "Live check passed on all 5 pages." : "The live check found a problem. See today's row.");
    } catch (e) {
      toast.error(errorText(e));
    } finally {
      setBusy(false);
      void refresh();
    }
  };

  const save = async (body: Record<string, unknown>, done: string) => {
    try {
      await api("PUT", "/admin/monitor", body);
      toast.success(done);
      setEditing(null);
      void refresh();
    } catch (e) {
      toast.error(errorText(e));
    }
  };

  if (!d) {
    return (
      <Panel title="Clarity change: 7-day check">
        {q.error ? <p className="text-sm text-[#b4232a]">{errorText(q.error)}</p> : <Loading />}
      </Panel>
    );
  }

  const baseRatio = d.baseline.claritySessions && d.baseline.ga4Sessions ? d.baseline.claritySessions / d.baseline.ga4Sessions : null;
  const today = todayIST();
  const rows = datesBetween(d.window.from, d.window.to).map((date) => {
    const day = d.days[date] ?? { date };
    const clarity = day.manual?.claritySessions ?? day.auto?.claritySessions ?? null;
    const ga4 = day.manual?.ga4Sessions ?? null;
    const ratio = clarity !== null && ga4 ? clarity / ga4 : null;
    const change = ratio !== null && baseRatio ? ratio / baseRatio - 1 : null;
    return { date, day, clarity, clarityFromApi: day.manual?.claritySessions == null && day.auto?.claritySessions != null, ga4, change, low: change !== null && change < -DROP_LIMIT, future: date > today };
  });
  let streak = 0;
  let worstStreak = 0;
  for (const r of rows) {
    streak = r.low ? streak + 1 : r.change !== null ? 0 : streak;
    worstStreak = Math.max(worstStreak, streak);
  }
  const liveProblem = rows.some((r) => r.day.auto && !r.day.auto.ok);
  const lastWeekEnquiries = datesBetween("2026-11-24", "2026-11-30").reduce((n, x) => n + (d.enquiries[x] ?? 0), 0);
  const thisWeekEnquiries = rows.reduce((n, r) => n + (d.enquiries[r.date] ?? 0), 0);

  const verdict =
    worstStreak >= 3 ? (
      <Pill tone="warn">Rollback recommended</Pill>
    ) : liveProblem ? (
      <Pill tone="warn">Check the live site</Pill>
    ) : rows.some((r) => r.low) ? (
      <Pill tone="warn">Watch</Pill>
    ) : (
      <Pill tone="ok">On track</Pill>
    );

  return (
    <Panel
      title="Clarity change: 7-day check"
      description="2–8 December. Clarity now starts on the visitor's first tap, scroll or key press, or 4 seconds after the page loads. Pages load faster; visits that leave within 4 seconds without touching the page are not recorded."
      actions={verdict}
    >
      <div className="grid gap-5 text-sm" data-testid="monitor-panel">
        <Baseline baseline={d.baseline} baseRatio={baseRatio} canEdit={canEdit} onSave={(b) => save({ baseline: b }, "Last week's numbers saved.")} />

        <div className="-mx-4 overflow-x-auto sm:-mx-5">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="border-y border-[#e8eff6] bg-[#f7fafd] font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#6A89A7]">
                <th className="px-4 py-2 font-medium sm:pl-5">Day</th>
                <th className="px-3 py-2 font-medium">Live site</th>
                <th className="px-3 py-2 text-right font-medium">Clarity</th>
                <th className="px-3 py-2 text-right font-medium">GA4</th>
                <th className="px-3 py-2 text-right font-medium">vs last week</th>
                <th className="px-3 py-2 text-right font-medium">Enquiries</th>
                <th className="px-3 py-2 font-medium">Speed · errors</th>
                <th className="px-3 py-2 sm:pr-5" />
              </tr>
            </thead>
            <tbody>
              {rows.map((r) =>
                editing === r.date ? (
                  <EditRow key={r.date} date={r.date} day={r.day} onCancel={() => setEditing(null)} onSave={(b) => save({ date: r.date, ...b }, `Numbers for ${dayLabel(r.date)} saved.`)} />
                ) : (
                  <tr key={r.date} className={`border-b border-[#eef3f8] align-top ${r.date === today ? "bg-[#f4f9fe]" : ""}`}>
                    <td className="px-4 py-2.5 sm:pl-5">
                      <span className="font-semibold text-[#384959]">{dayLabel(r.date)}</span>
                      {r.day.manual?.recordingsOk != null && (
                        <span className={`mt-0.5 block text-xs ${r.day.manual.recordingsOk ? "text-[#22573a]" : "text-[#9a5a2a]"}`}>
                          {r.day.manual.recordingsOk ? "Recordings seen" : "No recordings"}
                        </span>
                      )}
                      {r.day.manual?.note && <span className="mt-0.5 block max-w-[180px] truncate text-xs text-[#7d8fa0]" title={r.day.manual.note}>{r.day.manual.note}</span>}
                    </td>
                    <td className="px-3 py-2.5">
                      {r.day.auto ? (
                        <span title={r.day.auto.pages.map((p) => `${p.path}: HTTP ${p.status}${p.deferredClarity ? "" : ", Clarity loader missing"}${p.oldClarity ? ", old Clarity code" : ""}${p.ga4 ? "" : ", GA4 missing"}`).join("\n")}>
                          <Pill tone={r.day.auto.ok ? "ok" : "warn"}>
                            {r.day.auto.ok ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
                            {r.day.auto.pages.filter((p) => p.status === 200 && p.deferredClarity && !p.oldClarity && p.ga4).length}/{r.day.auto.pages.length} pages
                          </Pill>
                        </span>
                      ) : (
                        <span className="text-[#9fb0c0]">{r.future ? "10:00" : "—"}</span>
                      )}
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono tabular-nums">
                      {r.clarity ?? "—"}
                      {r.clarityFromApi && <span className="block font-sans text-[10.5px] text-[#7d8fa0]">API, last 24 h</span>}
                    </td>
                    <td className="px-3 py-2.5 text-right font-mono tabular-nums">{r.ga4 ?? "—"}</td>
                    <td className={`px-3 py-2.5 text-right font-mono tabular-nums ${r.low ? "font-semibold text-[#9a5a2a]" : "text-[#384959]"}`}>{r.change === null ? "—" : pct(r.change)}</td>
                    <td className="px-3 py-2.5 text-right font-mono tabular-nums">{r.future ? "—" : d.enquiries[r.date] ?? 0}</td>
                    <td className="px-3 py-2.5 text-xs text-[#384959]">
                      {r.day.agent?.lighthouse ? (
                        <span className="block">
                          Score {r.day.agent.lighthouse.score} · LCP {(r.day.agent.lighthouse.lcp / 1000).toFixed(1)} s
                        </span>
                      ) : null}
                      {r.day.agent && r.day.agent.visitorErrors != null ? (
                        <span className={`block ${r.day.agent.clarityErrors ? "text-[#9a5a2a]" : "text-[#7d8fa0]"}`}>
                          {r.day.agent.visitorErrors} visitor error{r.day.agent.visitorErrors === 1 ? "" : "s"}
                          {r.day.agent.clarityErrors ? ` · ${r.day.agent.clarityErrors} about Clarity` : ""}
                        </span>
                      ) : !r.day.agent ? (
                        <span className="text-[#9fb0c0]">—</span>
                      ) : null}
                      {r.day.agent?.note && <span className="block max-w-[200px] truncate text-[#7d8fa0]" title={r.day.agent.note}>{r.day.agent.note}</span>}
                    </td>
                    <td className="px-3 py-2.5 text-right sm:pr-5">
                      {canEdit && !r.future && (
                        <button onClick={() => setEditing(r.date)} className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#384959] underline-offset-4 hover:underline">
                          <Pencil className="h-3 w-3" /> {r.day.manual ? "Edit" : "Add numbers"}
                        </button>
                      )}
                    </td>
                  </tr>
                ),
              )}
            </tbody>
          </table>
        </div>

        <div className="grid gap-3 text-xs text-[#6A89A7] sm:grid-cols-2">
          <p>
            <span className="font-semibold text-[#384959]">Each day:</span> enter that day's sessions from the Clarity dashboard and from Google Analytics (Reports → Engagement), and
            whether new recordings play. The live check and enquiries fill in by themselves at 10:00.
          </p>
          <p>
            <span className="font-semibold text-[#384959]">Roll back if</span> Clarity falls more than 25% below last week compared with GA4 for 3 days in a row, recordings stop, or GA4 and
            enquiries drop for no reason. Enquiries so far: {thisWeekEnquiries} (last week {lastWeekEnquiries}).
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button asChild variant="outline" size="sm">
            <a href="https://clarity.microsoft.com/projects/view/zlgub9wbab/dashboard" target="_blank" rel="noreferrer">
              Clarity dashboard <ArrowUpRight className="h-3 w-3" />
            </a>
          </Button>
          <Button asChild variant="outline" size="sm">
            <a href="https://analytics.google.com/analytics/web/" target="_blank" rel="noreferrer">
              Google Analytics <ArrowUpRight className="h-3 w-3" />
            </a>
          </Button>
          {canEdit && (
            <Button variant="outline" size="sm" disabled={busy} onClick={() => void runNow()}>
              <RefreshCw className={`h-3.5 w-3.5 ${busy ? "animate-spin" : ""}`} /> {busy ? "Checking…" : "Run live check now"}
            </Button>
          )}
        </div>
        {(() => {
          const err = Object.values(d.days).map((x) => x.auto?.clarityError).filter(Boolean).pop();
          return err ? <p className="text-xs text-[#7d8fa0]">Clarity's automatic count is not available: {err}. Clarity → Settings → Data Export → Generate new API token, then send it to Rork.</p> : null;
        })()}
      </div>
    </Panel>
  );
}

function Baseline({ baseline, baseRatio, canEdit, onSave }: { baseline: MonitorData["baseline"]; baseRatio: number | null; canEdit: boolean; onSave: (b: { claritySessions: number | null; ga4Sessions: number | null }) => void }) {
  const [edit, setEdit] = useState(false);
  const [c, setC] = useState(String(baseline.claritySessions ?? ""));
  const [g, setG] = useState(String(baseline.ga4Sessions ?? ""));
  if (edit || (canEdit && baseRatio === null))
    return (
      <form
        className="flex flex-wrap items-end gap-3 rounded-md border border-[#e3ecf5] bg-[#f7fafd] px-3.5 py-3"
        onSubmit={(e) => {
          e.preventDefault();
          onSave({ claritySessions: numOrNull(c), ga4Sessions: numOrNull(g) });
          setEdit(false);
        }}
      >
        <p className="w-full text-xs text-[#6A89A7]">
          <span className="font-semibold text-[#384959]">Start here:</span> total sessions for last week, 24–30 November, from each dashboard. Each day is compared with this.
        </p>
        <label className="grid gap-1 text-xs text-[#6A89A7]">
          Clarity sessions
          <Input inputMode="numeric" value={c} onChange={(e) => setC(e.target.value)} className="h-8 w-32" />
        </label>
        <label className="grid gap-1 text-xs text-[#6A89A7]">
          GA4 sessions
          <Input inputMode="numeric" value={g} onChange={(e) => setG(e.target.value)} className="h-8 w-32" />
        </label>
        <Button type="submit" size="sm">
          Save
        </Button>
        {edit && (
          <Button type="button" size="sm" variant="ghost" onClick={() => setEdit(false)}>
            Cancel
          </Button>
        )}
      </form>
    );
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-1 rounded-md border border-[#e3ecf5] bg-[#f7fafd] px-3.5 py-2.5 text-xs text-[#6A89A7]">
      <span className="font-mono uppercase tracking-[0.12em]">Last week (24–30 Nov)</span>
      <span>
        Clarity <span className="font-mono font-semibold text-[#384959]">{baseline.claritySessions ?? "—"}</span>
      </span>
      <span>
        GA4 <span className="font-mono font-semibold text-[#384959]">{baseline.ga4Sessions ?? "—"}</span>
      </span>
      <span>
        Clarity records <span className="font-mono font-semibold text-[#384959]">{baseRatio === null ? "—" : `${Math.round(baseRatio * 100)}%`}</span> of GA4 sessions
      </span>
      {canEdit && (
        <button onClick={() => setEdit(true)} className="ml-auto font-semibold text-[#384959] underline-offset-4 hover:underline">
          Edit
        </button>
      )}
    </div>
  );
}

function EditRow({ date, day, onCancel, onSave }: { date: string; day: MonitorDay; onCancel: () => void; onSave: (b: Record<string, unknown>) => void }) {
  const [c, setC] = useState(String(day.manual?.claritySessions ?? ""));
  const [g, setG] = useState(String(day.manual?.ga4Sessions ?? ""));
  const [rec, setRec] = useState<boolean | null>(day.manual?.recordingsOk ?? null);
  const [note, setNote] = useState(day.manual?.note ?? "");
  return (
    <tr className="border-b border-[#eef3f8] bg-[#f4f9fe]">
      <td colSpan={8} className="px-4 py-3 sm:px-5">
        <form
          className="flex flex-wrap items-end gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            onSave({ claritySessions: numOrNull(c), ga4Sessions: numOrNull(g), recordingsOk: rec, note });
          }}
        >
          <span className="w-full text-xs font-semibold text-[#384959]">{dayLabel(date)}</span>
          <label className="grid gap-1 text-xs text-[#6A89A7]">
            Clarity sessions
            <Input inputMode="numeric" value={c} onChange={(e) => setC(e.target.value)} className="h-8 w-28" />
          </label>
          <label className="grid gap-1 text-xs text-[#6A89A7]">
            GA4 sessions
            <Input inputMode="numeric" value={g} onChange={(e) => setG(e.target.value)} className="h-8 w-28" />
          </label>
          <fieldset className="grid gap-1 text-xs text-[#6A89A7]">
            <legend className="mb-1">New recordings play?</legend>
            <div className="flex gap-1">
              {([true, false] as const).map((v) => (
                <button
                  key={String(v)}
                  type="button"
                  onClick={() => setRec(rec === v ? null : v)}
                  className={`h-8 rounded-md border px-3 text-xs ${rec === v ? "border-[#384959] bg-[#384959] text-white" : "border-[#dbe6f1] bg-white text-[#384959]"}`}
                >
                  {v ? "Yes" : "No"}
                </button>
              ))}
            </div>
          </fieldset>
          <label className="grid min-w-[180px] flex-1 gap-1 text-xs text-[#6A89A7]">
            Note
            <Input value={note} maxLength={600} onChange={(e) => setNote(e.target.value)} className="h-8" placeholder="Optional" />
          </label>
          <Button type="submit" size="sm">
            Save
          </Button>
          <Button type="button" size="sm" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
        </form>
      </td>
    </tr>
  );
}
