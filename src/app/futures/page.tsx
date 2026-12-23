import type { Metadata } from "next";
import Link from "next/link";
import { EditorialLabel } from "@/components/craft/EditorialLabel";
import { SourceMeta } from "@/components/source/Source";
import { OnThisPage, Section } from "@/components/ui/Article";
import { PageHeader } from "@/components/ui/PageHeader";
import { ScrollRegion } from "@/components/ui/ScrollRegion";
import { InThirty } from "@/components/ui/Scan";
import { Tag } from "@/components/ui/Tag";
import {
  categories,
  changeLog,
  editionDate,
  futureCite,
  horizonMeaning,
  learnNext,
  maturityMeaning,
  trendReviewed,
  trends,
  visualTrends,
  watching,
  type Horizon,
  type Maturity,
  type Trend,
} from "@/data/futures";
import { formatDate } from "@/lib/dates";

export const metadata: Metadata = {
  title: "Design Futures: 2027 and beyond",
  description:
    "Where interfaces, the design profession and design workflows are heading, with the evidence, maturity and horizon for each trend, and what to learn next at each career stage.",
};

const link = "font-medium text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent";
// Only horizons with at least one evidenced trend are shown; nothing is invented to fill a column.
const horizons = (["2027", "2028–2030", "Later"] as Horizon[]).filter((h) => trends.some((t) => t.horizon === h));
const timelineCols: Record<number, string> = { 1: "", 2: "md:grid-cols-2", 3: "md:grid-cols-3" };
const maturities = Object.keys(maturityMeaning) as Maturity[];
const maturityTone: Record<Maturity, "ok" | "accent" | "warn" | "outline"> = { Established: "ok", Emerging: "accent", Experimental: "warn", Speculative: "outline" };

const toc = [
  ["how-to-read", "How to read this page"],
  ["timeline", "Timeline"],
  ...categories.map((c) => [c.id, c.title]),
  ["visual", "Lasting or passing?"],
  ["learn-next", "What should I learn next?"],
  ["watching", "On the radar"],
  ["changes", "How our understanding changed"],
  ["sources", "Sources"],
];

function TrendCard({ trend }: { trend: Trend }) {
  const reviewed = trendReviewed(trend);
  const cites = trend.evidence.flatMap((e) => (e.cite ? [e.cite] : []));
  return (
    <article id={trend.id} aria-labelledby={`${trend.id}-h`} className="anchor-target scroll-mt-24 rounded-md border border-line p-4 sm:p-5">
      <h3 id={`${trend.id}-h`} className="text-lg font-semibold">
        {trend.title}
      </h3>
      <p className="mt-2 flex flex-wrap items-center gap-2 text-sm text-ink-3">
        <Tag tone={maturityTone[trend.maturity]}>{trend.maturity}</Tag>
        <Tag tone="neutral">Shortcut&rsquo;s horizon: {trend.horizon}</Tag>
        {reviewed && <span>Reviewed {formatDate(reviewed)}</span>}
      </p>
      <p className="mt-3 max-w-read">{trend.changing}</p>

      <h4 className="mt-4 text-sm font-semibold text-ink">Evidence from sources</h4>
      <ul className="mt-1 max-w-read list-disc space-y-1 pl-5 text-[0.9375rem] text-ink-2">
        {trend.evidence.map((e) => (
          <li key={e.text}>
            {e.text}{" "}
            {e.href && (
              <Link href={e.href} className={link}>
                In Shortcut
              </Link>
            )}
          </li>
        ))}
      </ul>

      <div className="mt-4 space-y-2 border-t border-line pt-3">
        <h4 className="text-sm font-semibold text-ink">Shortcut&rsquo;s outlook, not established evidence</h4>
        <EditorialLabel kind="craft-guidance" />
        <dl className="grid max-w-read gap-x-4 gap-y-2 text-[0.9375rem] sm:grid-cols-[9rem_minmax(0,1fr)]">
          <dt className="font-semibold text-ink">What it means</dt>
          <dd className="text-ink-2">{trend.implications}</dd>
          <dt className="font-semibold text-ink">Opportunities</dt>
          <dd className="text-ink-2">{trend.opportunities}</dd>
          <dt className="font-semibold text-ink">Risks</dt>
          <dd className="text-ink-2">{trend.risks}</dd>
          <dt className="font-semibold text-ink">Example</dt>
          <dd className="text-ink-2">{trend.example}</dd>
          <dt className="font-semibold text-ink">Skills</dt>
          <dd className="text-ink-2">{trend.skills.join(" · ")}</dd>
          <dt className="font-semibold text-ink">In Shortcut</dt>
          <dd className="flex flex-wrap gap-x-4 gap-y-1">
            {trend.related.map((r) => (
              <Link key={r.href} href={r.href} className={link}>
                {r.label}
              </Link>
            ))}
          </dd>
        </dl>
      </div>

      {cites.length > 0 && (
        <div className="mt-4">
          <SourceMeta citations={cites} />
        </div>
      )}
    </article>
  );
}

