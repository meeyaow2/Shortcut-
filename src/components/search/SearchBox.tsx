"use client";

import { Clock, Search, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { useContentContext } from "@/hooks/useLibrary";
import { useSearchModule } from "@/hooks/useSearch";
import { useStore } from "@/hooks/useStore";
import { addSearch, searchesStore } from "@/lib/personal";
import { bestMatchCount, PARTIAL_DROPDOWN } from "@/lib/search-shared";
import { suggestedSearches } from "@/data/suggestions";
import { Keycap } from "../ui/primitives";
import { GapNotice, RelatedResults, SearchResults, unknownWordsMessage } from "./SearchResults";


interface SearchBoxProps {
  /** "hero" floats results under the field; "palette" lays them out inline. */
  variant: "hero" | "palette";
  placeholder?: string;
  autoFocus?: boolean;
  /** Called after the user picks a result or submits. */
  onDone?: () => void;
  /** Shown at the right edge of the field. */
  hint?: ReactNode;
}

const FOCUSABLE = "[data-result], [data-option]";

/**
 * The search field with live grouped results, shared by Home and the command
 * palette. Arrow keys move between the field, suggestions and results; Escape
 * goes back to the field, then closes.
 */
export function SearchBox({ variant, placeholder = "Search patterns, WCAG, tools, templates…", autoFocus, onDone, hint }: SearchBoxProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(variant === "palette");
  const [started, setStarted] = useState(variant === "palette");
  const wrapper = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const recent = useStore(searchesStore);

  const mod = useSearchModule(started);
  const context = useContentContext();
  const trimmed = query.trim();
  const outcome = useMemo(
    () => (mod && trimmed ? mod.searchDetailed(trimmed, variant === "hero" ? 4 : 5, context) : null),
    [mod, trimmed, variant, context],
  );
  const total = outcome?.total ?? 0;
  const bestCount = bestMatchCount(total, "dropdown");
  const related = outcome?.partial.slice(0, PARTIAL_DROPDOWN) ?? [];
  // From the lazily loaded search module, so the list stays out of every page's bundle.
  const gap = mod && trimmed ? mod.knownGap(trimmed) : undefined;
  const unknownMessage = unknownWordsMessage(outcome?.unknown ?? []);
  const hasQuery = trimmed.length > 0;
  const showPanel = open;

  useEffect(() => {
    if (variant !== "hero" || !open) return;
    function onPointerDown(event: PointerEvent) {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [variant, open]);

  function go(q: string) {
    const value = q.trim();
    if (!value) return;
    searchesStore.set((list) => addSearch(list, value));
    setOpen(false);
    onDone?.();
    router.push(`/search?q=${encodeURIComponent(value)}`);
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    go(query);
  }

  function fill(value: string) {
    setQuery(value);
    setStarted(true);
    setOpen(true);
    input.current?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const items = [...(wrapper.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])];
    const index = items.indexOf(document.activeElement as HTMLElement);
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      (items[index + 1] ?? items[0])?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (index <= 0) input.current?.focus();
      else items[index - 1]?.focus();
    } else if (event.key === "Escape") {
      if (index >= 0) {
        // Back to the field first; a second Escape closes.
        event.preventDefault();
        event.stopPropagation();
        input.current?.focus();
      } else if (variant === "hero") {
        setOpen(false);
      }
    }
  }

  const optionClass =
    "flex min-h-10 w-full items-center gap-2 rounded-sm px-3 text-left text-[0.9375rem] text-ink-2 outline-offset-[-2px] hover:bg-wash hover:text-ink focus-visible:bg-wash";

  const startPanel = (
    <div className="grid gap-4 p-1 sm:grid-cols-2">
      {recent.length > 0 && (
        <section aria-label="Recent searches">
          <div className="flex items-center justify-between px-3 pb-1">
            <h2 className="font-sans text-sm font-semibold tracking-normal text-ink-3">Recent searches</h2>
            <button
              type="button"
              onClick={() => searchesStore.set([])}
              className="min-h-8 rounded-sm px-2 text-sm text-ink-2 underline underline-offset-4 hover:text-ink"
            >
              Clear
            </button>
          </div>
          <ul>
            {recent.map((q) => (
              <li key={q}>
                <button type="button" data-option onClick={() => fill(q)} className={optionClass}>
                  <Clock aria-hidden className="size-4 shrink-0 text-ink-3" />
                  {q}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section aria-label="Suggested searches">
        <h2 className="px-3 pb-1 font-sans text-sm font-semibold tracking-normal text-ink-3">Try</h2>
        <ul>
          {suggestedSearches.map((q) => (
            <li key={q}>
              <button type="button" data-option onClick={() => fill(q)} className={optionClass}>
                <Search aria-hidden className="size-4 shrink-0 text-ink-3" />
                {q}
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );

  const resultsPanel = !outcome ? (
    <p className="px-3 py-4 text-ink-2">Loading search…</p>
  ) : total > 0 ? (
    <>
      {gap && <GapNotice gap={gap} compact />}
      {outcome.corrected.length > 0 && (
        <p className="px-3 pb-2 text-sm text-ink-2">
          Showing matches for {outcome.corrected.map((c) => `“${c.to}”`).join(", ")}. Nothing matched{" "}
          {outcome.corrected.map((c) => `“${c.from}”`).join(", ")} exactly.
        </p>
      )}
      <SearchResults results={outcome.results} terms={outcome.highlight} query={trimmed} onNavigate={onDone} bestCount={bestCount} />
      <RelatedResults hits={related} noExact={false} terms={outcome.highlight} query={trimmed} onNavigate={onDone} />
      <Link
        href={`/search?q=${encodeURIComponent(trimmed)}`}
        onClick={() => {
          searchesStore.set((list) => addSearch(list, trimmed));
          onDone?.();
        }}
        data-result
        className="mt-2 block rounded-sm px-3 py-2 text-sm font-medium text-accent hover:bg-wash"
      >
        See all results for “{trimmed}”
      </Link>
    </>
  ) : related.length > 0 ? (
    <>
      {gap && <GapNotice gap={gap} compact />}
      <p className="px-3 pb-2 text-sm text-ink-2">
        No exact matches. Showing related guidance.{unknownMessage && ` ${unknownMessage}`}
      </p>
      <RelatedResults hits={related} noExact terms={outcome.highlight} query={trimmed} onNavigate={onDone} />
      <Link
        href={`/ask?q=${encodeURIComponent(trimmed)}`}
        onClick={onDone}
        data-result
        className="mt-2 block rounded-sm px-3 py-2 text-sm font-medium text-accent hover:bg-wash"
      >
        Ask it as a question instead
      </Link>
    </>
  ) : (
    <div className="px-3 py-4 text-ink-2">
      {gap && <p className="mb-1 font-medium text-ink">Shortcut does not cover {gap.topic} yet.</p>}
      <p>Nothing matches “{trimmed}”.{unknownMessage && ` ${unknownMessage}`}</p>
      <p className="mt-1 text-sm">
        Try one word, a pattern name such as “table”, or a source such as “WCAG”. Or{" "}
        <Link href={`/ask?q=${encodeURIComponent(trimmed)}`} onClick={onDone} data-result className="font-medium text-accent underline underline-offset-4">
          ask it as a question
        </Link>
        .
      </p>
    </div>
  );

  const panel = showPanel && (hasQuery || variant === "palette" || recent.length > 0 || variant === "hero") && (
    <div
      id={`search-panel-${variant}`}
      className={
        variant === "hero"
          ? "pop-in absolute inset-x-0 top-full z-20 mt-2 max-h-[60vh] overflow-y-auto rounded-lg border border-line-strong bg-paper p-2 shadow-[0_16px_40px_-20px_rgb(20_23_31/0.35)]"
          : "max-h-[60vh] overflow-y-auto border-t border-line p-2"
      }
    >
      {hasQuery ? resultsPanel : startPanel}
    </div>
  );

  return (
    <div ref={wrapper} className="relative" onKeyDown={onKeyDown}>
      <form role="search" onSubmit={onSubmit}>
        <label className="sr-only" htmlFor={`search-${variant}`}>
          Search Shortcut
        </label>
        <div
          className={`flex items-center gap-3 bg-paper px-4 ${
            variant === "hero" ? "h-14 rounded-lg border-2 border-ink focus-within:border-accent" : "h-14"
          }`}
        >
          <Search aria-hidden className="size-5 shrink-0 text-ink-3" />
          <input
            ref={input}
            id={`search-${variant}`}
            type="search"
            value={query}
            autoFocus={autoFocus}
            autoComplete="off"
            placeholder={placeholder}
            aria-controls={panel ? `search-panel-${variant}` : undefined}
            aria-describedby={`search-help-${variant}`}
            onChange={(event) => {
              setQuery(event.target.value);
              setStarted(true);
              setOpen(true);
            }}
            onFocus={() => {
              setStarted(true);
              setOpen(true);
            }}
            className="h-full min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-ink-3 [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => fill("")}
              className="-mr-2 inline-flex size-10 items-center justify-center rounded-sm text-ink-3 hover:bg-wash hover:text-ink"
            >
              <X aria-hidden className="size-4" />
              <span className="sr-only">Clear search</span>
            </button>
          )}
          {hint ?? (
            <span className="hidden sm:block">
              <Keycap>/</Keycap>
            </span>
          )}
        </div>
      </form>
      <p id={`search-help-${variant}`} className="sr-only">
        Use the down arrow to move into suggestions and results.
      </p>
      {/* Tells screen-reader users how many results the live list holds. */}
      <p role="status" className="sr-only">
        {hasQuery && gap ? `Shortcut does not cover ${gap.topic} yet. ` : ""}
        {hasQuery && outcome
          ? total === 0 && related.length > 0
            ? `No exact matches. ${related.length} related result${related.length === 1 ? "" : "s"}`
            : `${total} result${total === 1 ? "" : "s"}${bestCount > 0 ? `, best ${bestCount} first` : ""}${related.length > 0 ? `, plus ${related.length} related` : ""}`
          : ""}
      </p>
      {panel}
    </div>
  );
}
