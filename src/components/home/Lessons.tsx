import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { evaluate, formatRatio, parseColor } from "@/lib/contrast";

/*
 * Three small lessons, each learned by trying it. They are built from radio
 * buttons and CSS alone (see .choice in globals.css), so they send no
 * JavaScript and work before hydration. Each option sets --v on the lesson to
 * one of its --v1…--v6 values, so the drawing moves smoothly between them.
 */

export type Tone = "coral" | "mint" | "violet" | "sky" | "pink" | "sun";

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
  { label: "Label", text: "A label above the field, always visible. A placeholder is not a label: it disappears as soon as people type." },
  { label: "Marker", text: "Say which fields are required or optional, the same way throughout the form." },
  { label: "Hint", text: "Format help goes under the label, so people read it before they type." },
  { label: "Control", text: "Text fields, selects and buttons in the same form share one height. 40–48 px is a safe starting point." },
  { label: "Error", text: "Say what is wrong and how to fix it, next to the field, in words. Keep what people typed." },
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
}: LessonProps & { title: ReactNode; children: ReactNode; href: string; more: string; style?: CSSProperties }) {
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
        <div aria-hidden className="lab-grid relative flex h-36 items-center justify-center rounded-lg">
          <span className="tap-target block rounded-md bg-[var(--tone)]" />
          {/* A fingertip's contact area, drawn over the target for scale. */}
          <span className="absolute left-1/2 top-1/2 h-14 w-11 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border-2 border-dashed border-ink-2" />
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
          <p className="font-display text-2xl font-semibold leading-tight">Large text, 24 px</p>
          <p className="mt-1 text-base">Body text, the size of most hints and captions.</p>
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

/** The home page band: all three lessons on the night surface. */
export function Lessons() {
  return (
    <section aria-labelledby="lessons-title" className="theme-night">
      <div className="page py-12 md:py-14">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
          <div>
            <p className="text-sm font-semibold text-ink-3">The playground</p>
            <h2 id="lessons-title" className="mt-1 text-3xl font-semibold md:text-[2.25rem]">
              Learn it by using it
            </h2>
          </div>
          <p className="max-w-md text-ink-2">Three rules designers look up most, as things you can change. Each links to the full guidance and its source.</p>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          <TapTargetLesson n="01" tone="sky" />
          <ContrastLesson n="02" tone="coral" />
          <FieldAnatomyLesson n="03" tone="mint" />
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
      <div className="grid gap-2 md:gap-3 xl:grid-cols-2 [&>*:only-child]:col-span-full">{children}</div>
    </section>
  );
}
