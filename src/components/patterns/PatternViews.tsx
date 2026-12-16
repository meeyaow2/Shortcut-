import type { CSSProperties, ReactNode } from "react";
import { Bullets } from "@/components/ui/Article";
import { ExternalLink } from "@/components/ui/primitives";
import { getSource } from "@/data/sources";
import type { A11yPoint, PatternComparison, PatternOption, SpecimenDrawing, SystemSpecimen } from "@/data/patterns/types";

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
      <p className="max-w-read text-[0.9375rem] text-ink-2">
        Formal standards are testable WCAG criteria. Published guidance and browser behaviour are recommended practice, not requirements.
      </p>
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

/* --- Design systems shelf -------------------------------------------------- */

const desk = (
  <>
    <rect x="4" y="4" width="152" height="92" rx="6" className="sp-screen" />
    <rect x="12" y="12" width="48" height="6" rx="2" className="sp-ink" />
    {[26, 40, 54, 68, 82].map((y) => (
      <rect key={y} x="12" y={y} width="136" height="9" rx="2" className="sp-ghost" />
    ))}
  </>
);
const phone = (
  <>
    <rect x="56" y="3" width="48" height="94" rx="8" className="sp-screen" />
    <rect x="62" y="12" width="22" height="5" rx="2" className="sp-ink" />
    {[24, 36, 48, 60, 72, 84].map((y) => (
      <rect key={y} x="62" y={y} width="36" height="7" rx="2" className="sp-ghost" />
    ))}
  </>
);
const lines = (x: number, y: number, w: number, n: number) =>
  Array.from({ length: n }, (_, i) => <rect key={i} x={x} y={y + i * 7} width={i === n - 1 ? w * 0.7 : w} height="3" rx="1.5" className="sp-line" />);

/** Line drawings of each system's component, composed from its documented parts only. */
const specimenArt: Record<SpecimenDrawing, ReactNode> = {
  dialog: (
    <>
      {desk}
      <rect x="4" y="4" width="152" height="92" rx="6" className="sp-scrim" />
      <rect x="40" y="24" width="80" height="52" rx="8" className="sp-surface" />
      <rect x="48" y="32" width="40" height="5" rx="2" className="sp-ink" />
      {lines(48, 43, 62, 2)}
      <rect x="96" y="62" width="18" height="7" rx="3.5" className="sp-accent" />
      <rect x="74" y="62" width="18" height="7" rx="3.5" className="sp-line" />
    </>
  ),
  "dialog-zones": (
    <>
      {desk}
      <rect x="4" y="4" width="152" height="92" rx="6" className="sp-scrim" />
      <rect x="34" y="20" width="92" height="60" rx="3" className="sp-surface" />
      <rect x="40" y="26" width="38" height="5" rx="2" className="sp-ink" />
      <path d="M116 26 l5 5 M121 26 l-5 5" className="sp-stroke" />
      <path d="M34 36 H126 M34 66 H126" className="sp-divider" />
      {lines(40, 42, 70, 3)}
      <rect x="102" y="70" width="20" height="6" rx="2" className="sp-accent" />
      <rect x="80" y="70" width="18" height="6" rx="2" className="sp-line" />
    </>
  ),
  "side-standard": (
    <>
      <rect x="4" y="4" width="152" height="92" rx="6" className="sp-screen" />
      <rect x="12" y="12" width="40" height="6" rx="2" className="sp-ink" />
      {[26, 40, 54, 68, 82].map((y) => (
        <rect key={y} x="12" y={y} width="84" height="9" rx="2" className="sp-ghost" />
      ))}
      <rect x="104" y="4" width="52" height="92" className="sp-surface sp-edge" />
      <rect x="110" y="12" width="26" height="5" rx="2" className="sp-ink" />
      {lines(110, 24, 38, 4)}
    </>
  ),
  "side-modal": (
    <>
      {desk}
      <rect x="4" y="4" width="152" height="92" rx="6" className="sp-scrim" />
      <rect x="4" y="4" width="62" height="92" className="sp-surface sp-edge" />
      <path d="M12 12 l-0 0 M16 10 l-4 4 l4 4" className="sp-stroke" />
      <rect x="22" y="12" width="30" height="5" rx="2" className="sp-ink" />
      {lines(12, 26, 46, 5)}
    </>
  ),
  page: (
    <>
      <rect x="4" y="4" width="152" height="92" rx="6" className="sp-surface" />
      <rect x="4" y="4" width="152" height="12" rx="6" className="sp-bar" />
      <rect x="30" y="7" width="70" height="6" rx="3" className="sp-screen" />
      <rect x="12" y="22" width="20" height="3" rx="1.5" className="sp-accent" />
      <rect x="12" y="30" width="60" height="7" rx="2" className="sp-ink" />
      {[44, 58, 72].map((y) => (
        <g key={y}>
          <rect x="12" y={y} width="30" height="3" rx="1.5" className="sp-line" />
          <rect x="12" y={y + 5} width="88" height="6" rx="2" className="sp-field" />
        </g>
      ))}
      <rect x="120" y="44" width="28" height="40" rx="3" className="sp-ghost" />
    </>
  ),
  "full-phone": (
    <>
      <rect x="56" y="3" width="48" height="94" rx="8" className="sp-surface" />
      <path d="M62 11 l5 5 M67 11 l-5 5" className="sp-stroke" />
      <rect x="71" y="11" width="16" height="5" rx="2" className="sp-ink" />
      <rect x="90" y="10" width="10" height="7" rx="3" className="sp-accent" />
      <path d="M56 22 H104" className="sp-divider" />
      {[28, 44, 60, 76].map((y) => (
        <g key={y}>
          <rect x="62" y={y} width="16" height="3" rx="1.5" className="sp-line" />
          <rect x="62" y={y + 5} width="36" height="6" rx="2" className="sp-field" />
        </g>
      ))}
    </>
  ),
  "sheet-large": (
    <>
      {phone}
      <rect x="56" y="3" width="48" height="94" rx="8" className="sp-scrim" />
      <path d="M56 22 a8 8 0 0 1 8 -8 h32 a8 8 0 0 1 8 8 V89 a8 8 0 0 1 -8 8 H64 a8 8 0 0 1 -8 -8 Z" className="sp-surface" />
      <rect x="74" y="17" width="12" height="2.5" rx="1.25" className="sp-grab" />
      <rect x="62" y="25" width="22" height="5" rx="2" className="sp-ink" />
      {lines(62, 36, 36, 4)}
    </>
  ),
  "sheet-medium": (
    <>
      {phone}
      <path d="M56 58 a8 8 0 0 1 8 -8 h32 a8 8 0 0 1 8 8 V89 a8 8 0 0 1 -8 8 H64 a8 8 0 0 1 -8 -8 Z" className="sp-surface sp-lift" />
      <rect x="74" y="53" width="12" height="2.5" rx="1.25" className="sp-grab" />
      {[62, 72].map((y) => (
        <g key={y}>
          {[62, 74, 86].map((x) => (
            <rect key={x} x={x} y={y} width="10" height="7" rx="2" className={x === 74 && y === 62 ? "sp-accent" : "sp-line"} />
          ))}
        </g>
      ))}
    </>
  ),
};

