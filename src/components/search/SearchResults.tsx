"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";
import { useContentContext } from "@/hooks/useLibrary";
import { contextLabels } from "@/lib/authority";
import { addSearch, searchesStore } from "@/lib/personal";
import {
  displayLayout,
  emptyResults,
  hitGroups,
  shownInGroup,
  type DisplayGroup,
  type HitType,
  type SearchHit,
  type SearchResults as Results,
} from "@/lib/search-shared";
import type { KnownGap } from "@/data/search-gaps";
import { Highlight } from "./Highlight";
import { toneFor } from "@/data/areas";

/** Region, source and content type, so a result's standing is clear before it is opened. */
function HitMeta({ hit, showType }: { hit: SearchHit; showType?: boolean }) {
  // In Best matches, results are out of their groups, so each names its group.
  const type = showType ? hitGroups.find((g) => g.type === hit.type)?.label : null;
  // Related guidance says plainly which of the reader's words it lacks.
  const lacks = hit.missing?.length ? `Missing: ${hit.missing.join(", ")}` : null;
  const parts = [lacks, type, hit.context === "sg" ? contextLabels.sg : null, hit.source, hit.contentType].filter(Boolean);
  if (parts.length === 0) return null;
  const tone = hit.external ? undefined : toneFor(hit.href);
  return (
    <span className="mt-0.5 flex items-center gap-1.5 text-xs text-ink-3">
      {tone && <span aria-hidden className={`hit-key tone-${tone}`} />}
      {parts.join(" · ")}
    </span>
  );
}

interface HitProps {
  hit: SearchHit;
  terms?: string[];
  query?: string;
  onNavigate?: () => void;
  showType?: boolean;
}

function Hit({ hit, terms, query, onNavigate, showType }: HitProps) {
  const className = "group flex items-baseline gap-3 rounded-sm px-3 py-1.5 outline-offset-[-2px] hover:bg-wash focus-visible:bg-wash md:py-2";
  const remember = () => {
    // A search that led somewhere is worth offering again.
    if (query) searchesStore.set((list) => addSearch(list, query));
    onNavigate?.();
  };
  const content = (
    <>
      <span className="min-w-0 flex-1">
        <span className="block font-medium text-accent underline-offset-4 group-hover:underline">
          <Highlight text={hit.title} terms={terms} />
        </span>
        <span className="line-clamp-1 text-sm text-ink-2 md:line-clamp-2">
          <Highlight text={hit.snippet ?? hit.detail} terms={terms} />
        </span>
        <HitMeta hit={hit} showType={showType} />
      </span>
      {hit.external && <ArrowUpRight aria-hidden className="size-4 shrink-0 self-center text-ink-3" />}
    </>
  );

  if (hit.external) {
    return (
      <a href={hit.href} target="_blank" rel="noreferrer" className={className} onClick={remember} data-result>
        {content}
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={hit.href} className={className} onClick={remember} data-result>
      {content}
    </Link>
  );
}

interface GroupsProps {
  groups: DisplayGroup[];
  terms?: string[];
  query?: string;
  onNavigate?: () => void;
  region?: string;
  /** Sits under another h2 (such as "More results"), so groups take h3. */
  nested?: boolean;
  /** Show each group's top results with a button for the rest. See shownInGroup. */
  broad?: boolean;
}

/** Groups inside a `region` sit under that region's h2, so they take the next heading level and name the region in their label. */
function Groups({ groups, terms, query, onNavigate, region, nested, broad = false }: GroupsProps) {
  const Heading = region || nested ? "h3" : "h2";
  return (
    <div className="space-y-4">
      {groups.map((group) => (
        <Group key={group.type} group={group} Heading={Heading} region={region} broad={broad} terms={terms} query={query} onNavigate={onNavigate} />
      ))}
    </div>
  );
}

interface GroupProps {
  group: DisplayGroup;
  Heading: "h2" | "h3";
  region?: string;
  broad: boolean;
  terms?: string[];
  query?: string;
  onNavigate?: () => void;
}

function Group({ group: { label, hits }, Heading, region, broad, terms, query, onNavigate }: GroupProps) {
  const [expanded, setExpanded] = useState(false);
  const listId = useId();
  const limit = shownInGroup(hits.length, broad);
  const collapsible = limit < hits.length;
  const visible = collapsible && !expanded ? hits.slice(0, limit) : hits;
  const name = region ? `${region}: ${label}` : label;
  return (
    <section aria-label={name}>
      <Heading className="px-3 pb-1 font-sans text-sm font-semibold tracking-normal text-ink-3">
        {label} <span className="font-normal">({hits.length})</span>
      </Heading>
      <ul id={listId}>
        {visible.map((hit) => (
          <li key={`${hit.type}:${hit.id}`}>
            <Hit hit={hit} terms={terms} query={query} onNavigate={onNavigate} />
          </li>
        ))}
      </ul>
      {collapsible && (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => setExpanded((v) => !v)}
          className="mx-3 mt-1 min-h-11 rounded-sm text-sm font-medium text-accent underline-offset-4 hover:underline md:min-h-8"
        >
          {expanded ? `Show fewer ${label.toLowerCase()}` : `Show all ${hits.length} ${label.toLowerCase()}`}
          {region && <span className="sr-only"> ({region})</span>}
        </button>
      )}
    </section>
  );
}

