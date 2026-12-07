import { ChevronRight } from "lucide-react";
import Link from "next/link";

export interface Crumb {
  href: string;
  label: string;
}

/**
 * Where this page sits. Home is always first; the current page is last and
 * not a link. Pass the trail above the current page only.
 */
export function Breadcrumbs({ trail, current }: { trail: Crumb[]; current: string }) {
  const items = [{ href: "/", label: "Home" }, ...trail];
  return (
    <nav aria-label="Breadcrumb" className="min-w-0">
      <ol className="flex flex-wrap items-center gap-x-1 gap-y-0.5 text-sm text-ink-2">
        {items.map((item) => (
          <li key={item.href} className="flex items-center gap-1">
            <Link href={item.href} className="inline-flex min-h-8 items-center underline decoration-line-strong underline-offset-4 hover:text-ink hover:decoration-ink">
              {item.label}
            </Link>
            <ChevronRight aria-hidden className="size-3.5 text-ink-3" />
          </li>
        ))}
        <li aria-current="page" className="max-w-[16rem] truncate text-ink-3 sm:max-w-none">
          {current}
        </li>
      </ol>
    </nav>
  );
}
