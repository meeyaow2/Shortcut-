import type { CSSProperties, ReactNode } from "react";
import { Bullets } from "@/components/ui/Article";
import type { PatternComparison, PatternOption } from "@/data/patterns/types";

/*
 * Visual layouts for a pattern comparison, rendered on the server. Each one
 * draws the same data the page has always shown: nothing here adds claims.
 */

const letters = "ABCDEF";

/** Which option a "lean towards" answer points at: by the first word of either name. */
function optionFor(choose: string, options: PatternOption[]): number {
  const first = (s: string) => s.toLowerCase().split(/[\s(]/)[0];
  return options.findIndex((o) => choose.toLowerCase().startsWith(first(o.name)) || o.name.toLowerCase().startsWith(first(choose)));
}

/** True when every row of the quick decision points at one of the options, so it can be drawn as a map. */
export function canMap(p: PatternComparison): boolean {
  return p.decide.every((d) => optionFor(d.choose, p.options) >= 0);
}

/** The quick decision as a map: each situation is filed under the option it leads to. */
export function DecisionMap({ p }: { p: PatternComparison }) {
  return (
    <ol className="grid gap-4 md:grid-cols-[repeat(auto-fit,minmax(13rem,1fr))]">
      {p.options.map((o, i) => {
        const rows = p.decide.filter((d) => optionFor(d.choose, p.options) === i);
        return (
          <li key={o.name} className="flex flex-col">
            <ul className="flex flex-1 flex-col gap-2">
              {rows.map((d) => (
                <li key={d.when} className="relative rounded-[4px] border border-line-strong bg-paper px-3.5 py-3 text-[0.9375rem]">
                  <span className="mono block text-ink-3">If</span>
                  {d.when}
                  {d.choose.length > o.name.length + 4 && <span className="mt-1.5 block text-sm text-ink-2">Lean towards: {d.choose}</span>}
                </li>
              ))}
              {rows.length === 0 && <li className="mono px-1 py-3 text-ink-3">No quick rule. See the comparison below.</li>}
            </ul>
            <span aria-hidden className="mx-auto my-2 block h-6 w-px bg-ink" />
            <p className="flex items-center gap-3 rounded-[4px] bg-ink px-3.5 py-3 text-paper">
              <span className="display-x text-2xl font-extrabold leading-none">{letters[i]}</span>
              <span className="font-semibold">
                <span className="sr-only">Lean towards </span>
                {o.name}
              </span>
            </p>
          </li>
        );
      })}
    </ol>
  );
}

const rows: { label: string; render: (o: PatternOption) => ReactNode }[] = [
  { label: "What it is", render: (o) => <p className="text-[0.9375rem] text-ink-2">{o.definition}</p> },
  { label: "Use when", render: (o) => <Bullets items={o.useWhen} tone="yes" /> },
  { label: "Avoid when", render: (o) => <Bullets items={o.avoidWhen} tone="no" /> },
  { label: "Strengths", render: (o) => <Bullets items={o.pros} /> },
  { label: "Weaknesses", render: (o) => <Bullets items={o.cons} /> },
];

/** The options side by side, row by row, so each question is answered across all of them at once. */
export function OptionsCompared({ p }: { p: PatternComparison }) {
  return (
    <>
      <table className="hidden w-full table-fixed border-collapse text-left lg:table">
        <caption className="sr-only">The options compared</caption>
        <thead>
          <tr>
            <td className="w-32" />
            {p.options.map((o, i) => (
              <th key={o.name} scope="col" className="border-b-2 border-ink px-4 pb-3 align-bottom">
                <span aria-hidden className="display-x block text-[2.5rem] font-extrabold leading-none text-sky">
                  {letters[i]}
                </span>
                <span className="mt-1 block text-lg font-bold">{o.name}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-b border-line align-top">
              <th scope="row" className="mono py-4 pr-4 font-normal text-ink-3">
                {r.label}
              </th>
              {p.options.map((o) => (
                <td key={o.name} className="px-4 py-4">
                  {r.render(o)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="grid gap-4 md:grid-cols-2 lg:hidden">
        {p.options.map((o, i) => (
          <article key={o.name} className="border-t-2 border-ink pt-3">
            <h3 className="flex items-baseline gap-3 text-lg font-semibold">
              <span aria-hidden className="display-x text-3xl font-extrabold leading-none text-sky">
                {letters[i]}
              </span>
              {o.name}
            </h3>
            {rows.map((r) => (
              <div key={r.label} className="mt-3">
                <h4 className="mono text-ink-3">{r.label}</h4>
                {r.render(o)}
              </div>
            ))}
          </article>
        ))}
      </div>
    </>
  );
}

const morphStates = [
  { url: "/invoices", tag: "Focus stays in here" },
  { url: "/invoices", tag: "The list stays usable" },
  { url: "/invoices/INV-1042", tag: "Back returns to the list" },
];

/**
 * Modal, drawer and full page as one scene that changes shape. The same
 * details panel moves between the three, so what each keeps and what each
 * covers is visible in the move itself. Radio buttons and CSS.
 */
export function OverlayMorph({ p }: { p: PatternComparison }) {
  return (
    <figure className="morph choice tone-sky">
      <fieldset>
        <legend className="mb-2 text-sm font-medium text-ink-3">Open the invoice in a</legend>
        <div className="choice-opts flex flex-wrap gap-1.5">
          {p.options.map((o, i) => (
            <label key={o.name} className="choice-opt">
              <input type="radio" name="morph" defaultChecked={i === 0} className="sr-only" />
              {letters[i]}. {o.name}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-center">
        <div aria-hidden className="morph-frame">
          <div className="morph-bar">
            <span className="flex gap-1">
              <i />
              <i />
              <i />
            </span>
            <span className="morph-url mono">
              {morphStates.map((s, i) => (
                <span key={i}>shortcut.example{s.url}</span>
              ))}
            </span>
          </div>
          <div className="morph-scene">
            <div className="morph-list">
              <p className="font-semibold">Invoices</p>
              {["INV-1042 · Harbour Logistics", "INV-1043 · Northwind Clinic", "INV-1044 · Lumen Studio", "INV-1045 · Kestrel Foods"].map((row, i) => (
                <p key={row} className={i === 0 ? "is-open" : ""}>
                  {row}
                </p>
              ))}
            </div>
            <div className="morph-backdrop" />
            <div className="morph-panel">
              <p className="morph-back mono">← Invoices</p>
              <p className="font-semibold">INV-1042</p>
              <p className="text-ink-2">Harbour Logistics</p>
              <p className="display-x mt-2 text-2xl font-bold">S$1,240</p>
              <span className="morph-tag">
                {morphStates.map((s) => (
                  <span key={s.tag} className="rl-label" style={{ "--rl": "var(--color-select)", color: "var(--color-on-select)" } as CSSProperties}>
                    {s.tag}
                  </span>
                ))}
              </span>
            </div>
          </div>
        </div>
        <div className="choice-views" aria-live="polite">
          {p.options.map((o, i) => (
            <div key={o.name}>
              <p className="display-x text-[2rem] font-extrabold leading-none">
                {letters[i]}. {o.name}
              </p>
              <p className="mt-2 text-ink-2">{o.definition}</p>
              <p className="mt-3 text-sm">
                <span className="font-semibold">Use when: </span>
                <span className="text-ink-2">{o.useWhen[0]}.</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </figure>
  );
}
