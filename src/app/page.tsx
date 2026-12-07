import { ArrowRight, Compass, LayoutTemplate, MessagesSquare, PackageCheck, ScanSearch, Users, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { YourShortcuts } from "@/components/personal/YourShortcuts";
import { SearchBox } from "@/components/search/SearchBox";
import { suggestedSearches } from "@/data/suggestions";
import { SoloKitTeaser } from "@/components/solo/SoloKitTeaser";
import { getCatalogItem } from "@/data/catalog";
import type { TaskId } from "@/data/catalog";
import { getSource } from "@/data/sources";
import { taskHubs } from "@/data/tasks";
import { updates } from "@/data/updates";
import { formatDate } from "@/lib/dates";

const latest = [...updates].sort((a, b) => b.datePublished.localeCompare(a.datePublished)).slice(0, 4);

const taskIcons: Record<TaskId, LucideIcon> = {
  start: Compass,
  interface: LayoutTemplate,
  review: ScanSearch,
  research: Users,
  handoff: PackageCheck,
  stakeholders: MessagesSquare,
};

const frequentTools = ["/tools/contrast-checker", "/tools/component-states", "/tools/heuristic-evaluation", "/tools/handoff-generator", "/tools/type-scale", "/tools/ux-writing"];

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
    <div className="flex items-end justify-between gap-4 border-b-2 border-ink pb-2">
      <h2 id={id} className="text-2xl font-semibold">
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
  return (
    <div className="page">
      <section aria-labelledby="hero" className="pb-10 pt-8 md:pb-12 md:pt-12">
        <p className="text-sm font-medium text-ink-3">Shortcut, for UI/UX and product designers</p>
        <h1 id="hero" className="mt-2 max-w-3xl text-[2rem] font-semibold leading-[1.1] tracking-[-0.025em] sm:text-4xl lg:text-[2.875rem]">
          The design companion I wish I had as a junior designer.
        </h1>
        <p className="mt-3 max-w-read text-lg text-ink-2">
          A practical toolkit for design decisions, research, accessibility and everyday problems, especially when you are the only designer in the room.
        </p>
        <div className="mt-6 max-w-3xl">
          <SearchBox variant="hero" placeholder="Search patterns, WCAG, tools, templates…" />
        </div>
        <div className="mt-3 flex max-w-3xl flex-wrap items-center gap-x-1 gap-y-1.5">
          <span className="mr-1 text-sm text-ink-3">Common searches:</span>
          {suggestedSearches.map((q) => (
            <Link
              key={q}
              href={`/search?q=${encodeURIComponent(q)}`}
              className="inline-flex min-h-11 items-center rounded-sm px-2 text-[0.9375rem] text-ink-2 underline decoration-line-strong underline-offset-4 hover:text-ink hover:decoration-ink md:min-h-8"
            >
              {q}
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="tasks-title" id="tasks">
        <SectionHeading id="tasks-title" title="What do you need help with?" />
        <ul className="grid border-l border-line sm:grid-cols-2 lg:grid-cols-3">
          {taskHubs.map((hub) => {
            const Icon = taskIcons[hub.id];
            return (
              <li key={hub.id} className="border-b border-r border-line">
                <div className="flex h-full flex-col p-4 md:p-5">
                  <Link href={`/tasks/${hub.slug}`} className="group flex items-center gap-2.5">
                    <Icon aria-hidden className="size-5 shrink-0 text-accent" />
                    <span className="font-display text-lg font-semibold tracking-tight group-hover:text-accent group-hover:underline group-hover:underline-offset-4">
                      {hub.title}
                    </span>
                  </Link>
                  <p className="mt-1 text-[0.9375rem] text-ink-2">{hub.summary}</p>
                  <ul className="mt-3 space-y-0.5 text-[0.9375rem]">
                    {hub.steps.slice(0, 3).map((step) => (
                      <li key={step.href}>
                        <Link href={step.href} className="inline-flex min-h-9 items-center text-ink-2 underline decoration-line-strong underline-offset-4 hover:text-ink hover:decoration-ink">
                          {getCatalogItem(step.href)?.title ?? step.href}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="section-space grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <section aria-labelledby="solo">
          <SectionHeading id="solo" title="Solo Designer Kit" href="/solo-designer" linkLabel="Open the kit" />
          <SoloKitTeaser />
        </section>
        <section aria-labelledby="tools">
          <SectionHeading id="tools" title="Frequently used tools" href="/tools" linkLabel="All ten tools" />
          <ul className="divide-y divide-line">
            {frequentTools.map((href) => {
              const item = getCatalogItem(href)!;
              return (
                <li key={href}>
                  <Link href={href} className="group block py-2.5">
                    <span className="font-medium group-hover:text-accent">{item.title}</span>
                    <span className="block text-sm text-ink-2">{item.summary}</span>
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
            <li key={update.id} className="grid gap-x-6 gap-y-0.5 py-3 sm:grid-cols-[7.5rem_minmax(0,1fr)]">
              <span className="text-sm text-ink-3">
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
  );
}
