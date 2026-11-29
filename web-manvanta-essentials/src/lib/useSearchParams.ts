import { useCallback, useMemo } from "react";
import { useNavigate, useSearch } from "@tanstack/react-router";

type SetOpts = { replace?: boolean; preventScrollReset?: boolean };
type SetFn = (next: URLSearchParams | ((prev: URLSearchParams) => URLSearchParams), opts?: SetOpts) => void;

/**
 * The URL query state of one page, with the same shape as react-router's useSearchParams
 * (which the pages were written against): a URLSearchParams plus a setter.
 */
export function useSearchParams(): [URLSearchParams, SetFn] {
  const search = useSearch({ strict: false }) as Record<string, unknown>;
  const navigate = useNavigate();

  const params = useMemo(() => {
    const p = new URLSearchParams();
    for (const [k, v] of Object.entries(search ?? {})) {
      if (Array.isArray(v)) v.forEach((x) => x != null && p.append(k, String(x)));
      else if (v != null && typeof v !== "object") p.set(k, String(v));
    }
    return p;
  }, [search]);

  const setParams = useCallback(
    (next: URLSearchParams | ((prev: URLSearchParams) => URLSearchParams), opts?: SetOpts) => {
      const value = typeof next === "function" ? next(params) : next;
      // Single-value parameters only, everywhere in this app.
      navigate({ search: Object.fromEntries(value.entries()) as never, replace: opts?.replace });
    },
    [navigate, params],
  );

  return [params, setParams];
}
