/**
 * The text-matching rules behind site search and Ask UX: normalising,
 * synonyms, light stemming, typo tolerance, snippets and highlighting.
 * No imports, so it is unit-tested directly. The index itself is in search.ts.
 */

/** Lowercased words separated by single spaces, with a leading space so terms can match at word starts only. */
export function words(text: string): string {
  return ` ${text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim()}`;
}

// Dropped from queries so a question-shaped search still matches.
export const STOP_WORDS = new Set([
  "a", "an", "the", "for", "in", "on", "of", "to", "my", "i", "is", "are", "what", "how", "do", "should", "and", "with",
  "does", "this", "that", "it", "be", "can", "am", "use", "much", "need", "before", "me", "we", "our", "when", "over",
  "up", "best", "example", "examples", "handle", "handles", "tall", "wide", "normal", "device", "devices", "there",
  "moving", "from", "change", "across", "which", "between", "or", "vs", "versus", "i'm", "im", "about", "you", "your",
  "design", "designing", "where", "go", "goes", "put",
]);

// "design" is only a stop word when other words are present: see queryTerms().

/** One word mapped to the single spelling the sources use. */
export const CANONICAL: Record<string, string> = {
  required: "mandatory",
  multilingual: "language",
  website: "web",
  a11y: "accessibility",
  synthesise: "synthesis",
  synthesize: "synthesis",
  facilitate: "facilitat",
  facilitation: "facilitat",
  interviewing: "interview",
  testing: "test",
  findings: "finding",
  users: "user",
  prototyping: "prototype",
  prototypes: "prototype",
  color: "colour",
  colors: "colour",
  prioritize: "prioritis",
  prioritise: "prioritis",
  prioritization: "prioritis",
  prioritisation: "prioritis",
  organize: "organis",
  organise: "organis",
  behavior: "behaviour",
  center: "centre",
  catalog: "catalogue",
  dev: "developer",
  devs: "developer",
  engineers: "developer",
  engineer: "developer",
  handover: "handoff",
  // "space between sections" is a question about spacing; "spacing" does not start with "space".
  space: "spacing",
  spaces: "spacing",
};

/**
 * Groups of words people use for the same thing. A query word in a group also
 * matches every other word in it, so "popup" finds dialogs, modals, drawers
 * and popovers. Kept small and deliberate: a loose synonym list makes every
 * search return everything.
 */
export const SYNONYM_GROUPS: string[][] = [
  ["popup", "popups", "modal", "dialog", "overlay", "lightbox", "drawer", "popover"],
  ["toast", "snackbar", "flag", "notification"],
  ["dropdown", "select", "combobox", "picker", "menu"],
  ["toggle", "switch"],
  ["spinner", "loader", "loading", "skeleton", "progress"],
  ["accessibility", "accessible", "wcag", "inclusive"],
  ["handoff", "developer", "specification", "spec", "specs", "redline"],
  ["stakeholder", "stakeholders", "client", "manager", "boss"],
  ["research", "study", "discovery"],
  ["empty", "blank", "zero"],
  ["error", "errors", "validation", "invalid"],
  ["table", "grid", "datagrid"],
  ["card", "cards", "tile"],
  ["navigation", "nav", "menu", "sidebar", "breadcrumb", "breadcrumbs"],
  ["button", "buttons", "cta"],
  ["spacing", "padding", "margin", "gap", "whitespace"],
  ["typography", "font", "fonts", "typeface"],
  ["token", "tokens", "variables"],
  ["mobile", "phone", "touch"],
  ["responsive", "breakpoint", "breakpoints", "viewport"],
  ["ai", "llm", "agent", "agents", "genai", "chatbot"],
  ["feedback", "critique", "crit"],
  ["template", "templates", "checklist", "worksheet"],
  ["form", "forms", "field", "fields", "input"],
  ["pagination", "paging", "infinite"],
  ["tooltip", "tooltips"],
  ["tabs", "tab", "segmented"],
  ["accordion", "expandable", "collapsible", "disclosure"],
  ["enterprise", "b2b", "admin", "dashboard"],
  ["singpass", "myinfo"],
  ["heuristic", "heuristics", "nielsen"],
  ["target", "tap", "hit"],
];

const groupIndex = new Map<string, string[]>();
for (const group of SYNONYM_GROUPS) {
  for (const word of group) groupIndex.set(word, [...new Set([...(groupIndex.get(word) ?? []), ...group])]);
}

