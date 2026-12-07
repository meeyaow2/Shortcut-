"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useContentContext } from "@/hooks/useLibrary";
import { contextLabels, contexts } from "@/lib/authority";
import { addSearch, searchesStore } from "@/lib/personal";
import { countHits, hitGroups, splitByContext, type SearchHit, type SearchResults as Results } from "@/lib/search-shared";
import { Highlight } from "./Highlight";

/** Region, source and content type, so a result's standing is clear before it is opened. */
function HitMeta({ hit }: { hit: SearchHit }) {
  const parts = [hit.context === "sg" ? contextLabels.sg : null, hit.source, hit.contentType].filter(Boolean);
  if (parts.length === 0) return null;
  return <span className="mt-0.5 block text-xs text-ink-3">{parts.join(" · ")}</span>;
}

interface HitProps {
  hit: SearchHit;
  terms?: string[];
  query?: string;
  onNavigate?: () => void;
}

function Hit({ hit, terms, query, onNavigate }: HitProps) {
  const className =
    "group flex items-baseline gap-3 rounded-sm px-3 py-2 outline-offset-[-2px] hover:bg-wash focus-visible:bg-wash";
  const remember = () => {
    // A search that led somewhere is worth offering again.
    if (query) searchesStore.set((list) => addSearch(list, query));
    onNavigate?.();
  };
  const content = (
    <>
      <span className="min-w-0 flex-1">
        <span className="block font-medium text-ink group-hover:text-accent">
          <Highlight text={hit.title} terms={terms} />
        </span>
        <span className="line-clamp-2 block text-sm text-ink-2">
          <Highlight text={hit.snippet ?? hit.detail} terms={terms} />
        </span>
        <HitMeta hit={hit} />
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
  results: Results;
  terms?: string[];
  query?: string;
  onNavigate?: () => void;
  region?: string;
}

/** Groups inside a `region` sit under that region's h2, so they take the next heading level and name the region in their label. */
function Groups({ results, terms, query, onNavigate, region }: GroupsProps) {
  const Heading = region ? "h3" : "h2";
  return (
    <div className="space-y-4">
      {hitGroups.map(({ type, label }) => {
        const hits = results[type];
        if (!hits || hits.length === 0) return null;
        return (
          <section key={type} aria-label={region ? `${region}: ${label}` : label}>
            <Heading className="px-3 pb-1 font-sans text-sm font-semibold tracking-normal text-ink-3">
              {label} <span className="font-normal">({hits.length})</span>
            </Heading>
            <ul>
              {hits.map((hit) => (
                <li key={`${hit.type}:${hit.id}`}>
                  <Hit hit={hit} terms={terms} query={query} onNavigate={onNavigate} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

interface SearchResultsProps {
  results: Results;
  /** Words to mark in titles and snippets. */
  terms?: string[];
  /** The query, remembered as a recent search when a result is opened. */
  query?: string;
  onNavigate?: () => void;
}

/**
 * Search results grouped by type. When the reader is looking at all regions
 * and a query matches more than one, results are split into Global and
 * Singapore blocks so the two can be compared.
 */
export function SearchResults({ results, terms, query, onNavigate }: SearchResultsProps) {
  const filter = useContentContext();
  const split = splitByContext(results);
  const regions = contexts.filter((context) => countHits(split[context]) > 0);

  if (filter !== "all" || regions.length < 2) return <Groups results={results} terms={terms} query={query} onNavigate={onNavigate} />;

  return (
    <div className="space-y-6">
      {regions.map((context) => (
        <section key={context} aria-label={`${contextLabels[context]} results`}>
          <h2 className="mx-3 mb-3 border-b-2 border-ink pb-2 font-display text-lg font-semibold">
            {contextLabels[context]} <span className="font-sans text-sm font-normal text-ink-3">({countHits(split[context])})</span>
          </h2>
          <Groups results={split[context]} terms={terms} query={query} onNavigate={onNavigate} region={contextLabels[context]} />
        </section>
      ))}
    </div>
  );
}
