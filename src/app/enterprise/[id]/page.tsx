import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EditorialLabel } from "@/components/craft/Craft";
import { EnterpriseDemo } from "@/components/enterprise/EnterpriseDemos";
import { SourceMeta } from "@/components/source/Source";
import { Bullets, OnThisPage, Section } from "@/components/ui/Article";
import { PageHeader } from "@/components/ui/PageHeader";
import { enterpriseTopics, getEnterpriseTopic } from "@/data/enterprise";
import { levelLabels } from "@/lib/personal";
import { ScrollRegion } from "@/components/ui/ScrollRegion";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return enterpriseTopics.map((t) => ({ id: t.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = getEnterpriseTopic((await params).id);
  return t ? { title: t.title, description: t.summary } : {};
}

export default async function EnterpriseTopicPage({ params }: Props) {
  const t = getEnterpriseTopic((await params).id);
  if (!t) notFound();
  const i = enterpriseTopics.indexOf(t);
  const prev = enterpriseTopics[i - 1];
  const next = enterpriseTopics[i + 1];
  const toc = [
    ["context", "Why it matters"],
    ["principles", "Principles"],
    ["example", "Live example"],
    ["tradeoffs", "Trade-offs"],
    ["accessibility", "Accessibility"],
    ["mistakes", "Common mistakes"],
    ["checklist", "Checklist"],
    ...(t.references ? [["sources", "Sources"]] : []),
  ];

  return (
    <div className="page">
      <PageHeader
        area="research"
        trail={[
          { href: "/library", label: "Library" },
          { href: "/enterprise", label: "Enterprise UX" },
        ]}
        title={t.title}
        lede={t.summary}
      >
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-2">
          <span>{levelLabels[t.level]}</span>
          <EditorialLabel kind="craft-guidance" />
        </div>
      </PageHeader>

      <div className="grid gap-x-12 gap-y-8 pt-8 lg:grid-cols-[minmax(0,1fr)_14rem]">
        <div className="min-w-0 space-y-10">
          <Section id="context" title="Why it matters">
            <p className="max-w-read text-ink-2">{t.context}</p>
          </Section>

          <Section id="principles" title="Principles">
            <dl className="grid gap-4 md:grid-cols-2">
              {t.principles.map((p) => (
                <div
                  key={p.title}
                  className="rounded-md border border-line p-4"
                >
                  <dt className="font-semibold">{p.title}</dt>
                  <dd className="mt-1 text-[0.9375rem] text-ink-2">{p.body}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="example" title="Live example">
            <p className="mb-3 max-w-read text-ink-2">
              {t.demoCaption} Fictional data; try it with a keyboard as well as
              a mouse.
            </p>
            <EnterpriseDemo demo={t.demo} />
          </Section>

          <Section id="tradeoffs" title="Trade-offs">
            <ScrollRegion label="Trade-offs">
              <table className="w-full min-w-[32rem] text-left">
                <thead>
                  <tr className="border-b border-line-strong text-sm text-ink-3">
                    <th scope="col" className="py-2 pr-4 font-semibold">
                      Choice
                    </th>
                    <th scope="col" className="py-2 pr-4 font-semibold">
                      You gain
                    </th>
                    <th scope="col" className="py-2 font-semibold">
                      It costs
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {t.tradeoffs.map((d) => (
                    <tr
                      key={d.choice}
                      className="border-b border-line align-top"
                    >
                      <th scope="row" className="py-2.5 pr-4 font-medium">
                        {d.choice}
                      </th>
                      <td className="py-2.5 pr-4 text-ink-2">{d.gain}</td>
                      <td className="py-2.5 text-ink-2">{d.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ScrollRegion>
          </Section>

          <Section id="accessibility" title="Accessibility">
            <Bullets items={t.accessibility} />
          </Section>
          <Section id="mistakes" title="Common mistakes">
            <Bullets items={t.mistakes} tone="no" />
          </Section>
          <Section id="checklist" title="Checklist">
            <p className="max-w-read text-ink-2">
              Use these as review questions. For a saved, shareable review, use
              the enterprise mode of the{" "}
              <Link
                href="/review"
                className="font-medium text-accent underline underline-offset-4"
              >
                Design Review workspace
              </Link>
              .
            </p>
            <Bullets items={t.checklist} tone="yes" />
          </Section>

          {t.references && (
            <Section id="sources" title="Sources">
              <SourceMeta citations={t.references} heading="Source" />
              <p className="mt-3 max-w-read text-sm text-ink-3">
                The guidance on this page is Shortcut&apos;s; these sources go
                deeper on specific parts.
              </p>
            </Section>
          )}

          <section
            aria-labelledby="related"
            className="border-t border-line pt-6"
          >
            <h2 id="related" className="text-xl font-semibold">
              Related in Shortcut
            </h2>
            <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-1">
              {t.related.map((r) => (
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

          <nav
            aria-label="More enterprise topics"
            className="flex flex-wrap justify-between gap-4 border-t border-line pt-6"
          >
            {prev ? (
              <Link
                href={`/enterprise/${prev.id}`}
                className="inline-flex min-h-11 items-center gap-2 font-medium hover:text-accent"
              >
                <ArrowLeft aria-hidden className="size-4" />
                <span>
                  <span className="block text-sm font-normal text-ink-3">
                    Previous
                  </span>
                  {prev.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link
                href={`/enterprise/${next.id}`}
                className="inline-flex min-h-11 items-center gap-2 text-right font-medium hover:text-accent"
              >
                <span>
                  <span className="block text-sm font-normal text-ink-3">
                    Next
                  </span>
                  {next.title}
                </span>
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            )}
          </nav>
        </div>
        <OnThisPage items={toc} />
      </div>
    </div>
  );
}
