"use client";

import { useId, useState } from "react";
import { onGrid, spacingScale, spacingTokens, tokensToCSS, tokensToJSON, type SpacingMethod } from "@/lib/scales";
import { CopyButton, DownloadButton } from "../ui/CopyButton";
import { Panel, fieldClass, labelClass } from "./ToolKit";

const methods: { value: SpacingMethod | "custom"; label: string; hint: string }[] = [
  { value: "linear", label: "Gentle steps", hint: "0.5×, 1×, 1.5×, 2×, 3×, 4×… Many small options near the bottom, where most UI spacing lives." },
  { value: "doubling", label: "Doubling", hint: "0.5×, 1×, 2×, 4×, 8×… Few, clearly different options. Simple but coarse." },
  { value: "fibonacci", label: "Fibonacci", hint: "0.5×, 1×, 2×, 3×, 5×, 8×… Grows faster than gentle steps, slower than doubling." },
  { value: "custom", label: "Your own values", hint: "Type the values you already use, to name and export them." },
];

export function SpacingScaleTool() {
  const [base, setBase] = useState(8);
  const [method, setMethod] = useState<SpacingMethod | "custom">("linear");
  const [count, setCount] = useState(10);
  const [format, setFormat] = useState<"css" | "json">("css");
  const [custom, setCustom] = useState("");
  const id = useId();

  const customValues = custom.split(/[\s,]+/).map(Number).filter((n) => Number.isFinite(n) && n >= 0);
  const steps = method === "custom"
    ? [...new Set(customValues)].sort((a, b) => a - b).map((px, i) => ({ name: String(i + 1), px, rem: Math.round((px / 16) * 10000) / 10000 }))
    : spacingScale(base, method, count);
  const output = format === "css" ? tokensToCSS(spacingTokens(steps)) : tokensToJSON(spacingTokens(steps));
  const max = Math.max(1, ...steps.map((s) => s.px));
  const grid = base >= 4 && base % 4 === 0 ? 4 : base;
  const allOnGrid = onGrid(steps.map((s) => s.px), grid / 2);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
      <Panel title="Settings">
        <div className="flex flex-col gap-4">
          <div>
            <label htmlFor={id + "b"} className={labelClass}>Base unit (px)</label>
            <input id={id + "b"} type="number" min={1} max={32} value={base} onChange={(e) => setBase(Number(e.target.value))} className={fieldClass} />
            <p className="mt-1 text-sm text-ink-2">4 and 8 px are common choices, not requirements. Pick what suits your type and density.</p>
          </div>
          <fieldset>
            <legend className={labelClass}>Progression</legend>
            <div className="mt-1 flex flex-col gap-2">
              {methods.map((m) => (
                <label key={m.value} className={`flex cursor-pointer gap-3 rounded-sm border p-3 ${method === m.value ? "border-ink bg-wash" : "border-line hover:border-line-strong"}`}>
                  <input type="radio" name={id + "m"} checked={method === m.value} onChange={() => setMethod(m.value)} className="mt-1 size-4 accent-ink" />
                  <span><span className="block font-medium">{m.label}</span><span className="block text-sm text-ink-2">{m.hint}</span></span>
                </label>
              ))}
            </div>
          </fieldset>
          {method === "custom" ? (
            <div>
              <label htmlFor={id + "v"} className={labelClass}>Values in px, separated by commas</label>
              <input id={id + "v"} value={custom} placeholder="2, 4, 8, 12, 16, 24, 32, 48" onChange={(e) => setCustom(e.target.value)} className={fieldClass} />
            </div>
          ) : (
            <div>
              <label htmlFor={id + "c"} className={labelClass}>Number of steps</label>
              <input id={id + "c"} type="number" min={3} max={16} value={count} onChange={(e) => setCount(Number(e.target.value))} className={fieldClass} />
            </div>
          )}
        </div>
      </Panel>

      <div className="flex min-w-0 flex-col gap-6">
        <Panel title="Scale">
          <ul className="space-y-2">
            {steps.map((s) => (
              <li key={s.name} className="grid grid-cols-[4rem_5.5rem_minmax(0,1fr)] items-center gap-3 text-sm">
                <span className="font-mono">space-{s.name}</span>
                <span className="tabular-nums text-ink-2">{s.px}px · {s.rem}rem</span>
                <span aria-hidden className="block h-4 rounded-sm bg-accent" style={{ width: `${Math.max(2, (s.px / max) * 100)}%` }} />
              </li>
            ))}
          </ul>
          {steps.length === 0 && <p className="text-ink-2">Type some values to see the scale.</p>}
          {!allOnGrid && steps.length > 0 && <p className="mt-3 text-sm text-warn">Some values fall between whole pixels or off a {grid / 2} px grid. That is fine if intended, but fractional values can render blurry.</p>}
          <h3 className="mt-5 text-sm font-semibold">Typical uses</h3>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-ink-2">
            <li>Smallest steps: between an icon and its label, or inside dense table cells.</li>
            <li>Small steps: padding inside buttons, inputs and tags; between a label and its field.</li>
            <li>Middle steps: between fields in a form, between cards, inside cards.</li>
            <li>Largest steps: between page sections and around the page edges.</li>
          </ul>
          <p className="mt-2 text-sm text-ink-2">Related things closer together, unrelated things further apart. The gap should say how things are grouped.</p>
        </Panel>

        <Panel title="Tokens">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <div className="flex gap-1 rounded-sm border border-line-strong p-1" role="group" aria-label="Format">
              {(["css", "json"] as const).map((f) => <button key={f} type="button" aria-pressed={format === f} onClick={() => setFormat(f)} className={`min-h-9 rounded-sm px-3 text-sm ${format === f ? "bg-ink font-medium text-paper" : "text-ink-2 hover:bg-wash"}`}>{f.toUpperCase()}</button>)}
            </div>
            <CopyButton text={output} />
            <DownloadButton filename={format === "css" ? "spacing.css" : "spacing.json"} text={output} type={format === "css" ? "text/css" : "application/json"} label={`Download .${format}`} />
          </div>
          <pre tabIndex={0} aria-label="Exported code" className="max-h-72 overflow-auto rounded-sm bg-wash p-3 text-sm focus-visible:outline-2 focus-visible:outline-accent"><code>{output}</code></pre>
        </Panel>
      </div>
    </div>
  );
}
