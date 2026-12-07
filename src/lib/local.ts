/**
 * Everything Shortcut saves lives in this browser's localStorage under keys
 * that start with "shortcut.". There is no account and no server, so this file
 * is the whole persistence layer: safe reads that survive blocked or corrupted
 * storage, a tiny subscribable store, and JSON backup and restore.
 *
 * It has no imports so the unit tests can run it directly with Node.
 */

export const PREFIX = "shortcut.";
export const BACKUP_APP = "shortcut";
export const BACKUP_VERSION = 1;

/** The parts of the Storage interface Shortcut uses. A Map-backed fake satisfies it in tests. */
export interface KeyValueStore {
  readonly length: number;
  key(index: number): string | null;
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

/** localStorage, or null when it is unavailable (server render, privacy mode, blocked cookies). */
export function browserStorage(): KeyValueStore | null {
  try {
    if (typeof window === "undefined" || !window.localStorage) return null;
    const probe = `${PREFIX}probe`;
    window.localStorage.setItem(probe, "1");
    window.localStorage.removeItem(probe);
    return window.localStorage;
  } catch {
    return null;
  }
}

/** Parses a stored value. Missing, unreadable or invalid data gives the fallback, never an exception. */
export function readJSON<T>(storage: KeyValueStore | null, key: string, sanitize: (raw: unknown) => T, fallback: T): T {
  if (!storage) return fallback;
  try {
    const raw = storage.getItem(key);
    if (raw === null) return fallback;
    return sanitize(JSON.parse(raw));
  } catch {
    return fallback;
  }
}

/** Writes a value. Returns false when storage is full or blocked, so the caller can say so. */
export function writeJSON(storage: KeyValueStore | null, key: string, value: unknown): boolean {
  if (!storage) return false;
  try {
    storage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

/** Every Shortcut key currently stored. */
export function shortcutKeys(storage: KeyValueStore | null): string[] {
  if (!storage) return [];
  const keys: string[] = [];
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i);
    if (key && key.startsWith(PREFIX) && key !== `${PREFIX}probe`) keys.push(key);
  }
  return keys.sort();
}

export interface Backup {
  app: typeof BACKUP_APP;
  version: number;
  exportedAt: string;
  data: Record<string, unknown>;
}

/** A backup of everything Shortcut has saved in this browser. */
export function createBackup(storage: KeyValueStore | null, now = new Date()): Backup {
  const data: Record<string, unknown> = {};
  for (const key of shortcutKeys(storage)) {
    try {
      data[key] = JSON.parse(storage!.getItem(key) ?? "null");
    } catch {
      // A corrupted value is left out of the backup rather than breaking it.
    }
  }
  return { app: BACKUP_APP, version: BACKUP_VERSION, exportedAt: now.toISOString(), data };
}

export type ParsedBackup = { ok: true; backup: Backup } | { ok: false; error: string };

/** Checks a backup file before anything is written. */
export function parseBackup(text: string): ParsedBackup {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return { ok: false, error: "This file is not valid JSON. Choose a backup that Shortcut exported." };
  }
  if (!parsed || typeof parsed !== "object") return { ok: false, error: "This file is not a Shortcut backup." };
  const candidate = parsed as Partial<Backup>;
  if (candidate.app !== BACKUP_APP) return { ok: false, error: "This file is not a Shortcut backup." };
  if (typeof candidate.version !== "number" || candidate.version > BACKUP_VERSION) {
    return { ok: false, error: "This backup was made by a newer version of Shortcut and cannot be restored here." };
  }
  if (!candidate.data || typeof candidate.data !== "object" || Array.isArray(candidate.data)) {
    return { ok: false, error: "This backup has no saved data in it." };
  }
  const data: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(candidate.data)) {
    // Only Shortcut's own keys are restored, so a crafted file cannot write anything else.
    if (key.startsWith(PREFIX) && key !== `${PREFIX}probe`) data[key] = value;
  }
  return { ok: true, backup: { app: BACKUP_APP, version: candidate.version, exportedAt: String(candidate.exportedAt ?? ""), data } };
}

/**
 * Writes a backup into storage. "replace" clears Shortcut's keys first;
 * "merge" keeps keys the backup does not mention. Returns the keys written.
 */
export function restoreBackup(storage: KeyValueStore | null, backup: Backup, mode: "replace" | "merge" = "replace"): string[] {
  if (!storage) return [];
  if (mode === "replace") clearAll(storage);
  const written: string[] = [];
  for (const [key, value] of Object.entries(backup.data)) {
    if (writeJSON(storage, key, value)) written.push(key);
  }
  return written;
}

export function clearAll(storage: KeyValueStore | null): void {
  for (const key of shortcutKeys(storage)) storage!.removeItem(key);
}

export interface Store<T> {
  get(): T;
  set(next: T | ((current: T) => T)): boolean;
  subscribe(listener: () => void): () => void;
  /** What the server renders: always the initial value. */
  getServer(): T;
  /** Re-reads storage, after a restore or a change in another tab. */
  reload(): void;
}

const allStores = new Set<Store<unknown>>();

/** Re-reads every store, after a backup is restored or data is cleared. */
export function reloadAllStores(): void {
  allStores.forEach((store) => store.reload());
}

/**
 * A value kept under one key, readable with useSyncExternalStore. It reads
 * storage lazily on first use, so server rendering never touches it.
 */
export function createStore<T>(
  key: string,
  initial: T,
  sanitize: (raw: unknown) => T,
  storageFor: () => KeyValueStore | null = browserStorage,
): Store<T> {
  let value = initial;
  let loaded = false;
  const listeners = new Set<() => void>();

  function load() {
    if (loaded) return;
    loaded = true;
    value = readJSON(storageFor(), key, sanitize, initial);
  }

  const store: Store<T> = {
    get() {
      load();
      return value;
    },
    set(next) {
      load();
      value = typeof next === "function" ? (next as (current: T) => T)(value) : next;
      const saved = writeJSON(storageFor(), key, value);
      listeners.forEach((listener) => listener());
      return saved;
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    getServer() {
      return initial;
    },
    reload() {
      loaded = false;
      load();
      listeners.forEach((listener) => listener());
    },
  };

  allStores.add(store as Store<unknown>);
  if (typeof window !== "undefined") {
    // Another tab changed the same key: pick it up.
    window.addEventListener("storage", (event) => {
      if (event.key === key || event.key === null) store.reload();
    });
  }
  return store;
}

// --- Small sanitisers shared by the stores -----------------------------------

export function asString(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

export function asArray<T>(value: unknown, item: (raw: unknown) => T | null): T[] {
  if (!Array.isArray(value)) return [];
  return value.map(item).filter((x): x is T => x !== null);
}

export function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as Record<string, unknown>) : {};
}

/** A short random id for things the reader creates. */
export function newId(prefix = "id"): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function asNumber(value: unknown, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}
