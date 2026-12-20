import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { EditorialLabel } from "@/components/craft/EditorialLabel";
import { AuthorityTag } from "@/components/singapore/AuthorityTag";
import { SourceMeta } from "@/components/source/Source";
import { OnThisPage, Section } from "@/components/ui/Article";
import { PageHeader } from "@/components/ui/PageHeader";
import { ExternalLink } from "@/components/ui/primitives";
import { InThirty, KeyTakeaway } from "@/components/ui/Scan";
import {
  a11yChecklist,
  a11yPlayground,
  cdxoAbout,
  cdxoCite,
  cdxoDemo,
  cdxoFit,
  cdxoInitiatives,
  cdxoPractice,
  cdxoPrinciples,
  cdxoPrinciplesReading,
  cdxoProducts,
  cdxoReviewed,
  cdxoTakeaways,
} from "@/data/cdxo";
import { formatDate } from "@/lib/dates";

export const metadata: Metadata = {
  title: "GovTech CDXO and A11y Playground",
  description:
    "What GovTech's Chief Digital Experience Office is, its products (A11y Playground, SGDS, A11y Consult, EasyTranslate), the accessibility checklist based on the Digital Service Standards, and what junior and solo designers can take from them.",
};

const link = "font-medium text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent";

/** The source's own words, kept apart from Shortcut's. */
function Official({ children, by = "In CDXO's words" }: { children: ReactNode; by?: string }) {
  return (
    <figure className="max-w-read border-l-2 border-line-strong pl-4">
      <figcaption className="text-sm font-semibold text-ink-3">{by}</figcaption>
      <blockquote className="mt-1 text-ink">{children}</blockquote>
    </figure>
  );
}

const toc = [
  ["what-it-is", "What CDXO is"],
  ["how-it-works", "How CDXO works"],
  ["products", "Products"],
  ["a11y-playground", "A11y Playground"],
  ["where-it-fits", "SGDS, the DSS and who they apply to"],
  ["demonstration", "Accessibility shown in the interface"],
  ["takeaways", "For junior and solo designers"],
  ["in-practice", "A 30-minute pass before handoff"],
  ["initiatives", "Initiatives"],
  ["sources", "Sources"],
];

