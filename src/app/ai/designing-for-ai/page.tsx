import type { Metadata } from "next";
import Link from "next/link";
import { AiOutputDemo } from "@/components/ai/AiOutputDemo";
import { EditorialLabel } from "@/components/craft/Craft";
import { SourceMeta } from "@/components/source/Source";
import { Bullets, OnThisPage, Section } from "@/components/ui/Article";
import { PageHeader } from "@/components/ui/PageHeader";
import { aiPatterns, aiPrinciples, aiReferences, type Maturity } from "@/data/designing-for-ai";
import { futureCite, imdaCheckpoints } from "@/data/futures";
import { ScrollRegion } from "@/components/ui/ScrollRegion";

export const metadata: Metadata = {
  title: "Designing for AI",
  description:
    "Designing products with AI features: setting expectations, uncertainty, sources, human control, errors, agent permissions, data and accessibility. Common and emerging practice labelled.",
};

function MaturityTag({ m }: { m: Maturity }) {
  return (
    <span
      className={`inline-flex items-center rounded-sm border px-2 py-0.5 text-xs font-semibold ${m === "Established" ? "border-ink text-ink" : "border-dashed border-ink-3 text-ink-2"}`}
    >
      {m === "Established" ? "Common practice" : "Emerging"}
    </span>
  );
}

