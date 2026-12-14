/**
 * Topics people search for that Shortcut does not cover yet. Search says so
 * plainly instead of letting loosely related results look like an answer.
 *
 * Kept short and reviewed by hand. Each gap is also on the roadmap backlog
 * (docs/product/roadmap.md). Remove an entry when its guidance is published.
 */
export interface KnownGap {
  /** The topic, as it reads in "Shortcut does not cover … yet." */
  topic: string;
  /** Matched against the query as lowercase words separated by single spaces. */
  pattern: RegExp;
  /** What the results below do and do not offer, if anything is worth saying. */
  note?: string;
  /** The nearest page that does help, if one exists. */
  nearest?: { href: string; label: string };
  /** Where the gap was found. */
  found: string;
}

export const knownGaps: KnownGap[] = [
  {
    topic: "date pickers",
    pattern: /\b(date ?pickers?|calendar pickers?|date inputs?|date fields?)\b/,
    note: "Results below may mention dates or pickers, but none is guidance on choosing or designing a date picker.",
    nearest: { href: "/singapore/conventions#dates", label: "Date formats in Singapore" },
    found: "Search benchmark, 11 Dec 2026",
  },
  {
    topic: "onboarding and first-run experiences",
    pattern: /\b(onboarding|onboard|first ?run|first ?time users?|product tours?|welcome tours?)\b/,
    note: "Empty-state guidance covers what to show before there is any content, not onboarding flows or tours.",
    nearest: { href: "/cheat-sheets/empty-states", label: "Empty states cheat sheet" },
    found: "Search benchmark, 11 Dec 2026",
  },
  {
    topic: "designing a dark theme",
    pattern: /\b(dark (mode|theme)s?|night mode|darkmode)\b/,
    note: "Figma pages cover setting up light and dark modes as variables, not how to design a dark theme.",
    nearest: { href: "/figma#variables-vs-styles", label: "Variables vs styles in Figma" },
    found: "Search Step 4 review, 14 Dec 2026",
  },
];

/** The known gap a query asks about, if any. */
export function knownGap(query: string): KnownGap | undefined {
  const text = query.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  return knownGaps.find((gap) => gap.pattern.test(text));
}
