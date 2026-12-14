import type { Metadata } from "next";
import { AuthorityLegend } from "@/components/source/Source";
import { Section } from "@/components/ui/Article";
import { ExternalLink } from "@/components/ui/primitives";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  LINK_CHECK_DATE,
  linksBroken,
  linksNotChecked,
  linksOk,
  linksRedirected,
} from "@/data/link-check.generated";
import { contentChecks } from "@/data/verification";
import { formatDate } from "@/lib/dates";

export const metadata: Metadata = {
  title: "About Shortcut",
  description:
    "Why Shortcut exists, where its content comes from, how AI was used to make it, and how sources are checked.",
};

const statuses = [
  [
    "Checked against source",
    "The source was opened and Shortcut's wording compared with it on that date. Each check is recorded with what was compared.",
  ],
  [
    "Link checked",
    "A script confirmed the page opened on that date. Nobody has compared the wording with the page yet.",
  ],
  [
    "Not yet checked",
    "No check is recorded. The content may well be right, but Shortcut cannot say it has been confirmed.",
  ],
  [
    "Potentially outdated",
    "The last content check was more than 90 days ago, and the source may have changed since.",
  ],
] as const;

const linkClass =
  "font-medium text-accent underline decoration-accent/30 underline-offset-4 hover:decoration-accent";

export default function AboutPage() {
  const total =
    linksOk.length +
    linksRedirected.length +
    linksBroken.length +
    linksNotChecked.length;
  return (
    <div className="page">
      <PageHeader
        title="About Shortcut"
        lede="Why it exists, where the content comes from, how it was made and how its sources are checked."
        save={false}
      />

      <div className="max-w-read space-y-10 pt-8 text-ink-2">
        <Section id="why" title="Why I created Shortcut" divider={false}>
          <div className="space-y-3">
            <p>
              I work as a sole UI/UX designer. In a normal week I might need to
              check a contrast requirement, see how three design systems handle
              the same component, plan a usability test and decide whether a new
              AI tool is worth trying, without another designer nearby to ask.
            </p>
            <p>
              The answers exist, but they are spread across standards, design
              system sites, articles and release notes. I kept losing time
              switching between tabs and finding the same things again. Shortcut
              is my attempt to bring that knowledge into one place and make it
              quick to apply: the answer first, the reasoning when you want it,
              and a link to where it came from.
            </p>
            <p>
              It is made with junior and solo designers in mind, because that is
              where I started, but it is meant to be useful at any level. It is
              an independent project that I design and maintain on my own.
            </p>
          </div>
        </Section>

        <Section id="content" title="Where the content comes from">
          <div className="space-y-3">
            <p>
              Shortcut draws on official documentation, such as WCAG, government
              standards, design systems and tool vendors&rsquo; help pages, and
              on published design resources, such as research and practitioner
              articles. Where it restates a source, it links to that page.
            </p>
            <p>
              Some content is Shortcut&rsquo;s own: ranges, advice, checklists,
              prompts and workplace scenarios. It is labelled as Shortcut
              editorial and never presented as a requirement. Each piece of
              guidance carries a label for the kind of weight it has:
            </p>
            <div className="rounded-md border border-line p-4">
              <AuthorityLegend />
            </div>
            <p>
              Labels are given only where the source supports them. A WCAG
              criterion and a design system&rsquo;s preference are not the same
              thing, and meeting one figure does not make a product conform to a
              standard.
            </p>
          </div>
        </Section>

        <Section id="ai" title="How AI was used">
          <div className="space-y-3">
            <p>
              Shortcut was researched, drafted and built with AI assistance. AI
              tools helped find and read sources, draft summaries and write the
              code. I direct the work and review changes before they are
              published, but I have not personally checked every entry against
              its source, and AI can misread or overstate a source.
            </p>
            <p>
              Shortcut has not had a formal review by accessibility specialists,
              lawyers or other subject experts. Treat it as a starting point and
              go to the linked source before relying on anything that matters.
            </p>
          </div>
        </Section>

        <Section id="judgement" title="Use your judgement">
          <p>
            Most design guidance depends on context: your users, platform,
            constraints and the standard your organisation has committed to.
            Where sources disagree, Shortcut shows the disagreement instead of
            picking a winner. Nothing here is legal advice.
          </p>
        </Section>

        <Section id="checking" title="How sources are checked">
          <div className="space-y-3">
            <p>Each source shows one of these statuses:</p>
            <dl className="space-y-2">
              {statuses.map(([term, meaning]) => (
                <div key={term}>
                  <dt className="font-semibold text-ink">{term}</dt>
                  <dd>{meaning}</dd>
                </div>
              ))}
            </dl>
            <p>
              Dates are shown only for checks that happened and were recorded.
              Earlier versions of Shortcut showed one verification date for all
              content; that has been removed, because not every source had been
              checked on that day.
            </p>

            <h3 className="pt-2 text-lg font-semibold text-ink">
              Content checks so far
            </h3>
            <ul className="list-disc space-y-2 pl-5">
              {contentChecks.map((check) => (
                <li key={check.url + check.date}>
                  <ExternalLink href={check.url} className="break-all text-sm">
                    {check.url.replace(/^https:\/\//, "")}
                  </ExternalLink>
                  <span className="text-sm">
                    , {formatDate(check.date)}. {check.scope}
                  </span>
                </li>
              ))}
            </ul>
            <p className="text-sm">
              Each check was AI-assisted: the page was fetched and read, and
              Shortcut&rsquo;s statements were compared with it.
            </p>

            <h3 className="pt-2 text-lg font-semibold text-ink">Link check</h3>
            <p>
              On {formatDate(LINK_CHECK_DATE)}, a script requested all {total}{" "}
              external links on the site. {linksOk.length} opened.{" "}
              {linksNotChecked.length} could not be checked from the environment
              the script ran in, usually because the network did not allow that
              site or the site refuses automated requests. Those are not marked
              broken, because nobody could tell.
              {linksBroken.length + linksRedirected.length > 0 &&
                ` ${linksBroken.length} returned an error and ${linksRedirected.length} redirected elsewhere; they are listed for fixing.`}
            </p>
          </div>
        </Section>

        <Section id="report" title="Report a problem">
          <p>
            If something is wrong, out of date or misattributed, please{" "}
            <a
              href="https://github.com/meeyaow2/Shortcut-/issues"
              className={linkClass}
            >
              open an issue on GitHub
            </a>
            . Corrections are welcome.
          </p>
        </Section>
      </div>
    </div>
  );
}