export default function DesigningForAiPage() {
  const toc = [
    ["maturity", "How to read this page"],
    ...aiPrinciples.map((p) => [p.id, p.title]),
    ["patterns", "Interface patterns"],
    ["imda-checkpoints", "When an agent should ask first"],
    ["example", "Live example"],
    ["references", "Sources"],
  ];
  return (
    <div className="page">
      <PageHeader
        kind="Guide"
        area="tools"
        trail={[
          { href: "/library", label: "Library" },
          { href: "/ai", label: "AI & Design" },
        ]}
        title="Designing for AI"
        lede="Guidance for designing products that include AI features: what to tell people, how to show uncertainty and sources, how to keep people in control, and how to design for AI being wrong."
      >
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-2">
          <EditorialLabel kind="craft-guidance" />
          <span>
            Looking for how to use AI in your own design work? See{" "}
            <Link href="/ai/workflow" className="font-medium text-accent underline underline-offset-4">
              Designing with AI
            </Link>
            .
          </span>
        </div>
      </PageHeader>

      <div className="grid gap-x-12 gap-y-8 pt-8 lg:grid-cols-[minmax(0,1fr)_14rem]">
        <div className="min-w-0 space-y-10">
          <Section id="maturity" title="How to read this page">
            <div className="max-w-read space-y-2 text-ink-2">
              <p>
                Each principle is labelled <MaturityTag m="Established" /> or <MaturityTag m="Emerging" />.
              </p>
              <p>
                <strong className="text-ink">Common practice</strong> means the principle appears in several published human-AI interaction guidelines, listed
                under Sources. <strong className="text-ink">Emerging</strong> means practice is still changing and there is little agreement on how to do it;
                treat the advice as a reasonable starting point to test with your users.
              </p>
              <p>None of this replaces testing your AI feature with the people who will use it, or legal advice on the rules that apply to your product.</p>
            </div>
          </Section>

          {aiPrinciples.map((p) => (
            <Section key={p.id} id={p.id} title={p.title}>
              <div className="flex flex-wrap items-center gap-2">
                <MaturityTag m={p.maturity} />
                <span className="text-sm text-ink-3">{p.maturityNote}</span>
              </div>
              <p className="mt-3 max-w-read text-ink-2">{p.why}</p>
              <div className="mt-4 grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="font-semibold">Do</h3>
                  <Bullets items={p.doThis} tone="yes" />
                </div>
                <div>
                  <h3 className="font-semibold">Avoid</h3>
                  <Bullets items={p.avoid} tone="no" />
                </div>
              </div>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <div className="rounded-md border border-line p-3">
                  <p className="text-sm font-semibold text-ink-3">Weaker</p>
                  <p className="mt-1">{p.example.weak}</p>
                </div>
                <div className="rounded-md border border-ink p-3">
                  <p className="text-sm font-semibold text-ink-3">Better</p>
                  <p className="mt-1">{p.example.better}</p>
                </div>
              </div>
              <h3 className="mt-4 font-semibold">Review questions</h3>
              <Bullets items={p.review} />
              {p.refs.length > 0 && <p className="mt-3 text-sm text-ink-3">Covered in: {p.refs.map((r) => aiReferences[r].label).join("; ")}</p>}
            </Section>
          ))}

          <Section id="patterns" title="Interface patterns">
            <ScrollRegion label="Interface patterns">
              <table className="w-full min-w-[36rem] text-left">
                <thead>
                  <tr className="border-b border-line-strong text-sm text-ink-3">
                    <th scope="col" className="py-2 pr-4 font-semibold">
                      Pattern
                    </th>
                    <th scope="col" className="py-2 pr-4 font-semibold">
                      Use for
                    </th>
                    <th scope="col" className="py-2 font-semibold">
                      Watch for
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {aiPatterns.map((r) => (
                    <tr key={r.name} className="border-b border-line align-top">
                      <th scope="row" className="py-2.5 pr-4 font-medium">
                        {r.name}
                        <span className="mt-1 block">
                          <MaturityTag m={r.maturity} />
                        </span>
                      </th>
                      <td className="py-2.5 pr-4 text-ink-2">{r.use}</td>
                      <td className="py-2.5 text-ink-2">{r.watch}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ScrollRegion>
          </Section>

          <Section id="imda-checkpoints" title="When an agent should ask first">
            <p className="max-w-read text-ink-2">
              Singapore&rsquo;s Model AI Governance Framework for Agentic AI, from IMDA, is official guidance that organisations follow voluntarily. It asks them to
              define the points where an agent needs a person&rsquo;s approval before it acts:
            </p>
            <dl className="mt-3 grid max-w-read gap-x-4 gap-y-2 text-[0.9375rem] sm:grid-cols-[10rem_minmax(0,1fr)]">
              {imdaCheckpoints.map((c) => (
                <div key={c.kind} className="contents">
                  <dt className="font-semibold text-ink">{c.kind}</dt>
                  <dd className="text-ink-2">{c.example}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 max-w-read text-ink-2">
              It also asks for approval requests that are short and make the risk clear, training for the people who approve so they can spot common agent
              failures, and regular audits of oversight: a low override rate may signal rubber-stamping.{" "}
              <Link href="/futures#oversight" className="font-medium text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent">
                More in Design Futures
              </Link>
            </p>
            <div className="mt-4">
              <SourceMeta citations={[futureCite.imdaMgf, futureCite.imdaLaunch]} />
            </div>
          </Section>

          <Section id="example" title="Live example">
            <p className="mb-3 max-w-read text-ink-2">
              A suggested rewrite that states what it used and what it could not check, with equal weight on using and rejecting it. The suggestion is written
              in advance; nothing here calls an AI service.
            </p>
            <AiOutputDemo />
          </Section>

          <Section id="references" title="Sources">
            <ul className="space-y-3">
              {Object.values(aiReferences).map((r) => (
                <li key={r.url}>
                  <SourceMeta citations={[r]} heading="Source" />
                  <p className="mt-1 text-sm text-ink-2">{r.note}</p>
                </li>
              ))}
            </ul>
            <p className="mt-3 max-w-read text-sm text-ink-3">
              The principles above are Shortcut&apos;s summary. Read the sources for the full guidance and its evidence.
            </p>
          </Section>

          <section aria-labelledby="related" className="border-t border-line pt-6">
            <h2 id="related" className="text-xl font-semibold">
              Related in Shortcut
            </h2>
            <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-1">
              {[
                { href: "/review", label: "Design Review: AI product mode" },
                {
                  href: "/tools/ux-writing",
                  label: "UX Writing Helper: AI response notice",
                },
                { href: "/ai/generative-ui", label: "Generative UI" },
                {
                  href: "/enterprise/roles-permissions",
                  label: "Roles and permissions",
                },
              ].map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="inline-flex min-h-10 items-center font-medium text-accent underline underline-offset-4">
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
