import type { Metadata } from "next";
import Link from "next/link";
import { EditorialLabel } from "@/components/craft/Craft";
import { NotResearch } from "@/components/practice/NotResearch";
import { PageHeader } from "@/components/ui/PageHeader";
import { getMethod, methodChooser, methodKinds, methods } from "@/data/methods";
import { levelLabels } from "@/lib/personal";
import { ScrollRegion } from "@/components/ui/ScrollRegion";

export const metadata: Metadata = {
  title: "Research Methods",
  description:
    "Fourteen UX research and design methods: when to use each, how to run it, what it produces, its limits, and a lightweight version for one designer.",
};

const slug = (s: string) => s.toLowerCase();

export default function MethodsPage() {
  return (
    <div className="page">
      <PageHeader
        area="research"
        variant="panel"
        trail={[
          { href: "/library", label: "Library" },
          { href: "/practice", label: "UX Practice" },
        ]}
        title="Research Methods"
        lede="Fourteen methods for understanding people, testing designs, organising content and making sense of what you find. Each covers when to use it, when not to, how to run it, what it produces, its limits, and a lighter version one designer can run."
      >
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-2">
          <EditorialLabel kind="craft-guidance" />
          <span>Effort ranges are rough guides, not measurements.</span>
        </div>
      </PageHeader>

      <section aria-labelledby="choose" className="pt-8">
        <h2
          id="choose"
          className="border-b-2 border-ink pb-2 text-2xl font-semibold"
        >
          Choose by what you need to learn
        </h2>
        <ScrollRegion label="Choose by what you need to learn">
          <table className="mt-2 w-full min-w-[30rem] text-left">
            <thead>
              <tr className="border-b border-line-strong text-sm text-ink-3">
                <th scope="col" className="py-2 pr-4 font-semibold">
                  If your question is
                </th>
                <th scope="col" className="py-2 font-semibold">
                  Consider
                </th>
              </tr>
            </thead>
            <tbody>
              {methodChooser.map((c) => (
                <tr key={c.question} className="border-b border-line align-top">
                  <td className="py-2.5 pr-4 text-ink-2">{c.question}</td>
                  <td className="py-2.5">
                    <ul className="flex flex-wrap gap-x-4 gap-y-1">
                      {c.ids.map((id) => {
                        const m = getMethod(id);
                        return m ? (
                          <li key={id}>
                            <Link
                              href={`/practice/methods/${id}`}
                              className="font-medium text-accent underline underline-offset-4"
                            >
                              {m.title}
                            </Link>
                          </li>
                        ) : null;
                      })}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ScrollRegion>
        <p className="mt-3 max-w-read text-ink-2">
          Choose the lightest method that answers your riskiest question.
          Combining a method that shows what people do with one that explains
          why usually gives more reliable answers than either alone.
        </p>
      </section>

      <div className="mt-8">
        <NotResearch />
      </div>

      {methodKinds.map((k) => (
        <section
          key={k.kind}
          id={slug(k.kind)}
          aria-labelledby={`${slug(k.kind)}-h`}
          className="anchor-target mt-10 scroll-mt-24"
        >
          <h2 id={`${slug(k.kind)}-h`} className="text-2xl font-semibold">
            {k.kind}
          </h2>
          <p className="text-ink-2">{k.description}</p>
          <ul className="mt-3 divide-y divide-line border-y border-line">
            {methods
              .filter((m) => m.kind === k.kind)
              .map((m) => (
                <li key={m.id}>
                  <Link
                    href={`/practice/methods/${m.id}`}
                    className="group grid gap-x-6 gap-y-0.5 py-3 sm:grid-cols-[minmax(0,1fr)_9rem]"
                  >
                    <span className="min-w-0">
                      <span className="font-medium group-hover:text-accent group-hover:underline group-hover:underline-offset-4">
                        {m.title}
                      </span>
                      <span className="block text-[0.9375rem] text-ink-2">
                        {m.learn}
                      </span>
                    </span>
                    <span className="text-sm text-ink-3 sm:pt-0.5 sm:text-right">
                      {levelLabels[m.level]}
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
