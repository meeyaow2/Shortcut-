"use client";

import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";
import {
  GapNotice,
  RelatedResults,
  SearchResults,
  unknownWordsMessage,
} from "@/components/search/SearchResults";
import { knownGap } from "@/data/search-gaps";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/primitives";
import { PageHeader } from "@/components/ui/PageHeader";
import { NothingFound } from "@/components/visual/Diagrams";
import { ContextNotice } from "@/components/layout/ContextSwitch";
import { useContentContext } from "@/hooks/useLibrary";
import { bestMatchCount, searchDetailed } from "@/lib/search";
import { isBroad, PARTIAL_PAGE } from "@/lib/search-shared";
import { useEffect, useId, useState } from "react";
import { addSearch, searchesStore } from "@/lib/personal";

function Results() {
  const query = (useSearchParams().get("q") ?? "").trim();
  const context = useContentContext();
  const { results, highlight, corrected, total, partial, unknown } =
    searchDetailed(query, 50, context);
  const related = partial.slice(0, PARTIAL_PAGE);
  const gap = query ? knownGap(query) : undefined;
  const broad = isBroad(total);
  const unknownMessage = unknownWordsMessage(unknown);

  useEffect(() => {
    if (query) searchesStore.set((list) => addSearch(list, query));
  }, [query]);

  return (
    <>
      <PageHeader
        title={query ? `Results for “${query}”` : "Search"}
        // Saves this search, query included, so it can be run again from Saved. Nothing to save without a query.
        save={query.length > 0}
        saveTitle={`Search: “${query}”`}
        saveHref={`/search/?q=${encodeURIComponent(query)}`}
        lede={
          query
            ? total > 0
              ? `${total} ${total === 1 ? "result" : "results"}`
              : related.length > 0
                ? "No exact matches."
                : "No results."
            : "Search guidance, cheat sheets, design systems, updates, answers and resources. Press / anywhere to start."
        }
      >
        <RefineSearch key={query} query={query} />
      </PageHeader>
      <div className="max-w-3xl pt-4 empty:hidden">
        <ContextNotice>Results from other regions are hidden.</ContextNotice>
      </div>
      <div className="-mx-3 max-w-3xl pt-4 md:pt-6">
        {gap && <GapNotice gap={gap} />}
        {corrected.length > 0 && total > 0 && (
          <p className="mx-3 mb-4 text-ink-2">
            Nothing matched {corrected.map((c) => `“${c.from}”`).join(", ")}{" "}
            exactly, so these are matches for{" "}
            {corrected.map((c) => `“${c.to}”`).join(", ")}.
          </p>
        )}
        {total > 0 ? (
          <>
            <SearchResults
              key={`${query}|${context}`}
              results={results}
              terms={highlight}
              query={query}
              bestCount={bestMatchCount(total, "page")}
              broad={broad}
            />
            <RelatedResults
              hits={related}
              noExact={false}
              terms={highlight}
              query={query}
            />
          </>
        ) : related.length > 0 ? (
          <>
            {unknownMessage && (
              <p className="mx-3 mb-4 text-ink-2">{unknownMessage}</p>
            )}
            <RelatedResults
              hits={related}
              noExact
              terms={highlight}
              query={query}
            />
            <p className="mx-3 mt-4 text-ink-2">
              Not what you need?{" "}
              <Link
                href={`/ask?q=${encodeURIComponent(query)}`}
                className="font-medium text-accent underline underline-offset-4"
              >
                Ask UX instead
              </Link>{" "}
              or try fewer words.
            </p>
          </>
        ) : (
          query && (
            <div className="mx-3">
              <EmptyState
                visual={<NothingFound />}
                title="Nothing matches that search"
                headingLevel={2}
                action={
                  <ButtonLink href={`/ask?q=${encodeURIComponent(query)}`}>
                    Ask UX instead
                  </ButtonLink>
                }
              >
                {unknownMessage && <p className="mb-2">{unknownMessage}</p>}
                <p>
                  Search looks for every word you type. Try fewer words, a
                  pattern name such as “table”, or a source such as “WCAG”.
                </p>
              </EmptyState>
            </div>
          )
        )}
      </div>
    </>
  );
}

/** Change the search without going back to the header: the query is already filled in. */
function RefineSearch({ query }: { query: string }) {
  const router = useRouter();
  const [value, setValue] = useState(query);
  const id = useId();
  return (
    <form
      role="search"
      aria-label="Refine this search"
      className="max-w-3xl pt-4"
      onSubmit={(event) => {
        event.preventDefault();
        const next = value.trim();
        if (next) router.push(`/search/?q=${encodeURIComponent(next)}`);
      }}
    >
      <label htmlFor={id} className="sr-only">
        {query ? "Refine your search" : "Search Shortcut"}
      </label>
      <div className="flex gap-2">
        <input
          id={id}
          type="search"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          className="min-h-11 min-w-0 flex-1 rounded-sm border border-line-strong bg-paper px-3 text-ink md:min-h-10"
          enterKeyHint="search"
        />
        <button
          type="submit"
          className="min-h-11 shrink-0 rounded-sm border border-ink bg-ink px-4 text-sm font-medium text-paper hover:bg-accent-strong md:min-h-10"
        >
          Search
        </button>
      </div>
    </form>
  );
}

export default function SearchPage() {
  return (
    <div className="page">
      <Suspense>
        <Results />
      </Suspense>
    </div>
  );
}
