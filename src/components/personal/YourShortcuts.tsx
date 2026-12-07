"use client";

import Link from "next/link";
import { useHydrated, useStore } from "@/hooks/useStore";
import { recentStore, savedStore, type SavedPage } from "@/lib/personal";

function Column({ id, title, pages }: { id: string; title: string; pages: SavedPage[] }) {
  return (
    <section aria-labelledby={id}>
      <h3 id={id} className="font-sans text-sm font-semibold tracking-normal text-ink-3">
        {title}
      </h3>
      <ul className="mt-1 divide-y divide-line">
        {pages.map((page) => (
          <li key={page.href}>
            <Link href={page.href} className="flex min-h-11 items-center py-1.5 font-medium hover:text-accent">
              {page.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Saved and recently viewed pages, on Home. Shown only once there is something in either. */
export function YourShortcuts() {
  const hydrated = useHydrated();
  const saved = useStore(savedStore);
  const recent = useStore(recentStore);
  if (!hydrated || (saved.length === 0 && recent.length === 0)) return null;
  return (
    <section aria-labelledby="yours" className="section-space">
      <div className="flex items-end justify-between gap-4 border-b-2 border-ink pb-2">
        <h2 id="yours" className="text-2xl font-semibold">
          Pick up where you left off
        </h2>
        <Link href="/saved" className="-my-2 inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium text-ink-2 hover:text-accent">
          Saved and history
        </Link>
      </div>
      <div className="mt-3 grid gap-8 md:grid-cols-2">
        {recent.length > 0 && <Column id="yours-recent" title="Recently viewed" pages={recent.slice(0, 5)} />}
        {saved.length > 0 && <Column id="yours-saved" title="Saved" pages={saved.slice(0, 5)} />}
      </div>
    </section>
  );
}
