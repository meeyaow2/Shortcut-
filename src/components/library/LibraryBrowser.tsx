"use client";

import { useStore } from "@/hooks/useStore";
import type { Area, CatalogItem } from "@/data/catalog";
import { levelLabels, prefsStore, resourceTypeLabels, type Level, type ResourceType } from "@/lib/personal";
import { FilterGroup } from "../ui/primitives";
import { ResourceList } from "./ResourceList";
import { toneFor } from "@/data/areas";

const typeOptions = [
  { value: "all" as const, label: "All types" },
  ...Object.entries(resourceTypeLabels).map(([value, label]) => ({ value: value as ResourceType, label })),
];
const levelOptions = [
  { value: "all" as const, label: "All levels" },
  ...Object.entries(levelLabels).map(([value, label]) => ({ value: value as Level, label })),
];

/**
 * The whole catalogue, filtered by resource type and experience level. The
 * choice is remembered in this browser, and either filter can be reset.
 */
export function LibraryBrowser({ items, areas }: { items: CatalogItem[]; areas: Area[] }) {
  const prefs = useStore(prefsStore);
  const visible = items.filter((item) => (prefs.type === "all" || item.type === prefs.type) && (prefs.level === "all" || item.level === prefs.level));

  return (
    <>
      <div className="flex flex-col gap-4 border-b border-line pb-6 md:flex-row md:gap-10">
        <FilterGroup legend="Resource type" options={typeOptions} value={prefs.type} onChange={(type) => prefsStore.set((p) => ({ ...p, type }))} />
        <FilterGroup legend="Experience level" options={levelOptions} value={prefs.level} onChange={(level) => prefsStore.set((p) => ({ ...p, level }))} />
      </div>
      <p role="status" className="mt-4 text-sm text-ink-2">
        Showing {visible.length} of {items.length} resources.
        {(prefs.type !== "all" || prefs.level !== "all") && (
          <>
            {" "}
            <button
              type="button"
              onClick={() => prefsStore.set({ type: "all", level: "all" })}
              className="min-h-8 font-medium text-accent underline underline-offset-4"
            >
              Show everything
            </button>
          </>
        )}
      </p>
      {visible.length === 0 ? (
        <p className="mt-6 max-w-read rounded-md border border-dashed border-line-strong p-6 text-ink-2">
          Nothing in the catalogue matches both filters. Levels are a guide, not a gate: most beginner pages are useful at any level.
        </p>
      ) : (
        <div className="mt-2 space-y-8">
          {/* The areas as index tabs, so the whole library can be crossed in one move. */}
          <nav aria-label="Jump to an area" className="lib-jump">
            {areas.map((area) => {
              const list = visible.filter((item) => item.area === area);
              if (list.length === 0) return null;
              return (
                <a key={area} href={`#area-${area.toLowerCase().replace(/\W+/g, "-")}`} className={`lib-tab tone-${toneFor(list[0].href) ?? "sky"}`}>
                  <span className="font-semibold">{area}</span>
                  <span className="mono text-[0.6875rem]">{list.length}</span>
                </a>
              );
            })}
          </nav>
          {areas.map((area) => {
            const list = visible.filter((item) => item.area === area);
            if (list.length === 0) return null;
            return (
              <section key={area} aria-labelledby={`area-${area.toLowerCase().replace(/\W+/g, "-")}`} className={`tone-${toneFor(list[0].href) ?? "sky"}`}>
                <h2 id={`area-${area.toLowerCase().replace(/\W+/g, "-")}`} className="lib-h">
                  <span aria-hidden className="key" />
                  {area}
                  <span className="mono ml-auto font-normal text-ink-3">{String(list.length).padStart(2, "0")}</span>
                </h2>
                <ResourceList items={list} />
              </section>
            );
          })}
        </div>
      )}
    </>
  );
}
