/** Talks to the private admin server (web-manvanta-enquiry-api). Every call carries the admin's Google sign-in. */
import { BACKEND_URL } from "@/lib/backend";
import { fetchWithAuth } from "./auth";

export const API = BACKEND_URL;

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public body: Record<string, unknown> = {},
  ) {
    super(message);
  }
}

const FRIENDLY: Record<number, string> = {
  401: "Your sign-in has expired. Sign in again.",
  403: "You don't have permission to do this.",
  413: "This file is too large.",
  429: "Too many requests. Wait a moment and try again.",
};

async function readError(res: Response): Promise<ApiError> {
  const body = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  const msg = typeof body.error === "string" && body.error !== "not_authorised" && body.error !== "sign_in_required" ? body.error : "";
  return new ApiError(msg || FRIENDLY[res.status] || `The server could not do this (${res.status}).`, res.status, body);
}

export async function api<T>(method: string, path: string, body?: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetchWithAuth(`${API}${path}`, {
      method,
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError("Can't reach the admin server. Check your connection and try again.", 0);
  }
  if (!res.ok) throw await readError(res);
  return (await res.json()) as T;
}

export async function upload<T>(path: string, form: FormData): Promise<T> {
  let res: Response;
  try {
    res = await fetchWithAuth(`${API}${path}`, { method: "POST", body: form });
  } catch {
    throw new ApiError("Can't reach the admin server. Check your connection and try again.", 0);
  }
  if (!res.ok) throw await readError(res);
  return (await res.json()) as T;
}

/** Downloads a protected file (export, attachment, backup) and saves it under `filename`. */
export async function download(path: string, filename: string) {
  const res = await fetchWithAuth(`${API}${path}`);
  if (!res.ok) throw await readError(res);
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

/** Public address of an uploaded file or a site image. */
export const fileUrl = (src: string) => (src.startsWith("/media/") ? `${API}${src}` : src);

export const errorText = (e: unknown) => (e instanceof Error ? e.message : "Something went wrong.");
