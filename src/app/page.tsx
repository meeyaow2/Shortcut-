import Link from "next/link";
import { Answers } from "@/components/home/Answers";
import { Fan } from "@/components/home/Fan";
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

const latest = [...updates]
  .sort((a, b) => b.datePublished.localeCompare(a.datePublished))
  .slice(0, 4);

/** The work in three phases, two tasks each. Links carry their area's colour key. */
const phases: { title: string; tasks: string[] }[] = [
  { title: "Before you design", tasks: ["start", "research"] },
  { title: "While you design", tasks: ["interface", "review"] },
  { title: "Around the work", tasks: ["handoff", "stakeholders"] },
];

const labels: Record<string, string> = { "/saved": "Your saved pages" };

/** Each knowledge area with its front page and a few of its most used pages. */
const explore: { area: AreaId; hub: string; links: string[] }[] = [
  {
    area: "ui",
    hub: "/cheat-sheets",
    links: [
      "/cheat-sheets/spacing",
      "/cheat-sheets/forms",
      "/singapore/conventions",
    ],
  },
  {
    area: "a11y",
    hub: "/checks",
    links: [
      "/cheat-sheets/accessibility",
      "/tools/contrast-checker",
      "/tools/touch-targets",
    ],
  },
  {
    area: "patterns",
    hub: "/patterns",
    links: [
      "/patterns/modal-drawer-page",
      "/patterns/toast-banner-inline",
      "/explorer",
    ],
  },
  {
    area: "research",
    hub: "/practice",
    links: ["/practice/methods", "/in-practice", "/enterprise"],
  },
  {
    area: "tools",
    hub: "/tools",
    links: ["/tools/type-scale", "/tools/handoff-generator", "/ai"],
  },
  {
    area: "workspace",
    hub: "/solo-designer",
    links: ["/review", "/templates", "/saved"],
  },
];

const frequentTools = [
  "/tools/contrast-checker",
  "/tools/component-states",
  "/tools/heuristic-evaluation",
  "/tools/handoff-generator",
  "/tools/type-scale",
  "/tools/ux-writing",
];

