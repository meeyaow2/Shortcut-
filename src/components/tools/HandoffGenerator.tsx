"use client";

import { useId } from "react";
import { useHydrated, useStore } from "@/hooks/useStore";
import { slugify } from "@/lib/download";
import { handoffProgress, handoffSections, handoffStore, handoffToMarkdown } from "@/lib/worksheets";
import { buttonClass } from "../ui/Button";
import { CopyButton, DownloadButton } from "../ui/CopyButton";
import { fieldClass, labelClass } from "./ToolKit";

export function HandoffGeneratorTool() {
  const hydrated = useHydrated();
  const handoff = useStore(handoffStore);
  const id = useId();
  if (!hydrated) return <div className="h-64 rounded-md border border-line bg-wash" aria-busy="true" />;

  const md = handoffToMarkdown(handoff);
  const { filled, total } = handoffProgress(handoff);

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_16rem]">
      <div className="min-w-0">
        <div className="max-w-xl">
          <label htmlFor={id + "t"} className={labelClass}>Document title</label>
          <input id={id + "t"} value={handoff.title} placeholder="For example, Invoice reminders: design handoff" onChange={(e) => handoffStore.set((h) => ({ ...h, title: e.target.value }))} className={fieldClass} />
        </div>
        <ol className="mt-6 space-y-6">
          {handoffSections.map((s, i) => (
            <li key={s.id} id={`section-${s.id}`} className="scroll-mt-24">
              <label htmlFor={id + s.id} className="block text-lg font-semibold">{i + 1}. {s.title}</label>
              <p id={id + s.id + "h"} className="text-sm text-ink-2">{s.prompt}</p>
              <textarea id={id + s.id} aria-describedby={id + s.id + "h"} rows={4} value={handoff.sections[s.id] ?? ""} onChange={(e) => handoffStore.set((h) => ({ ...h, sections: { ...h.sections, [s.id]: e.target.value } }))} className="mt-2 w-full rounded-sm border border-line-strong px-3 py-2 focus:border-ink" />
            </li>
          ))}
        </ol>
      </div>
      <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
        <p className="font-medium" role="status">{filled} of {total} sections filled in</p>
        <nav aria-label="Sections">
          <ul className="space-y-0.5 text-sm">
            {handoffSections.map((s) => (
              <li key={s.id}><a href={`#section-${s.id}`} className="flex min-h-8 items-center gap-2 text-ink-2 hover:text-accent"><span aria-hidden className={`size-2 rounded-full ${handoff.sections[s.id]?.trim() ? "bg-ok" : "border border-ink-3"}`} />{s.title}<span className="sr-only">{handoff.sections[s.id]?.trim() ? " (filled in)" : " (empty)"}</span></a></li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-wrap gap-2">
          <CopyButton text={md} label="Copy Markdown" />
          <DownloadButton filename={`${slugify(handoff.title || "design-handoff")}.md`} text={md} />
          <button type="button" onClick={() => { if (window.confirm("Clear the whole handoff document? Export it first if you want to keep it.")) handoffStore.set({ title: "", sections: {} }); }} className={buttonClass("ghost", "sm")}>Clear</button>
        </div>
        <p className="text-sm text-ink-3">Saved in this browser as you type.</p>
      </aside>
    </div>
  );
}
