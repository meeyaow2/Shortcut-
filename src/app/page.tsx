import Link from "next/link";
import { Answers } from "@/components/home/Answers";
import { Fan } from "@/components/home/Fan";
import { Lessons, type Tone } from "@/components/home/Lessons";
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

/** The work in three phases, each with its own colour, holding two tasks. */
const phases: { title: string; tone: Tone; tasks: string[] }[] = [
  { title: "Before you design", tone: "mint", tasks: ["start", "research"] },
  { title: "While you design", tone: "sky", tasks: ["interface", "review"] },
  { title: "Around the work", tone: "coral", tasks: ["handoff", "stakeholders"] },
];

const toolTones: Tone[] = ["coral", "violet", "mint", "sky", "pink", "sun"];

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

function SectionHeading({ id, title, lede, href, linkLabel }: { id: string; title: string; lede?: string; href?: string; linkLabel?: string }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
      <div>
        <h2 id={id} className="text-2xl font-semibold md:text-[1.75rem]">
          {title}
        </h2>
        {lede && <p className="mt-1 max-w-read text-ink-2">{lede}</p>}
      </div>
      {href && <More href={href} label={linkLabel!} />}
    </div>
  );
}

function More({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="group -my-2 inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-accent">
      {label}
      <span aria-hidden className="nudge">
        →
      </span>
    </Link>
  );
}

export default function HomePage() {
  return (
    <>
      <div className="page">
        <section aria-labelledby="hero" className="grid items-center gap-8 pb-10 pt-8 md:pt-12 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] xl:gap-12">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-violet-tint px-3 py-1 text-sm font-semibold text-violet-deep">
              <span aria-hidden className="size-2 rounded-full bg-violet" />
              Your practical design companion
            </p>
            <h1 id="hero" className="mt-4 max-w-xl text-[2.25rem] font-bold leading-[1.05] tracking-[-0.03em] sm:text-[2.75rem] lg:text-[3.25rem]">
              Everything UI/UX, without the rabbit hole.
            </h1>
            <p className="mt-4 max-w-read text-lg text-ink-2">
              Practical guidance, design checks and tools for everyday UX decisions. Built with junior and solo designers in mind, useful at every level.
            </p>
            <div className="mt-6">
              <SearchBox variant="hero" placeholder="Search design guidance..." />
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-sm text-ink-3">Common searches</span>
              {suggestedSearches.map((q) => (
                <Link
                  key={q}
                  href={`/search?q=${encodeURIComponent(q)}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-line px-3 text-sm text-ink-2 hover:-translate-y-px hover:border-ink-3 hover:text-ink md:min-h-8"
                >
                  {q}
                </Link>
              ))}
            </div>
          </div>
          <Fan />
        </section>
      </div>

      <Lessons />

      <div className="page">
        <section aria-labelledby="tasks-title" id="tasks" className="section-space">
          <SectionHeading
            id="tasks-title"
            title="What do you need help with?"
            lede="Organised around the work, not the theory. Pick the job in front of you."
          />
          <div className="grid gap-3 lg:grid-cols-3">
            {phases.map((phase, p) => (
              <section key={phase.title} aria-labelledby={`phase-${p}`} className={`tone-${phase.tone} rounded-xl bg-[var(--tone-tint)] p-5`}>
                <h3 id={`phase-${p}`} className="flex items-center gap-2.5 text-sm font-semibold text-[var(--tone-deep)]">
                  <span className="tone-chip">{p + 1}</span>
                  {phase.title}
                </h3>
                <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
                  {phase.tasks.map((id) => {
                    const hub = taskHubs.find((h) => h.id === id)!;
                    return (
                      <div key={hub.id}>
                        <Link
                          href={`/tasks/${hub.slug}`}
                          className="group inline-flex items-center gap-1.5 font-display text-xl font-semibold tracking-tight hover:text-accent"
                        >
                          {hub.title}
                          <span aria-hidden className="nudge text-base">
                            →
                          </span>
                        </Link>
                        <p className="mt-1 text-[0.9375rem] text-ink-2">{hub.summary}</p>
                        <ul className="mt-2 flex flex-wrap gap-1.5">
                          {hub.steps.slice(0, 3).map((step) => (
                            <li key={step.href}>
                              <Link
                                href={step.href}
                                className="inline-flex min-h-11 items-center rounded-full bg-paper px-3 text-sm font-medium text-ink-2 shadow-[0_1px_0_rgb(22_20_31/0.06)] hover:-translate-y-px hover:text-ink md:min-h-8"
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

        <div className="section-space grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
          <section aria-labelledby="answers-title">
            <SectionHeading id="answers-title" title="Quick answers" lede="The numbers people look up every week, with where they come from." />
            <Answers />
          </section>
          <section aria-labelledby="solo" className="tone-violet self-start rounded-xl bg-[var(--tone-tint)] p-5 md:p-6">
            <div className="flex items-end justify-between gap-4">
              <h2 id="solo" className="text-2xl font-semibold md:text-[1.75rem]">
                Solo Designer Kit
              </h2>
              <More href="/solo-designer" label="Open the kit" />
            </div>
            <SoloKitTeaser />
          </section>
        </div>

        <section aria-labelledby="tools" className="section-space">
          <SectionHeading id="tools" title="Frequently used tools" href="/tools" linkLabel="All ten tools" />
          <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {frequentTools.map((href, i) => {
              const item = getCatalogItem(href)!;
              return (
                <li key={href} className={`tone-${toolTones[i]} border-t border-line`}>
                  <Link href={href} className="group flex gap-3 py-3.5">
                    <span
                      aria-hidden
                      className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--tone)] text-xs font-bold text-[var(--tone-on)] transition-[rotate] duration-200 group-hover:-rotate-6"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span className="font-semibold group-hover:text-accent">{item.title}</span>
                      <span className="block text-sm text-ink-2">{item.summary}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <YourShortcuts />

        <div className="section-space grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-12">
          <section aria-labelledby="popular">
            <SectionHeading id="popular" title="Popular references" href="/library" linkLabel="Browse everything" />
            <ul className="grid gap-x-6 border-t border-line sm:grid-cols-2">
              {popular.map((href) => {
                const item = getCatalogItem(href)!;
                return (
                  <li key={href} className="border-b border-line">
                    <Link href={href} className="group flex items-center justify-between gap-3 py-3">
                      <span>
                        <span className="font-medium group-hover:text-accent">{item.title}</span>
                        <span className="block text-sm text-ink-2">{item.summary}</span>
                      </span>
                      <span aria-hidden className="nudge shrink-0 text-ink-3 group-hover:text-accent">
                        →
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>

          <section aria-labelledby="updates">
            <SectionHeading id="updates" title="Industry and design updates" href="/updates" linkLabel="All updates" />
            <ul className="divide-y divide-line border-y border-line">
              {latest.map((update) => (
                <li key={update.id} className="py-3">
                  <span className="text-sm text-ink-3">
                    {formatDate(update.datePublished)} · {getSource(update.sourceId).short}
                  </span>
                  <Link href={`/updates#${update.id}`} className="block font-medium hover:text-accent">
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
      </div>
    </>
  );
}
