import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Rabbit } from "@/components/brand/Rabbit";
import { chapterArt, heroArt } from "@/components/home/art";
import { Lessons } from "@/components/home/Lessons";
import { YourShortcuts } from "@/components/personal/YourShortcuts";
import { SearchBox } from "@/components/search/SearchBox";
import { suggestedSearches } from "@/data/suggestions";
import { SoloKitTeaser } from "@/components/solo/SoloKitTeaser";
import { getCatalogItem } from "@/data/catalog";
import { getSource } from "@/data/sources";
import { taskHubs } from "@/data/tasks";
import { updates } from "@/data/updates";
import { formatDate } from "@/lib/dates";

const latest = [...updates].sort((a, b) => b.datePublished.localeCompare(a.datePublished)).slice(0, 4);

/** Where each task sits in the work, shown above its number. The chapters are listed in this order. */
const taskPhase: Record<string, string> = {
  start: "Before you design",
  research: "Before you design",
  interface: "While you design",
  review: "While you design",
  handoff: "Around the work",
  stakeholders: "Around the work",
};

const phases = ["Before you design", "While you design", "Around the work"];
const orderedHubs = [...taskHubs].sort((a, b) => phases.indexOf(taskPhase[a.id]) - phases.indexOf(taskPhase[b.id]));

const frequentTools = [
  "/tools/contrast-checker",
  "/tools/component-states",
  "/tools/heuristic-evaluation",
  "/tools/handoff-generator",
  "/tools/type-scale",
  "/tools/ux-writing",
];

const popular = [
  "/patterns/modal-drawer-page",
  "/cheat-sheets/spacing",
  "/cheat-sheets/accessibility",
  "/patterns/toast-banner-inline",
  "/cheat-sheets/forms",
  "/patterns/table-cards-list",
  "/explorer",
  "/singapore/conventions",
];

function SectionHeading({ id, title, href, linkLabel }: { id: string; title: string; href?: string; linkLabel?: string }) {
  return (
    <div className="flex items-end justify-between gap-4 border-b border-ink pb-2">
      <h2 id={id} className="text-3xl">
        {title}
      </h2>
      {href && (
        <Link href={href} className="-my-2 inline-flex min-h-11 items-center gap-1 whitespace-nowrap text-sm font-medium text-ink-2 hover:text-accent">
          {linkLabel}
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      )}
    </div>
  );
}

