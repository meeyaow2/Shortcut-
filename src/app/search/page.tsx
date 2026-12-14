"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";
import { GapNotice, RelatedResults, SearchResults, unknownWordsMessage } from "@/components/search/SearchResults";
import { knownGap } from "@/data/search-gaps";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState, PageHeader } from "@/components/ui/primitives";
import { NothingFound } from "@/components/visual/Diagrams";
import { ContextNotice } from "@/components/layout/ContextSwitch";
import { useContentContext } from "@/hooks/useLibrary";
import { bestMatchCount, searchDetailed } from "@/lib/search";
import { PARTIAL_PAGE } from "@/lib/search-shared";
import { useEffect } from "react";
import { addSearch, searchesStore } from "@/lib/personal";

function Results() {
  const query = (useSearchParams().get("q") ?? "").trim();
  const context = useContentContext();
  const { results, highlight, corrected, total, partial, unknown } = searchDetailed(query, 50, context);
  const related = partial.slice(0, PARTIAL_PAGE);
  const gap = query ? knownGap(query) : undefined;
  const unknownMessage = unknownWordsMessage(unknown);

  useEffect(() => {
    if (query) searchesStore.set((list) => addSearch(list, query));
  }, [query]);

  return (
    <>
      <PageHeader
        title={query ? `Results for “${query}”` : "Search"}
        lede={
          query && total === 0 && related.length > 0
            ? "No exact matches. Showing related guidance."
            : query
            ? `${total} ${total === 1 ? "match" : "matches"} across guidance, cheat sheets, design systems, updates, answers and resources.`
            : "Press / anywhere to search guidance, cheat sheets, design systems, updates, answers and resources."
        }
      />
      <div className="max-w-3xl pt-6">
        <ContextNotice>Results from other regions are hidden.</ContextNotice>
      </div>
      <div className="-mx-3 max-w-3xl pt-6">
        {gap && <GapNotice gap={gap} />}
        {corrected.length > 0 && total > 0 && (
          <p className="mx-3 mb-4 text-ink-2">
            Nothing matched {corrected.map((c) => `“${c.from}”`).join(", ")} exactly, so these are matches for{" "}
            {corrected.map((c) => `“${c.to}”`).join(", ")}.
          </p>
        )}
        {total > 0 ? (
          <>
            <SearchResults results={results} terms={highlight} query={query} bestCount={bestMatchCount(total, "page")} />
            <RelatedResults hits={related} noExact={false} terms={highlight} query={query} />
          </>
        ) : related.length > 0 ? (
          <>
            {unknownMessage && <p className="mx-3 mb-4 text-ink-2">{unknownMessage}</p>}
            <RelatedResults hits={related} noExact terms={highlight} query={query} />
            <p className="mx-3 mt-6 text-ink-2">
              Not what you need?{" "}
              <Link href={`/ask?q=${encodeURIComponent(query)}`} className="font-medium text-accent underline underline-offset-4">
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
                action={<ButtonLink href={`/ask?q=${encodeURIComponent(query)}`}>Ask UX instead</ButtonLink>}
              >
                {unknownMessage && <p className="mb-2">{unknownMessage}</p>}
                <p>
                  Search looks for every word you type. Try fewer words, a pattern name such as “table”, or a source
                  such as “WCAG”.
                </p>
              </EmptyState>
            </div>
          )
        )}
      </div>
    </>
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
