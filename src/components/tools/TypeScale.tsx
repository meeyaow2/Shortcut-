"use client";

import { useId, useState } from "react";
import { suggestedLineHeight, typeRatios, typeScale, typeScaleTokens, tokensToCSS, tokensToJSON } from "@/lib/scales";
import { CopyButton, DownloadButton } from "../ui/CopyButton";
import { Panel, fieldClass, labelClass } from "./ToolKit";
import { ScrollRegion } from "../ui/ScrollRegion";

export function TypeScaleTool() {
  const [base, setBase] = useState(16);
  const [ratio, setRatio] = useState(1.25);
  const [up, setUp] = useState(5);
  const [down, setDown] = useState(2);
  const [sample, setSample] = useState("Design that explains itself");
  const [format, setFormat] = useState<"css" | "json">("css");
  const [overrides, setOverrides] = useState<Record<string, number>>({});
  const id = useId();

  const steps = typeScale(base, ratio, up, down).map((s) => {
    const px = overrides[s.name];
    if (!px || px <= 0) return s;
    const lh = suggestedLineHeight(px);
    return { ...s, px, rem: Math.round((px / 16) * 10000) / 10000, lineHeight: lh.ratio, lineHeightPx: lh.px };
  });
  const bySize = (n: number) => steps.find((s) => s.step === n) ?? steps[0];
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
          <ScrollRegion label="Type scale steps">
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
                    <td className="py-2 pr-3 text-sm tabular-nums">
                      <label className="sr-only" htmlFor={`${id}o${s.name}`}>Size of step {s.name} in pixels</label>
                      <input id={`${id}o${s.name}`} type="number" min={6} max={200} step={0.5} value={s.px} onChange={(e) => setOverrides({ ...overrides, [s.name]: Number(e.target.value) })} className={`h-9 w-20 rounded-sm border px-2 ${overrides[s.name] ? "border-accent" : "border-line-strong"}`} />
                      <span className="block text-ink-3">{s.rem}rem</span>
                    </td>
                    <td className="py-2 pr-3 text-sm tabular-nums">{s.lineHeight}<br /><span className="text-ink-3">{s.lineHeightPx}px</span></td>
                    <td className="max-w-0 truncate py-2" style={{ fontSize: `${s.px}px`, lineHeight: s.lineHeight }}>{sample}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollRegion>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            {Object.keys(overrides).length > 0 && <button type="button" onClick={() => setOverrides({})} className="min-h-10 text-sm font-medium text-accent underline underline-offset-4">Reset edited sizes</button>}
          </div>
          <p className="mt-2 text-sm text-ink-2">Edit any size to round it or match a typeface; edited sizes are outlined. A scale is a starting point, not a rule: many good systems adjust steps by hand. Line heights are rounded to a 4 px grid and tighten as sizes grow. Sizes below about 12 px are hard to read; avoid them for anything people need.</p>
        </Panel>

        <Panel title="Heading and body preview">
          <div className="max-w-read">
            <p className="font-semibold" style={{ fontSize: bySize(Math.min(up, 4)).px, lineHeight: bySize(Math.min(up, 4)).lineHeight }}>{sample}</p>
            <p className="mt-3 font-semibold" style={{ fontSize: bySize(Math.min(up, 2)).px, lineHeight: bySize(Math.min(up, 2)).lineHeight }}>A section heading</p>
            <p className="mt-2" style={{ fontSize: bySize(0).px, lineHeight: bySize(0).lineHeight }}>Body text sits at the base size. It should be comfortable to read for several paragraphs, with enough space between lines that the eye finds the start of the next one easily.</p>
            <p className="mt-2 text-ink-2" style={{ fontSize: bySize(Math.max(-down, -1)).px, lineHeight: bySize(Math.max(-down, -1)).lineHeight }}>A caption or hint, one step down.</p>
          </div>
        </Panel>

        <Panel title="Tokens">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <div className="flex gap-1 rounded-sm border border-line-strong p-1" role="group" aria-label="Format">
              {(["css", "json"] as const).map((f) => <button key={f} type="button" aria-pressed={format === f} onClick={() => setFormat(f)} className={`min-h-9 rounded-sm px-3 text-sm ${format === f ? "bg-ink font-medium text-paper" : "text-ink-2 hover:bg-wash"}`}>{f.toUpperCase()}</button>)}
            </div>
            <CopyButton text={output} />
            <DownloadButton filename={format === "css" ? "type-scale.css" : "type-scale.json"} text={output} type={format === "css" ? "text/css" : "application/json"} label={`Download .${format}`} />
          </div>
          <pre tabIndex={0} aria-label="Exported code" className="max-h-72 overflow-auto focus-visible:outline-2 focus-visible:outline-accent rounded-sm bg-wash p-3 text-sm"><code>{output}</code></pre>
        </Panel>
      </div>
    </div>
  );
}
