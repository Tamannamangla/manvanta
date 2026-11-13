import { useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Copy, FileText, RefreshCw, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { api, errorText, fileUrl } from "../api";
import { confirmAction, useAdmin } from "../context";
import { isImage, uploadFile, useMedia } from "../media";
import type { MediaFile } from "../types";
import { Empty, Field, Label, Loading, PageHeader, SearchInput, fmtBytes, fmtDate } from "../ui";

const srcOf = (m: MediaFile) => `/media/${m.id}/${m.name}`;

export default function MediaLibrary() {
  const { canEdit } = useAdmin();
  const media = useMedia();
  const [q, setQ] = useState("");
  const [kind, setKind] = useState<"all" | "image" | "pdf" | "unused">("all");
  const [open, setOpen] = useState<MediaFile | null>(null);
  const [pending, setPending] = useState<File | null>(null);
  const input = useRef<HTMLInputElement>(null);

  const all = media.data ?? [];
  const list = all.filter(
    (m) =>
      (kind === "all" || (kind === "image" ? isImage(m.type) : kind === "pdf" ? m.type === "application/pdf" : m.uses.length === 0)) &&
      (!q || `${m.name} ${m.alt}`.toLowerCase().includes(q.toLowerCase())),
  );
  const total = all.reduce((n, m) => n + m.size, 0);

  return (
    <>
      <PageHeader
        eyebrow="Content"
        title="Media library"
        description="Photos and PDFs you've uploaded. Photos are resized and converted to WebP automatically; the site's original product photos stay built in."
        actions={
          canEdit && (
            <Button onClick={() => input.current?.click()}>
              <Upload className="h-4 w-4" /> Upload
            </Button>
          )
        }
      />
      <input
        ref={input}
        type="file"
        hidden
        accept="image/webp,image/jpeg,image/png,image/avif,image/svg+xml,application/pdf"
        onChange={(e) => (setPending(e.target.files?.[0] ?? null), (e.target.value = ""))}
      />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Tabs value={kind} onValueChange={(v) => setKind(v as typeof kind)}>
          <TabsList className="bg-[#e8f0f8]">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="image">Photos</TabsTrigger>
            <TabsTrigger value="pdf">PDFs</TabsTrigger>
            <TabsTrigger value="unused">Unused</TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="sm:w-64">
          <SearchInput value={q} onChange={setQ} placeholder="Search by name or alt text" />
        </div>
      </div>

      {media.isLoading ? (
        <Loading label="Loading the library…" />
      ) : media.isError ? (
        <Empty title="Couldn't load the library">{errorText(media.error)}</Empty>
      ) : list.length === 0 ? (
        <Empty title={all.length ? "Nothing matches" : "No uploads yet"}>{!all.length && "Upload photos and spec sheets here, or straight from a product's edit page."}</Empty>
      ) : (
        <>
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#6A89A7]">
            {list.length} files · {fmtBytes(total)} in total
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {list.map((m) => (
              <button key={m.id} onClick={() => setOpen(m)} className="group overflow-hidden rounded-md border border-[#dbe6f1] bg-white text-left transition hover:border-[#88BDF2] hover:shadow-[0_0_0_3px_#BDDDFC]">
                <div className="relative flex aspect-[4/3] items-center justify-center bg-[#f4f9fe]">
                  {isImage(m.type) ? (
                    <img src={fileUrl(srcOf(m))} alt={m.alt} loading="lazy" className="h-full w-full object-cover" />
                  ) : (
                    <FileText className="h-10 w-10 text-[#6A89A7]" />
                  )}
                  {m.uses.length === 0 && <span className="absolute left-2 top-2 rounded-[3px] bg-white/90 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#6A89A7]">Unused</span>}
                </div>
                <div className="px-2.5 py-2">
                  <p className="truncate text-[13px] font-medium">{m.name}</p>
                  <p className="truncate text-[11.5px] text-[#7d8fa0]">
                    {fmtBytes(m.size)}
                    {m.width ? ` · ${m.width}×${m.height}` : ""}
                    {m.uses.length ? ` · used ${m.uses.length}×` : ""}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </>
      )}

      {pending && <UploadDialog file={pending} onClose={() => setPending(null)} />}
      {open && <MediaDialog key={open.id} file={open} onClose={() => setOpen(null)} />}
    </>
  );
}

function UploadDialog({ file, onClose }: { file: File; onClose: () => void }) {
  const qc = useQueryClient();
  const image = isImage(file.type);
  const base = file.name.replace(/\.[a-z0-9]+$/i, "").replace(/[-_]+/g, " ");
  const [name, setName] = useState(base);
  const [alt, setAlt] = useState("");
  const [busy, setBusy] = useState(false);

  const send = async () => {
    if (image && !alt.trim()) return toast.error("Add alt text: describe what the photo shows.");
    setBusy(true);
    try {
      await uploadFile(file, name, alt.trim());
      await qc.invalidateQueries({ queryKey: ["admin", "media"] });
      toast.success(image ? "Photo uploaded and optimised" : "File uploaded");
      onClose();
    } catch (e) {
      toast.error(errorText(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open onOpenChange={(o) => !o && !busy && onClose()}>
      <DialogContent className="max-w-md rounded-md">
        <DialogHeader>
          <DialogTitle className="font-display font-extrabold text-[#384959]">Upload {image ? "photo" : "file"}</DialogTitle>
          <DialogDescription className="truncate">
            {file.name} · {fmtBytes(file.size)}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <Field label="File name" hint="Descriptive names help Google Images, e.g. “sodium citrate powder”.">
            <Input value={name} onChange={(e) => setName(e.target.value)} />
          </Field>
          <Field label={image ? "Alt text (required)" : "Description"} hint={image ? "What the photo shows, for Google and screen readers." : undefined}>
            <Input value={alt} onChange={(e) => setAlt(e.target.value)} autoFocus />
          </Field>
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={onClose} disabled={busy}>
            Cancel
          </Button>
          <Button onClick={() => void send()} disabled={busy}>
            {busy ? "Uploading…" : "Upload"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function MediaDialog({ file, onClose }: { file: MediaFile; onClose: () => void }) {
  const { canEdit } = useAdmin();
  const qc = useQueryClient();
  const [alt, setAlt] = useState(file.alt);
  const [busy, setBusy] = useState(false);
  const replaceInput = useRef<HTMLInputElement>(null);
  const image = isImage(file.type);
  const url = fileUrl(srcOf(file));
  const reload = () => qc.invalidateQueries({ queryKey: ["admin"] });

  const saveAlt = async () => {
    if (image && !alt.trim()) return toast.error("Alt text can't be empty for a photo.");
    setBusy(true);
    try {
      await api("PATCH", `/admin/media/${encodeURIComponent(file.id)}`, { alt: alt.trim() });
      await reload();
      toast.success("Alt text saved");
    } catch (e) {
      toast.error(errorText(e));
    } finally {
      setBusy(false);
    }
  };

  const replace = async (f: File | undefined) => {
    if (!f) return;
    if (image !== isImage(f.type)) return toast.error(image ? "Choose a photo to replace this photo." : "Choose a PDF to replace this PDF.");
    setBusy(true);
    try {
      await uploadFile(f, file.name.replace(/\.[a-z0-9]+$/i, ""), alt.trim() || file.alt, file.id);
      await reload();
      toast.success("File replaced everywhere it's used");
      onClose();
    } catch (e) {
      toast.error(errorText(e));
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    setBusy(true);
    try {
      const r = await api<{ ok: boolean; uses?: string[] }>("DELETE", `/admin/media/${encodeURIComponent(file.id)}`);
      if (!r.ok && r.uses?.length) {
        const ok = await confirmAction({
          title: "This file is still in use",
          description: (
            <div>
              <p>Deleting it leaves a missing {image ? "photo" : "file"} on:</p>
              <ul className="mt-2 list-disc space-y-0.5 pl-5">
                {r.uses.slice(0, 8).map((u) => (
                  <li key={u}>{u}</li>
                ))}
                {r.uses.length > 8 && <li>and {r.uses.length - 8} more</li>}
              </ul>
            </div>
          ),
          confirmLabel: "Delete anyway",
          danger: true,
        });
        if (!ok) return;
        await api("DELETE", `/admin/media/${encodeURIComponent(file.id)}?force=1`);
      } else if (!r.ok) return;
      await reload();
      toast.success("File deleted");
      onClose();
    } catch (e) {
      toast.error(errorText(e));
    } finally {
      setBusy(false);
    }
  };

  const askDelete = async () => {
    if (file.uses.length === 0 && !(await confirmAction({ title: `Delete ${file.name}?`, description: "This can't be undone.", confirmLabel: "Delete file", danger: true }))) return;
    await remove();
  };

  return (
    <Dialog open onOpenChange={(o) => !o && !busy && onClose()}>
      <DialogContent className="max-h-[92vh] max-w-2xl overflow-y-auto rounded-md">
        <DialogHeader>
          <DialogTitle className="truncate pr-6 font-display font-extrabold text-[#384959]">{file.name}</DialogTitle>
          <DialogDescription>
            {fmtBytes(file.size)}
            {file.width ? ` · ${file.width}×${file.height}px` : ""} · uploaded {fmtDate(file.created_at)} by {file.created_by}
          </DialogDescription>
        </DialogHeader>
        <div className="flex max-h-[46vh] items-center justify-center overflow-hidden rounded-md border border-[#e8eff6] bg-[#f4f9fe]">
          {image ? (
            <img src={url} alt={file.alt} className="max-h-[46vh] w-auto object-contain" />
          ) : (
            <a href={url} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-2 py-10 text-sm text-[#384959] hover:underline">
              <FileText className="h-12 w-12 text-[#6A89A7]" /> Open PDF
            </a>
          )}
        </div>

        <div className="space-y-4">
          <Field label={image ? "Alt text" : "Description"}>
            <div className="flex gap-2">
              <Input value={alt} disabled={!canEdit} onChange={(e) => setAlt(e.target.value)} />
              {canEdit && (
                <Button variant="outline" disabled={busy || alt === file.alt} onClick={() => void saveAlt()}>
                  Save
                </Button>
              )}
            </div>
          </Field>
          <div>
            <Label>Used on</Label>
            {file.uses.length === 0 ? (
              <p className="mt-1 text-sm text-[#6A89A7]">Not used anywhere yet.</p>
            ) : (
              <ul className="mt-1 flex flex-wrap gap-1">
                {file.uses.map((u) => (
                  <li key={u} className="rounded-[3px] bg-[#eaf3fd] px-1.5 py-0.5 text-[12px] text-[#384959]">
                    {u}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <DialogFooter className="flex-col gap-2 sm:flex-row sm:justify-between">
          <Button
            variant="ghost"
            onClick={() => {
              void navigator.clipboard.writeText(url).then(() => toast.success("Link copied"));
            }}
          >
            <Copy className="h-4 w-4" /> Copy link
          </Button>
          {canEdit && (
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button variant="outline" disabled={busy} onClick={() => replaceInput.current?.click()}>
                <RefreshCw className="h-4 w-4" /> Replace
              </Button>
              <Button variant="outline" disabled={busy} onClick={() => void askDelete()} className="border-[#e6c4c6] text-[#b4232a] hover:bg-[#fbeeee] hover:text-[#b4232a]">
                <Trash2 className="h-4 w-4" /> Delete
              </Button>
            </div>
          )}
        </DialogFooter>
        <input
          ref={replaceInput}
          type="file"
          hidden
          accept={image ? "image/webp,image/jpeg,image/png,image/avif,image/svg+xml" : "application/pdf"}
          onChange={(e) => (void replace(e.target.files?.[0]), (e.target.value = ""))}
        />
      </DialogContent>
    </Dialog>
  );
}
