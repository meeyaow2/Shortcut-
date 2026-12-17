import { Check, X } from "lucide-react";
import type { ReactNode } from "react";

/** A bulleted list. "yes" and "no" add a tick or cross, which are decorative: the heading carries the meaning. */
export function Bullets({ items, tone }: { items: string[]; tone?: "yes" | "no" }) {
  return (
    <ul className="mt-1.5 space-y-1.5">
      {items.map((t) => (
        <li key={t} className="grid grid-cols-[1.25rem_1fr] gap-1 text-[0.9375rem] text-ink-2">
          {tone === "yes" ? (
            <Check aria-hidden className="mt-1 size-4 text-ok" />
          ) : tone === "no" ? (
            <X aria-hidden className="mt-1 size-4 text-danger" />
          ) : (
            <span aria-hidden className="mt-2.5 size-1.5 rounded-full bg-ink-3" />
          )}
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

/** A titled section of a long article page, linkable by id. */
export function Section({ id, title, children, divider = true }: { id: string; title: string; children: ReactNode; divider?: boolean }) {
  return (
    <section aria-labelledby={id} className={`anchor-target scroll-mt-24 ${divider ? "border-t border-line pt-6" : ""}`}>
      <h2 id={id} className="sec-h text-2xl font-semibold tracking-[-0.02em] md:text-[1.75rem]">
        {title}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

/** The sticky "On this page" list beside a long article. Hidden below the lg breakpoint. */
export function OnThisPage({ items }: { items: string[][] }) {
  return (
    <aside className="hidden lg:block">
      <nav aria-label="On this page" className="sticky top-24">
        <p className="text-sm font-medium text-ink-3">On this page</p>
        <ul className="mt-2 space-y-1 border-l border-line">
          {items.map(([href, label]) => (
            <li key={href}>
              <a
                href={`#${href}`}
                className="toc-link -ml-px block border-l-2 border-transparent py-1 pl-3 text-sm text-ink-2 hover:border-[var(--tone,var(--color-ink))] hover:text-ink"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
