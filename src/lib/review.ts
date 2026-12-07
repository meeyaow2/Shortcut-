import { getReviewMode, reviewModes, type ReviewModeId } from "../data/review-modes.ts";
import { asArray, asRecord, asString, createStore, newId } from "./local.ts";

/**
 * Design Review workspace: the reader's own reviews, saved in this browser.
 * A review records judgement item by item. It never produces a score:
 * a count of passes says nothing about whether a design works.
 */

export type ItemStatus = "pass" | "improve" | "not-reviewed" | "na";
export type Severity = "low" | "medium" | "high" | "critical";

export const statusLabels: Record<ItemStatus, string> = {
  pass: "Pass",
  improve: "Needs improvement",
  "not-reviewed": "Not reviewed",
  na: "Not applicable",
};

export const severityLabels: Record<Severity, string> = {
  critical: "Critical: blocks people from completing a task",
  high: "High: causes errors or serious confusion",
  medium: "Medium: slows people down or annoys them",
  low: "Low: cosmetic or minor",
};

export const severityOrder: Severity[] = ["critical", "high", "medium", "low"];

export interface ItemState {
  status: ItemStatus;
  note: string;
  severity?: Severity;
}

export interface Review {
  id: string;
  name: string;
  mode: ReviewModeId;
  createdAt: string;
  updatedAt: string;
  items: Record<string, ItemState>;
  summary: string;
}

export interface ReviewsState {
  reviews: Review[];
  activeId: string | null;
}

const MODES = reviewModes.map((m) => m.id);
const STATUSES: ItemStatus[] = ["pass", "improve", "not-reviewed", "na"];
const SEVERITIES: Severity[] = ["low", "medium", "high", "critical"];

function asReview(raw: unknown): Review | null {
  const r = asRecord(raw);
  const id = asString(r.id);
  const mode = r.mode as ReviewModeId;
  if (!id || !MODES.includes(mode)) return null;
  const items: Record<string, ItemState> = {};
  for (const [key, value] of Object.entries(asRecord(r.items))) {
    const v = asRecord(value);
    const status = STATUSES.includes(v.status as ItemStatus) ? (v.status as ItemStatus) : "not-reviewed";
    const severity = SEVERITIES.includes(v.severity as Severity) ? (v.severity as Severity) : undefined;
    items[key] = { status, note: asString(v.note).slice(0, 4000), ...(severity ? { severity } : {}) };
  }
  return {
    id,
    name: asString(r.name, "Untitled review").slice(0, 120) || "Untitled review",
    mode,
    createdAt: asString(r.createdAt),
    updatedAt: asString(r.updatedAt),
    items,
    summary: asString(r.summary).slice(0, 20000),
  };
}

export function sanitizeReviews(raw: unknown): ReviewsState {
  const r = asRecord(raw);
  const reviews = asArray(r.reviews, asReview).slice(0, 100);
  const activeId = asString(r.activeId);
  return { reviews, activeId: reviews.some((x) => x.id === activeId) ? activeId : (reviews[0]?.id ?? null) };
}

export const reviewsStore = createStore<ReviewsState>("shortcut.reviews.v1", { reviews: [], activeId: null }, sanitizeReviews);

export function createReview(name: string, mode: ReviewModeId, now = new Date()): Review {
  const at = now.toISOString();
  return { id: newId(), name: name.trim().slice(0, 120) || "Untitled review", mode, createdAt: at, updatedAt: at, items: {}, summary: "" };
}

export function itemState(review: Review, itemId: string): ItemState {
  return review.items[itemId] ?? { status: "not-reviewed", note: "" };
}

export function updateItem(review: Review, itemId: string, change: Partial<ItemState>, now = new Date()): Review {
  const current = itemState(review, itemId);
  const next: ItemState = { ...current, ...change };
  if (next.status !== "improve") delete next.severity;
  else if (!next.severity) next.severity = "medium";
  return { ...review, items: { ...review.items, [itemId]: next }, updatedAt: now.toISOString() };
}

export interface ReviewSummary {
  total: number;
  counts: Record<ItemStatus, number>;
  /** Items needing improvement, most severe first. */
  improvements: { id: string; text: string; group: string; note: string; severity: Severity }[];
  bySeverity: Record<Severity, number>;
}

export function summarise(review: Review): ReviewSummary {
  const mode = getReviewMode(review.mode)!;
  const counts: Record<ItemStatus, number> = { pass: 0, improve: 0, "not-reviewed": 0, na: 0 };
  const bySeverity: Record<Severity, number> = { critical: 0, high: 0, medium: 0, low: 0 };
  const improvements: ReviewSummary["improvements"] = [];
  for (const item of mode.items) {
    const s = itemState(review, item.id);
    counts[s.status]++;
    if (s.status === "improve") {
      const severity = s.severity ?? "medium";
      bySeverity[severity]++;
      improvements.push({ id: item.id, text: item.text, group: item.group, note: s.note, severity });
    }
  }
  improvements.sort((a, b) => severityOrder.indexOf(a.severity) - severityOrder.indexOf(b.severity));
  return { total: mode.items.length, counts, improvements, bySeverity };
}

const statusMark: Record<ItemStatus, string> = { pass: "[x]", improve: "[!]", "not-reviewed": "[ ]", na: "[-]" };

export function reviewToMarkdown(review: Review): string {
  const mode = getReviewMode(review.mode)!;
  const s = summarise(review);
  const lines = [
    `# ${review.name}`,
    "",
    `${mode.title}. Exported from Shortcut on ${new Date().toISOString().slice(0, 10)}.`,
    "",
    "This review records the reviewer's judgement. It is not a score and does not certify usability or accessibility.",
    "",
    "## Summary",
    "",
    `- Pass: ${s.counts.pass}`,
    `- Needs improvement: ${s.counts.improve}`,
    `- Not reviewed: ${s.counts["not-reviewed"]}`,
    `- Not applicable: ${s.counts.na}`,
    "",
  ];
  if (review.summary.trim()) lines.push("### Notes", "", review.summary.trim(), "");
  if (s.improvements.length) {
    lines.push("## Needs improvement, most severe first", "");
    for (const imp of s.improvements) {
      lines.push(`- **${imp.severity.toUpperCase()}** ${imp.text}${imp.note.trim() ? `\n  - ${imp.note.trim().replace(/\n/g, "\n    ")}` : ""}`);
    }
    lines.push("");
  }
  lines.push("## All items", "", "Key: [x] pass, [!] needs improvement, [ ] not reviewed, [-] not applicable", "");
  let group = "";
  for (const item of mode.items) {
    if (item.group !== group) {
      group = item.group;
      lines.push("", `### ${group}`, "");
    }
    const st = itemState(review, item.id);
    lines.push(`- ${statusMark[st.status]} ${item.text}${st.note.trim() && st.status !== "improve" ? ` (${st.note.trim()})` : ""}`);
  }
  return lines.join("\n").replace(/\n{3,}/g, "\n\n") + "\n";
}
