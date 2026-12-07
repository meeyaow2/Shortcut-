import { heuristics } from "../data/heuristics.ts";
import { asArray, asNumber, asRecord, asString, createStore, newId } from "./local.ts";

/**
 * Saved worksheets for the Heuristic Evaluator and the Developer Handoff
 * Generator. Kept in this browser; exported as Markdown.
 */

// ---- Heuristic evaluation -------------------------------------------------

export interface Finding {
  id: string;
  heuristic: string;
  location: string;
  description: string;
  /** NN/g scale, 0 to 4. */
  severity: number;
  recommendation: string;
}

export interface Evaluation {
  product: string;
  scope: string;
  evaluator: string;
  findings: Finding[];
  /** Heuristics marked as not applicable to this product. */
  na: string[];
}

const HEURISTIC_IDS = heuristics.map((h) => h.id);

export function sanitizeEvaluation(raw: unknown): Evaluation {
  const r = asRecord(raw);
  return {
    product: asString(r.product).slice(0, 200),
    scope: asString(r.scope).slice(0, 2000),
    evaluator: asString(r.evaluator).slice(0, 200),
    findings: asArray(r.findings, (f) => {
      const x = asRecord(f);
      const id = asString(x.id);
      const heuristic = asString(x.heuristic);
      if (!id || !HEURISTIC_IDS.includes(heuristic)) return null;
      return {
        id,
        heuristic,
        location: asString(x.location).slice(0, 500),
        description: asString(x.description).slice(0, 4000),
        severity: Math.min(4, Math.max(0, Math.round(asNumber(x.severity, 2)))),
        recommendation: asString(x.recommendation).slice(0, 4000),
      };
    }).slice(0, 500),
    na: asArray(r.na, (x) => (typeof x === "string" && HEURISTIC_IDS.includes(x) ? x : null)),
  };
}

export const evaluationStore = createStore<Evaluation>("shortcut.heuristics.v1", { product: "", scope: "", evaluator: "", findings: [], na: [] }, sanitizeEvaluation);

export function newFinding(heuristic: string): Finding {
  return { id: newId(), heuristic, location: "", description: "", severity: 2, recommendation: "" };
}

/** Findings ordered most severe first, then by heuristic number. */
export function sortFindings(findings: Finding[]): Finding[] {
  const order = (id: string) => HEURISTIC_IDS.indexOf(id);
  return [...findings].sort((a, b) => b.severity - a.severity || order(a.heuristic) - order(b.heuristic));
}

const severityWords = ["Not a usability problem", "Cosmetic", "Minor", "Major", "Catastrophe"];

export function evaluationToMarkdown(e: Evaluation, today = new Date()): string {
  const lines = [
    `# Heuristic evaluation${e.product.trim() ? `: ${e.product.trim()}` : ""}`,
    "",
    `Date: ${today.toISOString().slice(0, 10)}${e.evaluator.trim() ? `  \nEvaluator: ${e.evaluator.trim()}` : ""}`,
    "",
    "Method: Jakob Nielsen's ten usability heuristics, severity rated 0 to 4. Severity is the evaluator's judgement of frequency, impact and persistence, not a measured outcome. A heuristic evaluation identifies likely problems; it does not replace testing with users.",
    "",
  ];
  if (e.scope.trim()) lines.push("## Scope", "", e.scope.trim(), "");
  if (e.na.length) lines.push("## Not applicable", "", ...e.na.map((id) => { const h = heuristics.find((x) => x.id === id)!; return `- ${h.n}. ${h.name}`; }), "");
  const counts = [4, 3, 2, 1, 0].map((s) => `${severityWords[s]} (${s}): ${e.findings.filter((f) => f.severity === s).length}`);
  lines.push("## Summary", "", `${e.findings.length} finding${e.findings.length === 1 ? "" : "s"}.`, "", ...counts.map((c) => `- ${c}`), "");
  lines.push("## Findings, most severe first", "");
  if (!e.findings.length) lines.push("No findings recorded.", "");
  sortFindings(e.findings).forEach((f, i) => {
    const h = heuristics.find((x) => x.id === f.heuristic)!;
    lines.push(`### ${i + 1}. ${f.description.trim().split("\n")[0] || "Untitled finding"}`, "");
    lines.push(`- Heuristic: ${h.n}. ${h.name}`);
    lines.push(`- Severity: ${f.severity}, ${severityWords[f.severity]}`);
    if (f.location.trim()) lines.push(`- Where: ${f.location.trim()}`);
    lines.push("");
    if (f.description.includes("\n")) lines.push(f.description.trim(), "");
    if (f.recommendation.trim()) lines.push(`Recommendation: ${f.recommendation.trim()}`, "");
  });
  return lines.join("\n");
}