function SectionHeading({
  id,
  title,
  lede,
  href,
  linkLabel,
}: {
  id: string;
  title: string;
  lede?: string;
  href?: string;
  linkLabel?: string;
}) {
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
    <Link
      href={href}
      className="group -my-2 inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-accent"
    >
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
        <section
          aria-labelledby="hero"
          className="grid items-center gap-8 pb-10 pt-8 md:pt-12 xl:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] xl:gap-10"
        >
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-violet-tint px-3 py-1 text-sm font-semibold text-violet-deep">
              <span aria-hidden className="size-2 rounded-full bg-violet" />
              Your practical design companion
            </p>
            <h1
              id="hero"
              className="mt-4 max-w-xl text-[2.25rem] font-bold leading-[1.05] tracking-[-0.03em] sm:text-[2.75rem] lg:text-[3.25rem]"
            >
              Everything UI/UX, without the rabbit hole.
            </h1>
            <p className="mt-4 max-w-read text-lg text-ink-2">
              Practical guidance, design checks and tools for everyday UX
              decisions. Built with junior and solo designers in mind, useful at
              every level.
            </p>
            <div className="mt-6">
              <SearchBox
                variant="hero"
                placeholder="Search design guidance..."
              />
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
        <section
          aria-labelledby="tasks-title"
          id="tasks"
          className="section-space"
        >
          <SectionHeading
            id="tasks-title"
            title="What do you need help with?"
            lede="Organised around the work, not the theory. Pick the job in front of you."
          />
          <div className="grid overflow-hidden rounded-xl bg-wash lg:grid-cols-3">
            {phases.map((phase, p) => (
              <section
                key={phase.title}
                aria-labelledby={`phase-${p}`}
                className="border-line p-5 md:p-6 [&+&]:border-t lg:[&+&]:border-l lg:[&+&]:border-t-0"
              >
                <h3
                  id={`phase-${p}`}
                  className="flex items-center gap-2.5 text-sm font-semibold text-ink-2"
                >
                  <span className="grid size-6 place-items-center rounded-md bg-ink text-xs font-bold text-paper">
                    {p + 1}
                  </span>
                  {phase.title}
                </h3>
                <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
                  {phase.tasks.map((id) => {
                    const hub = taskHubs.find((h) => h.id === id)!;
                    return (
                      <div key={hub.id}>
                        <Link
                          href={`/tasks/${hub.slug}`}
                          className="group inline-flex items-center gap-1.5 text-lg font-bold tracking-tight hover:text-accent"
                        >
                          {hub.title}
                          <span aria-hidden className="nudge">
                            →
                          </span>
                        </Link>
                        <p className="mt-1 text-[0.9375rem] text-ink-2">
                          {hub.summary}
                        </p>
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

        <div className="section-space grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12">
          <section aria-labelledby="answers-title">
            <SectionHeading
              id="answers-title"
              title="Quick answers"
              lede="The numbers people look up every week, with where they come from."
            />
            <Answers />
          </section>
          <section
            aria-labelledby="solo"
            className="tone-sun self-start rounded-xl bg-[var(--tone-tint)] p-5 md:p-6"
          >
            <p className="area-tag">{areas.workspace.label}</p>
            <div className="mt-1 flex items-end justify-between gap-4">
              <h2 id="solo" className="text-2xl font-bold md:text-[1.75rem]">
                Solo Designer Kit
              </h2>
              <More href="/solo-designer" label="Open the kit" />
            </div>
            <SoloKitTeaser />
          </section>
        </div>
      </div>

      <section
        aria-labelledby="tools"
        className="tone-violet section-space bg-[var(--tone-tint)]"
      >
        <div className="page py-10 md:py-12">
          <p className="area-tag">{areas.tools.label}</p>
          <SectionHeading
            id="tools"
            title="Frequently used tools"
            href="/tools"
            linkLabel="All ten tools"
          />
          <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {frequentTools.map((href, i) => {
              const item = getCatalogItem(href)!;
              return (
                <li
                  key={href}
                  className="border-t border-[color-mix(in_oklab,var(--tone)_30%,transparent)]"
                >
                  <Link href={href} className="group flex gap-3 py-4">
                    <span
                      aria-hidden
                      className="grid size-9 shrink-0 place-items-center rounded-lg bg-[var(--tone)] text-xs font-bold text-[var(--tone-on)] transition-[rotate,scale] duration-200 group-hover:-rotate-6 group-hover:scale-105"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span className="font-semibold group-hover:text-accent">
                        {item.title}
                      </span>
                      <span className="block text-sm text-ink-2">
                        {item.summary}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <div className="page">
        <YourShortcuts />

        <section aria-labelledby="explore" className="section-space">
          <SectionHeading
            id="explore"
            title="Explore by area"
            lede="Every colour on Shortcut stands for one of these areas."
            href="/library"
            linkLabel="Browse everything"
          />
          <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {explore.map(({ area, hub, links }) => (
              <section
                key={area}
                aria-labelledby={`area-${area}`}
                className={`tone-${areas[area].tone} border-t-[3px] border-[var(--tone)] pt-3`}
              >
                <h3 id={`area-${area}`}>
                  <Link
                    href={hub}
                    className="area-tag group text-base text-ink hover:text-accent"
                  >
                    {areas[area].label}
                    <span aria-hidden className="nudge text-ink-3">
                      →
                    </span>
                  </Link>
                </h3>
                <ul className="mt-2 space-y-0.5">
                  {links.map((href) => {
                    const item = getCatalogItem(href);
                    return (
                      <li key={href}>
                        <Link
                          href={href}
                          className="inline-flex min-h-9 items-center text-[0.9375rem] text-ink-2 underline decoration-line-strong underline-offset-4 hover:text-ink hover:decoration-ink"
                        >
                          {item?.title ?? labels[href] ?? href}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <section aria-labelledby="updates" className="section-space">
          <SectionHeading
            id="updates"
            title="Industry and design updates"
            href="/updates"
            linkLabel="All updates"
          />
          <ul className="grid gap-x-8 border-t border-line sm:grid-cols-2 lg:grid-cols-4">
            {latest.map((update) => (
              <li
                key={update.id}
                className="border-b border-line py-3 lg:border-b-0"
              >
                <span className="text-sm text-ink-3">
                  {formatDate(update.datePublished)} ·{" "}
                  {getSource(update.sourceId).short}
                </span>
                <Link
                  href={`/updates#${update.id}`}
                  className="mt-0.5 block font-medium hover:text-accent"
                >
                  {update.title}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-ink-2">
            AI tool changes have their own list in{" "}
            <Link
              href="/ai/updates"
              className="font-medium text-accent underline underline-offset-4"
            >
              AI updates
            </Link>
            .
          </p>
        </section>
      </div>
    </>
  );
}
