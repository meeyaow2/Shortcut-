import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { SwatchBook } from "@/components/home/Answers";
import { Board, Redline } from "@/components/home/Canvas";
import { Lessons } from "@/components/home/Lessons";
import { areas, type AreaId } from "@/data/areas";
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

/** The work in three phases, two tasks each, drawn as stops on one route. `dy` drops each stop onto the line. */
const phases: { title: string; tasks: string[]; dy: string }[] = [
  { title: "Before you design", tasks: ["start", "research"], dy: "0rem" },
  { title: "While you design", tasks: ["interface", "review"], dy: "3rem" },
  { title: "Around the work", tasks: ["handoff", "stakeholders"], dy: "1.5rem" },
];

/** The canvas key: each area's colour and its front page. */
const key: { area: AreaId; hub: string }[] = [
  { area: "ui", hub: "/cheat-sheets" },
  { area: "a11y", hub: "/checks" },
  { area: "patterns", hub: "/patterns" },
  { area: "research", hub: "/practice" },
  { area: "tools", hub: "/tools" },
  { area: "workspace", hub: "/solo-designer" },
];

const frequentTools = [
  "/tools/contrast-checker",
  "/tools/component-states",
  "/tools/heuristic-evaluation",
  "/tools/handoff-generator",
  "/tools/type-scale",
  "/tools/ux-writing",
];

/** A section's mono index and title. The index orders the page like layers in a file. */
function Heading({ id, index, title, lede, href, linkLabel }: { id: string; index: string; title: string; lede?: string; href?: string; linkLabel?: string }) {
  return (
    <div className="mb-8 grid gap-x-12 gap-y-2 lg:grid-cols-[15rem_minmax(0,1fr)]">
      <p className="mono pt-2 text-ink-3">{index}</p>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
        <div>
          <h2 id={id} className="text-[2rem] font-bold leading-none tracking-[-0.03em] md:text-[2.5rem]">
            {title}
          </h2>
          {lede && <p className="mt-3 max-w-read text-ink-2">{lede}</p>}
        </div>
        {href && <More href={href} label={linkLabel!} />}
      </div>
    </div>
  );
}

function More({ href, label, className = "text-accent" }: { href: string; label: string; className?: string }) {
  return (
    <Link href={href} className={`group -my-2 inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap text-sm font-semibold ${className}`}>
      {label}
      <span aria-hidden className="nudge">
        →
      </span>
    </Link>
  );
}

/** A spec annotation shown by spec mode. Its text is a real measurement of what it labels. */
function Spec({ children, className = "", style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <span aria-hidden className={`spec ${className}`} style={style}>
      {children}
    </span>
  );
}

