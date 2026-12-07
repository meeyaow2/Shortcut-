"use client";

import { Plus, Trash2 } from "lucide-react";
import { useId, useState } from "react";
import { contrastRatio, formatRatio, parseColor, toHex } from "@/lib/contrast";
import { spacingScale, spacingTokens, tokenName, tokensToCSS, tokensToJSON, typeRatios, typeScale, typeScaleTokens, type TokenSet } from "@/lib/scales";
import { buttonClass } from "../ui/Button";
import { CopyButton, DownloadButton } from "../ui/CopyButton";
import { Panel, fieldClass, labelClass } from "./ToolKit";

interface ColourToken { id: number; name: string; value: string }

const WHITE = { r: 255, g: 255, b: 255 };
const BLACK = { r: 0, g: 0, b: 0 };

const shadowSets = {
  none: { sm: "none", md: "none", lg: "none" },
  subtle: { sm: "0 1px 2px rgb(0 0 0 / 0.06)", md: "0 2px 8px rgb(0 0 0 / 0.08)", lg: "0 8px 24px rgb(0 0 0 / 0.12)" },
  pronounced: { sm: "0 1px 3px rgb(0 0 0 / 0.12)", md: "0 4px 12px rgb(0 0 0 / 0.16)", lg: "0 12px 32px rgb(0 0 0 / 0.2)" },
};

