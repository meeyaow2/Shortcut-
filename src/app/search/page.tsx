"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { SearchResults } from "@/components/search/SearchResults";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState, PageHeader } from "@/components/ui/primitives";
import { NothingFound } from "@/components/visual/Diagrams";
import { ContextNotice } from "@/components/layout/ContextSwitch";
import { useContentContext } from "@/hooks/useLibrary";
import { bestMatchCount, searchDetailed } from "@/lib/search";
import { useEffect } from "react";
import { addSearch, searchesStore } from "@/lib/personal";

function Results() {
  const query = (useSearchParams().get("q") ?? "").trim();
  const context = useContentContext();
  const { results, highlight, corrected, total } = searchDetailed(query, 50, context);

  useEffect(() => {
    if (query) searchesStore.set((list) => addSearch(list, query));
  }, [query]);

  return (
    <>
      <PageHeader
        title={query ? `Results for “${query}”` : "Search"}
        lede={
          query
            ? `${total} ${total === 1 ? "match" : "matches"} across guidance, cheat sheets, design systems, updates, answers and resources.`
            : "Press / anywhere to search guidance, cheat sheets, design systems, updates, answers and resources."
        }
      />
      <div className="max-w-3xl pt-6">
        <ContextNotice>Results from other regions are hidden.</ContextNotice>
      </div>
      <div className="-mx-3 max-w-3xl pt-6">
        {corrected.length > 0 && total > 0 && (
          <p className="mx-3 mb-4 text-ink-2">
            Nothing matched {corrected.map((c) => `“${c.from}”`).join(", ")} exactly, so these are matches for{" "}
            {corrected.map((c) => `“${c.to}”`).join(", ")}.
          </p>
        )}
        {total > 0 ? (
          <SearchResults results={results} terms={highlight} query={query} bestCount={bestMatchCount(total, "page")} />
        ) : (
          query && (
            <div className="mx-3">
              <EmptyState
                visual={<NothingFound />}
                title="Nothing matches that search"
                action={<ButtonLink href={`/ask?q=${encodeURIComponent(query)}`}>Ask UX instead</ButtonLink>}
              >
                Search looks for every word you type. Try fewer words, a pattern name such as “table”, or a source
                such as “WCAG”.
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
