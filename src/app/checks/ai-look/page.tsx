import type { Metadata } from "next";
import Link from "next/link";
import { EditorialLabel } from "@/components/craft/Craft";
import { PageHeader } from "@/components/ui/PageHeader";
import { BeforeAfter } from "@/components/visual/BeforeAfter";
import { aiSignalGroups, aiSignals } from "@/data/checks";

export const metadata: Metadata = {
  title: "Generated-UI quality check",
  description:
    "Quality problems common in templated and generated interfaces: spacing, hierarchy, decoration, interactions, cards, density, content, consistency and colour.",
};

export default function AiLookPage() {
  return (
    <div className="page">
      <PageHeader
        area="a11y"
        trail={[{ href: "/checks", label: "Design Checks" }]}
        title="Generated-UI quality check"
        lede="Quality problems that often appear in templated and AI-generated interfaces, grouped by what they do to the person using the screen: why each happens, the real problem, and what to try instead."
      >
        <div className="mt-6 max-w-read border-l-2 border-ink pl-4 text-ink-2">
          <p className="font-semibold text-ink">How to read this</p>
          <p className="mt-1">
            This checks quality, not style. A gradient, a purple palette,
            rounded corners, cards, glass effects or illustrations are not
            problems because they are associated with AI-generated interfaces.
            They are problems only when they weaken hierarchy, hide what is
            clickable, waste space, or make text hard to read. Hand-made designs
            have these problems too.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
            <EditorialLabel kind="craft-guidance" />
            <Link
              href="/ai/learn#reviewing-generated-ui"
              className="text-sm font-medium text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent"
            >
              Reviewing AI-generated UI
            </Link>
          </div>
        </div>
      </PageHeader>

      <div className="max-w-4xl stack-sections pt-8">
        {aiSignalGroups.map((group) => (
          <section key={group} aria-labelledby={`signals-${group}`}>
            <h2
              id={`signals-${group}`}
              className="border-b-2 border-ink pb-2 text-2xl font-semibold"
            >
              {group}
            </h2>
            <ul className="divide-y divide-line">
              {aiSignals
                .filter((signal) => signal.group === group)
                .map((signal) => (
                  <li
                    key={signal.id}
                    id={signal.id}
                    className="anchor-target py-5"
                  >
                    <h3 className="text-lg font-semibold">{signal.label}</h3>
                    <dl className="mt-2 grid gap-x-8 gap-y-3 md:grid-cols-3">
                      <div>
                        <dt className="text-sm font-semibold text-ink-3">
                          Why it often happens
                        </dt>
                        <dd className="mt-0.5 text-ink-2">{signal.why}</dd>
                      </div>
                      <div>
                        <dt className="text-sm font-semibold text-ink-3">
                          The real problem
                        </dt>
                        <dd className="mt-0.5 text-ink-2">{signal.problem}</dd>
                      </div>
                      <div className="border-l-2 border-mark pl-3">
                        <dt className="text-sm font-semibold text-ink-3">
                          Try instead
                        </dt>
                        <dd className="mt-0.5">{signal.instead}</dd>
                      </div>
                    </dl>
                    <BeforeAfter id={signal.id} />
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
