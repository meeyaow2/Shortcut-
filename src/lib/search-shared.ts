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
  /** How well the item matched the query; higher is better. Set by search. */
  score?: number;
  /** For related guidance (partial matches): the query words this item does not match. */
  missing?: string[];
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

/** How many related-guidance results (partial matches) the search page and the dropdown show. */
export const PARTIAL_PAGE = 10;
export const PARTIAL_DROPDOWN = 3;

/**
 * Best matches: a short list above the groups, drawn from any group.
 *
 * It takes the results whose score is at least BEST_BAND of the top score
 * (dropping items that only mention a word in passing) and keeps them in the
 * usual display order, which puts things people act on (patterns, tools,
 * cheat sheets) ahead of prompts, answers and news. Pure score order was
 * tried and rejected: it let loosely related items that happen to repeat the
 * query words in their titles push the most useful result down.
 */
export const BEST_BAND = 0.5;

/** How many Best matches to show: none for a handful of results, otherwise 3, or up to 5 on the page when there are many. */
export function bestMatchCount(total: number, surface: "page" | "dropdown"): number {
  if (total < 4) return 0;
  if (surface === "dropdown") return 3;
  return Math.min(5, Math.max(3, Math.floor(total / 3)));
}

export interface DisplayLayout {
  best: SearchHit[];
  /** The remaining results, with Best matches taken out so nothing is listed twice. */
  blocks: DisplayBlock[];
}

export function displayLayout(results: SearchResults, filter: ContextFilter = "all", bestCount = 0): DisplayLayout {
  if (bestCount <= 0) return { best: [], blocks: displayBlocks(results, filter) };
  const order = displayBlocks(results, filter).flatMap((block) => block.groups.flatMap((group) => group.hits));
  const top = Math.max(0, ...order.map((hit) => hit.score ?? 0));
  const best = order.filter((hit) => (hit.score ?? 0) >= BEST_BAND * top).slice(0, bestCount);
  const rest = emptyResults();
  for (const type of Object.keys(results) as HitType[]) rest[type] = results[type].filter((hit) => !best.includes(hit));
  return { best, blocks: displayBlocks(rest, filter) };
}

/**
 * Broad results. Above BROAD_ABOVE matches, the search page shows each
 * group's top COLLAPSED_SIZE results with a "Show all" button, and offers a
 * filter by type. A group is only collapsed when that hides at least two
 * results: hiding one would save no space. Presentation only: what matches
 * and in which order is unchanged.
 */
export const BROAD_ABOVE = 50;
export const COLLAPSED_SIZE = 2;

export function isBroad(total: number): boolean {
  return total > BROAD_ABOVE;
}

/** How many of a group's results show before it is expanded. */
export function shownInGroup(count: number, broad: boolean): number {
  return broad && count > COLLAPSED_SIZE + 1 ? COLLAPSED_SIZE : count;
}

/**
 * Results in the order a reader meets them on screen before expanding any
 * group, then the hidden ones. With `broad` false this is displayOrder.
 */
export function visibleOrder(results: SearchResults, filter: ContextFilter = "all", bestCount = 0, broad = false): { shown: SearchHit[]; hidden: SearchHit[] } {
  const { best, blocks } = displayLayout(results, filter, bestCount);
  const shown = [...best];
  const hidden: SearchHit[] = [];
  for (const group of blocks.flatMap((block) => block.groups)) {
    const n = shownInGroup(group.hits.length, broad);
    shown.push(...group.hits.slice(0, n));
    hidden.push(...group.hits.slice(n));
  }
  return { shown, hidden };
}

/** Every result in the order a reader meets it on screen, Best matches first. */
export function displayOrder(results: SearchResults, filter: ContextFilter = "all", bestCount = 0): SearchHit[] {
  const { best, blocks } = displayLayout(results, filter, bestCount);
  return [...best, ...blocks.flatMap((block) => block.groups.flatMap((group) => group.hits))];
}
