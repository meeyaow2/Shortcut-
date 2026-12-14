import Link from "next/link";
import { evaluate, formatRatio, parseColor } from "@/lib/contrast";

/*
 * Three small lessons for the home page, each learned by trying it. They are
 * built from radio buttons and CSS alone (see .choice in globals.css), so the
 * home page sends no extra JavaScript and they work before hydration.
 */

function Options({ name, legend, options, initial }: { name: string; legend: string; options: string[]; initial: number }) {
  return (
    <fieldset>
      <legend className="kicker mb-2">{legend}</legend>
      <div className="choice-opts flex flex-wrap gap-x-4 gap-y-1">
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

const paper = "#fbfaf7";
const greys = ["#c9c6bf", "#9b98a1", "#77747f", "#5f5c66", "#1b1a20"];

function contrastVerdict(hex: string): { ratio: string; verdict: string } {
  const result = evaluate(parseColor(hex)!, parseColor(paper)!);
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
  /** Lay the drawing beside the explanation, for a lesson shown on its own. */
  wide?: boolean;
  /** Hide the closing link, for the page it points to. */
  noLink?: boolean;
}

function Lesson({
  n,
  title,
  children,
  href,
  more,
  wide,
  noLink,
}: LessonProps & { title: React.ReactNode; children: React.ReactNode; href: string; more: string }) {
  return (
    <article className={`choice flex flex-col border-t border-line-strong pt-4 ${wide ? "choice-wide" : ""}`}>
      <p className="kicker">Lesson {n}</p>
      <h3 className="mt-1 text-2xl">{title}</h3>
      <div className="mt-4 flex flex-1 flex-col gap-4">{children}</div>
      {!noLink && (
        <Link
          href={href}
          className="mt-5 inline-flex min-h-11 items-center text-sm font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
        >
          {more}
        </Link>
      )}
    </article>
  );
}

export function TapTargetLesson({ n, wide }: LessonProps) {
  return (
    <Lesson n={n} wide={wide} title="How small can a tap target be?" href="/tools/touch-targets" more="Check your own targets">
      <Options name="lesson-tap" legend="Target size" options={sizes.map((s) => `${s} px`)} initial={1} />
      <div className="choice-views" aria-live="polite">
        {sizes.map((size) => {
          const [head, body] = tapVerdict(size);
          return (
            <div key={size} className="choice-split">
              <div aria-hidden className="lab-grid relative flex h-36 items-center justify-center rounded-md">
                <span className="block rounded-sm border border-ink bg-accent-wash" style={{ width: size, height: size }} />
                {/* A fingertip's contact area, drawn over the target for scale. */}
                <span className="absolute left-1/2 top-1/2 h-14 w-11 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-dashed border-ink-2" />
              </div>
              <p className="mt-3 text-[0.9375rem] text-ink-2">
                <strong className="font-semibold text-ink">{head}</strong> {body}
              </p>
            </div>
          );
        })}
      </div>
    </Lesson>
  );
}

export function ContrastLesson({ n, wide }: LessonProps) {
  return (
    <Lesson n={n} wide={wide} title="Is this grey readable?" href="/tools/contrast-checker" more="Check any two colours">
      <Options name="lesson-contrast" legend="Text colour on warm paper" options={["Pale", "Light", "Mid", "Dark", "Ink"]} initial={3} />
      <div className="choice-views" aria-live="polite">
        {greys.map((hex) => {
          const { ratio, verdict } = contrastVerdict(hex);
          return (
            <div key={hex} className="choice-split">
              <div className="flex h-36 flex-col justify-center rounded-md px-5" style={{ background: paper, color: hex }}>
                <p className="font-display text-2xl leading-tight">Large text, 24 px</p>
                <p className="mt-1 text-base">Body text, the size of most hints and captions.</p>
              </div>
              <p className="mt-3 text-[0.9375rem] text-ink-2">
                <strong className="font-mono font-medium text-ink">{ratio}</strong> {verdict}
              </p>
            </div>
          );
        })}
      </div>
    </Lesson>
  );
}

export function FieldAnatomyLesson({ n, wide, noLink }: LessonProps) {
  return (
    <Lesson n={n} wide={wide} noLink={noLink} title="What does a form field need?" href="/cheat-sheets/forms" more="Read the Forms cheat sheet">
      <Options name="lesson-anatomy" legend="Part of a field" options={parts.map((p) => p.label)} initial={0} />
      <div className="choice-pair">
        <div aria-hidden className="choice-mock flex h-36 flex-col justify-center gap-1 rounded-md border border-line bg-paper px-5">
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
          <span data-part="4" className="block h-10 rounded-sm border border-danger bg-paper px-2.5 text-sm leading-10 text-ink">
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

/** The home page band: all three lessons, drawn in the dark appearance. */
export function Lessons() {
  return (
    <section aria-labelledby="lessons-title" className="theme-dark">
      <div className="page py-12 md:py-16">
        <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:items-end">
          <h2 id="lessons-title" className="text-4xl md:text-5xl">
            Learn it by <em>using</em> it.
          </h2>
          <p className="max-w-read text-ink-2">
            Three rules designers look up most, as things you can change. Each one links to the full guidance and its source.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-3 lg:gap-8">
          <TapTargetLesson n="01" />
          <ContrastLesson n="02" />
          <FieldAnatomyLesson n="03" />
        </div>
      </div>
    </section>
  );
}

/** A knowledge page's opening figure: one or two lessons before the reference material. */
export function LessonFigure({ children }: { children: React.ReactNode }) {
  return (
    <section aria-labelledby="try-it" className="rounded-lg border border-line-strong bg-paper p-5 md:p-6">
      <h2 id="try-it" className="kicker font-sans">
        Fig. 1 · Try it before you read it
      </h2>
      <div className="mt-2 grid gap-8 xl:grid-cols-2 [&>*:only-child]:col-span-full">{children}</div>
    </section>
  );
}
