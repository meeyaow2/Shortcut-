"use client";

import { AlertTriangle, Check, Info, X } from "lucide-react";
import { useId, useState } from "react";
import { checkTarget, platformUnits, type Platform, type TargetOutcome } from "@/lib/targets";
import { FilterGroup } from "../ui/primitives";
import { Panel, fieldClass, labelClass } from "./ToolKit";

const platforms: { value: Platform; label: string }[] = [
  { value: "web", label: "Web (CSS px)" },
  { value: "ios", label: "iOS and iPadOS (pt)" },
  { value: "android", label: "Android (dp)" },
];

const badge: Record<TargetOutcome, { className: string; Icon: typeof Check }> = {
  meets: { className: "bg-ok-wash text-ok", Icon: Check },
  partial: { className: "bg-warn-wash text-warn", Icon: AlertTriangle },
  preliminary: { className: "bg-warn-wash text-warn", Icon: AlertTriangle },
  below: { className: "bg-danger-wash text-danger", Icon: X },
  advice: { className: "bg-wash text-ink-2", Icon: Info },
};

export function TouchTargetsTool() {
  const [platform, setPlatform] = useState<Platform>("web");
  const [w, setW] = useState(32);
  const [h, setH] = useState(32);
  const [gap, setGap] = useState(4);
  const id = useId();
  const unit = platformUnits[platform];
  const checks = checkTarget(platform, w, h, gap);
  const scale = 2;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
      <Panel title="Target">
        <div className="flex flex-col gap-4">
          <FilterGroup legend="Platform" options={platforms} value={platform} onChange={setPlatform} />
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor={id + "w"} className={labelClass}>Width ({unit})</label>
              <input id={id + "w"} type="number" min={1} max={120} value={w} onChange={(e) => setW(Number(e.target.value))} className={fieldClass} />
            </div>
            <div>
              <label htmlFor={id + "h"} className={labelClass}>Height ({unit})</label>
              <input id={id + "h"} type="number" min={1} max={120} value={h} onChange={(e) => setH(Number(e.target.value))} className={fieldClass} />
            </div>
          </div>
          <div>
            <label htmlFor={id + "g"} className={labelClass}>Space to the nearest other target ({unit})</label>
            <input id={id + "g"} type="number" min={0} max={80} value={gap} onChange={(e) => setGap(Number(e.target.value))} className={fieldClass} />
            <p className="mt-1 text-sm text-ink-2">
              Measure the tappable or clickable area, not the visible icon.{" "}
              {platform === "web"
                ? "Use the gap across the target's narrower side."
                : "WCAG's sizes are in CSS px for web content. This tool does not convert pt or dp to CSS px, so no WCAG result is shown here."}
            </p>
          </div>
        </div>
      </Panel>

      <div className="flex min-w-0 flex-col gap-6">
        <Panel title="Results">
          <ul aria-live="polite" className="divide-y divide-line border-y border-line">
            {checks.map((c) => {
              const { className, Icon } = badge[c.outcome];
              return (
                <li key={c.id} className="py-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-medium">{c.label}</span>
                    <span className={`inline-flex items-center gap-1 rounded-sm px-2 py-0.5 text-sm font-semibold ${className}`}>
                      <Icon aria-hidden className="size-4" />
                      {c.status}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-ink-2">
                    <span className="font-medium text-ink">{c.kind}.</span> {c.detail}
                  </p>
                </li>
              );
            })}
          </ul>
          {platform === "web" && (
            <p className="mt-3 text-sm text-ink-3">
              The spacing result is preliminary: one gap cannot describe a real layout. Exceptions for equivalent controls, inline links, unstyled browser
              controls and essential presentation need your judgement; this tool does not check them.
            </p>
          )}
        </Panel>

        <Panel title="To scale (2×)">
          <div className="flex min-h-40 items-center gap-0 overflow-x-auto rounded-sm bg-wash p-6" aria-hidden>
            {[0, 1, 2].map((n) => (
              <div key={n} className="relative flex shrink-0 items-center justify-center" style={{ width: w * scale, height: h * scale, marginRight: n < 2 ? gap * scale : 0 }}>
                <div className="absolute inset-0 rounded-sm border-2 border-ink bg-paper" />
                {platform === "web" && <div className="absolute rounded-full border border-dashed border-accent" style={{ width: 24 * scale, height: 24 * scale }} />}
              </div>
            ))}
          </div>
          <p className="mt-2 text-sm text-ink-2">
            {platform === "web"
              ? "Three targets in a row, drawn at 2 screen pixels per CSS px. The dashed circles are the 24 px circles WCAG uses for the spacing exception: an undersized target fails it if its circle touches another target or another small target's circle."
              : `Three targets in a row, drawn at 2 screen pixels per ${unit} to show proportions only. A ${unit} is not the same size as a CSS px on every device.`}
          </p>
        </Panel>
      </div>
    </div>
  );
}
