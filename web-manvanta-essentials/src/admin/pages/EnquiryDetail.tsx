import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Building2, Download, ExternalLink, Lock, Mail, MailCheck, MailWarning, MapPin, MessageSquareText, Phone } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { api, download, errorText } from "../api";
import { useAdmin } from "../context";
import { STATUSES, STATUS_LABEL, type Enquiry, type EnquiryEvent, type Status } from "../types";
import { Empty, Label, Loading, Panel, StatusBadge, fmtBytes, fmtDate, timeAgo } from "../ui";

interface Detail {
  enquiry: Enquiry;
  events: EnquiryEvent[];
  suppliers: Record<string, string>;
}

const pathOf = (u: string) => {
  try {
    const url = new URL(u);
    return url.pathname + url.search;
  } catch {
    return u;
  }
};

/** AI assistants and AI search engines that send visitors with a referrer or utm_source. */
const AI_SOURCES: [RegExp, string][] = [
  [/chatgpt\.com|chat\.openai\.com|openai/, "ChatGPT"],
  [/perplexity/, "Perplexity"],
  [/gemini\.google|bard\.google/, "Gemini"],
  [/copilot\.microsoft|copilot/, "Microsoft Copilot"],
  [/claude\.ai|anthropic/, "Claude"],
  [/you\.com/, "You.com"],
  [/meta\.ai/, "Meta AI"],
  [/deepseek/, "DeepSeek"],
];
const aiName = (s: string) => AI_SOURCES.find(([re]) => re.test(s.toLowerCase()))?.[1];

function arrivedFrom(e: Enquiry): string {
  const ai = aiName(`${e.utm?.source ?? ""} ${e.referrer ?? ""}`);
  if (ai) return `AI assistant (${ai})`;
  if (e.utm?.source) return [e.utm.source, e.utm.medium, e.utm.campaign].filter(Boolean).join(" / ");
  if (!e.referrer) return "Direct (typed or bookmarked)";
  try {
    const h = new URL(e.referrer).hostname.replace(/^www\./, "");
    if (/manvantaessentials\.com|rork\.app|rork\.live/.test(h)) return "Within the website";
    if (/google\./.test(h)) return "Google search";
    if (/bing\.|duckduckgo|yahoo/.test(h)) return `Search (${h})`;
    return h;
  } catch {
    return e.referrer;
  }
}

