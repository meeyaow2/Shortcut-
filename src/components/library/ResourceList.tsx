import Link from "next/link";
import type { CatalogItem } from "@/data/catalog";
import { levelLabels, resourceTypeLabels } from "@/lib/personal";

/** A plain list of catalogue items: title, what it is, and its type and level as text, not badges. */
export function ResourceList({ items, showLevel = true }: { items: CatalogItem[]; showLevel?: boolean }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <li key={item.href}>
          <Link href={item.href} className="group grid gap-x-6 gap-y-0.5 py-3 sm:grid-cols-[minmax(0,1fr)_11rem]">
            <span className="min-w-0">
              <span className="font-medium text-ink group-hover:text-accent group-hover:underline group-hover:underline-offset-4">{item.title}</span>
              <span className="block text-[0.9375rem] text-ink-2">{item.summary}</span>
            </span>
            <span className="text-sm text-ink-3 sm:pt-0.5 sm:text-right">
              {resourceTypeLabels[item.type]}
              {showLevel && ` · ${levelLabels[item.level]}`}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
