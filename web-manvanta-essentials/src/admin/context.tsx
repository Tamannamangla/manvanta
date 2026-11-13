import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { api } from "./api";
import type { AdminState, Me } from "./types";

/* ---------- signed-in admin and the whole editable state ---------- */

interface AdminCtx {
  me: Me;
  state: AdminState;
  canEdit: boolean;
  isOwner: boolean;
  /** Reloads everything after a change. */
  refresh: () => Promise<void>;
}

const Ctx = createContext<AdminCtx | null>(null);

export function AdminStateProvider({ me, children, fallback }: { me: Me; children: ReactNode; fallback: ReactNode }) {
  const qc = useQueryClient();
  const q = useQuery({
    queryKey: ["admin", "state"],
    queryFn: () => api<AdminState>("GET", "/admin/state"),
    staleTime: 15_000,
  });
  const refresh = useCallback(async () => {
    await qc.invalidateQueries({ queryKey: ["admin"] });
  }, [qc]);
  if (!q.data) return <>{fallback}</>;
  const role = q.data.role;
  return (
    <Ctx.Provider value={{ me, state: q.data, canEdit: role !== "viewer", isOwner: role === "owner", refresh }}>{children}</Ctx.Provider>
  );
}

export function useAdmin() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAdmin outside AdminStateProvider");
  return c;
}

/* ---------- confirmation dialogs ---------- */

interface ConfirmOptions {
  title: string;
  description?: ReactNode;
  confirmLabel?: string;
  /** Styles the confirm button as a removal. */
  danger?: boolean;
}

let openConfirm: (o: ConfirmOptions) => Promise<boolean> = async (o) => window.confirm(o.title);

/** Asks before something that can't be undone. Resolves true when the admin confirms. */
export const confirmAction = (o: ConfirmOptions) => openConfirm(o);

export function ConfirmHost() {
  const [opts, setOpts] = useState<ConfirmOptions | null>(null);
  const resolver = useRef<((v: boolean) => void) | null>(null);
  useEffect(() => {
    openConfirm = (o) =>
      new Promise<boolean>((resolve) => {
        resolver.current?.(false);
        resolver.current = resolve;
        setOpts(o);
      });
  }, []);
  const close = (v: boolean) => {
    resolver.current?.(v);
    resolver.current = null;
    setOpts(null);
  };
  return (
    <AlertDialog open={!!opts} onOpenChange={(o) => !o && close(false)}>
      <AlertDialogContent className="rounded-md">
        <AlertDialogHeader>
          <AlertDialogTitle className="font-display font-extrabold text-[#384959]">{opts?.title}</AlertDialogTitle>
          {opts?.description && <AlertDialogDescription asChild><div className="text-sm text-[#5a6b7b]">{opts.description}</div></AlertDialogDescription>}
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={() => close(false)}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={() => close(true)}
            className={opts?.danger ? "border border-[#b4232a] bg-white text-[#b4232a] hover:bg-[#fbeeee]" : undefined}
          >
            {opts?.confirmLabel ?? "Continue"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

/* ---------- unsaved-change warnings ---------- */

let dirty = false;

/** Marks the open form as having unsaved changes (warns before leaving the page or the browser tab). */
export function useUnsaved(isDirty: boolean) {
  useEffect(() => {
    dirty = isDirty;
    if (!isDirty) return;
    const onUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", onUnload);
    return () => {
      window.removeEventListener("beforeunload", onUnload);
      dirty = false;
    };
  }, [isDirty]);
}

/** Navigation inside the admin that first asks when there are unsaved changes. */
export function useGuardedNavigate() {
  const navigate = useNavigate();
  return useCallback(
    async (to: string) => {
      if (dirty) {
        const ok = await confirmAction({
          title: "Leave without saving?",
          description: "Your changes on this page have not been saved.",
          confirmLabel: "Discard changes",
          danger: true,
        });
        if (!ok) return;
        dirty = false;
      }
      navigate(to);
    },
    [navigate],
  );
}