export default function FuturesPage() {
  const allCites = Object.values(futureCite);
  return (
    <div className="page">
      <PageHeader
        kind="Guide"
        area="tools"
        trail={[
          { href: "/library", label: "Library" },
          { href: "/ai", label: "AI" },
        ]}
        title="Design Futures: 2027 and beyond"
        lede="Where interfaces, the profession and design work are heading, what the evidence says so far, and what to learn next."
      >
        <div className="mt-6 max-w-read border-l-2 border-ink pl-4 text-ink-2">
          <p className="font-semibold text-ink">How this page was written</p>
          <p className="mt-1">
            {editionDate ? `Sources read on ${formatDate(editionDate)}. ` : ""}
            Each trend separates what sources say from Shortcut&rsquo;s reading, which is labelled. These are directions, not predictions: there are no confidence
            percentages, and any of them can change as evidence arrives.
          </p>
        </div>
      </PageHeader>

      <div className="grid gap-x-12 gap-y-8 pt-8 lg:grid-cols-[minmax(0,1fr)_14rem]">
        <div className="min-w-0 space-y-10">
          <InThirty
            items={[
              "Agents are starting to act for people: design for the person and the agent.",
              "Approvals, logs and a human route are becoming core interface work.",
              "Design systems and research are becoming context that agents read.",
              "Judgement, critique and accessibility gain value as drafts get cheap.",
            ]}
          />

          <Section id="how-to-read" title="How to read this page" divider={false}>
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="text-lg font-semibold">Maturity: how far it has got, judged from the evidence</h3>
                <dl className="mt-2 space-y-2 text-[0.9375rem]">
                  {maturities.map((m) => (
                    <div key={m} className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <dt>
                        <Tag tone={maturityTone[m]}>{m}</Tag>
                      </dt>
                      <dd className="text-ink-2">{maturityMeaning[m]}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div>
                <h3 className="text-lg font-semibold">Horizon: Shortcut&rsquo;s estimate of when it will matter</h3>
                <dl className="mt-2 space-y-2 text-[0.9375rem]">
                  {horizons.map((h) => (
                    <div key={h}>
                      <dt className="font-semibold text-ink">{h}</dt>
                      <dd className="text-ink-2">{horizonMeaning[h]}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-2 text-sm text-ink-3">Longer-term ideas without enough evidence are listed On the radar, not given a date.</p>
              </div>
            </div>
          </Section>

          <Section id="timeline" title="Timeline">
            <p className="mb-3 max-w-read text-ink-2">Shortcut&rsquo;s estimates, grouped by horizon. A horizon appears only when at least one trend has evidence for it.</p>
            <ol className={`grid gap-4 ${timelineCols[horizons.length]}`}>
              {horizons.map((h) => {
                const items = trends.filter((t) => t.horizon === h);
                return (
                  <li key={h} className="rounded-md border border-line p-4">
                    <h3 className="text-lg font-semibold">{h}</h3>
                    <ul className="mt-2 space-y-1.5 text-[0.9375rem]">
                      {items.map((t) => (
                        <li key={t.id}>
                          <a href={`#${t.id}`} className={link}>
                            {t.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ol>
          </Section>

          {categories.map((c) => (
            <Section key={c.id} id={c.id} title={c.title}>
              <p className="max-w-read text-ink-2">{c.intro}</p>
              <div className="mt-4 space-y-4">
                {trends
                  .filter((t) => t.category === c.id)
                  .map((t) => (
                    <TrendCard key={t.id} trend={t} />
                  ))}
              </div>
            </Section>
          ))}

          <Section id="visual" title="Lasting or passing?">
            <EditorialLabel kind="craft-guidance" />
            <ScrollRegion label="Visual and interaction trends">
              <table className="mt-2 w-full min-w-[32rem] text-left">
                <thead>
                  <tr className="border-b border-line-strong text-sm text-ink-3">
                    <th scope="col" className="py-2 pr-4 font-semibold">
                      Trend
                    </th>
                    <th scope="col" className="py-2 pr-4 font-semibold">
                      Shortcut&rsquo;s reading
                    </th>
                    <th scope="col" className="py-2 font-semibold">
                      Why
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {visualTrends.map((v) => (
                    <tr key={v.trend} className="border-b border-line align-top">
                      <th scope="row" className="py-2.5 pr-4 font-medium">
                        {v.trend}
                      </th>
                      <td className="py-2.5 pr-4 text-ink-2">{v.verdict}</td>
                      <td className="py-2.5 text-ink-2">{v.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ScrollRegion>
          </Section>

          <Section id="learn-next" title="What should I learn next?">
            <EditorialLabel kind="craft-guidance" />
            <ul className="mt-3 grid gap-4 md:grid-cols-2">
              {learnNext.map((s) => (
                <li key={s.stage} className="rounded-md border border-line p-4 sm:p-5">
                  <h3 className="text-lg font-semibold">{s.stage}</h3>
                  <p className="mt-1 text-[0.9375rem] font-medium text-ink">{s.focus}</p>
                  <ul className="mt-2 list-disc space-y-0.5 pl-5 text-[0.9375rem] text-ink-2">
                    {s.learn.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                  <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[0.9375rem]">
                    {s.links.map((l) => (
                      <Link key={l.href} href={l.href} className={link}>
                        {l.label}
                      </Link>
                    ))}
                  </p>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="watching" title="On the radar: signals without enough evidence yet">
            <ul className="max-w-read space-y-4">
              {watching.map((w) => (
                <li key={w.title}>
                  <h3 className="flex flex-wrap items-center gap-2 text-lg font-semibold">
                    {w.title} <Tag tone="outline">Speculative</Tag>
                  </h3>
                  <p className="mt-1 text-[0.9375rem] text-ink-2">{w.why}</p>
                  <p className="mt-1 text-[0.9375rem] text-ink-2">
                    <span className="font-semibold text-ink">What would change our view: </span>
                    {w.wouldChange}
                  </p>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="changes" title="How our understanding changed">
            <p className="max-w-read text-ink-2">
              Each edition records what new evidence confirmed, weakened or overturned, so earlier readings stay visible instead of being quietly rewritten.
            </p>
            <ul className="mt-3 max-w-read space-y-2">
              {changeLog.map((e) => (
                <li key={e.text} className="text-[0.9375rem]">
                  {e.date && <span className="font-semibold text-ink">{formatDate(e.date)}: </span>}
                  <span className="text-ink-2">{e.text}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="sources" title="Sources">
            <p className="max-w-read text-ink-2">
              Survey figures come from each organisation&rsquo;s own sample and are described as such. The World Economic Forum&rsquo;s Future of Jobs report could not be
              reached for this edition, so none of its figures are used.
            </p>
            <div className="mt-4">
              <SourceMeta citations={allCites} />
            </div>
          </Section>
        </div>
        <OnThisPage items={toc} />
      </div>
    </div>
  );
}
