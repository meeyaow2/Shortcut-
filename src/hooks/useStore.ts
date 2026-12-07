"use client";

import { useSyncExternalStore } from "react";
import type { Store } from "@/lib/local";

/** Reads a local store. Renders the initial value on the server and until storage is read. */
export function useStore<T>(store: Store<T>): T {
  return useSyncExternalStore(store.subscribe, store.get, store.getServer);
}

const noop = () => () => {};

/** False during server render and hydration, true afterwards. For UI that only makes sense with local data. */
export function useHydrated(): boolean {
  return useSyncExternalStore(noop, () => true, () => false);
}
