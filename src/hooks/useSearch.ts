"use client";

import { useEffect, useState } from "react";

type SearchModule = typeof import("@/lib/search");

let loaded: SearchModule | null = null;
let loading: Promise<SearchModule> | null = null;

/** Starts loading the search index. Safe to call often; it loads once. */
export function preloadSearch(): Promise<SearchModule> {
  if (loaded) return Promise.resolve(loaded);
  loading ??= import("@/lib/search").then((mod) => (loaded = mod));
  return loading;
}

/**
 * The search module, loaded on demand. The index holds every page's text, so
 * it is kept out of the bundle every page loads and fetched the first time
 * someone opens search or starts typing.
 */
export function useSearchModule(enabled = true): SearchModule | null {
  const [mod, setMod] = useState<SearchModule | null>(loaded);
  useEffect(() => {
    if (!enabled || mod) return;
    let cancelled = false;
    preloadSearch().then((m) => !cancelled && setMod(m));
    return () => {
      cancelled = true;
    };
  }, [enabled, mod]);
  return mod;
}