interface SearchResultsProps {
  results: Results;
  /** Words to mark in titles and snippets. */
  terms?: string[];
  /** The query, remembered as a recent search when a result is opened. */
  query?: string;
  onNavigate?: () => void;
  /** How many Best matches to show above the groups; 0 for none. See bestMatchCount. */
  bestCount?: number;
  /** Many results: collapse groups and offer a filter by type. Search page only. */
  broad?: boolean;
}

/**
 * Search results grouped by type, with an optional Best matches list first.
 * When the reader is looking at all regions and a query matches more than
 * one, the rest are split into Global and Singapore blocks so the two can be
 * compared. The layout comes from `displayLayout`, which the search
 * benchmark also uses.
 *
 * With `broad`, each group shows its top results with a "Show all" button,
 * and a filter by type narrows the list to one kind of content.
 */
export function SearchResults({ results, terms, query, onNavigate, bestCount = 0, broad = false }: SearchResultsProps) {
  const filter = useContentContext();
  const [only, setOnly] = useState<HitType | "all">("all");
  const filterId = useId();
  const present = hitGroups.filter((g) => results[g.type].length > 0);
  const total = present.reduce((sum, g) => sum + results[g.type].length, 0);
  const filtering = broad && only !== "all" && results[only].length > 0;
  const shownResults = filtering ? { ...emptyResults(), [only]: results[only] } : results;
  const { best, blocks } = displayLayout(shownResults, filter, filtering ? 0 : bestCount);
  const split = !(blocks.length === 1 && blocks[0].context === null);
  const onlyLabel = filtering ? hitGroups.find((g) => g.type === only)!.label : "";

  return (
    <div className="space-y-4 md:space-y-6">
      {broad && present.length > 2 && (
        // A select, not a row of buttons: broad results can span 15 or more types, which as buttons pushed results off a phone screen.
        <div className="flex flex-wrap items-center gap-2 px-3">
          <label htmlFor={filterId} className="text-sm font-semibold text-ink">
            Show
          </label>
          <select
            id={filterId}
            value={filtering ? only : "all"}
            onChange={(event) => setOnly(event.target.value as HitType | "all")}
            className="min-h-11 max-w-full rounded-sm border border-line-strong bg-paper px-2 text-sm text-ink md:min-h-9"
          >
            <option value="all">All types ({total})</option>
            {present.map((g) => (
              <option key={g.type} value={g.type}>
                {g.label} ({results[g.type].length})
              </option>
            ))}
          </select>
          <p role="status" className="sr-only">
            {filtering ? `Showing ${results[only].length} of ${total}: ${onlyLabel}` : ""}
          </p>
        </div>
      )}
      {best.length > 0 && (
        <section aria-label="Best matches">
          <h2 className="px-3 pb-1 font-sans text-sm font-semibold tracking-normal text-ink">
            Best matches <span className="font-normal text-ink-3">({best.length})</span>
          </h2>
          <ul>
            {best.map((hit) => (
              <li key={`${hit.type}:${hit.id}`}>
                <Hit hit={hit} terms={terms} query={query} onNavigate={onNavigate} showType />
              </li>
            ))}
          </ul>
        </section>
      )}
      {!split
        ? blocks[0] &&
          blocks[0].groups.length > 0 && (
            <div>
              {best.length > 0 && <h2 className="sr-only">More results</h2>}
              <Groups groups={blocks[0].groups} terms={terms} query={query} onNavigate={onNavigate} nested={best.length > 0} broad={broad && !filtering} />
            </div>
          )
        : blocks.map(({ context, total: blockTotal, groups }) => {
            const label = contextLabels[context!];
            return (
              <section key={context} aria-label={`${label} results`}>
                <h2 className="mx-3 mb-3 border-b-2 border-ink pb-2 font-display text-lg font-semibold">
                  {label} <span className="font-sans text-sm font-normal text-ink-3">({blockTotal})</span>
                </h2>
                <Groups groups={groups} terms={terms} query={query} onNavigate={onNavigate} region={label} broad={broad && !filtering} />
              </section>
            );
          })}
    </div>
  );
}

