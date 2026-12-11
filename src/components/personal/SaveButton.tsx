"use client";

import { Bookmark, BookmarkCheck } from "lucide-react";
import { usePathname } from "next/navigation";
import { useHydrated, useStore } from "@/hooks/useStore";
import { normaliseHref, savedStore, toggleSaved } from "@/lib/personal";

/**
 * Saves the current page to this browser's Saved list, or removes it.
 * A toggle button: the label stays "Save" so its accessible name never changes;
 * aria-pressed, the filled style and the check icon show the saved state.
 */
export function SaveButton({ title, href: hrefProp }: { title: string; href?: string }) {
  const pathname = usePathname();
  const href = normaliseHref(hrefProp ?? pathname);
  const saved = useStore(savedStore);
  const hydrated = useHydrated();
  const isSaved = hydrated && saved.some((p) => p.href === href);

  return (
    <button
      type="button"
      aria-pressed={isSaved}
      onClick={() => savedStore.set((list) => toggleSaved(list, { href, title }))}
      className={`inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-sm border px-3 text-sm font-medium transition-colors md:min-h-9 ${
        isSaved ? "border-ink bg-ink text-paper hover:bg-accent-strong" : "border-line-strong text-ink-2 hover:border-ink hover:text-ink"
      }`}
    >
      {isSaved ? <BookmarkCheck aria-hidden className="size-4" /> : <Bookmark aria-hidden className="size-4" />}
      Save
      <span className="sr-only"> {title}</span>
    </button>
  );
}
