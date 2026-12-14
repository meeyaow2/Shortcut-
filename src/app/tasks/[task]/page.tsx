import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ResourceList } from "@/components/library/ResourceList";
import { PageHeader } from "@/components/ui/PageHeader";
import { catalog, getCatalogItem } from "@/data/catalog";
import { getTaskHub, taskHubs } from "@/data/tasks";

type Props = { params: Promise<{ task: string }> };

export function generateStaticParams() {
  return taskHubs.map((hub) => ({ task: hub.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const hub = getTaskHub((await params).task);
  return hub ? { title: hub.title, description: hub.summary } : {};
}

export default async function TaskPage({ params }: Props) {
  const hub = getTaskHub((await params).task);
  if (!hub) notFound();
  const stepHrefs = new Set(hub.steps.map((s) => s.href));
  const more = catalog.filter(
    (item) => item.tasks.includes(hub.id) && !stepHrefs.has(item.href),
  );
  const others = taskHubs.filter((h) => h.id !== hub.id);

  return (
    <div className="page">
      <PageHeader
        title={hub.title}
        lede={hub.question}
        trail={[{ href: "/#tasks", label: "What do you need help with?" }]}
      >
        <p className="mt-2 max-w-read text-ink-2">{hub.summary}</p>
      </PageHeader>

      <div className="grid gap-x-12 gap-y-10 pt-8 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <div className="min-w-0">
          <section aria-labelledby="path">
            <h2 id="path" className="text-2xl font-semibold">
              A good order to work in
            </h2>
            <p className="mt-1 max-w-read text-ink-2">
              Shortcut&apos;s suggestion. Skip what you already have.
            </p>
            <ol className="mt-4 space-y-0 border-t border-line">
              {hub.steps.map((step, i) => {
                const item = getCatalogItem(step.href);
                return (
                  <li
                    key={step.href}
                    className="grid grid-cols-[2.25rem_1fr] gap-x-2 border-b border-line py-4"
                  >
                    <span className="font-mono text-sm text-ink-3">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <Link
                        href={step.href}
                        className="font-display text-lg font-semibold tracking-tight underline decoration-line-strong underline-offset-4 hover:text-accent hover:decoration-accent"
                      >
                        {item?.title ?? step.href}
                      </Link>
                      <p className="mt-0.5 text-ink-2">{step.why}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>

          {more.length > 0 && (
            <section aria-labelledby="also" className="section-space">
              <h2 id="also" className="text-2xl font-semibold">
                Also useful
              </h2>
              <div className="mt-4">
                <ResourceList items={more} />
              </div>
            </section>
          )}
        </div>

        <aside aria-labelledby="other-tasks" className="lg:pt-1">
          <h2
            id="other-tasks"
            className="font-sans text-sm font-semibold tracking-normal text-ink-3"
          >
            Other things you might need
          </h2>
          <ul className="mt-2 space-y-1">
            {others.map((h) => (
              <li key={h.id}>
                <Link
                  href={`/tasks/${h.slug}`}
                  className="inline-flex min-h-10 items-center text-ink-2 underline decoration-line-strong underline-offset-4 hover:text-ink"
                >
                  {h.title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
