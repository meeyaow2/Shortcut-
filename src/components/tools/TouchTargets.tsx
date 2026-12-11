"use client";

import { Check, X } from "lucide-react";
import { useId, useState } from "react";
import { checkTarget } from "@/lib/targets";
import { Panel, fieldClass, labelClass } from "./ToolKit";

export function TouchTargetsTool() {
  const [w, setW] = useState(32);
  const [h, setH] = useState(32);
  const [gap, setGap] = useState(4);
  const id = useId();
  const checks = checkTarget(w, h, gap);
  const scale = 2;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)]">
      <Panel title="Target">
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor={id + "w"} className={labelClass}>Width (CSS px)</label>
              <input id={id + "w"} type="number" min={1} max={120} value={w} onChange={(e) => setW(Number(e.target.value))} className={fieldClass} />
            </div>
            <div>
              <label htmlFor={id + "h"} className={labelClass}>Height (CSS px)</label>
              <input id={id + "h"} type="number" min={1} max={120} value={h} onChange={(e) => setH(Number(e.target.value))} className={fieldClass} />
            </div>
          </div>
          <div>
            <label htmlFor={id + "g"} className={labelClass}>Space to the nearest other target (CSS px)</label>
            <input id={id + "g"} type="number" min={0} max={80} value={gap} onChange={(e) => setGap(Number(e.target.value))} className={fieldClass} />
            <p className="mt-1 text-sm text-ink-2">Measure the clickable area, not the visible icon. This checker uses CSS px for the web. iOS points and Android dp are different units, defined by each platform, so for native apps use the platform&rsquo;s own guidance.</p>
          </div>
        </div>
      </Panel>

      <div className="flex min-w-0 flex-col gap-6">
        <Panel title="Results">
          <ul className="divide-y divide-line border-y border-line">
            {checks.map((c) => (
              <li key={c.id} className="py-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-medium">{c.label}</span>
                  <span className={`inline-flex items-center gap-1 rounded-sm px-2 py-0.5 text-sm font-semibold ${c.result === "pass" ? "bg-ok-wash text-ok" : "bg-danger-wash text-danger"}`}>
                    {c.result === "pass" ? <Check aria-hidden className="size-4" /> : <X aria-hidden className="size-4" />}
                    {c.result === "pass" ? "Meets" : "Below"} {c.requirement}
                  </span>
                </div>
                <p className="mt-1 text-sm text-ink-2">{c.kind}. {c.detail}</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-ink-3">2.5.8 also exempts inline links in sentences, controls with an equivalent larger alternative on the page, unstyled browser controls, and cases where the size is essential or legally required.</p>
        </Panel>

        <Panel title="To scale (2×)">
          <div className="flex min-h-40 items-center gap-0 overflow-x-auto rounded-sm bg-wash p-6" aria-hidden>
            {[0, 1, 2].map((n) => (
              <div key={n} className="relative flex shrink-0 items-center justify-center" style={{ width: w * scale, height: h * scale, marginRight: n < 2 ? gap * scale : 0 }}>
                <div className="absolute inset-0 rounded-sm border-2 border-ink bg-paper" />
                <div className="absolute rounded-full border border-dashed border-accent" style={{ width: 24 * scale, height: 24 * scale }} />
              </div>
            ))}
          </div>
          <p className="mt-2 text-sm text-ink-2">Three targets in a row at double size. The dashed circles are the 24 px circles WCAG uses for the spacing exception; if circles overlap each other or a neighbouring target, an undersized target fails. The inline, equivalent, browser-default and essential exceptions need your judgement; this tool does not check them.</p>
        </Panel>
      </div>
    </div>
  );
}
