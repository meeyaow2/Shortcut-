import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EditorialLabel } from "@/components/craft/Craft";
import { PatternDemo } from "@/components/patterns/Demos";
import { SourceMeta } from "@/components/source/Source";
import { Bullets, OnThisPage, Section } from "@/components/ui/Article";
import { ExternalLink, PageHeader } from "@/components/ui/primitives";
import { PATTERN_LINKS_CHECKED, getPattern, patterns } from "@/data/patterns";
import { levelLabels } from "@/lib/personal";
import { ScrollRegion } from "@/components/ui/ScrollRegion";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return patterns.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPattern((await params).id);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function PatternPage({ params }: Props) {
  const p = getPattern((await params).id);
  if (!p) notFound();
  const index = patterns.indexOf(p);
  const prev = patterns[index - 1];
  const next = patterns[index + 1];

  const toc = [
    ["example", "Live example"],
    ["decide", "Quick decision"],
    ["options", "The options compared"],
    ["accessibility", "Accessibility"],
    ["mobile", "Mobile"],
    ...(p.enterprise ? [["enterprise", "Enterprise products"]] : []),
    ["mistakes", "Common mistakes"],
    ["systems", "In design systems"],
    ["sources", "Sources"],
  ];

  return (
    <div className="page">
      <PageHeader trail={[{ href: "/library", label: "Library" }, { href: "/patterns", label: "Pattern Decision Library" }]} title={p.title} lede={p.question}>
        <div className="mt-6 max-w-[46rem] border-l border-ink pl-5">
          <p className="kicker">The short answer</p>
          <p className="mt-1 font-display text-2xl leading-snug text-ink md:text-[1.75rem]">{p.summary}</p>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-2">
          <span>{p.category}</span>
          <span>{levelLabels[p.level]}</span>
          <EditorialLabel kind="craft-guidance" />
        </div>
      </PageHeader>

      {/* The comparison opens with the thing itself: a working example, full width, before the reading. */}
      <section aria-labelledby="example" className="anchor-target lab-grid -mx-4 mt-8 scroll-mt-24 px-4 py-6 sm:mx-0 sm:rounded-lg sm:px-6 md:py-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h2 id="example" className="text-3xl">
            Live example
          </h2>
          <p className="kicker normal-case tracking-normal">Fig. 1 · Fictional data. Try it with a keyboard as well as a mouse.</p>
        </div>
        <div className="mt-4 rounded-md border border-line-strong bg-paper p-3 sm:p-5">
          <PatternDemo demo={p.demo} />
        </div>
      </section>

      <div className="grid gap-x-12 gap-y-8 pt-10 lg:grid-cols-[minmax(0,1fr)_13rem]">
        <div className="min-w-0 space-y-10">
          <Section id="decide" title="Quick decision">
            <ScrollRegion label="Quick decision">
              <table className="w-full min-w-[30rem] text-left">
                <caption className="sr-only">If this is true, choose this option</caption>
                <thead>
                  <tr className="border-b border-ink">
                    <th scope="col" className="kicker py-2 pr-4 font-normal">If this is true</th>
                    <th scope="col" className="kicker py-2 font-normal">Lean towards</th>
                  </tr>
                </thead>
                <tbody>
                  {p.decide.map((d) => (
                    <tr key={d.when} className="border-b border-line align-top">
                      <td className="py-2.5 pr-4 text-ink-2">{d.when}</td>
                      <td className="py-2.5 font-display text-lg leading-snug">{d.choose}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ScrollRegion>
          </Section>

          <Section id="options" title="The options compared">
            <div className={`grid gap-x-8 gap-y-8 ${p.options.length > 2 ? "xl:grid-cols-3" : "md:grid-cols-2"}`}>
              {p.options.map((o, i) => (
                <article key={o.name} className="border-t border-ink pt-3">
                  <p className="kicker">Option {String.fromCharCode(65 + i)}</p>
                  <h3 className="mt-1 text-2xl">{o.name}</h3>
                  <p className="mt-1 text-[0.9375rem] text-ink-2">{o.definition}</p>
                  <h4 className="mt-4 text-sm font-semibold">Use when</h4>
                  <Bullets items={o.useWhen} tone="yes" />
                  <h4 className="mt-4 text-sm font-semibold">Avoid when</h4>
                  <Bullets items={o.avoidWhen} tone="no" />
                  <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
                    <div><h4 className="text-sm font-semibold">Strengths</h4><Bullets items={o.pros} /></div>
                    <div><h4 className="text-sm font-semibold">Weaknesses</h4><Bullets items={o.cons} /></div>
                  </div>
                </article>
              ))}
            </div>
          </Section>

          <Section id="accessibility" title="Accessibility"><Bullets items={p.accessibility} /></Section>
          <Section id="mobile" title="Mobile"><Bullets items={p.mobile} /></Section>
          {p.enterprise && <Section id="enterprise" title="Enterprise products"><Bullets items={p.enterprise} /></Section>}
          <Section id="mistakes" title="Common mistakes"><Bullets items={p.mistakes} /></Section>

          <Section id="systems" title="In design systems">
            <p className="mb-2 max-w-read text-ink-2">How established design systems name and document these options. Names differ, so search each system for its own term.</p>
            <ul className="divide-y divide-line border-y border-line">
              {p.systems.map((s) => (
                <li key={s.system + s.url} className="grid gap-x-4 gap-y-1 py-3 sm:grid-cols-[10rem_1fr]">
                  <span className="font-medium">{s.system}</span>
                  <span className="text-[0.9375rem] text-ink-2">{s.note} <ExternalLink href={s.url} className="text-sm">Open</ExternalLink></span>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="sources" title="Sources">
            <SourceMeta citations={p.references} heading="Source" />
            {!PATTERN_LINKS_CHECKED && (
              <p className="mt-3 max-w-read text-sm text-ink-3">These links were chosen from the sources&apos; own sites but have not yet been opened and checked by Shortcut, so they show as not verified.</p>
            )}
          </Section>

          {p.related && p.related.length > 0 && (
            <section aria-labelledby="related" className="border-t border-line pt-6">
              <h2 id="related" className="text-2xl">Related in Shortcut</h2>
              <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-1">
                {p.related.map((r) => <li key={r.href}><Link href={r.href} className="inline-flex min-h-10 items-center font-medium text-accent underline underline-offset-4">{r.label}</Link></li>)}
              </ul>
            </section>
          )}

          <nav aria-label="More comparisons" className="flex flex-wrap justify-between gap-4 border-t border-line pt-6">
            {prev ? <Link href={`/patterns/${prev.id}`} className="inline-flex min-h-11 items-center gap-2 font-medium hover:text-accent"><ArrowLeft aria-hidden className="size-4" /><span><span className="block text-sm font-normal text-ink-3">Previous</span>{prev.title}</span></Link> : <span />}
            {next && <Link href={`/patterns/${next.id}`} className="inline-flex min-h-11 items-center gap-2 text-right font-medium hover:text-accent"><span><span className="block text-sm font-normal text-ink-3">Next</span>{next.title}</span><ArrowRight aria-hidden className="size-4" /></Link>}
          </nav>
        </div>

        <OnThisPage items={toc} />
      </div>
    </div>
  );
}
