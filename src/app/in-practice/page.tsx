import type { Metadata } from "next";
import Link from "next/link";
import { EditorialLabel } from "@/components/craft/Craft";
import { PageHeader } from "@/components/ui/PageHeader";
import { practiceGroups, situations } from "@/data/in-practice";
import { levelLabels } from "@/lib/personal";

export const metadata: Metadata = {
  title: "Design in Practice",
  description:
    "Real workplace situations for junior and solo designers: vague briefs, conflicting feedback, design QA, working alone and product thinking.",
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export default function InPracticePage() {
  return (
    <div className="page">
      <PageHeader
        area="research"
        variant="panel"
        trail={[{ href: "/library", label: "Library" }]}
        title="Design in Practice"
        lede="The parts of the job that courses rarely cover: unclear requests, conflicting feedback, working with developers, working alone and thinking like a product person. Each situation has an approach, questions to ask, an example conversation and a message you can copy."
      >
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-2">
          <EditorialLabel kind="craft-guidance" />
          <span>
            Written for designers without a research team, product manager or
            design lead to lean on. Scenarios are fictional.
          </span>
        </div>
      </PageHeader>

      <nav aria-label="Groups" className="mt-6 flex flex-wrap gap-2">
        {practiceGroups.map((g) => (
          <a
            key={g}
            href={`#${slug(g)}`}
            className="inline-flex min-h-10 items-center rounded-sm border border-line-strong px-3 text-sm hover:border-ink"
          >
            {g}
          </a>
        ))}
      </nav>

      {practiceGroups.map((g) => (
        <section
          key={g}
          id={slug(g)}
          aria-labelledby={`${slug(g)}-h`}
          className="anchor-target mt-10 scroll-mt-24"
        >
          <h2 id={`${slug(g)}-h`} className="text-2xl font-semibold">
            {g}
          </h2>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {situations
              .filter((s) => s.group === g)
              .map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/in-practice/${s.id}`}
                    className="group grid gap-x-6 gap-y-0.5 py-3 sm:grid-cols-[minmax(0,1fr)_9rem]"
                  >
                    <span className="min-w-0">
                      <span className="font-medium group-hover:text-accent group-hover:underline group-hover:underline-offset-4">
                        {s.title}
                      </span>
                      <span className="block text-[0.9375rem] text-ink-2">
                        {s.summary}
                      </span>
                    </span>
                    <span className="text-sm text-ink-3 sm:pt-0.5 sm:text-right">
                      {levelLabels[s.level]}
                    </span>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
