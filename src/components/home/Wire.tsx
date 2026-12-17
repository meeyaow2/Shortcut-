import Link from "next/link";
import type { CSSProperties } from "react";
import { getSource } from "@/data/sources";
import { kindLabels } from "@/data/updates";
import { formatDate } from "@/lib/dates";
import type { Update } from "@/types";

/*
 * What's new in design: the newest update leads, tinted in its source's
 * colour, and the next ones sit beside it as a short dated list. Text only:
 * official article images can be added once their reuse is confirmed.
 * Server-rendered, no JS.
 */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function srcStyle(u: Update): CSSProperties {
  return { "--src": getSource(u.sourceId).color } as CSSProperties;
}

export function Wire({ items }: { items: Update[] }) {
  const [lead, ...rest] = items;
  return (
    <div className="wire">
      <article className="wire-lead" style={srcStyle(lead)}>
        <p className="wire-meta">
          <span className="wire-kind">{kindLabels[lead.kind]}</span>
          <span className="font-medium text-ink">{getSource(lead.sourceId).name}</span>
          <time dateTime={lead.datePublished}>{formatDate(lead.datePublished)}</time>
        </p>
        <h3 className="mt-3 text-[1.375rem] font-semibold leading-[1.22] tracking-[-0.015em] md:text-[1.625rem]">
          <Link href={`/updates#${lead.id}`} className="wire-link">
            {lead.title}
          </Link>
        </h3>
        <p className="mt-3 max-w-read text-ink-2">{lead.summary}</p>
        {lead.whyItMatters && (
          <p className="wire-why mt-4 max-w-read text-[0.9375rem]">
            <span className="font-semibold">Why it matters. </span>
            {lead.whyItMatters}
          </p>
        )}
      </article>

      <ol className="wire-rail" aria-label="Earlier updates">
        {rest.map((u) => {
          const [, m, d] = u.datePublished.split("-").map(Number);
          return (
            <li key={u.id} className="wire-item" style={srcStyle(u)}>
              <time dateTime={u.datePublished} className="wire-date">
                <span className="wire-day">{d}</span>
                {MONTHS[m - 1]}
              </time>
              <div className="min-w-0">
                <Link href={`/updates#${u.id}`} className="wire-link block font-semibold leading-snug">
                  {u.title}
                </Link>
                <p className="mt-1 text-sm text-ink-3">
                  <span className="font-medium text-ink-2">{getSource(u.sourceId).short}</span> · {kindLabels[u.kind]}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