export default function HomePage() {
  const start = taskHubs.find((hub) => hub.id === "start")!;
  return (
    <>
      <div className="page">
        {/* One shared hatch pattern for the drawings on this page. */}
        <svg aria-hidden width="0" height="0" className="absolute">
          <defs>
            <pattern id="sc-hatch" width="4.5" height="4.5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <path d="M0 0 V4.5" stroke="var(--color-ink)" strokeWidth=".9" opacity=".5" />
            </pattern>
          </defs>
        </svg>

        <section aria-labelledby="hero" className="grid items-center gap-8 pb-12 pt-8 md:pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12 lg:pb-16">
          <div>
            <p className="kicker">Your practical design companion</p>
            <h1 id="hero" className="mt-3 text-[2.75rem] leading-[1.02] tracking-[-0.025em] sm:text-6xl lg:text-[4.25rem]">
              Everything UI/UX, without the <em>rabbit hole.</em>
            </h1>
            <p className="mt-5 max-w-[34rem] text-lg text-ink-2">
              Practical guidance, design checks and tools for everyday UX decisions. Built with junior and solo designers in mind, useful at every level.
            </p>
            <div className="mt-7 max-w-[36rem]">
              <SearchBox variant="hero" placeholder="Search design guidance..." />
            </div>
            <div className="mt-3 flex max-w-[36rem] flex-wrap items-center gap-x-4 gap-y-0">
              <span className="kicker">Often looked up</span>
              {suggestedSearches.map((q) => (
                <Link
                  key={q}
                  href={`/search?q=${encodeURIComponent(q)}`}
                  className="inline-flex min-h-11 items-center text-[0.9375rem] text-ink-2 underline decoration-line-strong underline-offset-4 hover:text-ink hover:decoration-ink md:min-h-8"
                >
                  {q}
                </Link>
              ))}
            </div>
          </div>
          <figure className="illo mx-auto w-full max-w-[36rem]">
            <svg viewBox="0 0 560 490" aria-hidden className="block h-auto w-full overflow-visible" dangerouslySetInnerHTML={{ __html: heroArt }} />
            <figcaption className="kicker mt-1 normal-case tracking-normal">Fig. 0 · Six ways in. One rabbit hole, avoided.</figcaption>
          </figure>
        </section>
      </div>

      <Lessons />

      <div className="page">
        <section aria-labelledby="tasks-title" id="tasks" className="section-gap">
          <div className="grid gap-3 border-b border-ink pb-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:items-end">
            <h2 id="tasks-title" className="text-3xl md:text-4xl">
              What do you need help with?
            </h2>
            <p className="max-w-read text-ink-2">
              Shortcut is organised around the work, not the theory. Pick the job in front of you; each opens with the three pages people find most useful.
            </p>
          </div>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-3">
            {orderedHubs.map((hub, i) => (
              <li
                key={hub.id}
                className="border-b border-line py-6 sm:px-5 sm:[&:nth-child(2n+1)]:pl-0 lg:border-l lg:[&:nth-child(3n+1)]:border-l-0 lg:[&:nth-child(3n+1)]:pl-0 lg:[&:nth-child(2n+1)]:pl-5"
              >
                <p className="kicker flex justify-between gap-4">
                  <span className="text-ink">{String(i + 1).padStart(2, "0")}</span>
                  <span>{taskPhase[hub.id]}</span>
                </p>
                <div className="illo mt-3 flex items-end gap-3">
                  <svg viewBox="0 0 52 52" aria-hidden className="size-12 shrink-0 overflow-visible" dangerouslySetInnerHTML={{ __html: chapterArt[hub.id] }} />
                  <h3 className="text-2xl">
                    <Link href={`/tasks/${hub.slug}`} className="hover:text-accent hover:underline hover:underline-offset-4">
                      {hub.title}
                    </Link>
                  </h3>
                </div>
                <p className="mt-2 text-[0.9375rem] text-ink-2">{hub.summary}</p>
                <ul className="mt-3 text-[0.9375rem]">
                  {hub.steps.slice(0, 3).map((step) => (
                    <li key={step.href}>
                      <Link
                        href={step.href}
                        className="inline-flex min-h-9 items-center text-ink-2 underline decoration-line-strong underline-offset-4 hover:text-ink hover:decoration-ink"
                      >
                        {getCatalogItem(step.href)?.title ?? step.href}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        <figure className="section-space grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_auto]">
          <blockquote className="font-display text-3xl leading-tight md:text-[2.75rem]">
            <p>
              “Most problems found late were <em className="font-light">knowable early.</em>”
            </p>
          </blockquote>
          <div className="flex items-end gap-4 md:flex-col md:items-end">
            <Rabbit id="quote-rabbit" flip className="h-24 w-20" />
            <figcaption className="kicker">
              From{" "}
              <Link href={`/tasks/${start.slug}`} className="underline underline-offset-4 hover:text-ink">
                {start.title}
              </Link>
            </figcaption>
          </div>
        </figure>
      </div>

      <div className="page">
        <div className="section-space grid gap-10 rounded-lg bg-blush p-5 [--color-ink-3:var(--color-ink-2)] md:p-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <section aria-labelledby="solo">
            <SectionHeading id="solo" title="Solo Designer Kit" href="/solo-designer" linkLabel="Open the kit" />
            <SoloKitTeaser />
          </section>
          <section aria-labelledby="tools">
            <SectionHeading id="tools" title="Frequently used tools" href="/tools" linkLabel="All ten tools" />
            <ul className="divide-y divide-line-strong">
              {frequentTools.map((href, i) => {
                const item = getCatalogItem(href)!;
                return (
                  <li key={href}>
                    <Link href={href} className="group grid grid-cols-[1.75rem_minmax(0,1fr)] py-2.5">
                      <span aria-hidden className="pt-0.5 font-mono text-xs text-ink-3">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>
                        <span className="font-medium group-hover:text-accent">{item.title}</span>
                        <span className="block text-sm text-ink-2">{item.summary}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>

        <YourShortcuts />

        <section aria-labelledby="popular" className="section-space">
          <SectionHeading id="popular" title="Popular references" href="/library" linkLabel="Browse everything" />
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {popular.map((href) => {
              const item = getCatalogItem(href)!;
              return (
                <li key={href} className="border-b border-line">
                  <Link href={href} className="group flex items-baseline justify-between gap-4 py-3">
                    <span>
                      <span className="font-medium group-hover:text-accent">{item.title}</span>
                      <span className="block text-sm text-ink-2">{item.summary}</span>
                    </span>
                    <ArrowRight aria-hidden className="size-4 shrink-0 self-center text-ink-3 group-hover:text-accent" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="updates" className="section-space">
          <SectionHeading id="updates" title="Industry and design updates" href="/updates" linkLabel="All updates" />
          <ul className="divide-y divide-line">
            {latest.map((update) => (
              <li key={update.id} className="grid gap-x-6 gap-y-0.5 py-3 sm:grid-cols-[10.5rem_minmax(0,1fr)]">
                <span className="font-mono text-xs leading-6 text-ink-3">
                  {formatDate(update.datePublished)} · {getSource(update.sourceId).short}
                </span>
                <Link href={`/updates#${update.id}`} className="font-medium hover:text-accent">
                  {update.title}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-ink-2">
            AI tool changes have their own list in{" "}
            <Link href="/ai/updates" className="font-medium text-accent underline underline-offset-4">
              AI updates
            </Link>
            .
          </p>
        </section>
      </div>
    </>
  );
}
