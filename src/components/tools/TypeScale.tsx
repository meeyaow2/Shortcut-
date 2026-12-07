"use client";

import { useId, useState } from "react";
import { typeRatios, typeScale, typeScaleTokens, tokensToCSS, tokensToJSON } from "@/lib/scales";
import { CopyButton, DownloadButton } from "../ui/CopyButton";
import { Panel, fieldClass, labelClass } from "./ToolKit";

export function TypeScaleTool() {
  const [base, setBase] = useState(16);
  const [ratio, setRatio] = useState(1.25);
  const [up, setUp] = useState(5);
  const [down, setDown] = useState(2);
  const [sample, setSample] = useState("Design that explains itself");
  const [format, setFormat] = useState<"css" | "json">("css");
  const id = useId();

  const steps = typeScale(base, ratio, up, down);
  const tokens = typeScaleTokens(steps);
  const output = format === "css" ? tokensToCSS(tokens) : tokensToJSON(tokens);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
      <Panel title="Settings">
        <div className="flex flex-col gap-4">
          <div>
            <label htmlFor={id + "b"} className={labelClass}>Base size (px)</label>
            <input id={id + "b"} type="number" min={8} max={48} value={base} onChange={(e) => setBase(Number(e.target.value))} className={fieldClass} />
            <p className="mt-1 text-sm text-ink-2">Your body text size. 16 px is the browser default.</p>
          </div>
          <div>
            <label htmlFor={id + "r"} className={labelClass}>Ratio</label>
            <select id={id + "r"} value={ratio} onChange={(e) => setRatio(Number(e.target.value))} className={fieldClass}>
              {typeRatios.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
            </select>
            <p className="mt-1 text-sm text-ink-2">Smaller ratios suit dense interfaces; larger ones suit editorial pages.</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor={id + "u"} className={labelClass}>Steps up</label>
              <input id={id + "u"} type="number" min={0} max={10} value={up} onChange={(e) => setUp(Number(e.target.value))} className={fieldClass} />
            </div>
            <div>
              <label htmlFor={id + "d"} className={labelClass}>Steps down</label>
              <input id={id + "d"} type="number" min={0} max={4} value={down} onChange={(e) => setDown(Number(e.target.value))} className={fieldClass} />
            </div>
          </div>
          <div>
            <label htmlFor={id + "s"} className={labelClass}>Preview text</label>
            <input id={id + "s"} value={sample} onChange={(e) => setSample(e.target.value)} className={fieldClass} />
          </div>
        </div>
      </Panel>

      <div className="flex min-w-0 flex-col gap-6">
        <Panel title="Scale">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[34rem] text-left">
              <caption className="sr-only">Type scale steps with size and line height</caption>
              <thead>
                <tr className="border-b border-line-strong text-sm text-ink-3">
                  <th scope="col" className="py-2 pr-3 font-semibold">Token</th>
                  <th scope="col" className="py-2 pr-3 font-semibold">Size</th>
                  <th scope="col" className="py-2 pr-3 font-semibold">Line height</th>
                  <th scope="col" className="py-2 font-semibold">Preview</th>
                </tr>
              </thead>
              <tbody>
                {steps.map((s) => (
                  <tr key={s.name} className={`border-b border-line align-baseline ${s.step === 0 ? "bg-wash" : ""}`}>
                    <td className="py-2 pr-3 font-mono text-sm">{s.name}{s.step === 0 && <span className="ml-1 font-sans text-ink-3">(base)</span>}</td>
                    <td className="py-2 pr-3 text-sm tabular-nums">{s.px}px<br /><span className="text-ink-3">{s.rem}rem</span></td>
                    <td className="py-2 pr-3 text-sm tabular-nums">{s.lineHeight}<br /><span className="text-ink-3">{s.lineHeightPx}px</span></td>
                    <td className="max-w-0 truncate py-2" style={{ fontSize: `${s.px}px`, lineHeight: s.lineHeight }}>{sample}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-ink-2">Line heights are rounded to a 4 px grid and tighten as sizes grow. Sizes below about 12 px are hard to read; avoid them for anything people need.</p>
        </Panel>

        <Panel title="Tokens">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <div className="flex gap-1 rounded-sm border border-line-strong p-1" role="group" aria-label="Format">
              {(["css", "json"] as const).map((f) => <button key={f} type="button" aria-pressed={format === f} onClick={() => setFormat(f)} className={`min-h-9 rounded-sm px-3 text-sm ${format === f ? "bg-ink font-medium text-paper" : "text-ink-2 hover:bg-wash"}`}>{f.toUpperCase()}</button>)}
            </div>
            <CopyButton text={output} />
            <DownloadButton filename={format === "css" ? "type-scale.css" : "type-scale.json"} text={output} type={format === "css" ? "text/css" : "application/json"} label={`Download .${format}`} />
          </div>
          <pre className="max-h-72 overflow-auto rounded-sm bg-wash p-3 text-sm"><code>{output}</code></pre>
        </Panel>
      </div>
    </div>
  );
}