// ---- Developer handoff ----------------------------------------------------

export interface HandoffSection {
  id: string;
  title: string;
  prompt: string;
}

export const handoffSections: HandoffSection[] = [
  { id: "overview", title: "Overview", prompt: "What is being built, for whom, and the problem it solves. One paragraph." },
  { id: "links", title: "Links", prompt: "Design file, prototype, ticket, brief, research. Mark which design frames are final." },
  { id: "scope", title: "Scope", prompt: "What is in this release, and what is explicitly not." },
  { id: "flows", title: "User flows", prompt: "How people move through the feature: entry points, the main path, alternative paths and exits." },
  { id: "screens", title: "Screen requirements", prompt: "For each screen: its purpose, the content and data it shows, and the actions available." },
  { id: "components", title: "Components", prompt: "Existing components reused, new components, and any changes to existing ones." },
  { id: "states", title: "States", prompt: "Loading, empty, error, success, disabled, partial and permission states for each screen." },
  { id: "validation", title: "Validation rules", prompt: "For each field: required or optional, allowed format and length, when it is checked, and the exact error messages." },
  { id: "interactions", title: "Interactions and behaviour", prompt: "What happens on click, hover, focus and submit. Transitions and their durations." },
  { id: "responsive", title: "Responsive behaviour", prompt: "How layouts change between breakpoints, not just at them. What stacks, hides or truncates." },
  { id: "content", title: "Content", prompt: "Final copy, truncation rules, maximum lengths, date and number formats, translations." },
  { id: "accessibility", title: "Accessibility", prompt: "Focus order, keyboard behaviour, accessible names, announcements, headings, contrast notes." },
  { id: "tokens", title: "Tokens and values", prompt: "Colour, type, spacing, radius and elevation tokens used. Any one-off values and why." },
  { id: "edge", title: "Edge cases", prompt: "Long names, no data, thousands of items, slow network, offline, timeouts, concurrent edits." },
  { id: "analytics", title: "Analytics", prompt: "Events to track and what decision each one supports, if the team measures them." },
  { id: "questions", title: "Open questions", prompt: "Unresolved decisions, each with an owner and a date." },
];

export interface Handoff {
  title: string;
  sections: Record<string, string>;
}

export function sanitizeHandoff(raw: unknown): Handoff {
  const r = asRecord(raw);
  const sections: Record<string, string> = {};
  for (const s of handoffSections) {
    const v = asString(asRecord(r.sections)[s.id]);
    if (v) sections[s.id] = v.slice(0, 20000);
  }
  return { title: asString(r.title).slice(0, 200), sections };
}

export const handoffStore = createStore<Handoff>("shortcut.handoff.v1", { title: "", sections: {} }, sanitizeHandoff);

export function handoffProgress(h: Handoff): { filled: number; total: number } {
  return { filled: handoffSections.filter((s) => h.sections[s.id]?.trim()).length, total: handoffSections.length };
}

export function handoffToMarkdown(h: Handoff, today = new Date()): string {
  const lines = [`# ${h.title.trim() || "Design handoff"}`, "", `Prepared ${today.toISOString().slice(0, 10)}.`, ""];
  for (const s of handoffSections) {
    lines.push(`## ${s.title}`, "", h.sections[s.id]?.trim() || "_Not filled in yet._", "");
  }
  return lines.join("\n");
}
