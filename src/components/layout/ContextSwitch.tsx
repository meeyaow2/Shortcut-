"use client";

import { useContentContext } from "@/hooks/useLibrary";
import { contextLabels } from "@/lib/authority";
import { library } from "@/lib/store";
import type { ContextFilter } from "@/types";

const options: ContextFilter[] = ["all", "global", "sg"];

/**
 * Chooses which region's guidance the product shows. It filters Updates,
 * Cheat Sheets and Search, and sets the default for Ask UX. The choice is
 * remembered in this browser.
 */
export function ContextSwitch({ compact = false }: { compact?: boolean }) {
  const context = useContentContext();
  return (
    <fieldset className="flex items-center gap-3">
      <legend className="sr-only">Show guidance for</legend>
      {!compact && (
        <span aria-hidden className="kicker">
          Context
        </span>
      )}
      <div className="flex items-center gap-3">
        {options.map((option) => {
          const selected = option === context;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={selected}
              onClick={() => library.setContext(option)}
              className={`min-h-10 text-sm transition-colors md:min-h-8 ${
                selected ? "font-medium text-ink shadow-[inset_0_-1.5px_0_var(--color-ink)]" : "text-ink-3 hover:text-ink"
              }`}
            >
              {contextLabels[option]}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

/** One line, shown on filtered pages, saying what the switch is hiding and how to undo it. */
export function ContextNotice({ children }: { children: React.ReactNode }) {
  const context = useContentContext();
  if (context === "all") return null;
  return (
    <p role="status" className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-sm bg-wash px-3 py-2 text-sm text-ink-2">
      <span>
        <span className="font-semibold text-ink">{contextLabels[context]} context. </span>
        {children}
      </span>
      <button type="button" onClick={() => library.setContext("all")} className="font-medium text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent">
        Show all
      </button>
    </p>
  );
}
