import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, Download, MailWarning, Paperclip } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { api, download, errorText } from "../api";
import { arrivedFrom } from "../arrivedFrom";
import { useAdmin } from "../context";
import { STATUSES, STATUS_LABEL, type Enquiry } from "../types";
import { Empty, Label, Loading, PageHeader, SearchInput, StatusBadge, timeAgo } from "../ui";

const PAGE = 50;
const FILTER_KEYS = ["status", "type", "from", "to", "product", "q"] as const;
/** Enquiry types the server records (from the form's subject). */
const ENQUIRY_TYPES = ["Quotation", "Quote list", "Document request", "Technical documents", "Regular supply", "WhatsApp"] as const;

export default function Enquiries() {
  const { state } = useAdmin();
  const [params, setParams] = useSearchParams();
  const offset = Math.max(0, Number(params.get("offset")) || 0);
  const filters = Object.fromEntries(FILTER_KEYS.map((k) => [k, params.get(k) ?? ""])) as Record<(typeof FILTER_KEYS)[number], string>;
  const [search, setSearch] = useState(filters.q);
  const [exporting, setExporting] = useState(false);

  // Search waits until typing pauses.
  useEffect(() => {
    if (search === filters.q) return;
    const t = setTimeout(() => setFilter("q", search), 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const setFilter = (k: string, v: string) => {
    const next = new URLSearchParams(params);
    if (v) next.set(k, v);
    else next.delete(k);
    next.delete("offset");
    setParams(next, { replace: true });
  };

  const qs = useMemo(() => {
    const p = new URLSearchParams();
    for (const k of FILTER_KEYS) if (filters[k]) p.set(k, filters[k]);
    return p;
  }, [filters.status, filters.type, filters.from, filters.to, filters.product, filters.q]); // eslint-disable-line react-hooks/exhaustive-deps

  const query = useQuery({
    queryKey: ["admin", "enquiries", qs.toString(), offset],
    queryFn: () => api<{ rows: Enquiry[]; total: number }>("GET", `/admin/enquiries?${qs.toString()}${qs.size ? "&" : ""}offset=${offset}`),
    placeholderData: keepPreviousData,
    refetchInterval: 60_000,
  });

  const products = useMemo(() => [...state.products].sort((a, b) => a.data.name.localeCompare(b.data.name)), [state.products]);
  const active = FILTER_KEYS.some((k) => filters[k]);

  const exportAs = async (ext: "csv" | "xls") => {
    setExporting(true);
    try {
      await download(`/admin/enquiries/export.${ext}?${qs.toString()}`, `manvanta-enquiries-${new Date().toISOString().slice(0, 10)}.${ext}`);
    } catch (e) {
      toast.error(errorText(e));
    } finally {
      setExporting(false);
    }
  };

  const page = (d: number) => {
    const next = new URLSearchParams(params);
    const o = offset + d * PAGE;
    if (o > 0) next.set("offset", String(o));
    else next.delete("offset");
    setParams(next);
    window.scrollTo({ top: 0 });
  };

  const data = query.data;

  return (
    <>
      <PageHeader
        eyebrow="Sales"
        title="Enquiries"
        description="Every quotation request from the website, saved here even if the email doesn't arrive."
        actions={
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" disabled={exporting}>
                <Download className="h-4 w-4" /> {exporting ? "Preparing…" : "Export"}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => void exportAs("xls")}>Excel (.xls){active ? " · filtered" : ""}</DropdownMenuItem>
              <DropdownMenuItem onClick={() => void exportAs("csv")}>CSV{active ? " · filtered" : ""}</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        }
      />

      <div className="mb-3 flex gap-1.5 overflow-x-auto pb-1">
        {(["", ...STATUSES] as const).map((s) => (
          <button
            key={s || "all"}
            onClick={() => setFilter("status", s)}
            className={`shrink-0 rounded-[4px] border px-3 py-1.5 text-[13px] font-medium transition ${
              filters.status === s ? "border-[#384959] bg-[#384959] text-white" : "border-[#d4e1ee] bg-white text-[#384959] hover:border-[#88BDF2]"
            }`}
          >
            {s ? STATUS_LABEL[s] : "All"}
            {s === "new" && state.newEnquiries > 0 && <span className="ml-1.5 rounded-[3px] bg-[#88BDF2] px-1 font-mono text-[10.5px] text-[#1f2d3a]">{state.newEnquiries}</span>}
          </button>
        ))}
      </div>

      <div className="mb-4 grid gap-2 rounded-md border border-[#dbe6f1] bg-white p-3 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.1fr_auto_auto_auto]">
        <SearchInput value={search} onChange={setSearch} placeholder="Name, company, email, phone, city" />
        <Select value={filters.type || "all"} onValueChange={(v) => setFilter("type", v === "all" ? "" : v)}>
          <SelectTrigger className="h-9 bg-white" aria-label="Enquiry type">
            <SelectValue placeholder="Any type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Any type</SelectItem>
            {ENQUIRY_TYPES.map((t) => (
              <SelectItem key={t} value={t}>
                {t}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={filters.product || "all"} onValueChange={(v) => setFilter("product", v === "all" ? "" : v)}>
          <SelectTrigger className="h-9 bg-white">
            <SelectValue placeholder="Any product" />
          </SelectTrigger>
          <SelectContent className="max-h-80">
            <SelectItem value="all">Any product</SelectItem>
            {products.map((p) => (
              <SelectItem key={p.key} value={p.id}>
                {p.data.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <label className="flex items-center gap-2">
          <Label>From</Label>
          <Input type="date" value={filters.from} max={filters.to || undefined} onChange={(e) => setFilter("from", e.target.value)} className="h-9 w-full lg:w-[150px]" />
        </label>
        <label className="flex items-center gap-2">
          <Label>To</Label>
          <Input type="date" value={filters.to} min={filters.from || undefined} onChange={(e) => setFilter("to", e.target.value)} className="h-9 w-full lg:w-[150px]" />
        </label>
        {active ? (
          <Button variant="ghost" className="h-9" onClick={() => (setSearch(""), setParams({}, { replace: true }))}>
            Clear
          </Button>
        ) : (
          <span className="hidden lg:block" />
        )}
      </div>

      {query.isLoading ? (
        <Loading label="Loading enquiries…" />
      ) : query.isError ? (
        <Empty title="Couldn't load enquiries">
          {errorText(query.error)}{" "}
          <button className="underline" onClick={() => void query.refetch()}>
            Try again
          </button>
        </Empty>
      ) : !data || data.rows.length === 0 ? (
        <Empty title={active ? "No enquiry matches these filters" : "No enquiries yet"}>
          {!active && "Quotation requests from the website will appear here as they arrive."}
        </Empty>
      ) : (
        <>
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#6A89A7]">
            {offset + 1}–{offset + data.rows.length} of {data.total}
          </p>
          <ul className={`overflow-hidden rounded-md border border-[#dbe6f1] bg-white transition-opacity ${query.isFetching ? "opacity-70" : ""}`}>
            {data.rows.map((e) => (
              <EnquiryRow key={e.id} e={e} />
            ))}
          </ul>
          {data.total > PAGE && (
            <div className="mt-4 flex items-center justify-between">
              <Button variant="outline" size="sm" disabled={offset === 0} onClick={() => page(-1)}>
                <ChevronLeft className="h-4 w-4" /> Newer
              </Button>
              <span className="text-xs text-[#6A89A7]">
                Page {Math.floor(offset / PAGE) + 1} of {Math.ceil(data.total / PAGE)}
              </span>
              <Button variant="outline" size="sm" disabled={offset + PAGE >= data.total} onClick={() => page(1)}>
                Older <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          )}
        </>
      )}
    </>
  );
}

function EnquiryRow({ e }: { e: Enquiry }) {
  const products = e.lines.map((l) => l.label).filter(Boolean);
  return (
    <li className="border-b border-[#eef3f8] last:border-0">
      <Link to={`/admin/enquiries/${e.id}`} className={`flex gap-3 px-4 py-3 hover:bg-[#f7fafd] ${e.status === "new" ? "bg-[#f6fafe]" : ""}`}>
        <span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${e.status === "new" ? "bg-[#88BDF2]" : "bg-transparent"}`} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <p className={`truncate ${e.status === "new" ? "font-bold" : "font-semibold"}`}>{e.company || e.name}</p>
            {e.company && <span className="truncate text-sm text-[#6A89A7]">{e.name}</span>}
            <StatusBadge status={e.status} />
            {e.email_status === "failed" && (
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#a86a00]">
                <MailWarning className="h-3.5 w-3.5" /> Email failed
              </span>
            )}
            <span className="rounded-[3px] bg-[#eaf3fd] px-1.5 py-0.5 text-[11px] font-medium text-[#384959]" title="How the visitor first arrived">
              {arrivedFrom(e).channel}
            </span>
          </div>
          <p className="mt-0.5 truncate text-[13px] text-[#5a6b7b]">
            <span className={e.type === "Document request" || e.type === "Quote list" ? "font-semibold text-[#384959]" : undefined}>{e.type}</span>
            {products.length > 0 && ` · ${products.slice(0, 3).join(", ")}${products.length > 3 ? ` +${products.length - 3}` : ""}`}
          </p>
          <p className="mt-0.5 truncate text-xs text-[#9fb1c2]">
            {[e.city, e.phone, e.email].filter(Boolean).join(" · ")}
            {e.files.length > 0 && (
              <span className="ml-2 inline-flex items-center gap-0.5 align-middle">
                <Paperclip className="h-3 w-3" />
                {e.files.length}
              </span>
            )}
          </p>
        </div>
        <div className="shrink-0 text-right">
          <p className="font-mono text-[11px] text-[#6A89A7]">#{e.id}</p>
          <p className="mt-0.5 text-xs text-[#7d8fa0]">{timeAgo(e.created_at)}</p>
        </div>
      </Link>
    </li>
  );
}
