"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type Ref } from "react";
import { getCatalogItem } from "@/data/catalog";
import { useHydrated, useStore } from "@/hooks/useStore";
import { formatDate } from "@/lib/dates";
import { prefsStore, recentStore, resourceTypeLabels, savedStore, searchesStore, toggleSaved, type ResourceType, type SavedPage } from "@/lib/personal";
import { FilterGroup } from "../ui/primitives";

function PageRow({ page, onRemove, removeLabel, removeRef }: { page: SavedPage; onRemove?: () => void; removeLabel?: string; removeRef?: Ref<HTMLButtonElement> }) {
  const item = getCatalogItem(page.href);
  return (
    <li className="flex items-start gap-3 py-3">
      <div className="min-w-0 flex-1">
        <Link href={page.href} className="font-medium underline decoration-line-strong underline-offset-4 hover:text-accent hover:decoration-accent">
          {page.title}
        </Link>
        <p className="text-sm text-ink-3">
          {item ? `${resourceTypeLabels[item.type]} · ` : ""}
          {page.at ? formatDate(page.at.slice(0, 10)) : ""}
        </p>
      </div>
      {onRemove && (
        <button ref={removeRef} type="button" onClick={onRemove} className="inline-flex min-h-10 items-center gap-1 rounded-sm px-2 text-sm text-ink-2 hover:bg-wash hover:text-ink">
          <X aria-hidden className="size-4" />
          {removeLabel ?? "Remove"}
          <span className="sr-only"> {page.title}</span>
        </button>
      )}
    </li>
  );
}

const typeOptions = [{ value: "all" as const, label: "All" }, ...Object.entries(resourceTypeLabels).map(([value, label]) => ({ value: value as ResourceType, label }))];

/** Where focus goes after a removal, once the list has re-rendered. */
type FocusTarget = { href: string } | "status" | "empty";

export function SavedList() {
  const hydrated = useHydrated();
  const saved = useStore(savedStore);
  const prefs = useStore(prefsStore);
  const [announcement, setAnnouncement] = useState("");
  const removeButtons = useRef(new Map<string, HTMLButtonElement>());
  const statusRef = useRef<HTMLParagraphElement>(null);
  const emptyRef = useRef<HTMLParagraphElement>(null);
  const pendingFocus = useRef<FocusTarget | null>(null);
  const visible = saved.filter((page) => prefs.type === "all" || getCatalogItem(page.href)?.type === prefs.type);

  // Move focus after the removed row has gone, so it never falls back to the top of the page.
  useEffect(() => {
    const target = pendingFocus.current;
    if (!target) return;
    pendingFocus.current = null;
    if (target === "empty") emptyRef.current?.focus();
    else if (target === "status") statusRef.current?.focus();
    else removeButtons.current.get(target.href)?.focus();
  }, [saved]);

  function remove(page: SavedPage) {
    const index = visible.findIndex((p) => p.href === page.href);
    const remaining = visible.filter((p) => p.href !== page.href);
    const left = saved.length - 1;
    // The row that takes its place, or the one above if it was last.
    const next = remaining[Math.min(index, remaining.length - 1)];
    pendingFocus.current = left === 0 ? "empty" : next ? { href: next.href } : "status";
    setAnnouncement(`Removed ${page.title}. ${left === 0 ? "No saved pages left." : `${left} saved ${left === 1 ? "page" : "pages"} left.`}`);
    savedStore.set((list) => toggleSaved(list, page));
  }

  if (!hydrated) return <p className="text-ink-2">Loading your saved pages…</p>;

  // One live region that stays mounted, so the removal is announced even when the list empties.
  const liveRegion = (
    <p role="status" className="sr-only">
      {announcement}
    </p>
  );

  if (saved.length === 0) {
    return (
      <>
        {liveRegion}
        <div className="rounded-md border border-dashed border-line-strong p-6">
          <p ref={emptyRef} tabIndex={-1} className="font-medium">
            Nothing saved yet
          </p>
          <p className="mt-1 max-w-read text-ink-2">
            Use the Save button at the top of any page to keep it here. Saved pages stay in this browser only.
          </p>
          <Link href="/library" className="mt-3 inline-flex min-h-11 items-center font-medium text-accent underline underline-offset-4">
            Browse the Knowledge Library
          </Link>
        </div>
      </>
    );
  }
  return (
    <>
      {liveRegion}
      <FilterGroup
        legend="Show"
        options={typeOptions}
        value={prefs.type}
        onChange={(type) => {
          const count = saved.filter((page) => type === "all" || getCatalogItem(page.href)?.type === type).length;
          setAnnouncement(`${count} of ${saved.length} saved ${saved.length === 1 ? "page" : "pages"}`);
          prefsStore.set((p) => ({ ...p, type }));
        }}
      />
      <p ref={statusRef} tabIndex={-1} className="mt-3 text-sm text-ink-2">
        {visible.length} of {saved.length} saved {saved.length === 1 ? "page" : "pages"}
        {prefs.type !== "all" && " (pages outside the main catalogue have no type, so they show under All only)"}
      </p>
      <ul className="mt-1 divide-y divide-line border-y border-line">
        {visible.map((page) => (
          <PageRow
            key={page.href}
            page={page}
            onRemove={() => remove(page)}
            removeRef={(el) => {
              if (el) removeButtons.current.set(page.href, el);
              else removeButtons.current.delete(page.href);
            }}
          />
        ))}
      </ul>
    </>
  );
}

export function RecentList({ limit }: { limit?: number }) {
  const hydrated = useHydrated();
  const recent = useStore(recentStore);
  const searches = useStore(searchesStore);
  if (!hydrated) return null;
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <section aria-labelledby="recent-pages">
        <div className="flex items-center justify-between gap-4">
          <h3 id="recent-pages" className="text-lg font-semibold">
            Recently viewed
          </h3>
          {recent.length > 0 && (
            <button type="button" onClick={() => recentStore.set([])} className="min-h-10 text-sm text-ink-2 underline underline-offset-4 hover:text-ink">
              Clear history
            </button>
          )}
        </div>
        {recent.length === 0 ? (
          <p className="mt-2 text-ink-2">Pages you open will appear here.</p>
        ) : (
          <ul className="mt-1 divide-y divide-line">
            {recent.slice(0, limit).map((page) => (
              <PageRow key={page.href} page={page} />
            ))}
          </ul>
        )}
      </section>
      <section aria-labelledby="recent-searches">
        <div className="flex items-center justify-between gap-4">
          <h3 id="recent-searches" className="text-lg font-semibold">
            Recent searches
          </h3>
          {searches.length > 0 && (
            <button type="button" onClick={() => searchesStore.set([])} className="min-h-10 text-sm text-ink-2 underline underline-offset-4 hover:text-ink">
              Clear searches
            </button>
          )}
        </div>
        {searches.length === 0 ? (
          <p className="mt-2 text-ink-2">Searches you run will appear here.</p>
        ) : (
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {searches.map((q) => (
              <li key={q}>
                <Link href={`/search?q=${encodeURIComponent(q)}`} className="inline-flex min-h-10 items-center rounded-sm border border-line px-3 text-[0.9375rem] text-ink-2 hover:border-ink hover:text-ink">
                  {q}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
