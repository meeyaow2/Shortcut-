"use client";

import { Pencil, RotateCcw, Search } from "lucide-react";
import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { templateGroups, type ShortcutTemplate } from "@/data/templates";
import { useHydrated, useStore } from "@/hooks/useStore";
import { asRecord, createStore } from "@/lib/local";
import { buttonClass } from "../ui/Button";
import { CopyButton, DownloadButton } from "../ui/CopyButton";

/** The reader's edited copies, keyed by template id. */
const draftsStore = createStore<Record<string, string>>("shortcut.templates.v1", {}, (raw) => {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(asRecord(raw))) if (typeof v === "string") out[k] = v.slice(0, 50000);
  return out;
});

function TemplateCard({ template }: { template: ShortcutTemplate }) {
  const hydrated = useHydrated();
  const drafts = useStore(draftsStore);
  const [editing, setEditing] = useState(false);
  const id = useId();
  const draft = hydrated ? drafts[template.id] : undefined;
  const text = draft ?? template.blank;

  function reset() {
    if (!window.confirm(`Discard your edits to the ${template.title} template?`)) return;
    draftsStore.set((d) => {
      const next = { ...d };
      delete next[template.id];
      return next;
    });
    setEditing(false);
  }

  return (
    <article id={template.id} className="anchor-target scroll-mt-24 border-t border-line py-8 first:border-t-0 first:pt-2">
      <h3 className="text-2xl font-semibold">{template.title}</h3>
      <dl className="mt-3 space-y-2">
        <div><dt className="inline text-sm font-semibold text-ink-3">What it is for. </dt><dd className="inline">{template.purpose}</dd></div>
        <div><dt className="inline text-sm font-semibold text-ink-3">How to use it. </dt><dd className="inline text-ink-2">{template.howToUse}</dd></div>
        <div className="border-l-2 border-mark pl-3"><dt className="text-sm font-semibold text-ink-3">Example</dt><dd>{template.example}</dd></div>
      </dl>
      {template.related && <p className="mt-2 text-sm"><Link href={template.related.href} className="text-ink-2 underline decoration-line-strong underline-offset-4 hover:text-accent">Used in: {template.related.label}</Link></p>}

      <div className="mt-4 rounded-md border border-line bg-wash">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-3 py-2">
          <p className="text-sm font-semibold text-ink-3">{draft !== undefined ? "Your edited copy, saved in this browser" : "Template"}</p>
          <div className="flex flex-wrap gap-1.5">
            <button type="button" aria-pressed={editing} onClick={() => setEditing(!editing)} className={buttonClass(editing ? "primary" : "secondary", "sm")}><Pencil aria-hidden className="size-4" />{editing ? "Done editing" : "Edit"}</button>
            <CopyButton text={text} />
            <DownloadButton filename={`${template.id}.md`} text={text} />
            {draft !== undefined && <button type="button" onClick={reset} className={buttonClass("ghost", "sm")}><RotateCcw aria-hidden className="size-4" />Reset</button>}
          </div>
        </div>
        {editing ? (
          <div className="p-3">
            <label htmlFor={id} className="sr-only">Edit the {template.title} template</label>
            <textarea id={id} value={text} rows={Math.min(30, text.split("\n").length + 2)} onChange={(e) => draftsStore.set((d) => ({ ...d, [template.id]: e.target.value }))} className="w-full rounded-sm border border-line-strong bg-paper p-3 font-mono text-sm leading-relaxed focus:border-ink" />
          </div>
        ) : (
          <pre tabIndex={0} aria-label={`${template.title} template text`} className="max-h-[28rem] overflow-auto focus-visible:outline-2 focus-visible:outline-accent whitespace-pre-wrap break-words p-4 font-sans text-[0.9375rem] leading-relaxed text-ink">{text}</pre>
        )}
      </div>
    </article>
  );
}

export function TemplateLibrary({ templates }: { templates: ShortcutTemplate[] }) {
  const [q, setQ] = useState("");
  const id = useId();
  const filtered = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    return templates.filter((t) => terms.every((term) => `${t.title} ${t.purpose} ${t.group}`.toLowerCase().includes(term)));
  }, [templates, q]);

  return (
    <div className="grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)]">
      <div className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:self-start lg:overflow-y-auto">
        <div className="relative">
          <label htmlFor={id} className="block text-sm font-medium">Filter templates</label>
          <Search aria-hidden className="absolute bottom-3.5 left-3 size-4 text-ink-3" />
          <input id={id} type="search" value={q} onChange={(e) => setQ(e.target.value)} className="mt-1 h-11 w-full rounded-sm border border-line-strong pl-9 pr-3 focus:border-ink" />
        </div>
        <p role="status" className="mt-2 text-sm text-ink-2">{filtered.length} of {templates.length} templates</p>
        <nav aria-label="Templates" className="mt-3 hidden lg:block">
          {templateGroups.map((g) => {
            const list = filtered.filter((t) => t.group === g);
            if (!list.length) return null;
            return (
              <div key={g} className="mb-4">
                <p className="text-sm font-semibold">{g}</p>
                <ul className="mt-1 space-y-0.5 border-l border-line">
                  {list.map((t) => <li key={t.id}><a href={`#${t.id}`} className="-ml-px block border-l border-transparent py-1 pl-3 text-sm text-ink-2 hover:border-ink hover:text-ink">{t.title}</a></li>)}
                </ul>
              </div>
            );
          })}
        </nav>
      </div>
      <div className="min-w-0 max-w-3xl">
        {filtered.length === 0 && (
          <div className="rounded-md border border-dashed border-line-strong p-6 text-center">
            <p className="font-semibold">No templates match “{q}”</p>
            <button type="button" onClick={() => setQ("")} className="mt-3 font-medium text-accent underline underline-offset-4">Show all templates</button>
          </div>
        )}
        {templateGroups.map((g) => {
          const list = filtered.filter((t) => t.group === g);
          if (!list.length) return null;
          return (
            <section key={g} aria-labelledby={`group-${g.replace(/\W+/g, "-")}`} className="mb-6">
              <h2 id={`group-${g.replace(/\W+/g, "-")}`} className="border-b-2 border-ink pb-2 text-sm font-semibold uppercase tracking-wide text-ink-3">{g}</h2>
              {list.map((t) => <TemplateCard key={t.id} template={t} />)}
            </section>
          );
        })}
      </div>
    </div>
  );
}