function SpecimenCell({ s, url }: { s?: SystemSpecimen; url: string }) {
  if (!s)
    return (
      <div className="shelf-cell shelf-empty">
        <p className="text-sm text-ink-3">Not covered on this system&rsquo;s page.</p>
      </div>
    );
  return (
    <div className="shelf-cell" data-watch={s.watch || undefined}>
      <svg aria-hidden viewBox="0 0 160 100" className="shelf-art">
        {specimenArt[s.draw]}
      </svg>
      <div className="min-w-0">
        {s.watch && <p className="shelf-watch">Blocks more than the name suggests</p>}
        <p className="font-semibold leading-tight">{s.name}</p>
        <p className="mt-1 text-sm text-ink-2">{s.note}</p>
        {s.parts && <p className="mono mt-1.5 text-ink-3">{s.parts}</p>}
        <ExternalLink href={s.url ?? url} className="mt-1.5 text-sm">
          Source<span className="sr-only">: {s.name}</span>
        </ExternalLink>
      </div>
    </div>
  );
}

/**
 * How established design systems name each option, drawn side by side. Each
 * drawing uses only parts the system's own page names; no logos or styling.
 */
export function SystemShelf({ p }: { p: PatternComparison }) {
  const drawn = p.systems.filter((s) => s.specimens?.length);
  return (
    <div className="shelf tone-sky">
      <div aria-hidden className="shelf-head">
        <span />
        {p.options.map((o, i) => (
          <span key={o.name} className="shelf-opt">
            <span className="sit-letter">{letters[i]}</span>
            {o.name}
          </span>
        ))}
      </div>
      {drawn.map((sys) => {
        const src = sys.sourceId ? getSource(sys.sourceId) : undefined;
        return (
          <section key={sys.system} aria-label={sys.system} className="shelf-row" style={src ? ({ "--src": src.color } as CSSProperties) : undefined}>
            <div className="shelf-sys">
              <span aria-hidden className="src-tile src-tile-md">
                {sys.system.charAt(0)}
              </span>
              <div>
                <h3 className="font-bold">{sys.system}</h3>
                <ExternalLink href={sys.url} className="text-sm">
                  Documentation
                </ExternalLink>
              </div>
            </div>
            {p.options.map((o, i) => {
              const s = sys.specimens!.find((x) => x.o === i + 1);
              return (
                <div key={o.name} className="contents">
                  <p className="shelf-for mono">
                    {letters[i]}. {o.name}
                  </p>
                  <SpecimenCell s={s} url={sys.url} />
                </div>
              );
            })}
          </section>
        );
      })}
    </div>
  );
}
