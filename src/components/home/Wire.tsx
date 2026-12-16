import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { getSource } from "@/data/sources";
import { kindLabels } from "@/data/updates";
import { formatDate } from "@/lib/dates";
import type { Update } from "@/types";

/*
 * The wire: the newest update leads with a drawn preview, and the next ones
 * run down a dated rail. Previews are generic drawings chosen by the kind of
 * update, never imitations of the source's own screens. Server-rendered, no JS.
 */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function srcStyle(u: Update): CSSProperties {
  return { "--src": getSource(u.sourceId).color } as CSSProperties;
}

/** A small squircle carrying the source's initial, in the source's colour. */
function SourceTile({ u, size = "sm" }: { u: Update; size?: "sm" | "lg" }) {
  const s = getSource(u.sourceId);
  return (
    <span aria-hidden className={`src-tile src-tile-${size}`}>
      {s.short.replace(/[^A-Za-z0-9]/g, "").charAt(0)}
    </span>
  );
}

/** Line drawings, one per kind of update. */
const drawings: Record<Update["kind"], ReactNode> = {
  // A tool change: a canvas with one frame selected and a cursor on it.
  tool: (
    <>
      <rect x="0" y="30" width="44" height="190" className="wp-fill" />
      {[46, 70, 94, 118].map((y) => (
        <rect key={y} x="12" y={y} width="20" height="16" rx="4" className="wp-soft" />
      ))}
      <rect x="78" y="60" width="150" height="96" rx="6" className="wp-card" />
      <rect x="92" y="74" width="70" height="10" rx="3" className="wp-ink" />
      <rect x="92" y="92" width="110" height="6" rx="3" className="wp-soft" />
      <rect x="92" y="104" width="90" height="6" rx="3" className="wp-soft" />
      <rect x="92" y="126" width="48" height="18" rx="5" className="wp-accent" />
      <rect x="72" y="54" width="162" height="108" rx="8" className="wp-select" />
      <path d="M214 140 l0 30 l8 -8 l6 13 l6 -3 l-6 -12 l11 0 z" className="wp-cursor" />
    </>
  ),
  // Something new: a fresh panel arriving beside existing ones.
  new: (
    <>
      <rect x="20" y="52" width="96" height="70" rx="6" className="wp-card" />
      <rect x="20" y="132" width="96" height="60" rx="6" className="wp-card" />
      <rect x="132" y="52" width="120" height="140" rx="8" className="wp-accent-card" />
      <rect x="146" y="68" width="60" height="10" rx="3" className="wp-on" />
      <rect x="146" y="88" width="88" height="6" rx="3" className="wp-on-soft" />
      <rect x="146" y="100" width="72" height="6" rx="3" className="wp-on-soft" />
      <circle cx="252" cy="52" r="14" className="wp-badge" />
      <path d="M252 45 v14 M245 52 h14" className="wp-badge-mark" />
    </>
  ),
  // Research: bars with a trend drawn through them.
  research: (
    <>
      {[60, 92, 74, 118, 104, 140].map((h, i) => (
        <rect key={i} x={30 + i * 36} y={196 - h} width="22" height={h} rx="3" className={i === 5 ? "wp-accent" : "wp-soft"} />
      ))}
      <path d="M41 128 L77 100 L113 116 L149 76 L185 88 L221 52" className="wp-line" />
      <circle cx="221" cy="52" r="5" className="wp-accent" />
    </>
  ),
  // A guideline: a page of criteria, each with a tick.
  guideline: (
    <>
      <rect x="40" y="40" width="200" height="170" rx="6" className="wp-card" />
      <rect x="58" y="58" width="100" height="10" rx="3" className="wp-ink" />
      {[88, 116, 144, 172].map((y, i) => (
        <g key={y}>
          <rect x="58" y={y} width="14" height="14" rx="3" className={i < 3 ? "wp-accent" : "wp-soft"} />
          <rect x="82" y={y + 4} width={i % 2 ? 110 : 136} height="6" rx="3" className="wp-soft" />
        </g>
      ))}
    </>
  ),
  // An update to a page: lines added and removed.
  updated: (
    <>
      <rect x="40" y="40" width="200" height="170" rx="6" className="wp-card" />
      {[62, 84, 106, 128, 150, 172].map((y, i) => (
        <g key={y}>
          {i === 2 && <rect x="40" y={y - 8} width="200" height="22" className="wp-tint" />}
          {i === 4 && <rect x="40" y={y - 8} width="200" height="22" className="wp-tint-off" />}
          <rect x="72" y={y} width={[120, 140, 110, 130, 96, 124][i]} height="6" rx="3" className={i === 2 ? "wp-accent" : "wp-soft"} />
          {i === 2 && <path d={`M52 ${y + 3} h10 M57 ${y - 2} v10`} className="wp-mark" />}
          {i === 4 && <path d={`M52 ${y + 3} h10`} className="wp-mark" />}
        </g>
      ))}
    </>
  ),
};

function Preview({ u }: { u: Update }) {
  return (
    <div aria-hidden className="wire-plate">
      <SourceTile u={u} size="lg" />
      <span className="wire-plate-kind mono">{kindLabels[u.kind]}</span>
      <svg viewBox="0 0 280 220" className="wire-drawing" preserveAspectRatio="xMaxYMax meet">
        {drawings[u.kind]}
      </svg>
    </div>
  );
}

export function Wire({ items }: { items: Update[] }) {
  const [lead, ...rest] = items;
  const leadSource = getSource(lead.sourceId);
  return (
    <div className="wire">
      <article className="wire-lead" style={srcStyle(lead)}>
        <Preview u={lead} />
        <div className="wire-lead-body">
          <p className="mono text-ink-3">
            {formatDate(lead.datePublished)} · {leadSource.name} · {lead.category}
          </p>
          <h3 className="mt-2 text-[1.625rem] font-bold leading-[1.1] tracking-[-0.02em] md:text-[2rem]">
            <Link href={`/updates#${lead.id}`} className="wire-link">
              {lead.title}
            </Link>
          </h3>
          <p className="mt-3 max-w-read text-ink-2">{lead.summary}</p>
          {lead.whyItMatters && (
            <p className="wire-why mt-4 max-w-read text-[0.9375rem]">
              <span className="mono block text-ink-3">Why it matters · Shortcut&rsquo;s reading</span>
              {lead.whyItMatters}
            </p>
          )}
        </div>
      </article>

      <ol className="wire-rail" aria-label="Earlier updates">
        {rest.map((u) => {
          const [, m, d] = u.datePublished.split("-").map(Number);
          return (
            <li key={u.id} className="wire-item" style={srcStyle(u)}>
              <time dateTime={u.datePublished} className="wire-date">
                <span className="display-x text-[1.75rem] font-extrabold leading-none">{d}</span>
                <span className="mono">{MONTHS[m - 1]}</span>
              </time>
              <span aria-hidden className="wire-dot" />
              <div className="min-w-0">
                <p className="flex items-center gap-2 text-sm text-ink-3">
                  <SourceTile u={u} />
                  {getSource(u.sourceId).short} · {kindLabels[u.kind]}
                </p>
                <Link href={`/updates#${u.id}`} className="wire-link mt-1.5 block font-semibold leading-snug">
                  {u.title}
                </Link>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
