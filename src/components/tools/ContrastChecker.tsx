"use client";

import { ArrowLeftRight, Check, X } from "lucide-react";
import { useId, useState } from "react";
import { evaluate, formatRatio, parseColor, suggestColor, toHex, type RGB } from "@/lib/contrast";
import { buttonClass } from "../ui/Button";
import { CopyButton } from "../ui/CopyButton";
import { Panel, fieldClass, labelClass } from "./ToolKit";

function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const id = useId();
  const parsed = parseColor(value);
  return (
    <div>
      <label htmlFor={id} className={labelClass}>{label}</label>
      <div className="mt-1 flex gap-2">
        <input type="color" aria-label={`${label}, colour picker`} value={parsed ? toHex(parsed) : "#000000"} onChange={(e) => onChange(e.target.value)} className="h-11 w-12 shrink-0 cursor-pointer rounded-sm border border-line-strong bg-paper p-1" />
        <input id={id} value={value} onChange={(e) => onChange(e.target.value)} spellCheck={false} autoComplete="off" aria-invalid={!parsed} aria-describedby={parsed ? undefined : id + "-err"} className={`${fieldClass} mt-0 font-mono`} />
      </div>
      {!parsed && <p id={id + "-err"} className="mt-1 text-sm font-medium text-danger">Enter a hex colour such as #1e32b8, or rgb(30, 50, 184)</p>}
    </div>
  );
}

function Result({ pass, label, need }: { pass: boolean; label: string; need: string }) {
  return (
    <li className="flex items-center justify-between gap-3 py-2">
      <span><span className="font-medium">{label}</span> <span className="text-sm text-ink-2">needs {need}</span></span>
      <span className={`inline-flex items-center gap-1 rounded-sm px-2 py-0.5 text-sm font-semibold ${pass ? "bg-ok-wash text-ok" : "bg-danger-wash text-danger"}`}>
        {pass ? <Check aria-hidden className="size-4" /> : <X aria-hidden className="size-4" />}{pass ? "Pass" : "Fail"}
      </span>
    </li>
  );
}

export function ContrastChecker() {
  const [fg, setFg] = useState("#636a79");
  const [bg, setBg] = useState("#ffffff");
  const [target, setTarget] = useState(4.5);
  const f = parseColor(fg);
  const b = parseColor(bg);
  const result = f && b ? evaluate(f, b) : null;
  const suggestion: RGB | null = f && b && result && result.ratio < target ? suggestColor(f, b, target) : null;
  const suggestionBg: RGB | null = f && b && result && result.ratio < target ? suggestColor(b, f, target) : null;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
      <Panel title="Colours">
        <div className="flex flex-col gap-4">
          <ColorField label="Text or foreground" value={fg} onChange={setFg} />
          <ColorField label="Background" value={bg} onChange={setBg} />
          <button type="button" onClick={() => { setFg(bg); setBg(fg); }} className={`${buttonClass("secondary", "sm")} self-start`}><ArrowLeftRight aria-hidden className="size-4" />Swap colours</button>
        </div>
      </Panel>

      <div className="flex min-w-0 flex-col gap-6">
        <Panel title="Result">
          {result && f && b ? (
            <>
              <p className="text-4xl font-semibold tabular-nums" aria-live="polite">{formatRatio(result.ratio)}</p>
              <p className="mt-1 text-sm text-ink-2">Contrast ratio, truncated rather than rounded, so 4.49 does not show as 4.5.</p>
              <ul className="mt-3 divide-y divide-line border-y border-line">
                <Result pass={result.aaNormal} label="AA, normal text" need="4.5:1" />
                <Result pass={result.aaLarge} label="AA, large text" need="3:1" />
                <Result pass={result.nonText} label="AA, non-text (icons, borders, focus)" need="3:1" />
                <Result pass={result.aaaNormal} label="AAA, normal text" need="7:1" />
                <Result pass={result.aaaLarge} label="AAA, large text" need="4.5:1" />
              </ul>
              <p className="mt-2 text-sm text-ink-3">Large text is at least 18 pt (24 CSS px), or 14 pt (about 18.66 CSS px) and bold. Criteria: WCAG 2.2 SC 1.4.3, 1.4.6 and 1.4.11.</p>
            </>
          ) : (
            <p className="text-ink-2">Enter two valid colours to see the ratio.</p>
          )}
        </Panel>

        {f && b && (
          <Panel title="Preview">
            <div className="rounded-sm border border-line p-4" style={{ color: toHex(f), backgroundColor: toHex(b) }}>
              <p className="text-2xl font-semibold">Large heading text</p>
              <p className="mt-1">Body text at 16 px. The quick brown fox jumps over the lazy dog.</p>
              <p className="mt-1 text-sm">Small text at 14 px, often used for captions and hints.</p>
              <span className="mt-3 inline-flex h-10 items-center rounded-sm border-2 px-3 font-medium" style={{ borderColor: toHex(f) }}>Outlined button</span>
            </div>
          </Panel>
        )}

        {result && result.ratio < target && (
          <Panel title="Nearest passing colours">
            <div>
              <label htmlFor="contrast-target" className={labelClass}>Target</label>
              <select id="contrast-target" value={target} onChange={(e) => setTarget(Number(e.target.value))} className={`${fieldClass} max-w-xs`}>
                <option value={4.5}>4.5:1, normal text AA</option>
                <option value={3}>3:1, large text and non-text AA</option>
                <option value={7}>7:1, normal text AAA</option>
              </select>
            </div>
            <ul className="mt-4 space-y-3">
              {suggestion && (
                <li className="flex flex-wrap items-center gap-3">
                  <span aria-hidden className="size-8 rounded-sm border border-line" style={{ backgroundColor: toHex(suggestion) }} />
                  <span className="font-mono">{toHex(suggestion)}</span>
                  <span className="text-sm text-ink-2">foreground, keeping the background</span>
                  <button type="button" onClick={() => setFg(toHex(suggestion))} className={buttonClass("secondary", "sm")}>Use this</button>
                  <CopyButton text={toHex(suggestion)} />
                </li>
              )}
              {suggestionBg && (
                <li className="flex flex-wrap items-center gap-3">
                  <span aria-hidden className="size-8 rounded-sm border border-line" style={{ backgroundColor: toHex(suggestionBg) }} />
                  <span className="font-mono">{toHex(suggestionBg)}</span>
                  <span className="text-sm text-ink-2">background, keeping the foreground</span>
                  <button type="button" onClick={() => setBg(toHex(suggestionBg))} className={buttonClass("secondary", "sm")}>Use this</button>
                </li>
              )}
              {!suggestion && !suggestionBg && <li className="text-ink-2">No lighter or darker version of either colour reaches this target. Choose a different pair.</li>}
            </ul>
          </Panel>
        )}
      </div>
    </div>
  );
}
