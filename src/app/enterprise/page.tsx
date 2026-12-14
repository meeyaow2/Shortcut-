import type { Metadata } from "next";
import Link from "next/link";
import { EditorialLabel } from "@/components/craft/Craft";
import { PageHeader } from "@/components/ui/PageHeader";
import { enterpriseTopics } from "@/data/enterprise";
import { levelLabels } from "@/lib/personal";

export const metadata: Metadata = {
  title: "Enterprise UX",
  description:
    "Designing data-heavy, permissioned, multi-user products: tables, filtering, dashboards, density, roles, approvals, audit trails, bulk actions, long-running jobs, admin settings and error recovery.",
};

export default function EnterprisePage() {
  return (
    <div className="page">
      <PageHeader
        area="research"
        variant="panel"
        trail={[{ href: "/library", label: "Library" }]}
        title="Enterprise UX"
        lede="Guidance for products people use all day at work: large datasets, many roles, approvals, audit requirements and long-running jobs. Each topic has principles, a working example, trade-offs, accessibility notes and a checklist."
      >
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-2">
          <EditorialLabel kind="craft-guidance" />
          <span>Examples use fictional companies and data.</span>
        </div>
      </PageHeader>

      <section
        aria-labelledby="why"
        className="mt-8 max-w-read border-l-2 border-ink pl-4"
      >
        <h2 id="why" className="text-lg font-semibold">
          How enterprise products differ
        </h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-ink-2">
          <li>
            People use them for hours, so small inefficiencies add up and expert
            speed matters.
          </li>
          <li>Different roles see and can do different things.</li>
          <li>
            Work passes between people, and the record of who did what matters.
          </li>
          <li>Data sets are large, and mistakes in bulk are costly.</li>
          <li>
            The buyer is often not the user, so user needs must be argued for.
          </li>
        </ul>
      </section>

      <ul className="mt-8 divide-y divide-line border-y border-line">
        {enterpriseTopics.map((t) => (
          <li key={t.id}>
            <Link
              href={`/enterprise/${t.id}`}
              className="group grid gap-x-6 gap-y-0.5 py-3 sm:grid-cols-[minmax(0,1fr)_9rem]"
            >
              <span className="min-w-0">
                <span className="font-medium group-hover:text-accent group-hover:underline group-hover:underline-offset-4">
                  {t.title}
                </span>
                <span className="block text-[0.9375rem] text-ink-2">
                  {t.summary}
                </span>
              </span>
              <span className="text-sm text-ink-3 sm:pt-0.5 sm:text-right">
                {levelLabels[t.level]}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-6 max-w-read text-ink-2">
        Reviewing an enterprise screen? The{" "}
        <Link
          href="/review"
          className="font-medium text-accent underline underline-offset-4"
        >
          Design Review workspace
        </Link>{" "}
        has an enterprise mode with a checklist covering these topics.
      </p>
    </div>
  );
}
