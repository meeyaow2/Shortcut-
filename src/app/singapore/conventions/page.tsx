import type { Metadata } from "next";
import Link from "next/link";
import { SgInputDemo } from "@/components/singapore/SgInputDemo";
import { SourceMeta } from "@/components/source/Source";
import { OnThisPage, Section } from "@/components/ui/Article";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  authorityInfo,
  conventions,
  type Authority,
} from "@/data/sg-conventions";

export const metadata: Metadata = {
  title: "Singapore local conventions",
  description:
    "Addresses, postal codes, phone numbers, currency, dates, languages and names, NRIC, Singpass, PDPA and payments, each labelled as law, government requirement, official guidance, convention or best practice.",
};

const authorities = Object.keys(authorityInfo) as Authority[];

function AuthorityTag({ a }: { a: Authority }) {
  const strong = a === "Legal requirement" || a === "Government requirement";
  return (
    <span
      className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-sm border px-2 py-0.5 text-xs font-semibold ${strong ? "border-ink bg-ink text-paper" : a === "Official guidance" ? "border-ink text-ink" : "border-line-strong text-ink-2"}`}
    >
      {a}
    </span>
  );
}

export default function ConventionsPage() {
  const toc = [
    ["labels", "How to read the labels"],
    ...conventions.map((c) => [c.id, c.title]),
  ];
  return (
    <div className="page">
      <PageHeader
        area="singapore"
        trail={[
          { href: "/library", label: "Library" },
          { href: "/singapore", label: "Singapore UX" },
        ]}
        title="Singapore local conventions"
        lede="The local details that make a product feel built for Singapore: addresses, phone numbers, currency, dates, names and languages, identity, data protection and payments."
      >
        <div className="mt-6 max-w-read border-l-2 border-ink pl-4 text-ink-2">
          <p className="font-semibold text-ink">Not legal advice</p>
          <p className="mt-1">
            Shortcut summarises and simplifies. Laws and official guidance
            change; check the current versions and get professional advice for
            your product. Government requirements apply to government services,
            not to private products by default.
          </p>
        </div>
      </PageHeader>

      <div className="grid gap-x-12 gap-y-8 pt-8 lg:grid-cols-[minmax(0,1fr)_14rem]">
        <div className="min-w-0 space-y-10">
          <Section id="labels" title="How to read the labels">
            <dl className="space-y-3">
              {authorities.map((a) => (
                <div
                  key={a}
                  className="grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-4"
                >
                  <dt>
                    <AuthorityTag a={a} />
                  </dt>
                  <dd className="text-[0.9375rem] text-ink-2">
                    {authorityInfo[a]}
                  </dd>
                </div>
              ))}
            </dl>
          </Section>

          {conventions.map((c) => (
            <Section key={c.id} id={c.id} title={c.title}>
              <p className="max-w-read text-ink-2">{c.summary}</p>
              <ul className="mt-3 divide-y divide-line border-y border-line">
                {c.points.map((p) => (
                  <li
                    key={p.text}
                    className="flex flex-col gap-1.5 py-3 sm:flex-row sm:items-start sm:gap-4"
                  >
                    <span className="sm:w-44 sm:pt-0.5">
                      <AuthorityTag a={p.authority} />
                    </span>
                    <span className="min-w-0 flex-1 text-[0.9375rem]">
                      {p.text}
                    </span>
                  </li>
                ))}
              </ul>
              {c.examples && (
                <>
                  <h3 className="mt-4 text-sm font-semibold">Examples</h3>
                  <ul className="mt-1 flex flex-wrap gap-2">
                    {c.examples.map((e) => (
                      <li
                        key={e}
                        className="rounded-sm bg-wash px-2.5 py-1 font-mono text-sm"
                      >
                        {e}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {c.demo && (
                <div className="mt-4">
                  <SgInputDemo kind={c.demo} />
                </div>
              )}
              {c.references && (
                <div className="mt-4">
                  <SourceMeta
                    citations={c.references}
                    heading="Official source"
                  />
                </div>
              )}
            </Section>
          ))}

          <section
            aria-labelledby="related"
            className="border-t border-line pt-6"
          >
            <h2 id="related" className="text-xl font-semibold">
              Related in Shortcut
            </h2>
            <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-1">
              {[
                {
                  href: "/singapore",
                  label: "Singapore standards (DSS and SGDS)",
                },
                { href: "/cheat-sheets/forms", label: "Forms cheat sheet" },
                { href: "/tools/ux-writing", label: "UX Writing Helper" },
              ].map((r) => (
                <li key={r.href}>
                  <Link
                    href={r.href}
                    className="inline-flex min-h-10 items-center font-medium text-accent underline underline-offset-4"
                  >
                    {r.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
        <OnThisPage items={toc} />
      </div>
    </div>
  );
}