export default function HomePage() {
  return (
    <>
      <section aria-labelledby="hero" className="canvas overflow-hidden border-b border-line">
        <div className="page grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-6 pb-10 pt-8 md:pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:pb-14">
          <div className="relative">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
              <p className="mono text-ink-3">01 / Shortcut, a field guide to UI and UX</p>
              <label className="spec-switch text-sm font-semibold text-ink-2">
                <input id="spec-mode" type="checkbox" role="switch" className="sr-only" />
                <span aria-hidden className="track" />
                Show the specs
              </label>
            </div>

            <h1 id="hero" className="spec-box relative mt-8 text-[2.75rem] leading-none tracking-[-0.045em] sm:text-[3.5rem] lg:text-[4.25rem]">
              <span className="block font-extrabold">Everything</span>
              <span className="sel mt-1 inline-block font-extrabold [--sel-inset:-8px]">
                UI/UX,
                <span aria-hidden className="sel-tag mono bottom-auto left-[calc(100%+18px)] top-1/2 hidden -translate-y-1/2 sm:block">
                  Bricolage Grotesque · 800
                </span>
              </span>{" "}
              <span className="mt-1 block font-light text-ink-2">without the rabbit hole.</span>
              <Spec className="-top-6 right-0">
                <span className="rl-label sm:hidden">H1 · 44 / 44</span>
                <span className="rl-label hidden sm:inline lg:hidden">H1 · 56 / 56</span>
                <span className="rl-label hidden lg:inline">H1 · 68 / 68</span>
              </Spec>
            </h1>

            <div className="relative mt-6">
              <Spec className="-top-6 right-4 h-6">
                <Redline value="24" vertical className="h-6" />
              </Spec>
              <p className="spec-box max-w-read text-lg text-ink-2">
                Practical guidance, design checks and tools for everyday UX decisions. Built with junior and solo designers in mind, useful at every level.
              </p>
              <Spec className="-bottom-5 left-0">
                <span className="rl-label">
                  18 / 28 · <span className="dark:hidden">8.79:1</span>
                  <span className="hidden dark:inline">10.33:1</span> on paper
                </span>
              </Spec>
            </div>

            <div className="sel-hover relative mt-9 [--sel-inset:-8px]">
              <SearchBox variant="hero" placeholder="Search design guidance..." />
              <Spec className="-right-1 top-0 flex h-14 translate-x-full items-center pl-2">
                <Redline value="56" vertical className="h-14" />
              </Spec>
            </div>
            <div className="relative mt-4 flex flex-wrap items-center gap-1.5">
              <span className="mono mr-1 text-ink-3">Try</span>
              {suggestedSearches.map((q) => (
                <Link
                  key={q}
                  href={`/search?q=${encodeURIComponent(q)}`}
                  className="spec-box inline-flex min-h-11 items-center rounded-[4px] border border-line-strong bg-paper px-3 text-sm text-ink-2 transition-[translate,border-color,color] hover:-translate-y-0.5 hover:border-ink hover:text-ink md:min-h-8"
                >
                  {q}
                </Link>
              ))}
              <Spec className="-bottom-6 left-0">
                <span className="rl-label md:hidden">44 high · AAA target size</span>
                <span className="rl-label hidden md:inline">32 high · over the 24 px AA minimum</span>
              </Spec>
            </div>
          </div>

          <Board />
        </div>

        <div className="page pb-6">
          <nav aria-label="Key to the colours" className="flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-line pt-4">
            <span className="mono text-ink-3">Key</span>
            {key.map(({ area, hub }) => (
              <Link
                key={area}
                href={hub}
                className={`tone-${areas[area].tone} inline-flex min-h-11 items-center gap-2 text-sm text-ink-2 hover:text-ink md:min-h-8`}
              >
                <span aria-hidden className="size-2.5 rounded-[2px] bg-[var(--tone)]" />
                {areas[area].label}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <Lessons />

      <div className="page">
        <section aria-labelledby="tasks-title" id="tasks" className="section-space">
          <Heading
            id="tasks-title"
            index="03 / The route"
            title="Where are you in the work?"
            lede="Organised around the job in front of you, not the theory."
          />
          <div className="route grid gap-10 lg:grid-cols-3 lg:gap-8">
            <svg aria-hidden className="route-line" viewBox="0 0 1200 96" preserveAspectRatio="none">
              <path
                d="M0 40 C90 40 120 4 200 4 C330 4 450 52 600 52 C750 52 860 28 1000 28 C1100 28 1150 46 1200 46"
                fill="none"
                stroke="var(--color-ink-3)"
                strokeWidth="1.5"
                strokeDasharray="6 6"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            {phases.map((phase, p) => (
              <section key={phase.title} aria-labelledby={`phase-${p}`} className="route-stop" style={{ "--dy": phase.dy } as CSSProperties}>
                <span aria-hidden className="route-dot">
                  {p + 1}
                </span>
                <h3 id={`phase-${p}`} className="mono text-ink-3 lg:text-center">
                  {phase.title}
                </h3>
                <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
                  {phase.tasks.map((id) => {
                    const hub = taskHubs.find((h) => h.id === id)!;
                    return (
                      <div key={hub.id} className="border-t-2 border-ink pt-3">
                        <Link href={`/tasks/${hub.slug}`} className="group inline-flex items-center gap-1.5 text-xl font-bold tracking-tight hover:text-accent">
                          {hub.title}
                          <span aria-hidden className="nudge">
                            →
                          </span>
                        </Link>
                        <p className="mt-1 text-[0.9375rem] text-ink-2">{hub.summary}</p>
                        <ul className="area-keys mt-2.5 space-y-0.5 text-[0.9375rem]">
                          {hub.steps.slice(0, 3).map((step) => (
                            <li key={step.href}>
                              <Link
                                href={step.href}
                                className="min-h-9 py-1 text-ink-2 underline decoration-line-strong underline-offset-4 hover:text-ink hover:decoration-ink"
                              >
                                {getCatalogItem(step.href)?.title ?? step.href}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </section>

        <section aria-labelledby="answers-title" className="section-space">
          <Heading
            id="answers-title"
            index="04 / Quick answers"
            title="The numbers, drawn to size"
            lede="What designers look up every week. Where a value is a size, the chip draws it at that size."
          />
          <SwatchBook />
        </section>

        <div className="section-space grid items-start gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
          <section aria-labelledby="tools" className="rounded-[6px] bg-violet p-6 text-white md:p-10">
            <p className="mono opacity-90">05 / {areas.tools.label}</p>
            <div className="mt-2 flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
              <h2 id="tools" className="text-[2rem] font-bold leading-none tracking-[-0.03em] md:text-[2.5rem]">
                Frequently used tools
              </h2>
              <More href="/tools" label="All ten tools" className="text-white underline underline-offset-4" />
            </div>
            <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
              {frequentTools.map((href, i) => {
                const item = getCatalogItem(href)!;
                return (
                  <li key={href} className="border-t border-white/30">
                    <Link href={href} className="group flex gap-3 py-4">
                      <span
                        aria-hidden
                        className="mono grid size-8 shrink-0 place-items-center rounded-[4px] bg-sun font-bold text-on-bright transition-[rotate] duration-200 group-hover:-rotate-12"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>
                        <span className="font-semibold underline decoration-white/40 underline-offset-4 group-hover:decoration-white">{item.title}</span>
                        <span className="mt-0.5 block text-sm">{item.summary}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
          <section
            aria-labelledby="solo"
            className="on-sun relative rounded-[4px] bg-sun p-6 text-ink shadow-[0_24px_40px_-24px_rgb(22_20_31/0.6)] md:p-8 lg:-ml-14 lg:mt-20 lg:-rotate-2"
          >
            <span aria-hidden className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-2 bg-paper/70" />
            <p className="mono text-ink-3">06 / {areas.workspace.label}</p>
            <div className="mt-2 flex items-end justify-between gap-4">
              <h2 id="solo" className="text-[2rem] font-bold leading-none tracking-[-0.03em]">
                Solo Designer Kit
              </h2>
              <More href="/solo-designer" label="Open the kit" />
            </div>
            <SoloKitTeaser />
          </section>
        </div>

        <YourShortcuts />

        <section aria-labelledby="updates" className="section-space">
          <Heading id="updates" index="07 / The wire" title="Industry and design updates" href="/updates" linkLabel="All updates" />
          <ul className="grid gap-x-8 border-t-2 border-ink sm:grid-cols-2 lg:ml-[calc(15rem+3rem)]">
            {latest.map((update) => (
              <li key={update.id} className="border-b border-line py-3">
                <span className="mono text-ink-3">
                  {formatDate(update.datePublished)} · {getSource(update.sourceId).short}
                </span>
                <Link href={`/updates#${update.id}`} className="mt-0.5 block font-medium hover:text-accent">
                  {update.title}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-ink-2 lg:ml-[calc(15rem+3rem)]">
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
