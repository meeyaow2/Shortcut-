"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { patternCategories, type PatternCategory } from "@/data/patterns/types";
import { levelLabels, type Level } from "@/lib/personal";

export interface PatternSummary {
  id: string;
  title: string;
  question: string;
  category: PatternCategory;
  level: Level;
  options: string[];
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/** Filterable list of pattern comparisons, grouped by category. */
export function PatternIndex({ items }: { items: PatternSummary[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<PatternCategory | "all">("all");
  const id = useId();

  const filtered = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    return items.filter((p) => {
      if (cat !== "all" && p.category !== cat) return false;
      const hay = `${p.title} ${p.question} ${p.options.join(" ")}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }, [items, q, cat]);

  return (
    <div>
      <div className="flex flex-wrap items-end gap-4">
        <div className="relative w-full max-w-sm">
          <label htmlFor={id + "q"} className="mb-1 block text-sm font-medium">Filter comparisons</label>
          <Search aria-hidden className="absolute bottom-3.5 left-3 size-4 text-ink-3" />
          <input id={id + "q"} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. toast, drawer, pagination" className="h-11 w-full rounded-sm border border-line-strong pl-9 pr-3 focus:border-ink" />
        </div>
        <div className="w-full max-w-60">
          <label htmlFor={id + "c"} className="mb-1 block text-sm font-medium">Category</label>
          <select id={id + "c"} value={cat} onChange={(e) => setCat(e.target.value as PatternCategory | "all")} className="h-11 w-full rounded-sm border border-line-strong px-3 focus:border-ink">
            <option value="all">All categories</option>
            {patternCategories.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>
      <p role="status" className="mt-3 text-sm text-ink-2">{filtered.length === items.length ? `${items.length} comparisons` : `${filtered.length} of ${items.length} comparisons`}</p>

      {filtered.length === 0 ? (
        <div className="mt-4 rounded-md border border-dashed border-line-strong px-6 py-8 text-center">
          <p className="font-semibold">No comparisons match “{q}”</p>
          <p className="mt-1 text-ink-2">Try the name of one component, such as “modal” or “tabs”.</p>
          <button type="button" onClick={() => { setQ(""); setCat("all"); }} className="mt-4 inline-flex min-h-11 items-center rounded-sm border border-line-strong px-4 font-medium hover:border-ink">Clear filters</button>
        </div>
      ) : (
        patternCategories.map((c) => {
          const group = filtered.filter((p) => p.category === c);
          if (!group.length) return null;
          return (
            <section key={c} aria-labelledby={slug(c)} className="mt-8">
              <h2 id={slug(c)} className="text-2xl font-semibold">{c}</h2>
              <ul className="mt-3 divide-y divide-line border-y border-line">
                {group.map((p) => (
                  <li key={p.id}>
                    <Link href={`/patterns/${p.id}`} className="group grid gap-x-6 gap-y-0.5 py-3 sm:grid-cols-[minmax(0,1fr)_9rem]">
                      <span className="min-w-0">
                        <span className="font-medium group-hover:text-accent group-hover:underline group-hover:underline-offset-4">{p.title}</span>
                        <span className="block text-[0.9375rem] text-ink-2">{p.question}</span>
                      </span>
                      <span className="text-sm text-ink-3 sm:pt-0.5 sm:text-right">{levelLabels[p.level]}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })
      )}
    </div>
  );
}
