"use client";

import { Check, Loader2 } from "lucide-react";
import { useId, useState } from "react";
import { componentStates, getComponentStates, statesToMarkdown } from "@/data/component-states";
import { CopyButton, DownloadButton } from "../ui/CopyButton";
import { Panel, labelClass } from "./ToolKit";

/** Static pictures of each state, for the controls where a picture helps. */
function StatePreview({ component, state }: { component: string; state: string }) {
  const focus = "outline outline-2 outline-offset-2 outline-accent";
  if (component === "button") {
    const base = "inline-flex h-10 min-w-28 items-center justify-center gap-1.5 rounded-sm px-4 text-sm font-medium";
    const cls = {
      default: "bg-ink text-paper",
      hover: "bg-accent-strong text-paper",
      focus: `bg-ink text-paper ${focus}`,
      active: "bg-ink text-paper translate-y-px brightness-90",
      disabled: "bg-ink text-paper opacity-40",
      loading: "bg-ink text-paper",
      success: "bg-ok text-paper",
    }[state] ?? "bg-ink text-paper";
    return <span className={`${base} ${cls}`}>{state === "loading" ? <><Loader2 className="size-4 motion-safe:animate-spin" />Saving</> : state === "success" ? <><Check className="size-4" />Saved</> : "Save"}</span>;
  }
  if (component === "input") {
    const border = { focus: `border-ink ${focus}`, hover: "border-ink", error: "border-2 border-danger", disabled: "border-line bg-wash text-ink-3", readonly: "border-line bg-wash", autofill: "border-line-strong bg-accent-wash" }[state] ?? "border-line-strong";
    const value = state === "empty" ? "" : state === "filled" ? "Harbour Logistics Pte. Ltd." : "priya@example.com";
    return (
      <span className="block w-56">
        <span className="block text-xs font-medium">Email address</span>
        {state === "error" && <span className="block text-xs font-medium text-danger">Enter an email address</span>}
        <span className={`mt-1 flex h-10 items-center rounded-sm border px-2.5 text-sm ${border}`}>{state === "error" ? "priya@" : value}</span>
      </span>
    );
  }
  if (component === "checkbox") {
    const box = { checked: "bg-ink border-ink", indeterminate: "bg-ink border-ink", focus: `border-ink ${focus}`, disabled: "border-line bg-wash", error: "border-2 border-danger" }[state] ?? "border-line-strong";
    return (
      <span className="flex items-center gap-2 text-sm">
        <span className={`grid size-5 place-items-center rounded-[3px] border ${box}`}>{state === "checked" && <Check className="size-3.5 text-paper" />}{state === "indeterminate" && <span className="h-0.5 w-2.5 bg-paper" />}</span>
        <span className={state === "disabled" ? "text-ink-3" : ""}>Email me a copy</span>
      </span>
    );
  }
  if (component === "toggle") {
    const on = state === "on" || state === "pending";
    return (
      <span className="flex items-center gap-2 text-sm">
        <span className={`relative h-6 w-11 rounded-full ${on ? "bg-ink" : "bg-line-strong"} ${state === "focus" ? focus : ""} ${state === "disabled" ? "opacity-40" : ""}`}><span className={`absolute top-1 size-4 rounded-full bg-paper ${on ? "left-6" : "left-1"}`} /></span>
        Reminders{state === "pending" && <Loader2 className="size-3.5 text-ink-3 motion-safe:animate-spin" />}
      </span>
    );
  }
  return null;
}

const previewable = ["button", "input", "checkbox", "toggle"];

export function ComponentStatesTool() {
  const [componentId, setComponentId] = useState("button");
  const [done, setDone] = useState<Record<string, string[]>>({});
  const [na, setNa] = useState<Record<string, string[]>>({});
  const id = useId();
  const component = getComponentStates(componentId)!;
  const d = done[componentId] ?? [];
  const n = na[componentId] ?? [];
  const toggle = (map: Record<string, string[]>, set: (m: Record<string, string[]>) => void, stateId: string, on: boolean) => {
    const list = map[componentId] ?? [];
    set({ ...map, [componentId]: on ? [...list, stateId] : list.filter((x) => x !== stateId) });
  };
  const md = statesToMarkdown(component, d, n);
  const remaining = component.states.length - d.length - n.length;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
      <Panel title="Component">
        <label htmlFor={id} className={labelClass}>Which component?</label>
        <select id={id} value={componentId} onChange={(e) => setComponentId(e.target.value)} className="mt-1 h-11 w-full rounded-sm border border-line-strong px-3 focus:border-ink">
          {componentStates.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <p className="mt-3 text-sm text-ink-2">Tick each state once it is designed. Mark states your component does not have as not applicable. Ticks are kept until you leave the page; export to keep them.</p>
        <p role="status" className="mt-3 font-medium">{remaining === 0 ? "Every state is designed or marked not applicable." : `${remaining} of ${component.states.length} states still to design.`}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <CopyButton text={md} label="Copy checklist" />
          <DownloadButton filename={`${component.id}-states.md`} text={md} />
        </div>
      </Panel>

      <Panel title={`${component.name} states`}>
        <ul className="divide-y divide-line border-y border-line">
          {component.states.map((st) => {
            const isNa = n.includes(st.id);
            return (
              <li key={st.id} className={`grid gap-3 py-3 sm:grid-cols-[minmax(0,1fr)_15rem] ${isNa ? "opacity-60" : ""}`}>
                <div>
                  <label className="flex items-start gap-3">
                    <input type="checkbox" checked={d.includes(st.id)} disabled={isNa} onChange={(e) => toggle(done, setDone, st.id, e.target.checked)} className="mt-1 size-5 shrink-0 accent-ok" />
                    <span><span className="block font-medium">{st.name}</span><span className="block text-sm text-ink-2">{st.what}</span></span>
                  </label>
                  <label className="ml-8 mt-1 inline-flex min-h-9 items-center gap-2 text-sm text-ink-2">
                    <input type="checkbox" checked={isNa} onChange={(e) => toggle(na, setNa, st.id, e.target.checked)} className="size-4 accent-ink" />
                    Not applicable
                  </label>
                </div>
                {previewable.includes(componentId) && <div aria-hidden className="flex items-center rounded-sm bg-wash px-4 py-3"><StatePreview component={componentId} state={st.id} /></div>}
              </li>
            );
          })}
        </ul>
      </Panel>
    </div>
  );
}
