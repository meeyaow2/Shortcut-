import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { EditorialLabel } from "@/components/craft/Craft";
import { CopyButton, DownloadButton } from "@/components/ui/CopyButton";
import { PageHeader } from "@/components/ui/PageHeader";
import { getSituation, situations } from "@/data/in-practice";
import { levelLabels } from "@/lib/personal";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return situations.map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getSituation((await params).id);
  return s ? { title: s.title, description: s.summary } : {};
}

function Block({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="border-t border-line pt-6">
      <h2 id={id} className="text-xl font-semibold">
        {title}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

export default async function SituationPage({ params }: Props) {
  const s = getSituation((await params).id);
  if (!s) notFound();
  const group = situations.filter((x) => x.group === s.group);
  const i = group.indexOf(s);
  const prev = group[i - 1];
  const next = group[i + 1];

  return (
    <div className="page">
      <PageHeader
        area="research"
        trail={[
          { href: "/library", label: "Library" },
          { href: "/in-practice", label: "Design in Practice" },
        ]}
        title={s.title}
        lede={s.summary}
      >
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-2">
          <span>{s.group}</span>
          <span>{levelLabels[s.level]}</span>
          <EditorialLabel kind="craft-guidance" />
        </div>
      </PageHeader>

      <div className="max-w-read space-y-8 pt-8">
        <section
          aria-labelledby="scenario"
          className="rounded-md bg-wash p-4 md:p-5"
        >
          <h2
            id="scenario"
            className="text-sm font-semibold uppercase tracking-wide text-ink-3"
          >
            The situation
          </h2>
          <p className="mt-2 text-lg">{s.scenario}</p>
          <p className="mt-3 text-sm text-ink-3">A fictional example.</p>
        </section>

        <Block id="problem" title="What is really going on">
          <p className="text-ink-2">{s.problem}</p>
        </Block>

        <Block id="approach" title="Recommended approach">
          <ol className="list-decimal space-y-2 pl-5 text-ink-2 marker:font-semibold marker:text-ink">
            {s.approach.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ol>
        </Block>

        <Block id="questions" title="Questions to ask">
          <ul className="list-disc space-y-1.5 pl-5 text-ink-2">
            {s.questions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        </Block>

        <Block id="conversation" title="Example conversation">
          <dl className="space-y-3">
            {s.conversation.map((c, n) => (
              <div
                key={n}
                className={`rounded-md border p-3 ${c.who === "You" ? "border-accent/40 bg-accent-wash" : "border-line"}`}
              >
                <dt className="text-sm font-semibold">{c.who}</dt>
                <dd className="mt-0.5">“{c.says}”</dd>
              </div>
            ))}
          </dl>
        </Block>

        <Block id="template" title={s.template.title}>
          <div className="rounded-md border border-line bg-wash">
            <div className="flex flex-wrap items-center justify-end gap-2 border-b border-line px-3 py-2">
              <CopyButton text={s.template.body} />
              <DownloadButton filename={`${s.id}.md`} text={s.template.body} />
            </div>
            <pre className="overflow-x-auto whitespace-pre-wrap break-words p-4 font-sans text-[0.9375rem] leading-relaxed">
              {s.template.body}
            </pre>
          </div>
        </Block>

        <Block id="mistakes" title="Common mistakes">
          <ul className="list-disc space-y-1.5 pl-5 text-ink-2">
            {s.mistakes.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </Block>

        <Block id="escalate" title="When to escalate or ask for help">
          <ul className="list-disc space-y-1.5 pl-5 text-ink-2">
            {s.escalate.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </Block>

        {s.related && (
          <Block id="related" title="Related in Shortcut">
            <ul className="flex flex-wrap gap-x-6 gap-y-1">
              {s.related.map((r) => (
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
          </Block>
        )}

        <nav
          aria-label={`More in ${s.group}`}
          className="flex flex-wrap justify-between gap-4 border-t border-line pt-6"
        >
          {prev ? (
            <Link
              href={`/in-practice/${prev.id}`}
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
              href={`/in-practice/${next.id}`}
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
    </div>
  );
}