export function DesignTokensTool() {
  const [prefix, setPrefix] = useState("");
  const [colours, setColours] = useState<ColourToken[]>([
    { id: 1, name: "text", value: "#14171f" },
    { id: 2, name: "text-muted", value: "#454c5a" },
    { id: 3, name: "surface", value: "#ffffff" },
    { id: 4, name: "border", value: "#8a909e" },
    { id: 5, name: "primary", value: "#2b44e6" },
    { id: 6, name: "danger", value: "#b42318" },
  ]);
  const [base, setBase] = useState(16);
  const [ratio, setRatio] = useState(1.25);
  const [space, setSpace] = useState(4);
  const [radius, setRadius] = useState(4);
  const [shadow, setShadow] = useState<keyof typeof shadowSets>("subtle");
  const [format, setFormat] = useState<"css" | "json">("css");
  const id = useId();

  const colourGroup: Record<string, string> = {};
  for (const c of colours) {
    const p = parseColor(c.value);
    if (p && c.name.trim()) colourGroup[c.name] = toHex(p);
  }
  const tokens: TokenSet = {
    color: colourGroup,
    ...typeScaleTokens(typeScale(base, ratio, 5, 1)),
    ...spacingTokens(spacingScale(space, "linear", 10)),
    radius: { none: "0", sm: `${radius}px`, md: `${radius * 2}px`, lg: `${radius * 3}px`, full: "9999px" },
    shadow: shadowSets[shadow],
    border: { thin: "1px", thick: "2px", focus: "2px" },
    state: {
      "focus-ring": colourGroup.primary ?? "#2b44e6",
      "focus-offset": "2px",
      "hover-overlay": "rgb(0 0 0 / 0.06)",
      "pressed-overlay": "rgb(0 0 0 / 0.12)",
      "disabled-opacity": "0.45",
      "error": colourGroup.danger ?? "#b42318",
      "selected-background": "rgb(43 68 230 / 0.08)",
    },
  };
  const output = format === "css" ? tokensToCSS(tokens, prefix) : tokensToJSON(tokens);
  const names = colours.map((c) => tokenName(c.name));
  const dupes = names.filter((n, i) => names.indexOf(n) !== i);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)]">
      <div className="flex flex-col gap-6">
        <Panel title="Colour">
          <ul className="space-y-3">
            {colours.map((c, i) => {
              const p = parseColor(c.value);
              return (
                <li key={c.id} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-end gap-2">
                  <div>
                    <label htmlFor={`${id}n${c.id}`} className={`${labelClass} ${i ? "sr-only" : ""}`}>Name</label>
                    <input id={`${id}n${c.id}`} value={c.name} onChange={(e) => setColours(colours.map((x) => (x.id === c.id ? { ...x, name: e.target.value } : x)))} className={`${fieldClass} font-mono text-sm`} aria-label={i ? `Name of colour ${i + 1}` : undefined} />
                  </div>
                  <div>
                    <label htmlFor={`${id}v${c.id}`} className={`${labelClass} ${i ? "sr-only" : ""}`}>Value</label>
                    <div className="mt-1 flex items-center gap-1.5">
                      <span aria-hidden className="size-6 shrink-0 rounded-sm border border-line" style={{ backgroundColor: p ? toHex(p) : "transparent" }} />
                      <input id={`${id}v${c.id}`} value={c.value} onChange={(e) => setColours(colours.map((x) => (x.id === c.id ? { ...x, value: e.target.value } : x)))} aria-invalid={!p} className={`${fieldClass} mt-0 font-mono text-sm`} aria-label={i ? `Value of colour ${i + 1}` : undefined} />
                    </div>
                  </div>
                  <button type="button" onClick={() => setColours(colours.filter((x) => x.id !== c.id))} className="grid size-11 place-items-center rounded-sm text-ink-2 hover:bg-wash" aria-label={`Remove ${c.name || "colour"}`}><Trash2 aria-hidden className="size-4" /></button>
                  {p && <p className="col-span-3 -mt-1 text-xs text-ink-3">On white {formatRatio(contrastRatio(p, WHITE))}, on black {formatRatio(contrastRatio(p, BLACK))}</p>}
                  {!p && <p className="col-span-3 -mt-1 text-xs font-medium text-danger">Not a valid colour; it is left out of the tokens.</p>}
                </li>
              );
            })}
          </ul>
          {dupes.length > 0 && <p className="mt-2 text-sm font-medium text-danger">Two colours share the name “{dupes[0]}”. Only the last one is kept.</p>}
          <button type="button" onClick={() => setColours([...colours, { id: Date.now(), name: `colour-${colours.length + 1}`, value: "#636a79" }])} className={`${buttonClass("secondary", "sm")} mt-3`}><Plus aria-hidden className="size-4" />Add colour</button>
          <p className="mt-3 text-sm text-ink-2">Name colours by role (text, surface, danger), not by appearance (blue-500), so a theme can change values without renaming.</p>
        </Panel>

        <Panel title="Type, space and shape">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor={id + "b"} className={labelClass}>Base font size (px)</label>
              <input id={id + "b"} type="number" min={10} max={24} value={base} onChange={(e) => setBase(Number(e.target.value))} className={fieldClass} />
            </div>
            <div>
              <label htmlFor={id + "r"} className={labelClass}>Type ratio</label>
              <select id={id + "r"} value={ratio} onChange={(e) => setRatio(Number(e.target.value))} className={fieldClass}>{typeRatios.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}</select>
            </div>
            <div>
              <label htmlFor={id + "s"} className={labelClass}>Spacing unit (px)</label>
              <input id={id + "s"} type="number" min={2} max={16} value={space} onChange={(e) => setSpace(Number(e.target.value))} className={fieldClass} />
            </div>
            <div>
              <label htmlFor={id + "ra"} className={labelClass}>Small radius (px)</label>
              <input id={id + "ra"} type="number" min={0} max={24} value={radius} onChange={(e) => setRadius(Number(e.target.value))} className={fieldClass} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor={id + "sh"} className={labelClass}>Shadows</label>
              <select id={id + "sh"} value={shadow} onChange={(e) => setShadow(e.target.value as keyof typeof shadowSets)} className={fieldClass}>
                <option value="none">None: flat, borders only</option>
                <option value="subtle">Subtle</option>
                <option value="pronounced">Pronounced</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor={id + "p"} className={labelClass}>Prefix (optional)</label>
              <input id={id + "p"} value={prefix} placeholder="e.g. acme" onChange={(e) => setPrefix(e.target.value)} className={fieldClass} />
            </div>
          </div>
        </Panel>
      </div>

      <div className="flex min-w-0 flex-col gap-6">
        <Panel title="Preview">
          <div className="rounded-sm border p-4" style={{ borderColor: colourGroup.border ?? "#ccc", backgroundColor: colourGroup.surface ?? "#fff", color: colourGroup.text ?? "#000", borderRadius: radius * 2, boxShadow: shadowSets[shadow].md }}>
            <p style={{ fontSize: base * ratio ** 2, lineHeight: 1.25 }} className="font-semibold">Invoice overdue</p>
            <p style={{ fontSize: base, color: colourGroup["text-muted"], marginTop: space * 2 }}>INV-1042 for Harbour Logistics is 3 days overdue.</p>
            <div className="flex flex-wrap" style={{ gap: space * 2, marginTop: space * 4 }}>
              <span style={{ backgroundColor: colourGroup.primary ?? "#000", color: "#fff", borderRadius: radius, padding: `${space * 2}px ${space * 4}px`, fontSize: base * 0.875 }}>Send reminder</span>
              <span style={{ border: `1px solid ${colourGroup.border ?? "#999"}`, borderRadius: radius, padding: `${space * 2}px ${space * 4}px`, fontSize: base * 0.875 }}>View invoice</span>
            </div>
          </div>
          <p className="mt-2 text-sm text-ink-3">Uses the colours named text, text-muted, surface, border and primary, if they exist.</p>
        </Panel>
        <Panel title="Tokens">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <div className="flex gap-1 rounded-sm border border-line-strong p-1" role="group" aria-label="Format">
              {(["css", "json"] as const).map((f) => <button key={f} type="button" aria-pressed={format === f} onClick={() => setFormat(f)} className={`min-h-9 rounded-sm px-3 text-sm ${format === f ? "bg-ink font-medium text-paper" : "text-ink-2 hover:bg-wash"}`}>{f.toUpperCase()}</button>)}
            </div>
            <CopyButton text={output} />
            <DownloadButton filename={format === "css" ? "tokens.css" : "tokens.json"} text={output} type={format === "css" ? "text/css" : "application/json"} label={`Download .${format}`} />
          </div>
          <pre tabIndex={0} aria-label="Exported tokens" className="max-h-[32rem] overflow-auto focus-visible:outline-2 focus-visible:outline-accent rounded-sm bg-wash p-3 text-sm"><code>{output}</code></pre>
          <p className="mt-2 text-sm text-ink-3">The JSON is plain nested values. Token tools each have their own format, such as the W3C Design Tokens Community Group format; convert as needed.</p>
        </Panel>
      </div>
    </div>
  );
}
