import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { evaluate, formatRatio, parseColor } from "@/lib/contrast";

/*
 * Three small lessons, each learned by trying it. They are built from radio
 * buttons and CSS alone (see .choice in globals.css), so they send no
 * JavaScript and work before hydration. Each option sets --v on the lesson to
 * one of its --v1…--v6 values, so the drawing moves smoothly between them.
 */

import type { Tone } from "@/data/areas";

export type { Tone };

function values(list: (string | number)[]): CSSProperties {
  return Object.fromEntries(list.map((v, i) => [`--v${i + 1}`, typeof v === "number" ? `${v}px` : v])) as CSSProperties;
}

function Options({ name, legend, options, initial }: { name: string; legend: string; options: string[]; initial: number }) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium text-ink-3">{legend}</legend>
      <div className="choice-opts flex flex-wrap gap-1.5">
        {options.map((label, i) => (
          <label key={label} className="choice-opt">
            <input type="radio" name={name} defaultChecked={i === initial} className="sr-only" />
            {label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const sizes = [16, 24, 32, 44, 56];

function tapVerdict(size: number): [string, string] {
  if (size < 24) return ["Below the WCAG 2.2 minimum.", "SC 2.5.8 (AA) asks for at least 24 × 24 px, unless the target is spaced well apart from others."];
  if (size < 44) return ["Meets the AA minimum.", "SC 2.5.5 (AAA) asks for 44 × 44 px; primary actions on touch screens benefit from it."];
  return ["Meets AAA.", "At least 44 × 44 px under SC 2.5.5. Comfortable to tap."];
}

/** The sample is always drawn on light paper, so its ratios hold in both appearances. */
const samplePaper = "#fdfcfa";
const greys = ["#c9c6bf", "#9b98a1", "#77747f", "#5f5c66", "#16141f"];

function contrastVerdict(hex: string): { ratio: string; verdict: string } {
  const result = evaluate(parseColor(hex)!, parseColor(samplePaper)!);
  const verdict = result.aaaNormal
    ? "Passes AAA for body text (SC 1.4.6, 7:1)."
    : result.aaNormal
      ? "Passes AA for body text (SC 1.4.3, 4.5:1). AAA needs 7:1."
      : result.aaLarge
        ? "Passes AA for large text only (3:1). Body text needs 4.5:1."
        : "Fails for all text. Even large text needs 3:1.";
  return { ratio: formatRatio(result.ratio), verdict };
}

const parts = [
  {
    label: "Label",
    text: "A label above the field, always visible. A placeholder is not a label: it disappears as soon as people type.",
  },
  {
    label: "Marker",
    text: "Say which fields are required or optional, the same way throughout the form.",
  },
  {
    label: "Hint",
    text: "Format help goes under the label, so people read it before they type.",
  },
  {
    label: "Control",
    text: "Text fields, selects and buttons in the same form share one height. 40–48 px is a safe starting point.",
  },
  {
    label: "Error",
    text: "Say what is wrong and how to fix it, next to the field, in words. Keep what people typed.",
  },
];

interface LessonProps {
  n: string;
  tone: Tone;
  /** Lay the drawing beside the explanation, for a lesson shown on its own. */
  wide?: boolean;
  /** Hide the closing link, for the page it points to. */
  noLink?: boolean;
}

function Lesson({
  n,
  tone,
  title,
  children,
  href,
  more,
  wide,
  noLink,
  style,
}: LessonProps & {
  title: ReactNode;
  children: ReactNode;
  href: string;
  more: string;
  style?: CSSProperties;
}) {
  return (
    <article className={`choice tone-${tone} flex flex-col rounded-xl bg-paper p-5 md:p-6 ${wide ? "choice-wide" : ""}`} style={style}>
      <div className="flex items-center gap-3">
        <span className="tone-chip">{n}</span>
        <h3 className="text-xl font-semibold">{title}</h3>
      </div>
      <div className="mt-4 flex flex-1 flex-col gap-4">{children}</div>
      {!noLink && (
        <Link href={href} className="group mt-4 inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-semibold text-accent">
          {more}
          <span aria-hidden className="nudge">
            →
          </span>
        </Link>
      )}
    </article>
  );
}

export function TapTargetLesson(props: LessonProps) {
  return (
    <Lesson {...props} title="How small can a tap target be?" href="/tools/touch-targets" more="Check your own targets" style={values(sizes)}>
      <Options name={`lesson-tap-${props.n}`} legend="Target size" options={sizes.map((s) => `${s} px`)} initial={1} />
      <div className="choice-stage">
        {/* A phone's file list, where small row actions are a common mistake. The actions take the chosen size. */}
        <div aria-hidden className="lab-grid relative flex h-36 items-center justify-center rounded-lg">
          <div className="tap-phone">
            {[
              ["Q3 budget.xlsx", "Edited 2 h ago"],
              ["Site visit notes", "Edited yesterday"],
            ].map(([file, meta], row) => (
              <div key={file} className="tap-row">
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[0.8125rem] font-semibold text-ink">{file}</span>
                  <span className="block truncate text-[0.6875rem] text-ink-3">{meta}</span>
                </span>
                <span className="tap-target">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M8 10V2.5M5 5.5l3-3 3 3M3 9.5v3a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-3" />
                  </svg>
                </span>
                <span className="tap-target">
                  <svg viewBox="0 0 16 16" fill="currentColor">
                    <circle cx="3.5" cy="8" r="1.3" />
                    <circle cx="8" cy="8" r="1.3" />
                    <circle cx="12.5" cy="8" r="1.3" />
                  </svg>
                  {/* A fingertip's contact area, about 44 × 56 px, drawn over the action for scale. */}
                  {row === 0 && <span className="tap-finger" />}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="choice-views" aria-live="polite">
          {sizes.map((size) => {
            const [head, body] = tapVerdict(size);
            return (
              <p key={size} className="text-[0.9375rem] text-ink-2">
                <strong className="font-semibold text-ink">{head}</strong> {body}
              </p>
            );
          })}
        </div>
      </div>
    </Lesson>
  );
}

export function ContrastLesson(props: LessonProps) {
  return (
    <Lesson {...props} title="Is this grey readable?" href="/tools/contrast-checker" more="Check any two colours" style={values(greys)}>
      <Options name={`lesson-contrast-${props.n}`} legend="Text colour on light paper" options={["Pale", "Light", "Mid", "Dark", "Ink"]} initial={3} />
      <div className="choice-stage">
        <div className="contrast-sample flex h-36 flex-col justify-center rounded-lg px-5" style={{ background: samplePaper }}>
          {/* A real notice: a 24 px heading, a 16 px line of body text and a button, all in the chosen grey. */}
          <p className="font-display text-2xl font-semibold leading-tight">Invoice overdue</p>
          <p className="mt-1 text-base">Harbour Logistics, due 3 days ago. Send a reminder?</p>
          <span
            aria-hidden
            className="mt-2.5 inline-flex min-h-8 items-center self-start rounded-[5px] border-[1.5px] border-current px-3 text-sm font-semibold"
          >
            Send reminder
          </span>
        </div>
        <div className="choice-views" aria-live="polite">
          {greys.map((hex) => {
            const { ratio, verdict } = contrastVerdict(hex);
            return (
              <p key={hex} className="text-[0.9375rem] text-ink-2">
                <strong className="font-semibold tabular-nums text-ink">{ratio}</strong> {verdict}
              </p>
            );
          })}
        </div>
      </div>
    </Lesson>
  );
}

export function FieldAnatomyLesson(props: LessonProps) {
  return (
    <Lesson {...props} title="What does a form field need?" href="/cheat-sheets/forms" more="Read the Forms cheat sheet">
      <Options name={`lesson-anatomy-${props.n}`} legend="Part of a field" options={parts.map((p) => p.label)} initial={0} />
      <div className="choice-pair">
        <div aria-hidden className="choice-mock lab-grid flex h-36 flex-col justify-center gap-1 rounded-lg px-5">
          <p className="flex items-baseline gap-2 text-sm">
            <span data-part="1" className="font-medium text-ink">
              Work email
            </span>
            <span data-part="2" className="text-ink-3">
              (optional)
            </span>
          </p>
          <p data-part="3" className="text-xs text-ink-3">
            For example, name@company.com
          </p>
          <span data-part="4" className="block h-10 rounded-md border border-danger bg-paper px-2.5 text-sm leading-10 text-ink">
            name@company
          </span>
          <p data-part="5" className="text-xs font-medium text-danger">
            Enter an email address with a full domain, like .com
          </p>
        </div>
        <div className="choice-views" aria-live="polite">
          {parts.map((part) => (
            <p key={part.label} className="text-[0.9375rem] text-ink-2">
              <strong className="font-semibold text-ink">{part.label}.</strong> {part.text}
            </p>
          ))}
        </div>
      </div>
    </Lesson>
  );
}

/*
 * What each labelling choice passes to assistive technology. Read from
 * Chromium 158's accessibility tree (Accessibility.getFullAXTree) on
 * 23 Dec 2026, for the same markup with "name@company" typed in. This is the
 * data screen readers start from, not their spoken wording, which differs
 * between them and has not been checked with VoiceOver or NVDA.
 */
const labelling = [
  {
    option: "Visible label",
    name: "Work email (optional)",
    from: "from the <label>",
    description: "For example, name@company.com",
    head: "Everyone gets the same words.",
    body: "The label stays on screen while people type, and the hint is read with the field because aria-describedby points to it. This is what SC 1.3.1, 3.3.2 and 4.1.2 ask for.",
  },
  {
    option: "Placeholder only",
    name: "Work email (optional)",
    from: "from the placeholder, as a fallback",
    description: null,
    head: "It can sound fine, and still let people down.",
    body: "Chromium falls back to the placeholder for the name, but the hint has nowhere to go, and the words disappear from the screen once people start typing. Do not rely on a placeholder as the only label (SC 3.3.2).",
  },
  {
    option: "Text not connected",
    name: null,
    from: "nothing connects the text to the field",
    description: null,
    head: "It looks the same, but the field has no name.",
    body: "The words sit above the field but are not tied to it in code, so a screen reader can only say there is a text field. This fails SC 4.1.2, which needs every control to have a name that software can read.",
  },
];

function LabelMock({ label, hint, placeholderGone }: { label: boolean; hint: boolean; placeholderGone?: boolean }) {
  return (
    // .choice-views sets display: block on the shown view, so the flex layout sits one level in.
    <div>
      <div className="flex h-36 flex-col justify-center gap-1 px-5">
        {label && <p className="text-sm font-medium text-ink">Work email (optional)</p>}
        {hint && <p className="text-xs text-ink-3">For example, name@company.com</p>}
        <span className="block h-10 rounded-md border border-line-strong bg-paper px-2.5 text-sm leading-10 text-ink">name@company</span>
        {placeholderGone && <p className="text-xs text-ink-3">The placeholder disappeared when typing began.</p>}
      </div>
    </div>
  );
}

/** What a field passes to assistive technology, depending on how it is labelled. */
export function ScreenReaderLesson(props: LessonProps) {
  return (
    <Lesson {...props} title="What does a screen reader get from this field?" href="/cheat-sheets/forms" more="Label fields with the Forms cheat sheet">
      <Options name={`lesson-sr-${props.n}`} legend="How the field is labelled" options={labelling.map((l) => l.option)} initial={0} />
      <div className="choice-pair">
        <div aria-hidden className="choice-views lab-grid rounded-lg">
          <LabelMock label hint />
          <LabelMock label={false} hint={false} placeholderGone />
          <LabelMock label hint />
        </div>
        <div className="choice-views" aria-live="polite">
          {labelling.map((l) => (
            <div key={l.option}>
              <dl className="sr-readout grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-3 gap-y-1 rounded-lg px-4 py-3 text-sm">
                <dt className="text-ink-3">Role</dt>
                <dd className="text-ink">text field</dd>
                <dt className="text-ink-3">Name</dt>
                <dd className="text-ink">
                  {l.name ? <>&ldquo;{l.name}&rdquo;</> : <strong className="font-semibold">none</strong>} <span className="text-ink-3">({l.from})</span>
                </dd>
                <dt className="text-ink-3">Description</dt>
                <dd className="text-ink">{l.description ? <>&ldquo;{l.description}&rdquo;</> : "none"}</dd>
                <dt className="text-ink-3">Value</dt>
                <dd className="text-ink">&ldquo;name@company&rdquo;</dd>
              </dl>
              <p className="mt-3 text-[0.9375rem] text-ink-2">
                <strong className="font-semibold text-ink">{l.head}</strong> {l.body}
              </p>
            </div>
          ))}
        </div>
      </div>
      <p className="text-sm text-ink-3">
        What Chromium 158 passes to screen readers, read from its accessibility tree on 23 Dec 2026. Each screen reader turns this into speech in its own
        words, so what people hear differs between them. Not yet checked with VoiceOver or NVDA.
      </p>
    </Lesson>
  );
}

const outerGaps = [4, 8, 16, 24, 32];

function spacingVerdict(gap: number): [string, string] {
  if (gap < 8) return ["The groups merge.", "With less space between fields than inside them, each label sits closer to the field above than to its own."];
  if (gap === 8)
    return ["Nothing groups.", "Equal space everywhere makes every gap mean the same thing, so the eye cannot tell which label goes with which field."];
  if (gap < 24) return ["The groups read clearly.", "Twice the space between fields as inside them is enough for each label to belong to its own field."];
  return ["Clear, and roomier.", "More space still separates the groups. Keep the biggest gaps for sections, so the levels stay distinct."];
}

/** Proximity: the space between groups against the space inside them. */
export function SpacingLesson(props: LessonProps) {
  return (
    <Lesson {...props} title="Which label goes with which field?" href="/cheat-sheets/spacing" more="Read the Spacing cheat sheet" style={values(outerGaps)}>
      <Options name={`lesson-space-${props.n}`} legend="Space between fields (8 px inside each)" options={outerGaps.map((g) => `${g} px`)} initial={0} />
      <div className="choice-stage">
        <div aria-hidden className="lab-grid flex h-44 flex-col justify-center rounded-lg px-5">
          {["Name", "Email"].map((label, i) => (
            <div key={label}>
              {i > 0 && <span className="space-gap block rounded-sm" />}
              <span className="block text-sm font-medium text-ink">{label}</span>
              <span className="mt-2 block h-9 rounded-md border border-line-strong bg-paper" />
            </div>
          ))}
        </div>
        <div className="choice-views" aria-live="polite">
          {outerGaps.map((gap) => {
            const [head, body] = spacingVerdict(gap);
            return (
              <p key={gap} className="text-[0.9375rem] text-ink-2">
                <strong className="font-semibold text-ink">{head}</strong> {body}
              </p>
            );
          })}
        </div>
      </div>
    </Lesson>
  );
}

const ratios = [
  { name: "Major second", r: 1.125 },
  { name: "Minor third", r: 1.2 },
  { name: "Major third", r: 1.25 },
  { name: "Perfect fourth", r: 1.333 },
  { name: "Perfect fifth", r: 1.5 },
];
const px = (n: number) => Math.round(n * 10) / 10;

/** Hierarchy from one ratio: heading sizes as powers of it over a 16 px body. */
export function TypeScaleLesson(props: LessonProps) {
  const style = {
    ...values(ratios.map((x) => px(16 * x.r ** 3))),
    ...Object.fromEntries(ratios.map((x, i) => [`--w${i + 1}`, `${px(16 * x.r ** 2)}px`])),
  } as CSSProperties;
  return (
    <Lesson {...props} title="How much bigger should a heading be?" href="/tools/type-scale" more="Build a scale with the Type Scale tool" style={style}>
      <Options name={`lesson-type-${props.n}`} legend="Scale ratio" options={ratios.map((x) => `${x.r}`)} initial={2} />
      <div className="choice-stage">
        <div aria-hidden className="lab-grid flex h-44 flex-col justify-center overflow-hidden rounded-lg px-5">
          <span className="type-h1 block font-bold leading-[1.1] tracking-[-0.02em] text-ink">Heading</span>
          <span className="type-h2 mt-1 block font-semibold leading-[1.15] text-ink">Subheading</span>
          <span className="mt-1 block text-base text-ink-2">Body text stays at 16 px.</span>
        </div>
        <div className="choice-views" aria-live="polite">
          {ratios.map((x) => (
            <p key={x.r} className="text-[0.9375rem] text-ink-2">
              <strong className="font-semibold text-ink">
                {x.name}: {px(16 * x.r ** 3)} px and {px(16 * x.r ** 2)} px.
              </strong>{" "}
              {x.r < 1.2
                ? "Gentle steps suit dense interfaces, where many headings share a screen."
                : x.r < 1.333
                  ? "A common middle ground: clear steps that still fit an app screen."
                  : "Big steps give strong contrast, best on pages with few headings."}
            </p>
          ))}
        </div>
      </div>
    </Lesson>
  );
}

const frames = [
  {
    label: "Phone",
    width: "36%",
    text: "One column. The navigation folds into a menu button, and cards stack in reading order.",
  },
  {
    label: "Tablet",
    width: "68%",
    text: "Two columns once there is room. The same content, rearranged rather than hidden.",
  },
  {
    label: "Desktop",
    width: "100%",
    text: "Three columns and the full navigation. Breakpoints follow the content, not a device list.",
  },
  {
    label: "Drag it",
    width: "62%",
    text: "Drag the frame's bottom-right corner. The layout changes where its content runs out of room, which is how to choose breakpoints.",
  },
];

/** Responsive behaviour: one layout in a frame that changes width. */
export function ResponsiveLesson(props: LessonProps) {
  return (
    <Lesson
      {...props}
      title="What changes as the screen grows?"
      href="/cheat-sheets/responsive-design"
      more="Read the Responsive cheat sheet"
      style={values(frames.map((f) => f.width))}
    >
      <Options name={`lesson-rwd-${props.n}`} legend="Screen" options={frames.map((f) => f.label)} initial={0} />
      <div className="choice-stage">
        <div aria-hidden className="lab-grid flex h-44 items-center justify-center rounded-lg p-3">
          <div className="rwd-frame h-full overflow-hidden rounded-md border border-line-strong bg-paper p-2">
            <div className="rwd-bar flex items-center justify-between gap-2">
              <span className="h-2 w-8 rounded-full bg-ink" />
              <span className="rwd-links flex gap-1.5">
                <span className="h-1.5 w-6 rounded-full bg-ink-3" />
                <span className="h-1.5 w-6 rounded-full bg-ink-3" />
                <span className="h-1.5 w-6 rounded-full bg-ink-3" />
              </span>
              <span className="rwd-menu grid gap-0.5">
                <span className="h-0.5 w-3.5 rounded-full bg-ink" />
                <span className="h-0.5 w-3.5 rounded-full bg-ink" />
                <span className="h-0.5 w-3.5 rounded-full bg-ink" />
              </span>
            </div>
            <div className="rwd-grid mt-2">
              {[0, 1, 2].map((n) => (
                <span key={n} className="block h-10 rounded-sm bg-[var(--tone)] opacity-80" />
              ))}
            </div>
          </div>
        </div>
        <div className="choice-views" aria-live="polite">
          {frames.map((f) => (
            <p key={f.label} className="text-[0.9375rem] text-ink-2">
              <strong className="font-semibold text-ink">{f.label}.</strong> {f.text}
            </p>
          ))}
        </div>
      </div>
    </Lesson>
  );
}

const states = [
  {
    label: "Default",
    text: "Looks pressable at rest: a filled shape and a verb, with enough contrast to find it.",
  },
  {
    label: "Hover",
    text: "A small, quick change under the pointer confirms it is interactive. Touch screens never see it, so it cannot carry meaning alone.",
  },
  {
    label: "Focus",
    text: "A visible ring for keyboard users, never removed. WCAG 2.2 asks for focus to be visible (SC 2.4.7).",
  },
  {
    label: "Pressed",
    text: "Gives a little as it is pressed, so the action feels received before anything else happens.",
  },
  {
    label: "Disabled",
    text: "Faded and inert. Say why it is unavailable nearby, or keep it enabled and explain on press.",
  },
];

/** Component states: one button through the states it must design for. */
export function StatesLesson(props: LessonProps) {
  return (
    <Lesson {...props} title="What states does a button need?" href="/tools/component-states" more="List the states with the Component State tool">
      <Options name={`lesson-states-${props.n}`} legend="State" options={states.map((x) => x.label)} initial={0} />
      <div className="choice-stage">
        <div aria-hidden className="lab-grid grid h-44 place-items-center rounded-lg">
          <span className="state-btn inline-flex h-11 items-center rounded-md bg-accent px-5 font-semibold text-paper">Save changes</span>
        </div>
        <div className="choice-views" aria-live="polite">
          {states.map((x) => (
            <p key={x.label} className="text-[0.9375rem] text-ink-2">
              <strong className="font-semibold text-ink">{x.label}.</strong> {x.text}
            </p>
          ))}
        </div>
      </div>
    </Lesson>
  );
}

/* Small drawings for the lab's tabs, one per experiment, in the tab's ink. */
const glyphs: Record<string, ReactNode> = {
  tap: (
    <>
      <circle cx="12" cy="12" r="8.5" strokeDasharray="2.5 2.5" />
      <rect x="9" y="9" width="6" height="6" rx="1.5" fill="currentColor" stroke="none" />
    </>
  ),
  contrast: (
    <>
      <path d="M3 18 7.5 6 12 18M4.8 14h5.4" />
      <path d="M14 6v12M14 6h3.5a3 3 0 0 1 0 6H14m0 0h4a3 3 0 0 1 0 6h-4" opacity=".4" />
    </>
  ),
  anatomy: (
    <>
      <path d="M4 5h8" />
      <rect x="4" y="9" width="16" height="6" rx="1.5" />
      <path d="M4 19h11" strokeDasharray="2 2" />
    </>
  ),
  spacing: (
    <>
      <rect x="4" y="4" width="16" height="4" rx="1" />
      <rect x="4" y="16" width="16" height="4" rx="1" />
      <path d="M12 9.5v5M10 9.5h4M10 14.5h4" />
    </>
  ),
  type: (
    <>
      <path d="M2.5 19 7.5 5l5 14M4.3 14h6.4" />
      <path d="M15 19l3-8 3 8M16 16.5h4" />
    </>
  ),
  rwd: (
    <>
      <rect x="2.5" y="5" width="13" height="13" rx="1.5" />
      <rect x="17.5" y="8" width="4" height="10" rx="1" />
    </>
  ),
};

/*
 * Each experiment takes one of the six area colours, so every lesson has its
 * own identity and the folder turns that colour when it is chosen.
 */
const experiments: { name: string; area: string; tone: Tone; glyph: string; lesson: (n: string, tone: Tone) => ReactNode }[] = [
  { name: "Tap targets", area: "Accessibility", tone: "mint", glyph: "tap", lesson: (n, t) => <TapTargetLesson n={n} tone={t} wide /> },
  { name: "Contrast", area: "Accessibility", tone: "sun", glyph: "contrast", lesson: (n, t) => <ContrastLesson n={n} tone={t} wide /> },
  { name: "Form anatomy", area: "UX patterns", tone: "sky", glyph: "anatomy", lesson: (n, t) => <FieldAnatomyLesson n={n} tone={t} wide /> },
  { name: "Spacing", area: "UI fundamentals", tone: "coral", glyph: "spacing", lesson: (n, t) => <SpacingLesson n={n} tone={t} wide /> },
  { name: "Type scale", area: "Tools", tone: "violet", glyph: "type", lesson: (n, t) => <TypeScaleLesson n={n} tone={t} wide /> },
  { name: "Responsive", area: "UI fundamentals", tone: "pink", glyph: "rwd", lesson: (n, t) => <ResponsiveLesson n={n} tone={t} wide /> },
];

/** "breaking", set with its letters knocked out of line; they fall back in on hover. */
function Broken({ word }: { word: string }) {
  return (
    <span className="broken display-x font-bold">
      <span className="sr-only">{word}</span>
      {[...word].map((ch, i) => (
        <span key={i} aria-hidden style={{ "--i": i } as CSSProperties}>
          {ch}
        </span>
      ))}
    </span>
  );
}

/**
 * The home page lab: six experiments filed in a folder of coloured index
 * tabs. Choosing a tab brings it forward, turns the folder its colour and
 * slides its experiment in. The tabs and every experiment are radio buttons
 * and CSS, so the home page sends no extra JavaScript.
 */
export function Lessons() {
  return (
    <section aria-labelledby="lessons-title" className="lab-section">
      <div className="page py-12 md:py-16">
        <div>
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
            <h2 id="lessons-title" className="lab-title max-w-xl text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.022em] md:text-[3rem]">
              Learn it by <Broken word="breaking" /> it.
            </h2>
            <p className="max-w-sm text-ink-2">Six rules designers look up most, as things you can change. Push each one too far and see what fails.</p>
          </div>
        </div>

        <div className="lab mt-8 md:mt-10">
          <fieldset className="min-w-0">
            <legend className="sr-only">Experiment</legend>
            <div className="lab-tabs">
              {experiments.map((x, i) => (
                <label key={x.name} className={`lab-tab tone-${x.tone}`}>
                  <input type="radio" name="lab" defaultChecked={i === 0} className="sr-only" />
                  <svg
                    aria-hidden
                    viewBox="0 0 24 24"
                    className="lab-glyph"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {glyphs[x.glyph]}
                  </svg>
                  <span className="lab-tab-name font-semibold">{x.name}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="lab-folder">
            {experiments.map((x, i) => (
              <div key={x.name} className={`lab-panel tone-${x.tone}`}>
                <p aria-hidden className="lab-fig mono">
                  Fig. {String(i + 1).padStart(2, "0")} · {x.area}
                </p>
                {x.lesson(String(i + 1).padStart(2, "0"), x.tone)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** A knowledge page's opening figure: one or two lessons before the reference material. */
export function LessonFigure({ children }: { children: ReactNode }) {
  return (
    <section aria-labelledby="try-it" className="rounded-xl bg-wash p-2 md:p-3">
      <h2 id="try-it" className="px-3 pb-2 pt-2 text-sm font-semibold text-ink-2">
        Try it before you read it
      </h2>
      <div className="grid gap-2 md:gap-3 xl:grid-cols-2 [&>*:only-child]:col-span-full [&>.choice-wide]:col-span-full">{children}</div>
    </section>
  );
}