/** "requirements" -> "requirement", so plurals match singular source text. */
export function stem(term: string): string {
  const mapped = CANONICAL[term] ?? term;
  if (mapped.length > 4 && mapped.endsWith("ies")) return mapped.slice(0, -3) + "y";
  return mapped.length > 4 && mapped.endsWith("s") && !mapped.endsWith("ss") ? mapped.slice(0, -1) : mapped;
}

/**
 * Multi-word phrases that the sources write as one word. Applied to queries
 * only, after hyphens become spaces, so "hand-off", "hand off" and
 * "handing off" all search for "handoff".
 */
const PHRASES: [RegExp, string][] = [
  [/ hand(?:s|ing|ed)? (?:it |them |designs? )?off\b/g, " handoff"],
  // Abbreviations whose full form the sources use. CTA and a11y are mapped in CANONICAL and SYNONYM_GROUPS.
  [/ ia\b/g, " information architecture"],
];

/**
 * Hyphenated compounds written as one word: "Auto-save" also indexes as
 * "autosave", and a query for "auto-save" searches for "autosave", so either
 * spelling finds both.
 */
export function joinedCompounds(text: string): string {
  return (text.toLowerCase().match(/[a-z0-9]+(?:-[a-z0-9]+)+/g) ?? []).map((c) => c.replace(/-/g, "")).join(" ");
}

/** The query's words, with hyphenated compounds and known phrases joined, before stop words are removed. */
function queryWords(query: string): string[] {
  let text = words(query.replace(/([a-z0-9])-(?=[a-z0-9])/gi, "$1"));
  for (const [pattern, replacement] of PHRASES) text = text.replace(pattern, replacement);
  return text.split(" ").filter(Boolean);
}

const isStop = (word: string) => STOP_WORDS.has(word) || STOP_WORDS.has(stem(word));

/** The words of a query that carry meaning: stop words go unless they are all there is. */
function meaningfulWords(query: string): string[] {
  const all = queryWords(query);
  const kept = all.filter((term) => !isStop(term));
  return kept.length > 0 ? kept : all.filter((term) => stem(term) === "design");
}

/** The meaningful words of a query, stemmed. */
export function queryTerms(query: string): string[] {
  return [...new Set(meaningfulWords(query).map(stem))];
}

/** The word the reader typed for each term of queryTerms(), in the same order, for messages such as "does not match …". */
export function termSources(query: string): string[] {
  const chosen = meaningfulWords(query);
  const seen = new Map<string, string>();
  for (const word of chosen) if (!seen.has(stem(word))) seen.set(stem(word), word);
  return [...seen.values()];
}

/** A query term and the words that count as a match for it, each with a weight. */
export interface ExpandedTerm {
  term: string;
  alternatives: { word: string; weight: number; kind: "exact" | "synonym" | "typo" }[];
}

export function expandTerm(term: string): ExpandedTerm {
  const alternatives: ExpandedTerm["alternatives"] = [{ word: term, weight: 1, kind: "exact" }];
  for (const synonym of groupIndex.get(term) ?? groupIndex.get(term.replace(/s$/, "")) ?? []) {
    const s = stem(synonym);
    if (!alternatives.some((a) => a.word === s)) alternatives.push({ word: s, weight: 0.8, kind: "synonym" });
  }
  return { term, alternatives };
}

/** Damerau-Levenshtein distance (with adjacent swaps), stopping early once it exceeds `max`. */
export function editDistance(a: string, b: string, max = 2): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const rows = a.length + 1;
  const cols = b.length + 1;
  const d: number[][] = Array.from({ length: rows }, (_, i) => {
    const row = new Array<number>(cols).fill(0);
    row[0] = i;
    return row;
  });
  for (let j = 0; j < cols; j++) d[0][j] = j;
  for (let i = 1; i < rows; i++) {
    let rowMin = Infinity;
    for (let j = 1; j < cols; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      rowMin = Math.min(rowMin, d[i][j]);
    }
    if (rowMin > max) return max + 1;
  }
  return d[a.length][b.length];
}

/** How many typos a word of this length may contain and still match. */
export function allowedTypos(length: number): number {
  if (length < 4) return 0;
  if (length < 7) return 1;
  return 2;
}

/**
 * Corrections for a term that matched nothing: vocabulary words within the
 * allowed edit distance, closest first. The vocabulary is every word in the index.
 */