export default function CdxoPage() {
  return (
    <div className="page">
      <PageHeader
        kind="Reference"
        area="singapore"
        trail={[
          { href: "/library", label: "Library" },
          { href: "/singapore", label: "Singapore UX" },
        ]}
        title="GovTech CDXO and A11y Playground"
        lede="An official Singapore resource for accessible, usable and inclusive digital services: who makes it, what it offers, and how to use it in your own work."
      >
        <div className="mt-6 max-w-read border-l-2 border-ink pl-4 text-ink-2">
          <p className="font-semibold text-ink">How this page was written</p>
          <p className="mt-1">
            {cdxoReviewed ? `Read against the official sites on ${formatDate(cdxoReviewed)}. ` : ""}
            Quoted text is the source&rsquo;s own; Shortcut&rsquo;s reading is labelled. CDXO&rsquo;s site shows no launch or update date, so nothing on it is
            described here as new. Government requirements apply to government services, not to private products by default.
          </p>
          <p className="mt-2">
            <ExternalLink href="https://experience.tech.gov.sg/">Open the CDXO website</ExternalLink>
          </p>
        </div>
      </PageHeader>

      <div className="grid gap-x-12 gap-y-8 pt-8 lg:grid-cols-[minmax(0,1fr)_14rem]">
        <div className="min-w-0 space-y-10">
          <InThirty
            items={[
              "CDXO is GovTech's office for accessible, usable government digital services.",
              "Its products: A11y Playground, SGDS, A11y Consult and EasyTranslate.",
              "A11y Playground's checklist is based on the Digital Service Standards.",
              "Start with its ten Essential checks, sorted by project phase.",
            ]}
          />

          <Section id="what-it-is" title="What CDXO is" divider={false}>
            <Official>{cdxoAbout.official}</Official>
            <div className="mt-4 max-w-read space-y-2 text-ink-2">
              <EditorialLabel kind="craft-guidance" />
              {cdxoAbout.reading.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Section>

          <Section id="how-it-works" title="How CDXO works">
            <ul className="grid gap-4 md:grid-cols-3">
              {cdxoPrinciples.map((p) => (
                <li key={p.title} className="rounded-md border border-line p-4 sm:p-5">
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <p className="mt-1 text-[0.9375rem] text-ink-2">{p.official}</p>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-sm text-ink-3">Principles quoted from the CDXO homepage.</p>
            <div className="mt-4">
              <KeyTakeaway label="Shortcut's reading">{cdxoPrinciplesReading}</KeyTakeaway>
            </div>
          </Section>

          <Section id="products" title="Products">
            <ul className="grid gap-4 md:grid-cols-2">
              {cdxoProducts.map((p) => (
                <li key={p.id} className="rounded-md border border-line p-4 sm:p-5">
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  <p className="mt-1 text-[0.9375rem] text-ink-2">{p.official}</p>
                  {p.uses.length > 0 && (
                    <ul className="mt-2 list-disc space-y-0.5 pl-5 text-[0.9375rem] text-ink-2">
                      {p.uses.map((u) => (
                        <li key={u}>{u}</li>
                      ))}
                    </ul>
                  )}
                  <p className="mt-3 text-sm">
                    <ExternalLink href={p.href}>{p.id === "a11y-consult" ? "Contact details on the CDXO site" : `Open ${p.name}`}</ExternalLink>
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-sm text-ink-3">Descriptions quoted from CDXO&rsquo;s products page.</p>
          </Section>

          <Section id="a11y-playground" title="A11y Playground">
            <Official by="In A11y Playground's words">{a11yPlayground.official}</Official>
            <h3 className="mt-6 text-lg font-semibold">The accessibility checklist</h3>
            <p className="mt-1 max-w-read text-ink-2">
              {a11yChecklist.basedOn} It can be sorted by {a11yChecklist.sortBy.map((s) => s.toLowerCase()).join(", ").replace(/, ([^,]*)$/, " or $1")}, and each
              check is tagged with its project phase (Design, Develop), the part of the site it affects, its accessibility principle and its WCAG level.
            </p>
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {a11yChecklist.groups.map((g) => (
                <li key={g.label} className="grid gap-1 py-3 sm:grid-cols-[9rem_1fr] sm:gap-4">
                  <span className="font-semibold">
                    {g.label} <span className="font-normal text-ink-3">({g.count})</span>
                  </span>
                  <span className="text-[0.9375rem] text-ink-2">{g.official || "\u00a0"}</span>
                </li>
              ))}
            </ul>
            <h4 className="mt-5 font-semibold">The ten Essential checks</h4>
            <ol className="mt-2 grid list-decimal gap-x-8 gap-y-1 pl-5 text-[0.9375rem] md:grid-cols-2">
              {a11yChecklist.essential.map((e) => (
                <li key={e.title}>
                  {e.title} <span className="text-ink-3">· {e.phase}</span>
                </li>
              ))}
            </ol>
            <p className="mt-3 max-w-read text-[0.9375rem] text-ink-2">{a11yChecklist.itemPage}</p>
            <div className="mt-4 max-w-read space-y-2 text-ink-2">
              <EditorialLabel kind="craft-guidance" />
              {a11yChecklist.reading.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-4 max-w-read rounded-md border border-line p-4 sm:p-5">
              <p className="font-semibold">Two GovTech pages, two levels</p>
              <p className="mt-1 text-[0.9375rem] text-ink-2">{a11yChecklist.levelNote.summary}</p>
              <dl className="mt-3 space-y-2 text-[0.9375rem]">
                {a11yChecklist.levelNote.criteria.map((c) => (
                  <div key={c.sc}>
                    <dt className="font-semibold text-ink">
                      {c.sc} <span className="font-normal text-ink-3">· {c.level}</span>
                    </dt>
                    <dd className="text-ink-2">{c.covers}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-[0.9375rem] text-ink-2">{a11yChecklist.levelNote.reporting}</p>
              <div className="mt-3">
                <SourceMeta citations={a11yChecklist.levelNote.citations} heading="WCAG reference" />
              </div>
            </div>
            <p className="mt-4">
              <ExternalLink href="https://a11y.tech.gov.sg/checklist">Open the A11y Playground checklist</ExternalLink>
            </p>

            <h3 className="mt-8 text-lg font-semibold">Learn, practise and test</h3>
            <p className="mt-1 max-w-read text-ink-2">
              The Empathy lab offers {a11yPlayground.empathyLab.kinds.map((k) => k.toLowerCase()).join(", ").replace(/, ([^,]*)$/, " and $1")}. Two of the games
              are GovTech&rsquo;s own:
            </p>
            <ul className="mt-2 max-w-read space-y-1 text-[0.9375rem]">
              {a11yPlayground.empathyLab.govtech.map((g) => (
                <li key={g.name}>
                  <span className="font-semibold">{g.name}</span> <span className="text-ink-3">by {g.by}.</span>{" "}
                  <span className="text-ink-2">&ldquo;{g.text}&rdquo;</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 max-w-read text-ink-2">Among the tools its Resources page lists, grouped as it groups them:</p>
            <dl className="mt-2 divide-y divide-line border-y border-line">
              {a11yPlayground.tools.map((t) => (
                <div key={t.group} className="grid gap-1 py-3 sm:grid-cols-[13rem_1fr] sm:gap-4">
                  <dt className="font-semibold">{t.group}</dt>
                  <dd className="text-[0.9375rem] text-ink-2">{t.items.join("; ")}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 max-w-read text-sm text-ink-3">GovTech&rsquo;s disclaimer: &ldquo;{a11yPlayground.disclaimer}&rdquo;</p>

            <h3 className="mt-8 text-lg font-semibold">Why it exists</h3>
            <ul className="mt-2 max-w-read list-disc space-y-1 pl-5 text-ink-2">
              {a11yPlayground.goals.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
            <div className="mt-3">
              <Official by="In A11y Playground's words">{a11yPlayground.target}</Official>
            </div>
          </Section>

          <Section id="where-it-fits" title="SGDS, the DSS and who they apply to">
            <ul className="divide-y divide-line border-y border-line">
              {cdxoFit.map((p) => (
                <li key={p.text} className="flex flex-col gap-1.5 py-3 sm:flex-row sm:items-start sm:gap-4">
                  <span className="sm:w-44 sm:pt-0.5">
                    <AuthorityTag a={p.authority} />
                  </span>
                  <span className="min-w-0 flex-1 text-[0.9375rem]">{p.text}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-ink-2">
              The labels are explained on{" "}
              <Link href="/singapore/conventions#labels" className={link}>
                Singapore local conventions
              </Link>
              . The controls themselves are on{" "}
              <Link href="/singapore#topic-accessibility" className={link}>
                Singapore UX: Accessibility
              </Link>
              .
            </p>
          </Section>

          <Section id="demonstration" title="Accessibility shown in the interface">
            <p className="max-w-read text-ink-2">
              The CDXO homepage lets you change its own headline with four controls under &ldquo;Try the hero with different settings&rdquo;:
            </p>
            <dl className="mt-3 divide-y divide-line border-y border-line">
              {cdxoDemo.controls.map((c) => (
                <div key={c.name} className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr] sm:gap-4">
                  <dt className="font-semibold">{c.name}</dt>
                  <dd className="text-[0.9375rem] text-ink-2">{c.does}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 max-w-read text-sm text-ink-3">{cdxoDemo.observed}</p>
            <h3 className="mt-6 text-lg font-semibold">Techniques worth borrowing</h3>
            <div className="mt-1">
              <EditorialLabel kind="craft-guidance" />
            </div>
            <ul className="mt-3 grid gap-4 md:grid-cols-2">
              {cdxoDemo.techniques.map((t) => (
                <li key={t.title} className="rounded-md border border-line p-4 sm:p-5">
                  <p className="font-semibold">{t.title}</p>
                  <p className="mt-1 text-[0.9375rem] text-ink-2">{t.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-3 max-w-read text-[0.9375rem] text-ink-2">
              The same ideas suit any demonstration, onboarding tour or design review: show the effect on real content and explain each control in one
              sentence. Borrow the techniques, not the look or the artwork.
            </p>
          </Section>

          <Section id="takeaways" title="For junior and solo designers">
            <EditorialLabel kind="craft-guidance" />
            <ol className="mt-3 max-w-read list-decimal space-y-2 pl-5">
              {cdxoTakeaways.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ol>
            <p className="mt-3 text-sm text-ink-2">
              Related:{" "}
              <Link href="/practice/methods/usability-testing" className={link}>
                Usability testing
              </Link>
              ,{" "}
              <Link href="/review" className={link}>
                Design Review (accessibility mode)
              </Link>
              ,{" "}
              <Link href="/cheat-sheets/accessibility" className={link}>
                Accessibility cheat sheet
              </Link>
              .
            </p>
          </Section>

          <Section id="in-practice" title="A 30-minute pass before handoff">
            <EditorialLabel kind="craft-guidance" />
            <ol className="mt-3 max-w-read list-decimal space-y-2 pl-5">
              {cdxoPractice.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <p className="mt-3 text-sm text-ink-2">
              More workplace situations are in{" "}
              <Link href="/in-practice" className={link}>
                Design in Practice
              </Link>
              .
            </p>
          </Section>

          <Section id="initiatives" title="Initiatives">
            <ul className="grid gap-4 md:grid-cols-2">
              {cdxoInitiatives.map((i) => (
                <li key={i.id} className="rounded-md border border-line p-4 sm:p-5">
                  <h3 className="text-lg font-semibold">{i.title}</h3>
                  <p className="text-sm font-medium text-ink-3">{i.dates}</p>
                  <p className="mt-2 text-[0.9375rem]">&ldquo;{i.official}&rdquo;</p>
                  <p className="mt-2 text-[0.9375rem] text-ink-2">{i.detail}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="sources" title="Sources">
            <SourceMeta citations={Object.values(cdxoCite)} heading="Official source" />
          </Section>
        </div>
        <OnThisPage items={toc} />
      </div>
    </div>
  );
}