export default function EnquiryDetail() {
  const { id = "" } = useParams();
  const { canEdit } = useAdmin();
  const qc = useQueryClient();
  const key = ["admin", "enquiry", id];
  const q = useQuery({ queryKey: key, queryFn: () => api<Detail>("GET", `/admin/enquiries/${encodeURIComponent(id)}`) });
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);

  const update = async (body: { status?: Status; note?: string }, msg: string) => {
    setBusy(true);
    try {
      const d = await api<Detail>("PATCH", `/admin/enquiries/${encodeURIComponent(id)}`, body);
      qc.setQueryData(key, d);
      await qc.invalidateQueries({ queryKey: ["admin"], predicate: (x) => x.queryKey[1] !== "enquiry" });
      toast.success(msg);
      if (body.note) setNote("");
    } catch (e) {
      toast.error(errorText(e));
    } finally {
      setBusy(false);
    }
  };

  if (q.isLoading) return <Loading label="Loading enquiry…" />;
  if (q.isError || !q.data)
    return (
      <div className="space-y-4">
        <BackLink />
        <Empty title="Couldn't open this enquiry">{errorText(q.error)}</Empty>
      </div>
    );

  const { enquiry: e, events, suppliers } = q.data;
  const getFile = async (n: number, name: string) => {
    try {
      await download(`/admin/enquiries/${e.id}/files/${n}`, name);
    } catch (err) {
      toast.error(errorText(err));
    }
  };
  const subject = encodeURIComponent(`Re: your enquiry to Manvanta Essentials${e.lines[0]?.label ? ` – ${e.lines[0].label}` : ""}`);
  const phoneDigits = e.phone.replace(/[^\d+]/g, "");
  const waNumber = phoneDigits.replace(/^\+/, "").replace(/^0+/, "");
  const wa = waNumber.length === 10 ? `91${waNumber}` : waNumber;

  return (
    <>
      <BackLink />
      <header className="mb-6 flex flex-col gap-4 border-b border-[#dbe6f1] pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#6A89A7]">
            Enquiry #{e.id} · {fmtDate(e.created_at)}
          </p>
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#384959] sm:text-[28px]">{e.company || e.name}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-[#5a6b7b]">
            <StatusBadge status={e.status} />
            <span>{e.type}</span>
          </div>
        </div>
        {canEdit && (
          <div className="flex items-center gap-2">
            <Label>Status</Label>
            <Select value={e.status} disabled={busy} onValueChange={(v) => void update({ status: v as Status }, `Marked ${STATUS_LABEL[v as Status].toLowerCase()}`)}>
              <SelectTrigger className="h-9 w-44 bg-white">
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
          </div>
        )}
      </header>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-5">
          <Panel title="Products requested">
            {e.lines.length === 0 ? (
              <p className="text-sm text-[#6A89A7]">No specific products. See the message below.</p>
            ) : (
              <ul className="-my-2 divide-y divide-[#eef3f8]">
                {e.lines.map((l, i) => (
                  <li key={i} className="flex items-start gap-3 py-2.5">
                    <div className="min-w-0 flex-1">
                      {l.id ? (
                        <a href={`/product/${l.id}`} target="_blank" rel="noreferrer" className="font-medium hover:underline">
                          {l.label || l.id}
                        </a>
                      ) : (
                        <p className="font-medium">{l.label}</p>
                      )}
                      {l.origin && <p className="text-xs text-[#6A89A7]">Origin: {l.origin}</p>}
                    </div>
                    {l.qty && (
                      <span className="shrink-0 rounded-[3px] bg-[#eaf3fd] px-2 py-0.5 font-mono text-[12px] text-[#384959]">
                        {l.qty} {e.unit}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </Panel>

          {(e.notes || e.subject) && (
            <Panel title="Message">
              {e.subject && <p className="mb-2 text-sm font-medium">{e.subject}</p>}
              <p className="whitespace-pre-line text-[14.5px] leading-relaxed text-[#384959]">{e.notes || "—"}</p>
            </Panel>
          )}

          {e.files.length > 0 && (
            <Panel title="Attachments">
              <ul className="space-y-2">
                {e.files.map((f, n) => (
                  <li key={n}>
                    <button onClick={() => void getFile(n, f.name)} className="flex w-full items-center gap-3 rounded-md border border-[#e8eff6] px-3 py-2 text-left hover:border-[#88BDF2]">
                      <Download className="h-4 w-4 shrink-0 text-[#6A89A7]" />
                      <span className="min-w-0 flex-1 truncate text-sm">{f.name}</span>
                      <span className="shrink-0 text-xs text-[#9fb1c2]">{fmtBytes(f.size)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </Panel>
          )}

          <Panel title="Notes and history" description="Private notes for your team. Never sent to the customer.">
            {canEdit && (
              <div className="mb-5 space-y-2">
                <Textarea rows={3} value={note} onChange={(ev) => setNote(ev.target.value)} placeholder="e.g. Called, sent price for 500 kg, follow up Monday" maxLength={4000} />
                <Button size="sm" disabled={busy || !note.trim()} onClick={() => void update({ note: note.trim() }, "Note added")}>
                  Add note
                </Button>
              </div>
            )}
            <ol className="relative space-y-4 border-l border-[#dbe6f1] pl-5">
              {[...events].reverse().map((ev) => (
                <li key={ev.id} className="relative">
                  <span className={`absolute -left-[25px] top-1 h-2.5 w-2.5 rounded-full border-2 border-white ${ev.action === "note" ? "bg-[#88BDF2]" : "bg-[#6A89A7]"}`} />
                  <p className="text-xs text-[#7d8fa0]">
                    {fmtDate(ev.at)} · {ev.by}
                  </p>
                  {ev.action === "note" ? (
                    <p className="mt-0.5 whitespace-pre-line text-sm text-[#384959]">{ev.detail}</p>
                  ) : ev.action === "status" ? (
                    <p className="mt-0.5 text-sm text-[#384959]">
                      Status: {ev.detail.split(" → ").map((s) => STATUS_LABEL[s as Status] ?? s).join(" → ")}
                    </p>
                  ) : (
                    <p className="mt-0.5 text-sm text-[#384959]">{ev.detail || ev.action}</p>
                  )}
                </li>
              ))}
              <li className="relative">
                <span className="absolute -left-[25px] top-1 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#384959]" />
                <p className="text-xs text-[#7d8fa0]">{fmtDate(e.created_at)}</p>
                <p className="mt-0.5 text-sm text-[#384959]">Enquiry received from the website</p>
              </li>
            </ol>
          </Panel>
        </div>

        <aside className="space-y-5">
          <Panel title="Contact">
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2.5">
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6A89A7]" />
                <span>
                  <span className="font-medium">{e.name}</span>
                  {e.company && <span className="block text-[#5a6b7b]">{e.company}</span>}
                </span>
              </li>
              {e.email && (
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#6A89A7]" />
                  <a href={`mailto:${e.email}?subject=${subject}`} className="truncate underline-offset-4 hover:underline">
                    {e.email}
                  </a>
                </li>
              )}
              {e.phone && (
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#6A89A7]" />
                  <a href={`tel:${phoneDigits}`} className="underline-offset-4 hover:underline">
                    {e.phone}
                  </a>
                </li>
              )}
              {e.city && (
                <li className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#6A89A7]" />
                  {e.city}
                </li>
              )}
            </ul>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {e.email && (
                <Button asChild variant="outline" size="sm">
                  <a href={`mailto:${e.email}?subject=${subject}`}>
                    <Mail className="h-3.5 w-3.5" /> Reply
                  </a>
                </Button>
              )}
              {wa.length >= 11 && (
                <Button asChild variant="outline" size="sm">
                  <a href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer">
                    <MessageSquareText className="h-3.5 w-3.5" /> WhatsApp
                  </a>
                </Button>
              )}
            </div>
          </Panel>

          <Panel title="Where it came from">
            <dl className="space-y-3 text-sm">
              <div>
                <dt>
                  <Label>Sent from</Label>
                </dt>
                <dd className="mt-0.5 break-all">
                  {e.page ? (
                    <a href={pathOf(e.page)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-mono text-[12.5px] hover:underline">
                      {pathOf(e.page)} <ExternalLink className="h-3 w-3 shrink-0" />
                    </a>
                  ) : (
                    "—"
                  )}
                </dd>
              </div>
              {e.landing && pathOf(e.landing) !== pathOf(e.page) && (
                <div>
                  <dt>
                    <Label>First page visited</Label>
                  </dt>
                  <dd className="mt-0.5 break-all font-mono text-[12.5px]">{pathOf(e.landing)}</dd>
                </div>
              )}
              <div>
                <dt>
                  <Label>Arrived via</Label>
                </dt>
                <dd className="mt-0.5">{arrivedFrom(e)}</dd>
                {e.referrer && !e.utm?.source && <dd className="mt-0.5 break-all text-xs text-[#9fb1c2]">{e.referrer}</dd>}
              </div>
              <div>
                <dt>
                  <Label>Received</Label>
                </dt>
                <dd className="mt-0.5">
                  {fmtDate(e.created_at)} <span className="text-[#9fb1c2]">({timeAgo(e.created_at)})</span>
                </dd>
              </div>
            </dl>
          </Panel>

          <Panel title="Email to you">
            {e.email_status === "sent" ? (
              <p className="flex items-center gap-2 text-sm text-[#22573a]">
                <MailCheck className="h-4 w-4" /> Delivered to your inbox
              </p>
            ) : e.email_status === "failed" ? (
              <div className="text-sm text-[#6b4a00]">
                <p className="flex items-center gap-2 font-medium">
                  <MailWarning className="h-4 w-4" /> The email didn't go through
                </p>
                <p className="mt-1 text-xs">Nothing is lost: everything is saved here. Contact the customer directly.</p>
                {e.email_error && <p className="mt-1 break-words font-mono text-[11px] text-[#a86a00]">{e.email_error}</p>}
              </div>
            ) : e.email_status === "whatsapp" ? (
              <p className="text-sm text-[#4d6175]">
                Not emailed: the visitor opened WhatsApp with this product list, so their message arrives in your WhatsApp.
                {e.phone ? " They also left their number, saved in Contact." : " They left no number here."}
              </p>
            ) : (
              <p className="text-sm text-[#6A89A7]">Sending…</p>
            )}
          </Panel>

          {Object.keys(suppliers).length > 0 && (
            <section className="rounded-md border border-[#384959] bg-[#384959] p-4 text-white">
              <p className="mb-2 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#BDDDFC]">
                <Lock className="h-3 w-3" /> Private · suppliers
              </p>
              <ul className="space-y-1.5 text-sm">
                {e.lines
                  .filter((l) => suppliers[l.id])
                  .map((l) => (
                    <li key={l.id}>
                      <span className="text-[#BDDDFC]">{l.label || l.id}:</span> {suppliers[l.id]}
                    </li>
                  ))}
              </ul>
            </section>
          )}
        </aside>
      </div>
    </>
  );
}

function BackLink() {
  return (
    <Link to="/admin/enquiries" className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#6A89A7] hover:text-[#384959]">
      <ArrowLeft className="h-4 w-4" /> All enquiries
    </Link>
  );
}
