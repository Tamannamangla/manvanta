import type { ComponentProps } from "react";
import { Link as TanLink, Navigate as TanNavigate } from "@tanstack/react-router";

/**
 * Link and Navigate accepting a plain-string destination, the way the pages were written:
 * "/contact?product=x" and "/#enquiry" keep working (the query and hash are split onto
 * the TanStack router's own `search` and `hash`).
 */
type AnchorProps = Omit<ComponentProps<typeof TanLink>, "to" | "search" | "hash" | "replace">;
type CompatProps = AnchorProps & { to: string; search?: Record<string, string>; replace?: boolean };

function splitTo(to: string) {
  const q = to.indexOf("?");
  const h = to.indexOf("#");
  const cut = [q, h].filter((i) => i >= 0).sort((a, b) => a - b)[0];
  const path = to.slice(0, cut ?? to.length) || "/";
  const search = q >= 0 ? Object.fromEntries(new URLSearchParams(to.slice(q + 1, h >= 0 ? h : undefined))) : undefined;
  const hash = h >= 0 ? to.slice(h + 1) : undefined;
  return { path, search, hash };
}

export function Link({ to, search, replace, ...rest }: CompatProps) {
  const t = splitTo(to);
  return <TanLink to={t.path as never} search={(search ?? t.search) as never} hash={t.hash} replace={replace} {...rest} />;
}

export function Navigate({ to, search, replace }: CompatProps) {
  const t = splitTo(to);
  return <TanNavigate to={t.path as never} search={(search ?? t.search) as never} hash={t.hash} replace={replace} />;
}