export function corrections(term: string, vocabulary: Iterable<string>, limit = 3): string[] {
  const max = allowedTypos(term.length);
  if (max === 0) return [];
  const found: { word: string; distance: number }[] = [];
  for (const word of vocabulary) {
    if (word.length < 3 || word === term) continue;
    const distance = editDistance(term, word, max);
    if (distance <= max) found.push({ word, distance });
  }
  // Closest first. Among equals, prefer a word the term could be a shortened form of
  // ("modl" -> "modal" over "mode"): dropped letters are the commonest typo.
  const dropped = (word: string) => (word.length > term.length && isSubsequence(term, word) ? 0 : 1);
  return found
    .sort((a, b) => a.distance - b.distance || dropped(a.word) - dropped(b.word) || a.word.length - b.word.length)
    .slice(0, limit)
    .map((f) => f.word);
}

function isSubsequence(short: string, long: string): boolean {
  let i = 0;
  for (const ch of long) if (ch === short[i]) i++;
  return i === short.length;
}

/** True when some word in `haystack` (built by words()) starts with `term`. */
export function hasWordStart(haystack: string, term: string): boolean {
  return haystack.includes(` ${term}`);
}

/**
 * True when the haystack holds the term as a whole word, or with a plural
 * -s or -es. Synonyms use this rather than a prefix match, so "spec" (for
 * handoff) does not match "specific".
 */
export function hasWord(haystack: string, term: string): boolean {
  const needle = ` ${term}`;
  for (let i = haystack.indexOf(needle); i !== -1; i = haystack.indexOf(needle, i + needle.length)) {
    const end = i + needle.length;
    const a = haystack.charCodeAt(end); // NaN at the end of the text
    if (Number.isNaN(a) || a === 32) return true;
    if (a === 115) { const b = haystack.charCodeAt(end + 1); if (Number.isNaN(b) || b === 32) return true; } // -s
    if (a === 101 && haystack.charCodeAt(end + 1) === 115) { const c = haystack.charCodeAt(end + 2); if (Number.isNaN(c) || c === 32) return true; } // -es
  }
  return false;
}

export interface Segment {
  text: string;
  match: boolean;
}

/** Splits text into plain and matching runs, for <mark> highlighting. Matches at word starts only. */
/**
 * Highlight and snippet terms. A term ending in "$" is a whole word (with an
 * optional plural), as synonyms are matched; any other term matches the
 * start of a word, as the reader's own words are.
 */
export const WHOLE_WORD = "$";

/** True when `text` (lowercased words, as from words()) contains the term, by the rule above. */
export function containsTerm(text: string, term: string): boolean {
  return term.endsWith(WHOLE_WORD) ? hasWord(text, term.slice(0, -1)) : hasWordStart(text, term);
}

function termPattern(term: string): string {
  const whole = term.endsWith(WHOLE_WORD);
  const escaped = (whole ? term.slice(0, -1) : term).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return whole ? `${escaped}(?:e?s)?(?![a-z0-9])` : `${escaped}[a-z0-9]*`;
}

export function highlight(text: string, terms: string[]): Segment[] {
  const usable = [...new Set(terms.filter((t) => t.replace(WHOLE_WORD, "").length >= 2))].sort((a, b) => b.length - a.length);
  if (usable.length === 0 || !text) return [{ text, match: false }];
  const pattern = new RegExp(`(?<![a-z0-9])(?:${usable.map(termPattern).join("|")})`, "gi");
  const segments: Segment[] = [];
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const start = match.index ?? 0;
    if (start > last) segments.push({ text: text.slice(last, start), match: false });
    segments.push({ text: match[0], match: true });
    last = start + match[0].length;
  }
  if (last < text.length) segments.push({ text: text.slice(last), match: false });
  return segments.length ? segments : [{ text, match: false }];
}

/** The sentence-ish window of `text` around the first matching term, at most `length` characters. */
export function snippet(text: string, terms: string[], length = 160): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= length) return clean;
  const lower = clean.toLowerCase();
  let at = -1;
  for (const term of terms) {
    const re = new RegExp(`(?<![a-z0-9])${termPattern(term)}`);
    const found = lower.search(re);
    if (found >= 0 && (at < 0 || found < at)) at = found;
  }
  if (at < 0) return clean.slice(0, length - 1).trimEnd() + "…";
  let start = Math.max(0, at - Math.floor(length / 3));
  // Start at a word boundary.
  if (start > 0) {
    const space = clean.indexOf(" ", start);
    start = space >= 0 && space < at ? space + 1 : start;
  }
  const end = Math.min(clean.length, start + length);
  return `${start > 0 ? "…" : ""}${clean.slice(start, end).trim()}${end < clean.length ? "…" : ""}`;
}
