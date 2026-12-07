"use client";

import { Plus, Trash2 } from "lucide-react";
import { useId, useState } from "react";
import { heuristics, severityScale } from "@/data/heuristics";
import { useHydrated, useStore } from "@/hooks/useStore";
import { slugify } from "@/lib/download";
import { evaluationStore, evaluationToMarkdown, newFinding, type Finding } from "@/lib/worksheets";
import { buttonClass } from "../ui/Button";
import { CopyButton, DownloadButton } from "../ui/CopyButton";
import { Panel, fieldClass, labelClass } from "./ToolKit";

function FindingEditor({ finding }: { finding: Finding }) {
  const id = useId();
  const update = (change: Partial<Finding>) => evaluationStore.set((e) => ({ ...e, findings: e.findings.map((f) => (f.id === finding.id ? { ...f, ...change } : f)) }));
  const h = heuristics.find((x) => x.id === finding.heuristic)!;
  return (
    <li className="rounded-md border border-line p-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor={id + "h"} className={labelClass}>Heuristic</label>
          <select id={id + "h"} value={finding.heuristic} onChange={(e) => update({ heuristic: e.target.value })} className={fieldClass}>
            {heuristics.map((x) => <option key={x.id} value={x.id}>{x.n}. {x.name}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={id + "s"} className={labelClass}>Severity</label>
          <select id={id + "s"} value={finding.severity} onChange={(e) => update({ severity: Number(e.target.value) })} className={fieldClass}>
            {severityScale.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={id + "l"} className={labelClass}>Where</label>
          <input id={id + "l"} value={finding.location} placeholder="Screen, step or component" onChange={(e) => update({ location: e.target.value })} className={fieldClass} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={id + "d"} className={labelClass}>What is the problem?</label>
          <textarea id={id + "d"} rows={2} value={finding.description} onChange={(e) => update({ description: e.target.value })} className="mt-1 w-full rounded-sm border border-line-strong px-3 py-2 focus:border-ink" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={id + "r"} className={labelClass}>Recommendation</label>
          <textarea id={id + "r"} rows={2} value={finding.recommendation} onChange={(e) => update({ recommendation: e.target.value })} className="mt-1 w-full rounded-sm border border-line-strong px-3 py-2 focus:border-ink" />
        </div>
      </div>
      <div className="mt-2 flex items-center justify-between gap-2">
        <p className="text-sm text-ink-3">{h.n}. {h.name}</p>
        <button type="button" onClick={() => evaluationStore.set((e) => ({ ...e, findings: e.findings.filter((f) => f.id !== finding.id) }))} className={buttonClass("ghost", "sm")}><Trash2 aria-hidden className="size-4" />Remove finding</button>
      </div>
    </li>
  );
}

export function HeuristicEvaluatorTool() {
  const hydrated = useHydrated();
  const evaluation = useStore(evaluationStore);
  const [open, setOpen] = useState<string>(heuristics[0].id);
  const id = useId();

  if (!hydrated) return <div className="h-64 rounded-md border border-line bg-wash" aria-busy="true" />;

  const md = evaluationToMarkdown(evaluation);
  const add = (heuristic: string) => evaluationStore.set((e) => ({ ...e, findings: [...e.findings, newFinding(heuristic)] }));
  const sorted = evaluation.findings;

  function clear() {
    if (window.confirm("Clear this evaluation and all its findings? Export it first if you want to keep it.")) evaluationStore.set({ product: "", scope: "", evaluator: "", findings: [], na: [] });
  }

  return (
    <div className="flex flex-col gap-6">
      <Panel title="What you are evaluating">
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label htmlFor={id + "p"} className={labelClass}>Product or feature</label>
            <input id={id + "p"} value={evaluation.product} onChange={(e) => evaluationStore.set((x) => ({ ...x, product: e.target.value }))} className={fieldClass} />
          </div>
          <div>
            <label htmlFor={id + "e"} className={labelClass}>Evaluator</label>
            <input id={id + "e"} value={evaluation.evaluator} onChange={(e) => evaluationStore.set((x) => ({ ...x, evaluator: e.target.value }))} className={fieldClass} />
          </div>
          <div className="md:col-span-3">
            <label htmlFor={id + "s"} className={labelClass}>Scope: which flows, screens and devices</label>
            <textarea id={id + "s"} rows={2} value={evaluation.scope} onChange={(e) => evaluationStore.set((x) => ({ ...x, scope: e.target.value }))} className="mt-1 w-full rounded-sm border border-line-strong px-3 py-2 focus:border-ink" />
          </div>
        </div>
      </Panel>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
        <Panel title="The ten heuristics">
          <ul className="divide-y divide-line border-y border-line">
            {heuristics.map((h) => {
              const count = evaluation.findings.filter((f) => f.heuristic === h.id).length;
              const na = evaluation.na.includes(h.id);
              return (
                <li key={h.id}>
                  <button type="button" aria-expanded={open === h.id} aria-controls={id + h.id} onClick={() => setOpen(open === h.id ? "" : h.id)} className="flex min-h-11 w-full items-center justify-between gap-2 py-2 text-left font-medium hover:text-accent">
                    <span className={na ? "text-ink-3 line-through" : ""}>{h.n}. {h.name}</span>
                    {count > 0 && <span className="rounded-sm bg-warn-wash px-1.5 text-sm text-warn">{count}</span>}
                  </button>
                  <div id={id + h.id} hidden={open !== h.id} className="pb-3 text-sm">
                    <p className="text-ink-2">{h.meaning}</p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-ink-2">{h.questions.map((q) => <li key={q}>{q}</li>)}</ul>
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <button type="button" onClick={() => add(h.id)} disabled={na} className={buttonClass("secondary", "sm")}><Plus aria-hidden className="size-4" />Log a finding</button>
                      <label className="inline-flex min-h-9 items-center gap-2 text-ink-2">
                        <input type="checkbox" checked={na} onChange={(e) => evaluationStore.set((x) => ({ ...x, na: e.target.checked ? [...x.na, h.id] : x.na.filter((n) => n !== h.id) }))} className="size-4 accent-ink" />
                        Not applicable
                      </label>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 text-sm text-ink-3">Heuristic names from Nielsen Norman Group. The questions are Shortcut&apos;s prompts for applying them.</p>
          <details className="mt-3 text-sm">
            <summary className="cursor-pointer py-2 font-medium">About severity ratings</summary>
            <p className="text-ink-2">NN/g rates severity from 0 (not a problem) to 4 (catastrophe), combining how often a problem occurs, how badly it affects people and whether they can get past it. It is the evaluator&apos;s judgement, not a measurement, and evaluators often disagree. Several evaluators rating independently, then comparing, gives more reliable ratings.</p>
          </details>
        </Panel>

        <section aria-labelledby={id + "f"} className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id={id + "f"} className="text-lg font-semibold">Findings ({evaluation.findings.length})</h2>
            <div className="flex flex-wrap gap-2">
              <CopyButton text={md} label="Copy report" />
              <DownloadButton filename={`${slugify(evaluation.product || "heuristic")}-evaluation.md`} text={md} />
              <button type="button" onClick={clear} className={buttonClass("ghost", "sm")}>Clear</button>
            </div>
          </div>
          {sorted.length === 0 ? (
            <div className="mt-3 rounded-md border border-dashed border-line-strong p-6 text-center">
              <p className="font-semibold">No findings yet</p>
              <p className="mt-1 text-ink-2">Work through each heuristic, and log a finding whenever the answer to a question is no.</p>
            </div>
          ) : (
            <ul className="mt-3 space-y-3">{sorted.map((f) => <FindingEditor key={f.id} finding={f} />)}</ul>
          )}
          <p className="mt-3 text-sm text-ink-3">Saved in this browser. The exported report lists findings most severe first.</p>
        </section>
      </div>
    </div>
  );
}
