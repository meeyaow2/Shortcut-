"use client";

import { useId, useState, type CSSProperties } from "react";

/*
 * The Spacing sheet's opening experiment: one small form drawn on the canvas
 * with its three spacing decisions on sliders. Redlines show each value as it
 * is set. "Before" and "After" jump between an off-scale, ungrouped version
 * and the same form on the scale below, and the layout animates between them
 * so the change itself is the lesson.
 */

const scale = [4, 8, 12, 16, 24, 32, 40, 48, 64];
const presets = {
  before: { inner: 10, between: 7, padding: 13 },
  after: { inner: 8, between: 24, padding: 24 },
};
type Values = typeof presets.after;

const controls: { key: keyof Values; label: string; max: number }[] = [
  { key: "inner", label: "Label to its field", max: 32 },
  { key: "between", label: "Between fields", max: 48 },
  { key: "padding", label: "Card padding", max: 48 },
];

function verdict({ inner, between, padding }: Values): { tone: "ok" | "warn" | "bad"; head: string; body: string } {
  if (between <= inner)
    return {
      tone: "bad",
      head: "The groups merge.",
      body: "Each label is as close to the field above it as to its own field, so the eye cannot tell which goes with which.",
    };
  if (between < inner * 2)
    return {
      tone: "warn",
      head: "Groups, only just.",
      body: "The fields separate, but barely. A gap between fields of at least twice the gap inside them reads clearly.",
    };
  if (padding < inner)
    return {
      tone: "warn",
      head: "Cramped at the edge.",
      body: "The card's padding is tighter than the space inside a field group, so the content presses against the border.",
    };
  return { tone: "ok", head: "Clear groups.", body: "Each label belongs to its own field, and the card's edge gives the content room." };
}

const fields = ["Company name", "Billing email", "Purchase order"];

export function SpacingPlayground() {
  const id = useId();
  const [v, setV] = useState<Values>(presets.before);
  const [snap, setSnap] = useState(false);
  const result = verdict(v);
  const offScale = controls.filter((c) => !scale.includes(v[c.key])).length;
  const preset = (Object.keys(presets) as (keyof typeof presets)[]).find((k) => controls.every((c) => presets[k][c.key] === v[c.key]));

  return (
    <section aria-labelledby={`${id}-title`} className="overflow-hidden rounded-[6px] border border-line-strong">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line-strong bg-paper px-4 py-2.5">
        <h2 id={`${id}-title`} className="flex items-baseline gap-3">
          <span className="mono text-ink-3">Try it</span>
          <span className="font-semibold">Space this form</span>
        </h2>
        <div role="group" aria-label="Example" className="inline-flex rounded-[6px] bg-wash p-1">
          {(["before", "after"] as const).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={preset === k}
              onClick={() => {
                setV(presets[k]);
                setSnap(k === "after");
              }}
              className="min-h-9 rounded-[4px] px-3 text-sm font-semibold text-ink-2 aria-pressed:bg-paper aria-pressed:text-ink aria-pressed:shadow-sm"
            >
              {k === "before" ? "Before: nudged by eye" : "After: on the scale"}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_19rem]">
        <div aria-hidden className="canvas grid min-h-[24rem] place-items-center px-14 py-10">
          <div className="sel relative w-full max-w-[19rem] rounded-[8px] border border-line-strong bg-paper shadow-[0_18px_30px_-22px_rgb(22_20_31/0.5)] [--sel-inset:-7px]">
            <span className="sel-tag mono">Card · {v.padding} padding</span>
            <div className="sp-pad relative" style={{ "--p": `${v.padding}px` } as CSSProperties}>
              <span className="rl rl-v absolute left-1/2 top-0 h-[var(--p)]" style={{ transition: "height var(--duration-slow) var(--ease-standard)" }}>
                <span className="rl-label">{v.padding}</span>
              </span>
              {fields.map((f, i) => (
                <div key={f}>
                  {i > 0 && (
                    <div className="sp-gap relative" style={{ "--g": `${v.between}px` } as CSSProperties}>
                      {i === 1 && (
                        <span className="rl rl-v absolute right-full top-0 mr-3 h-full">
                          <span className="rl-label">{v.between}</span>
                        </span>
                      )}
                    </div>
                  )}
                  <p className="text-sm font-medium text-ink">{f}</p>
                  <div className="sp-gap relative" style={{ "--g": `${v.inner}px` } as CSSProperties}>
                    {i === 0 && (
                      <span className="rl rl-v absolute left-full top-0 ml-3 h-full">
                        <span className="rl-label">{v.inner}</span>
                      </span>
                    )}
                  </div>
                  <div className="h-10 rounded-[6px] border border-line-strong bg-paper" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-line-strong bg-paper p-5 lg:border-l lg:border-t-0">
          <p className="mono text-ink-3">Inspector</p>
          <div className="mt-3 space-y-5">
            {controls.map((c) => {
              const value = v[c.key];
              const on = scale.includes(value);
              return (
                <div key={c.key}>
                  <div className="flex items-baseline justify-between gap-3">
                    <label htmlFor={`${id}-${c.key}`} className="text-sm font-semibold">
                      {c.label}
                    </label>
                    <span className="flex items-baseline gap-2">
                      <span className={`mono rounded-[3px] px-1.5 ${on ? "bg-ok-wash text-ok" : "bg-danger-wash text-danger"}`}>
                        {on ? "on scale" : "off scale"}
                      </span>
                      <span className="mono text-sm font-semibold tabular-nums">{value} px</span>
                    </span>
                  </div>
                  <input
                    id={`${id}-${c.key}`}
                    type="range"
                    min={0}
                    max={c.max}
                    step={snap ? 4 : 1}
                    value={value}
                    onChange={(e) => setV({ ...v, [c.key]: Number(e.target.value) })}
                    className="ruler mt-2 w-full"
                  />
                </div>
              );
            })}
            <label className="flex min-h-11 cursor-pointer items-center gap-2.5 text-sm">
              <input type="checkbox" checked={snap} onChange={(e) => setSnap(e.target.checked)} className="size-4 accent-[var(--color-accent)]" />
              Snap to 4 px steps
            </label>
          </div>
          <div aria-live="polite" className="mt-4 border-t border-line pt-4">
            <p className="text-[0.9375rem]">
              <strong className={`font-semibold ${result.tone === "ok" ? "text-ok" : result.tone === "warn" ? "text-warn" : "text-danger"}`}>
                {result.head}
              </strong>{" "}
              <span className="text-ink-2">{result.body}</span>
            </p>
            {offScale > 0 && (
              <p className="mt-2 text-sm text-ink-2">
                {offScale === 1 ? "One value is" : `${offScale} values are`} off the scale ({scale.join(", ")}).
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
