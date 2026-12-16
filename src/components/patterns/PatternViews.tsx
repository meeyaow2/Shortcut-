import type { CSSProperties, ReactNode } from "react";
import { Bullets } from "@/components/ui/Article";
import type { A11yPoint, PatternComparison, PatternOption } from "@/data/patterns/types";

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

/**
 * The quick decision as a picker. Each situation names the option it leads
 * to, and picking one changes the stage beside it: for overlays, the invoice
 * scene itself opens the recommended way. Options can also be picked
 * directly. One radio group and CSS; data-o ties every radio to its option.
 */
export function SituationPicker({ p }: { p: PatternComparison }) {
  const scene = p.demo === "overlay";
  const name = `pick-${p.id}`;
  // Rows whose answer is not a single option (none, or a mix) get their own keys, n1, n2…
  let none = 0;
  const rows = p.decide.map((d) => {
    const i = optionFor(d.choose, p.options);
    return { d, i, key: i >= 0 ? String(i + 1) : `n${++none}` };
  });
  return (
    <div className={`picker choice tone-sky${scene ? " morph" : ""}`}>
      <div className="min-w-0">
        <fieldset>
          <legend className="picker-legend">Pick the situation</legend>
          <div className="grid gap-2">
            {rows.map(({ d, i, key }, k) => {
              const o = p.options[i];
              return (
                <label key={d.when} className="sit" data-o={key}>
                  <input type="radio" name={name} defaultChecked={k === 0} className="sr-only" />
                  <span>
                    {d.when}
                    {(!o || d.choose.length > o.name.length + 4) && <span className="mt-1 block text-sm text-ink-2">Lean towards: {d.choose}</span>}
                  </span>
                  <span className="sit-ans">
                    <span aria-hidden className="sit-letter">
                      {o ? letters[i] : "→"}
                    </span>
                    {o && (
                      <span className="sit-name">
                        <span className="sr-only">Lean towards </span>
                        {o.name}
                      </span>
                    )}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
        <fieldset className="mt-5">
          <legend className="picker-legend">{scene ? "Or open the invoice in a" : "Or go straight to"}</legend>
          <div className="choice-opts">
            {p.options.map((o, i) => (
              <label key={o.name} className="choice-opt" data-o={i + 1}>
                <input type="radio" name={name} className="sr-only" />
                <span className="opt-key">{letters[i]}</span> {o.name}
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="picker-stage min-w-0">
        {scene ? <OverlayScene /> : <OptionStack p={p} />}
        <div className="choice-views mt-5" aria-live="polite">
          {p.options.map((o, i) => (
            <div key={o.name}>
              <p className="flex items-baseline gap-2.5 text-xl font-bold">
                <span aria-hidden className="pick-letter display-x text-[2rem] font-extrabold leading-none">
                  {letters[i]}
                </span>
                {o.name}
              </p>
              <p className="mt-1.5 text-ink-2">{o.definition}</p>
              <p className="mt-2 text-sm">
                <span className="font-semibold">Use when: </span>
                <span className="text-ink-2">{o.useWhen[0]}.</span>
              </p>
            </div>
          ))}
          {rows
            .filter((r) => r.i < 0)
            .map((r) => (
              <div key={r.key} data-v={r.key}>
                <p className="mono text-ink-3">Not one option on its own</p>
                <p className="mt-1.5 text-xl font-bold">{r.d.choose}</p>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}

/** The options as a row of tiles; the one the picked situation leads to lifts. */
function OptionStack({ p }: { p: PatternComparison }) {
  return (
    <div aria-hidden className="opt-stack">
      {p.options.map((o, i) => (
        <div key={o.name} className="opt-tile" data-card={i + 1}>
          <span className="display-x text-[2.5rem] font-extrabold leading-none">{letters[i]}</span>
          <span className="mt-auto font-semibold leading-tight">{o.name}</span>
        </div>
      ))}
    </div>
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
 * covers is visible in the move itself. Driven by the picker's radios.
 */
function OverlayScene() {
  return (
    <figure>
      <figcaption className="mono mb-2 text-ink-3">One invoice, opened three ways</figcaption>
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
    </figure>
  );
}

const basisLabel: Record<A11yPoint["basis"], string> = {
  standard: "Formal standard",
  guidance: "Published guidance",
  platform: "Browser behaviour",
};

/**
 * Accessibility notes. Labelled points say what they rest on, so a WCAG
 * criterion is never presented with the same weight as recommended practice.
 * Unlabelled strings render as a plain list, as before.
 */
export function A11yNotes({ items }: { items: PatternComparison["accessibility"] }) {
  if (items.every((t) => typeof t === "string")) return <Bullets items={items as string[]} />;
  return (
    <>
      <p className="max-w-read text-[0.9375rem] text-ink-2">Formal standards are testable WCAG criteria. Published guidance and browser behaviour are recommended practice, not requirements.</p>
      <ul className="a11y-notes mt-3">
        {items.map((t) =>
          typeof t === "string" ? (
            <li key={t} className="a11y-note">
              <span />
              <span>{t}</span>
            </li>
          ) : (
            <li key={t.text} className="a11y-note" data-basis={t.basis}>
              <span className="a11y-basis">
                <span className="a11y-chip">{basisLabel[t.basis]}</span>
                <span className="mono mt-1 block text-ink-3">{t.ref}</span>
              </span>
              <span>{t.text}</span>
            </li>
          ),
        )}
      </ul>
    </>
  );
}
