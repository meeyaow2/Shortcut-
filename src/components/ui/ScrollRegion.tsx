"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * A wrapper for content, usually a table, that may need to scroll sideways
 * on narrow screens. Only while it actually overflows does it become a named,
 * focusable region (so keyboard users can scroll it with the arrow keys) and
 * show a visible hint. When everything fits it adds no tab stop.
 */
export function ScrollRegion({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [overflows, setOverflows] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setOverflows(el.scrollWidth > el.clientWidth + 1);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    if (el.firstElementChild) observer.observe(el.firstElementChild);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div
        ref={ref}
        className={`overflow-x-auto focus-visible:outline-offset-[-2px] ${className}`}
        {...(overflows ? { tabIndex: 0, role: "region", "aria-label": `${label}, scrolls sideways` } : {})}
      >
        {children}
      </div>
      {/* Below the content, so it appearing after hydration does not move the table. */}
      {overflows && (
        <p className="mt-1 text-sm text-ink-3" aria-hidden>
          Scroll sideways to see every column.
        </p>
      )}
    </>
  );
}
