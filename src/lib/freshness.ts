import { daysBetween, formatDate } from "./dates";

export type FreshnessState = "today" | "recent" | "dated" | "stale" | "link" | "unverified";

export interface Freshness {
  state: FreshnessState;
  label: string;
  /** A two-line form for narrow table cells under a "Checked" heading: the date, then what was checked. */
  short: [string, string];
}

/** After this many days without a re-check, content is flagged. */
export const STALE_AFTER_DAYS = 90;
/** Guidance first published longer ago than this gets an age note. */
export const OLD_GUIDANCE_YEARS = 5;

/**
 * Turns check dates into the status shown beside content.
 *
 * A content check (someone compared the wording with the source) outranks a
 * link check (a script confirmed the page opened), which says nothing about
 * the content. `today` is null during server rendering, where only the
 * absolute date is safe.
 */
export function getFreshness(dateVerified: string | null, today: string | null, linkChecked: string | null = null): Freshness {
  if (!dateVerified) {
    if (linkChecked) return { state: "link", label: `Link checked ${formatDate(linkChecked)}`, short: [formatDate(linkChecked), "link only"] };
    return { state: "unverified", label: "Not yet checked", short: ["Not yet", "checked"] };
  }
  // The label always names the recorded date, never "today" or "N days ago":
  // a relative label can be wrong on a viewer's mis-set clock, in a cached
  // copy or in a screenshot. `today` only decides the state (colour, and
  // whether the check is old enough to flag).
  const date = formatDate(dateVerified);
  const checked = `Checked against source ${date}`;
  const short: [string, string] = [date, "against source"];
  if (!today) return { state: "dated", label: checked, short };
  const days = daysBetween(dateVerified, today);
  if (days <= 0) return { state: "today", label: checked, short };
  if (days <= 30) return { state: "recent", label: checked, short };
  if (days <= STALE_AFTER_DAYS) return { state: "dated", label: checked, short };
  return { state: "stale", label: `Potentially outdated: last checked ${date}`, short: [date, "potentially outdated"] };
}

/** What each status means, for the tooltip and the About page. */
export const freshnessMeaning: Record<FreshnessState, string> = {
  today: "Shortcut's wording was compared with the source on this date.",
  recent: "Shortcut's wording was compared with the source on this date.",
  dated: "Shortcut's wording was compared with the source on this date.",
  stale: "The last comparison with the source was more than 90 days ago. The source may have changed.",
  link: "The link opened on this date. Shortcut's wording has not yet been compared with the page.",
  unverified: "No check of this source is recorded yet.",
};

/** Years since publication, when old enough to be worth pointing out. */
export function getGuidanceAge(datePublished: string | undefined, today: string | null): number | null {
  if (!datePublished || !today) return null;
  const years = Math.floor(daysBetween(datePublished, today) / 365.25);
  return years >= OLD_GUIDANCE_YEARS ? years : null;
}