interface RelatedResultsProps {
  hits: SearchHit[];
  /** True when nothing matched every word, so these are all there is. */
  noExact: boolean;
  terms?: string[];
  query?: string;
  onNavigate?: () => void;
}

/**
 * Related guidance: partial matches, shown below any exact results and
 * labelled so they are never mistaken for an answer. Each result names the
 * word it does not mention.
 */
export function RelatedResults({ hits, noExact, terms, query, onNavigate }: RelatedResultsProps) {
  if (hits.length === 0) return null;
  return (
    <section aria-label="Related guidance" className={noExact ? "" : "mt-4 border-t border-line pt-3 md:mt-6 md:pt-4"}>
      <h2 className="px-3 pb-1 font-sans text-sm font-semibold tracking-normal text-ink">
        Related guidance <span className="font-normal">({hits.length})</span>
      </h2>
      <p className="px-3 pb-2 text-sm text-ink-2">Matches some of your words, not all.</p>
      <ul>
        {hits.map((hit) => (
          <li key={`${hit.type}:${hit.id}`}>
            <Hit hit={hit} terms={terms} query={query} onNavigate={onNavigate} showType />
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Says plainly that Shortcut has no guidance on a topic, so nearby results are not mistaken for an answer. */
export function GapNotice({ gap, compact }: { gap: KnownGap; compact?: boolean }) {
  if (compact) return <p className="px-3 pb-2 text-sm font-medium text-ink">Shortcut does not cover {gap.topic} yet.</p>;
  return (
    <div role="note" className="mx-3 mb-6 rounded-md border border-line-strong bg-wash px-4 py-3">
      <p className="font-semibold text-ink">Shortcut does not cover {gap.topic} yet.</p>
      {gap.note && <p className="mt-1 text-sm text-ink-2">{gap.note}</p>}
      {gap.nearest && (
        <p className="mt-2 text-sm">
          Nearest:{" "}
          <Link href={gap.nearest.href} className="font-medium text-accent underline underline-offset-4">
            {gap.nearest.label}
          </Link>
        </p>
      )}
    </div>
  );
}

/** "Nothing on Shortcut mentions “zzqxv”." for words that appear nowhere, even allowing for typos. */
export function unknownWordsMessage(unknown: string[]): string | null {
  if (unknown.length === 0) return null;
  return `Nothing on Shortcut mentions ${unknown.map((w) => `“${w}”`).join(" or ")}.`;
}
