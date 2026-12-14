import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EditorialLabel } from "@/components/craft/Craft";
import { NotResearch } from "@/components/practice/NotResearch";
import { SourceMeta } from "@/components/source/Source";
import { Bullets, OnThisPage, Section } from "@/components/ui/Article";
import { PageHeader } from "@/components/ui/PageHeader";
import { getMethod, methods } from "@/data/methods";
import { levelLabels } from "@/lib/personal";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return methods.map((m) => ({ id: m.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = getMethod((await params).id);
  return m ? { title: m.title, description: m.what } : {};
}

const linkClass =
  "inline-flex min-h-10 items-center font-medium text-accent underline underline-offset-4";

export default async function MethodPage({ params }: Props) {
  const m = getMethod((await params).id);
  if (!m) notFound();
  const i = methods.indexOf(m);
  const prev = methods[i - 1];
  const next = methods[i + 1];
  const toc = [
    ["when", "When to use it"],
    ["prepare", "Preparation"],
    ["process", "Process"],
    ["examples", "Example questions"],
    ["outputs", "Outputs"],
    ["tradeoffs", "Advantages and limitations"],
    ["mistakes", "Common mistakes"],
    ["solo", "Lightweight solo version"],
    ...(m.references ? [["sources", "Further reading"]] : []),
  ];

  return (
    <div className="page">
      <PageHeader
        area="research"
        trail={[
          { href: "/library", label: "Library" },
          { href: "/practice", label: "UX Practice" },
          { href: "/practice/methods", label: "Research Methods" },
        ]}
        title={m.title}
        lede={m.what}
      >
        <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <div>
            <dt className="inline text-ink-3">Type </dt>
            <dd className="inline font-medium">{m.kind}</dd>
          </div>
          <div>
            <dt className="inline text-ink-3">You learn </dt>
            <dd className="inline font-medium">{m.learn}</dd>
          </div>
          <div>
            <dt className="inline text-ink-3">Typical effort </dt>
            <dd className="inline font-medium">{m.effort}</dd>
          </div>
          <div>
            <dt className="sr-only">Level</dt>
            <dd className="inline text-ink-2">{levelLabels[m.level]}</dd>
          </div>
        </dl>
        <div className="mt-3">
          <EditorialLabel kind="craft-guidance" />
        </div>
      </PageHeader>

      <div className="grid gap-x-12 gap-y-8 pt-8 lg:grid-cols-[minmax(0,1fr)_14rem]">
        <div className="min-w-0 space-y-10">
          <Section id="when" title="When to use it">
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="font-semibold">Use it when</h3>
                <Bullets items={m.useWhen} tone="yes" />
              </div>
              <div>
                <h3 className="font-semibold">Avoid it when</h3>
                <Bullets items={m.avoidWhen} tone="no" />
              </div>
            </div>
          </Section>
          <Section id="prepare" title="Preparation">
            <Bullets items={m.preparation} />
          </Section>
          <Section id="process" title="Process">
            <ol className="list-decimal space-y-1.5 pl-5 text-[0.9375rem] text-ink-2 marker:font-semibold marker:text-ink">
              {m.process.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </Section>
          <Section id="examples" title="Example questions">
            <ul className="space-y-2">
              {m.examples.map((q) => (
                <li
                  key={q}
                  className="rounded-sm border-l-2 border-line-strong bg-wash px-3 py-2"
                >
                  {q}
                </li>
              ))}
            </ul>
          </Section>
          <Section id="outputs" title="Outputs">
            <Bullets items={m.outputs} />
          </Section>
          <Section id="tradeoffs" title="Advantages and limitations">
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="font-semibold">Advantages</h3>
                <Bullets items={m.advantages} />
              </div>
              <div>
                <h3 className="font-semibold">Limitations</h3>
                <Bullets items={m.limitations} />
              </div>
            </div>
          </Section>
          <Section id="mistakes" title="Common mistakes">
            <Bullets items={m.mistakes} tone="no" />
          </Section>
          <Section id="solo" title="Lightweight solo version">
            <p className="max-w-read rounded-md border border-line p-4">
              {m.solo}
            </p>
            <div className="mt-4">
              <NotResearch />
            </div>
          </Section>

          {(m.guide || m.templates) && (
            <section
              aria-labelledby="related"
              className="border-t border-line pt-6"
            >
              <h2 id="related" className="text-xl font-semibold">
                Guides and templates
              </h2>
              <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-1">
                {m.guide && (
                  <li>
                    <Link href={m.guide.href} className={linkClass}>
                      {m.guide.label}
                    </Link>
                  </li>
                )}
                {m.templates?.map((t) => (
                  <li key={t.href}>
                    <Link href={t.href} className={linkClass}>
                      {t.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {m.references && (
            <Section id="sources" title="Further reading">
              <SourceMeta citations={m.references} heading="Reference" />
            </Section>
          )}

          <nav
            aria-label="More methods"
            className="flex flex-wrap justify-between gap-4 border-t border-line pt-6"
          >
            {prev ? (
              <Link
                href={`/practice/methods/${prev.id}`}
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
                href={`/practice/methods/${next.id}`}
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
