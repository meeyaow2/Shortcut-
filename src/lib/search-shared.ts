import type { Context, ContextFilter } from "@/types";

// Types and helpers for search results. Kept apart from search.ts, which holds
// the whole index, so components that only display results stay small.

export type HitType =
  | "page"
  | "pattern"
  | "designtool"
  | "cheatsheet"
  | "guidance"
  | "practice"
  | "method"
  | "situation"
  | "enterprise"
  | "template"
  | "check"
  | "explorer"
  | "system"
  | "figma"
  | "workflow"
  | "prompt"
  | "tool"
  | "answer"
  | "update"
  | "resource";

export interface SearchHit {
  type: HitType;
  id: string;
  title: string;
  detail: string;
  href: string;
  external?: boolean;
  /** Region the item belongs to. */
  context: Context;
  /** Short source name, when the item has a single source. */
  source?: string;
  /** Control, Guideline, Component or Foundation, for guidance. */
  contentType?: string;
  /** The part of the item's text that matched, for showing under the title. */
  snippet?: string;
}

// The order groups appear in: things people act on first, news last.
export const hitGroups: { type: HitType; label: string }[] = [
  { type: "page", label: "Sections" },
  { type: "pattern", label: "Pattern decisions" },
  { type: "designtool", label: "Design tools" },
  { type: "cheatsheet", label: "Cheat sheets" },
  { type: "guidance", label: "Singapore guidance" },
  { type: "practice", label: "UX research and practice" },
  { type: "method", label: "Research methods" },
  { type: "situation", label: "Design in practice" },
  { type: "enterprise", label: "Enterprise UX" },
  { type: "template", label: "Templates" },
  { type: "check", label: "Design checks and reviews" },
  { type: "explorer", label: "Design systems compared" },
  { type: "system", label: "Design System Library" },
  { type: "figma", label: "Figma Guide" },
  { type: "workflow", label: "AI and design" },
  { type: "prompt", label: "Prompts" },
  { type: "tool", label: "AI tools" },
  { type: "answer", label: "Ask UX" },
  { type: "update", label: "Updates" },
  { type: "resource", label: "External resources" },
];

export type SearchResults = Record<HitType, SearchHit[]>;

export function emptyResults(): SearchResults {
  return Object.fromEntries(hitGroups.map((g) => [g.type, []])) as unknown as SearchResults;
}

/** The same results, split by region, for showing Global and Singapore side by side. */
export function splitByContext(results: SearchResults): Record<Context, SearchResults> {
  const split: Record<Context, SearchResults> = { global: emptyResults(), sg: emptyResults() };
  for (const type of Object.keys(results) as HitType[]) {
    for (const hit of results[type]) split[hit.context][type].push(hit);
  }
  return split;
}

export function countHits(results: SearchResults): number {
  return Object.values(results).reduce((total, hits) => total + hits.length, 0);
}

/** Regions in the order the results page shows them. Matches `contexts` in authority.ts. */
const regionOrder: Context[] = ["global", "sg"];

export interface DisplayGroup {
  type: HitType;
  label: string;
  hits: SearchHit[];
}

export interface DisplayBlock {
  /** The region heading, or null when results are not split by region. */
  context: Context | null;
  total: number;
  groups: DisplayGroup[];
}

/**
 * How results are laid out on screen. When the reader is looking at all
 * regions and both have results, Global and Singapore get a block each;
 * otherwise there is one block. Within a block, groups follow `hitGroups`.
 *
 * The results component renders exactly these blocks, and the search
 * benchmark reads `displayOrder`, so the two cannot drift apart.
 */
export function displayBlocks(results: SearchResults, filter: ContextFilter = "all"): DisplayBlock[] {
  const toGroups = (r: SearchResults): DisplayGroup[] =>
    hitGroups.map(({ type, label }) => ({ type, label, hits: r[type] ?? [] })).filter((g) => g.hits.length > 0);
  const split = splitByContext(results);
  const regions = regionOrder.filter((context) => countHits(split[context]) > 0);
  if (filter !== "all" || regions.length < 2) return [{ context: null, total: countHits(results), groups: toGroups(results) }];
  return regions.map((context) => ({ context, total: countHits(split[context]), groups: toGroups(split[context]) }));
}

/** Every result in the order a reader meets it on screen. */
export function displayOrder(results: SearchResults, filter: ContextFilter = "all"): SearchHit[] {
  return displayBlocks(results, filter).flatMap((block) => block.groups.flatMap((group) => group.hits));
}
