import { asArray, asRecord, asString, createStore } from "./local.ts";

/**
 * The reader's own things: saved pages, recently viewed pages, recent
 * searches and display preferences. All local to this browser.
 */

export type ResourceType = "reference" | "pattern" | "tool" | "checklist" | "template" | "guide";
export type Level = "beginner" | "intermediate" | "advanced";

export const resourceTypeLabels: Record<ResourceType, string> = {
  reference: "Reference",
  pattern: "Pattern comparison",
  tool: "Tool",
  checklist: "Checklist",
  template: "Template",
  guide: "Practical guide",
};

export const levelLabels: Record<Level, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

export interface SavedPage {
  href: string;
  title: string;
  /** ISO timestamp. */
  at: string;
}

export const MAX_RECENT = 12;
export const MAX_SEARCHES = 8;
export const MAX_SAVED = 200;

function asPage(raw: unknown): SavedPage | null {
  const r = asRecord(raw);
  const href = asString(r.href);
  if (!href.startsWith("/")) return null;
  return { href, title: asString(r.title, href).slice(0, 200), at: asString(r.at) };
}

/** Pages shown without the base path, without a query string unless it is a search, and without a trailing slash. */
export function normaliseHref(href: string): string {
  const [path] = href.split("#");
  const clean = path.replace(/\/+$/, "") || "/";
  return clean;
}

export function toggleSaved(list: SavedPage[], page: Omit<SavedPage, "at">, now = new Date()): SavedPage[] {
  const href = normaliseHref(page.href);
  if (list.some((p) => p.href === href)) return list.filter((p) => p.href !== href);
  return [{ href, title: page.title, at: now.toISOString() }, ...list].slice(0, MAX_SAVED);
}

export function addRecent(list: SavedPage[], page: Omit<SavedPage, "at">, now = new Date()): SavedPage[] {
  const href = normaliseHref(page.href);
  return [{ href, title: page.title, at: now.toISOString() }, ...list.filter((p) => p.href !== href)].slice(0, MAX_RECENT);
}

export function addSearch(list: string[], query: string): string[] {
  const q = query.trim().replace(/\s+/g, " ").slice(0, 80);
  if (!q) return list;
  return [q, ...list.filter((s) => s.toLowerCase() !== q.toLowerCase())].slice(0, MAX_SEARCHES);
}

export const savedStore = createStore<SavedPage[]>("shortcut.saved.v1", [], (raw) => asArray(raw, asPage));
export const recentStore = createStore<SavedPage[]>("shortcut.recent.v1", [], (raw) => asArray(raw, asPage).slice(0, MAX_RECENT));
export const searchesStore = createStore<string[]>("shortcut.searches.v1", [], (raw) =>
  asArray(raw, (s) => (typeof s === "string" && s.trim() ? s : null)).slice(0, MAX_SEARCHES),
);

export interface Preferences {
  /** Experience level the library is filtered to; "all" shows everything. */
  level: Level | "all";
  /** Resource type the library is filtered to; "all" shows everything. */
  type: ResourceType | "all";
}

const LEVELS = ["beginner", "intermediate", "advanced"];
const TYPES = Object.keys(resourceTypeLabels);

export const prefsStore = createStore<Preferences>("shortcut.prefs.v1", { level: "all", type: "all" }, (raw) => {
  const r = asRecord(raw);
  return {
    level: LEVELS.includes(r.level as string) ? (r.level as Level) : "all",
    type: TYPES.includes(r.type as string) ? (r.type as ResourceType) : "all",
  };
});
