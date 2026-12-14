import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "../layout/Breadcrumbs";
import { SaveButton } from "../personal/SaveButton";

/** A key on a keyboard. The product's one decorative motif, used for real shortcuts only. */
export function Keycap({ children }: { children: ReactNode }) {
  return (
    <kbd className="inline-flex h-6 min-w-6 items-center justify-center rounded-sm border border-b-2 border-line-strong bg-paper px-1.5 font-sans text-xs font-medium text-ink-2">
      {children}
    </kbd>
  );
}

/** Link to a page outside Shortcut. Always opens in a new tab and says so. */
export function ExternalLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-baseline gap-1 py-0.5 font-medium text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent ${className}`}
    >
      <span>{children}</span>
      <ArrowUpRight aria-hidden className="size-3.5 shrink-0 self-center" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

export function Skeleton({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`skeleton ${className}`} />;
}

interface EmptyStateProps {
  /** An optional small drawing above the title. */
  visual?: ReactNode;
  title: string;
  children: ReactNode;
  action?: ReactNode;
  /** The title's heading level, so it follows the headings above it. */
  headingLevel?: 2 | 3;
}

/** Says why the area is empty, what belongs here, and offers the way to fill it. */
export function EmptyState({ title, children, action, visual, headingLevel = 3 }: EmptyStateProps) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="rounded-md border border-dashed border-line-strong px-6 py-10 text-center">
      {visual}
      <Heading className="text-lg font-semibold">{title}</Heading>
      <div className="mx-auto mt-2 max-w-md text-ink-2">{children}</div>
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}

interface PageHeaderProps {
  title: string;
  lede: string;
  children?: ReactNode;
  /** The pages above this one. Shown as breadcrumbs when given. */
  trail?: Crumb[];
  /** Offer a Save button for this page. On by default. */
  save?: boolean;
  /** The label saved with the page, when the title alone would be unclear. */
  saveTitle?: string;
  /** The address saved, when it differs from the current path (for example, to keep a search query). */
  saveHref?: string;
  /** Draw the header on a tone of the palette (see .tone-panel). */
  tone?: "coral" | "mint" | "violet" | "sky" | "pink" | "sun";
  /** One fact shown on the tilted card in a toned header, such as a count. Decorative; repeat it in the page. */
  fact?: { value: string; label: string };
}

export function PageHeader({ title, lede, children, trail, save = true, saveTitle, saveHref, tone, fact }: PageHeaderProps) {
  if (tone) {
    return (
      <header className="pt-4 md:pt-6">
        <div className={`tone-panel tone-${tone} px-5 pb-6 pt-4 md:px-8 md:pb-8 md:pr-64`}>
          {fact && (
            <div aria-hidden className="tone-art hidden md:block">
              <div className="tone-art-card">
                <span className="font-display text-3xl font-bold leading-none tracking-tight">{fact.value}</span>
                <span className="mt-1 text-xs font-semibold text-ink-3">{fact.label}</span>
              </div>
            </div>
          )}
          {(trail || save) && (
            <div className="mb-3 flex min-h-9 flex-wrap items-center justify-between gap-x-4 gap-y-2">
              {trail ? <Breadcrumbs trail={trail} current={title} /> : <span />}
              {save && <SaveButton title={saveTitle ?? title} href={saveHref} />}
            </div>
          )}
          <h1 className="text-3xl font-bold tracking-[-0.025em] md:text-[2.5rem] md:leading-[1.1]">{title}</h1>
          <p className="mt-2 max-w-read text-lg text-ink-2">{lede}</p>
          {children}
        </div>
      </header>
    );
  }
  return (
    <header className="border-b border-line pb-7 pt-6 md:pt-8">
      {(trail || save) && (
        <div className="mb-4 flex min-h-9 flex-wrap items-center justify-between gap-x-4 gap-y-2">
          {trail ? <Breadcrumbs trail={trail} current={title} /> : <span />}
          {save && <SaveButton title={saveTitle ?? title} href={saveHref} />}
        </div>
      )}
      <h1 className="text-3xl font-semibold md:text-[2.75rem] md:leading-[1.1]">{title}</h1>
      <p className="mt-3 max-w-read text-lg text-ink-2">{lede}</p>
      {children}
    </header>
  );
}

interface FilterGroupProps<T extends string> {
  legend: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}

/** A single-choice filter rendered as toggle buttons. */
export function FilterGroup<T extends string>({ legend, options, value, onChange }: FilterGroupProps<T>) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-semibold text-ink">{legend}</legend>
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(option.value)}
              className={`min-h-11 rounded-sm border px-3 text-sm transition-colors md:min-h-8 md:px-2.5 ${
                selected ? "border-ink bg-ink font-medium text-paper" : "border-line bg-paper text-ink-2 hover:border-line-strong hover:text-ink"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
