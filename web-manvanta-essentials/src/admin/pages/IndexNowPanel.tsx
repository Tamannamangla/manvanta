import { useEffect, useState } from "react";
import { ArrowUpRight, Radar, Send } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { api, errorText } from "../api";
import { Panel, Pill } from "../ui";

type Run = {
  at: string;
  trigger: "cron" | "manual";
  sitemapUrls: number;
  checked: number;
  added: string[];
  removed: string[];
  changed: string[];
  retried?: string[];
  status: number | null;
  error?: string;
};
type Totals = { since: string; runs: number; runsWithSubmission: number; urlsSubmitted: number; failedSubmissions: number };
type Status = {
  key: string;
  keyLocation: string;
  schedule: string;
  knownUrls: number;
  fingerprinted: number;
  retryQueue?: Record<string, { since: string; attempts: number; lastError: string }>;
  totals?: Totals | null;
  lastRun: Run | null;
  lastSubmission: Run | null;
  runs: Run[];
};

const when = (iso: string) => new Date(iso).toLocaleString("en-GB", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const path = (u: string) => u.replace("https://manvantaessentials.com", "") || "/";

/** Automatic IndexNow submissions to Bing (and Copilot), run by the server every 15 minutes. */
export default function IndexNowPanel({ isOwner }: { isOwner: boolean }) {
  const [s, setS] = useState<Status | null>(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const load = () =>
    api<Status>("GET", "/admin/indexnow")
      .then((x) => {
        setS(x);
        setErr("");
      })
      .catch((e) => setErr(errorText(e)));
  useEffect(() => {
    void load();
  }, []);

  const sendAll = async () => {
    if (!window.confirm("Send every page in the sitemap to Bing now? Only needed after a big change; new and edited pages are sent automatically.")) return;
    setBusy(true);
    try {
      const r = await api<Run>("POST", "/admin/indexnow/submit-all", {});
      if (r.error) toast.error(r.error);
      else toast.success(`${r.sitemapUrls} pages sent to Bing (HTTP ${r.status}).`);
    } catch (e) {
      toast.error(errorText(e));
    } finally {
      setBusy(false);
      void load();
    }
  };

  const healthy = !!s?.lastRun && !s.lastRun.error && Date.now() - new Date(s.lastRun.at).getTime() < 60 * 60 * 1000;
  const sent = (s?.runs ?? []).filter((r) => r.status !== null);
  const queued = Object.keys(s?.retryQueue ?? {}).length;

  return (
    <Panel
      title="Bing and IndexNow"
      description="New, edited and removed pages are sent to Bing (which powers Copilot and ChatGPT search) automatically. Nothing to do here."
      actions={s ? healthy ? <Pill tone="ok">Automatic · on</Pill> : <Pill tone="warn">{s.lastRun ? "Check last run" : "Waiting for first run"}</Pill> : null}
    >
      {err && <p className="text-sm text-[#b4232a]">{err}</p>}
      {s && (
        <div className="grid gap-4 text-sm" data-testid="indexnow-panel">
          <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
            <div>
              <dt className="text-xs text-[#7d8fa0]">Schedule</dt>
              <dd className="font-medium text-[#384959]">{s.schedule}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#7d8fa0]">Pages watched</dt>
              <dd className="font-medium text-[#384959] tabular-nums">
                {s.knownUrls} in the sitemap · {s.fingerprinted} fingerprinted
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#7d8fa0]">Last check</dt>
              <dd className="font-medium text-[#384959]">{s.lastRun ? `${when(s.lastRun.at)} IST${s.lastRun.error ? ` · ${s.lastRun.error}` : ""}` : "Not yet"}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#7d8fa0]">Runs and submissions</dt>
              <dd className="font-medium text-[#384959] tabular-nums">
                {s.totals ? `${s.totals.runs} runs · ${s.totals.urlsSubmitted} pages sent · ${s.totals.failedSubmissions} failed` : "Counting from the next run"}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#7d8fa0]">Waiting to be retried</dt>
              <dd className={`font-medium tabular-nums ${queued ? "text-[#9a5a2a]" : "text-[#384959]"}`}>{queued ? `${queued} page${queued === 1 ? "" : "s"} (sent again every 15 minutes)` : "None"}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#7d8fa0]">IndexNow key file</dt>
              <dd className="truncate">
                <a href={s.keyLocation} target="_blank" rel="noreferrer" className="font-mono text-xs text-[#384959] underline underline-offset-2">
                  {path(s.keyLocation)}
                </a>
              </dd>
            </div>
          </dl>

          <div className="border-t border-[#dbe6f1] pt-3">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#6A89A7]">Recent submissions</h3>
            {sent.length === 0 ? (
              <p className="text-[#7d8fa0]">None yet. The first automatic submission happens when a page is added, edited or removed.</p>
            ) : (
              <ul className="divide-y divide-[#e8eff6]">
                {sent.slice(0, 8).map((r) => {
                  const urls = [...r.added.map((u) => `New ${path(u)}`), ...r.changed.map((u) => (u.startsWith("(") ? "Every page" : `Updated ${path(u)}`)), ...r.removed.map((u) => `Removed ${path(u)}`), ...(r.retried ?? []).map((u) => `Retried ${path(u)}`)];
                  return (
                    <li key={r.at} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 py-2">
                      <span className="w-28 shrink-0 text-xs text-[#7d8fa0]">{when(r.at)}</span>
                      <span className="min-w-0 flex-1 truncate text-[#384959]" title={urls.join("\n")}>
                        {urls.slice(0, 2).join(", ")}
                        {urls.length > 2 ? ` +${urls.length - 2} more` : ""}
                      </span>
                      <Pill tone={r.status === 200 || r.status === 202 ? "ok" : "warn"}>HTTP {r.status}</Pill>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            <Button asChild variant="outline" size="sm">
              <a href="https://www.bing.com/webmasters/indexnow?siteUrl=https://manvantaessentials.com/" target="_blank" rel="noreferrer">
                <Radar className="h-3.5 w-3.5" /> IndexNow in Bing Webmaster <ArrowUpRight className="h-3 w-3" />
              </a>
            </Button>
            {isOwner && (
              <Button variant="outline" size="sm" disabled={busy} onClick={() => void sendAll()}>
                <Send className="h-3.5 w-3.5" /> {busy ? "Sending…" : "Send every page now"}
              </Button>
            )}
          </div>
        </div>
      )}
    </Panel>
  );
}
