import { useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { FileText, ImagePlus, Upload } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { api, errorText, fileUrl, upload } from "./api";
import type { MediaFile } from "./types";
import { Field, SearchInput, slugify } from "./ui";

const MAX_SIDE = 1600;
const MAX_BYTES = 20 * 1024 * 1024;

export const isImage = (type: string) => type.startsWith("image/");

/** Resizes a photo to at most 1600 px on its longest side and converts it to WebP. SVGs are kept as they are. */
export async function toWebp(file: File): Promise<{ blob: Blob; width: number; height: number; type: string }> {
  if (file.type === "image/svg+xml") return { blob: file, width: 0, height: 0, type: file.type };
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/webp", 0.84));
  // Browsers without WebP encoding fall back to the original file.
  if (!blob || blob.type !== "image/webp") return { blob: file, width, height, type: file.type };
  return { blob, width, height, type: "image/webp" };
}

const extFor = (type: string) => ({ "image/webp": "webp", "image/jpeg": "jpg", "image/png": "png", "image/avif": "avif", "image/svg+xml": "svg", "application/pdf": "pdf" })[type] ?? "bin";

/** Uploads an image (converted to WebP) or a PDF with a descriptive filename. */
export async function uploadFile(file: File, baseName: string, alt: string, replaceId?: string): Promise<{ id: string; src: string }> {
  const pdf = file.type === "application/pdf";
  if (!pdf && !isImage(file.type)) throw new Error("Choose an image (WebP, JPEG, PNG, AVIF, SVG) or a PDF.");
  if (file.size > MAX_BYTES) throw new Error("Files can be up to 20 MB.");
  const prepared = pdf ? { blob: file as Blob, width: 0, height: 0, type: file.type } : await toWebp(file);
  const name = `${slugify(baseName || file.name.replace(/\.[a-z0-9]+$/i, "")) || "file"}.${extFor(prepared.type)}`;
  const form = new FormData();
  form.set("file", new File([prepared.blob], name, { type: prepared.type }));
  form.set("name", name);
  form.set("alt", alt);
  form.set("width", String(prepared.width));
  form.set("height", String(prepared.height));
  return upload(replaceId ? `/admin/media/${encodeURIComponent(replaceId)}/replace` : "/admin/media", form);
}

export const useMedia = () =>
  useQuery({ queryKey: ["admin", "media"], queryFn: () => api<MediaFile[]>("GET", "/admin/media"), staleTime: 15_000 });

/**
 * Picks a file from the media library or uploads a new one.
 * `kind` limits the choice to images or PDFs. `suggestName` gives uploaded files a descriptive name.
 */
export function MediaPicker({
  open,
  onOpenChange,
  kind,
  suggestName,
  onPick,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  kind: "image" | "pdf";
  suggestName: string;
  onPick: (m: { src: string; alt: string; name: string }) => void;
}) {
  const qc = useQueryClient();
  const media = useMedia();
  const [q, setQ] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [alt, setAlt] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  const list = (media.data ?? []).filter(
    (m) => (kind === "image" ? isImage(m.type) : m.type === "application/pdf") && (!q || `${m.name} ${m.alt}`.toLowerCase().includes(q.toLowerCase())),
  );

  const choose = (f: File | undefined) => {
    if (!f) return;
    setFile(f);
    setName(suggestName);
    setAlt(kind === "image" ? suggestName : "");
  };

  const send = async () => {
    if (!file) return;
    if (kind === "image" && !alt.trim()) return toast.error("Add alt text: a short description of the photo for Google and screen readers.");
    setBusy(true);
    try {
      const r = await uploadFile(file, name, alt.trim());
      await qc.invalidateQueries({ queryKey: ["admin", "media"] });
      onPick({ src: r.src, alt: alt.trim(), name });
      toast.success(kind === "image" ? "Photo uploaded and optimised" : "File uploaded");
      setFile(null);
      onOpenChange(false);
    } catch (e) {
      toast.error(errorText(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(o) => (setFile(null), onOpenChange(o))}>
      <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto rounded-md">
        <DialogHeader>
          <DialogTitle className="font-display font-extrabold text-[#384959]">{kind === "image" ? "Choose a photo" : "Choose a PDF"}</DialogTitle>
        </DialogHeader>

        <div className="rounded-md border border-dashed border-[#88BDF2] bg-[#f4f9fe] p-4">
          {!file ? (
            <button type="button" onClick={() => input.current?.click()} className="flex w-full items-center justify-center gap-2 py-3 text-sm font-medium text-[#384959]">
              <Upload className="h-4 w-4" /> Upload a new {kind === "image" ? "photo (resized and converted to WebP)" : "PDF (up to 20 MB)"}
            </button>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="File name" hint="Descriptive names help Google Images.">
                <Input value={name} onChange={(e) => setName(e.target.value)} />
              </Field>
              {kind === "image" ? (
                <Field label="Alt text (required)" hint="Describe what the photo shows.">
                  <Input value={alt} onChange={(e) => setAlt(e.target.value)} />
                </Field>
              ) : (
                <Field label="Label shown on the page">
                  <Input value={alt} onChange={(e) => setAlt(e.target.value)} placeholder="Specification sheet" />
                </Field>
              )}
              <div className="flex items-center gap-2 sm:col-span-2">
                <Button onClick={send} disabled={busy}>
                  {busy ? "Uploading…" : "Upload and use"}
                </Button>
                <Button variant="ghost" onClick={() => setFile(null)} disabled={busy}>
                  Cancel
                </Button>
                <span className="truncate text-xs text-[#6A89A7]">{file.name}</span>
              </div>
            </div>
          )}
          <input
            ref={input}
            type="file"
            hidden
            accept={kind === "image" ? "image/webp,image/jpeg,image/png,image/avif,image/svg+xml" : "application/pdf"}
            onChange={(e) => (choose(e.target.files?.[0]), (e.target.value = ""))}
          />
        </div>

        <div className="mt-2">
          <SearchInput value={q} onChange={setQ} placeholder="Search the media library" />
        </div>
        {media.isLoading ? (
          <p className="py-6 text-sm text-[#6A89A7]">Loading the library…</p>
        ) : list.length === 0 ? (
          <p className="py-6 text-sm text-[#6A89A7]">Nothing in the library yet. Upload a file above.</p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {list.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => (onPick({ src: `/media/${m.id}/${m.name}`, alt: m.alt, name: m.name }), onOpenChange(false))}
                className="group overflow-hidden rounded-md border border-[#dbe6f1] text-left transition hover:border-[#88BDF2] hover:shadow-[0_0_0_3px_#BDDDFC]"
              >
                <div className="flex aspect-square items-center justify-center bg-[#f4f9fe]">
                  {isImage(m.type) ? (
                    <img src={fileUrl(`/media/${m.id}/${m.name}`)} alt={m.alt} loading="lazy" className="h-full w-full object-cover" />
                  ) : (
                    <FileText className="h-8 w-8 text-[#6A89A7]" />
                  )}
                </div>
                <p className="truncate px-2 py-1.5 text-xs text-[#384959]">{m.name}</p>
              </button>
            ))}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

/** A preview tile with a "choose" button, for one image field. */
export function ImageField({ value, onChange, suggestName, disabled, fallback }: { value: string; onChange: (src: string) => void; suggestName: string; disabled?: boolean; fallback?: string }) {
  const [open, setOpen] = useState(false);
  const shown = value || fallback;
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-md border border-[#dbe6f1] bg-[#f4f9fe]">
        {shown ? <img src={fileUrl(shown)} alt="" className="h-full w-full object-cover" /> : <ImagePlus className="h-6 w-6 text-[#9fb1c2]" />}
      </div>
      <div className="min-w-0 space-y-1.5">
        <div className="flex flex-wrap gap-2">
          <Button type="button" size="sm" variant="outline" disabled={disabled} onClick={() => setOpen(true)}>
            {value ? "Change" : "Choose"}
          </Button>
          {value && (
            <Button type="button" size="sm" variant="ghost" disabled={disabled} onClick={() => onChange("")}>
              {fallback ? "Use default" : "Remove"}
            </Button>
          )}
        </div>
        <p className="truncate text-xs text-[#7d8fa0]">{value ? value.split("/").pop() : fallback ? "Default image" : "No image"}</p>
      </div>
      <MediaPicker open={open} onOpenChange={setOpen} kind="image" suggestName={suggestName} onPick={(m) => onChange(m.src)} />
    </div>
  );
}
