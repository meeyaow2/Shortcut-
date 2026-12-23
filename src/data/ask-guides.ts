/**
 * Guided questions for Ask UX. Each is a short pointer written by Shortcut,
 * not a generated answer: it says where the answer lives in the library
 * and links to the pattern comparisons, tools, checklists and guides that
 * cover it. Matching is by trigger phrases, like the sourced answers.
 */

export type GuideLinkKind = "Pattern comparison" | "Tool" | "Checklist" | "Guide" | "Template" | "Reference";

export interface AskGuide {
  id: string;
  question: string;
  /** Lower-case words or phrases. At least one must appear in the question. */
  core: string[];
  /** Supporting words that raise the match score. */
  extra: string[];
  /** Require a supporting word too, for topics whose core words are broad. */
  needsExtra?: boolean;
  /** Shortcut's one-paragraph orientation. Editorial. */
  pointer: string;
  links: { kind: GuideLinkKind; href: string; label: string }[];
}

export const askGuides: AskGuide[] = [
  {
    id: "when-modal",
    question: "When should I use a modal?",
    core: ["modal", "modals", "dialog", "dialogs", "popup", "pop up", "lightbox"],
    extra: ["drawer", "overlay", "page", "sheet", "when", "use"],
    pointer: "Use a modal for a short, focused decision that has to happen before anything else, such as confirming a destructive action. If the task is long, needs the page behind it, or deserves its own URL, a drawer or a full page usually works better.",
    links: [
      { kind: "Pattern comparison", href: "/patterns/modal-drawer-page", label: "Modal vs drawer vs full page" },
      { kind: "Pattern comparison", href: "/patterns/tooltip-popover-dialog", label: "Tooltip vs popover vs dialog" },
      { kind: "Reference", href: "/cheat-sheets/modals", label: "Modals cheat sheet" },
      { kind: "Checklist", href: "/review", label: "Design Review: mobile mode covers overlays on small screens" },
    ],
  },
  {
    id: "complex-table",
    question: "How do I design a complex data table?",
    core: ["table", "tables", "data grid", "datagrid", "spreadsheet"],
    extra: ["complex", "columns", "rows", "data", "dense", "design"],
    pointer: "Start from the tasks people do with the data: comparing, finding, editing or acting in bulk. Those decide column order, density, which columns freeze, and whether rows open a detail view. On small screens, decide whether to scroll, prioritise columns or switch to cards.",
    links: [
      { kind: "Guide", href: "/enterprise/complex-tables", label: "Complex tables (Enterprise UX)" },
      { kind: "Pattern comparison", href: "/patterns/table-cards-list", label: "Tables vs cards vs lists" },
      { kind: "Pattern comparison", href: "/patterns/pagination-infinite-loadmore", label: "Pagination vs infinite scroll vs load more" },
      { kind: "Reference", href: "/cheat-sheets/tables", label: "Tables cheat sheet" },
      { kind: "Tool", href: "/tools/component-states", label: "Component State Generator: data table states" },
    ],
  },
  {
    id: "before-handoff",
    question: "What should I check before developer handoff?",
    core: ["handoff", "hand off", "handover", "hand over"],
    extra: ["developer", "developers", "engineering", "check", "before", "spec", "specs"],
    pointer: "Check that every state is designed, behaviour between breakpoints is described, real content is in place, values come from tokens, accessibility is annotated and open questions have owners. Then walk a developer through it before build starts.",
    links: [
      { kind: "Checklist", href: "/review", label: "Design Review: developer handoff mode" },
      { kind: "Tool", href: "/tools/handoff-generator", label: "Developer Handoff Generator" },
      { kind: "Tool", href: "/tools/component-states", label: "Component State Generator" },
      { kind: "Guide", href: "/in-practice/interaction-requirements", label: "Communicating interaction requirements" },
      { kind: "Reference", href: "/cheat-sheets/design-handoff", label: "Design handoff cheat sheet" },
    ],
  },
  {
    id: "conflicting-feedback",
    question: "How do I handle conflicting stakeholder feedback?",
    core: ["conflicting", "conflict", "disagree", "disagreement", "opposite", "stakeholder feedback"],
    extra: ["feedback", "stakeholder", "stakeholders", "handle"],
    pointer: "Write down each request with the goal behind it, then show the conflict as a trade-off between goals rather than between people. Look for an option that serves both. If there is none, the person who owns the goal decides; your job is to make the trade-off clear.",
    links: [
      { kind: "Guide", href: "/in-practice/conflicting-feedback", label: "Handling conflicting feedback" },
      { kind: "Template", href: "/templates#feedback-tracker", label: "Feedback tracker" },
      { kind: "Template", href: "/templates#decision-record", label: "Design decision record" },
      { kind: "Guide", href: "/in-practice/presenting-decisions", label: "Presenting design decisions" },
    ],
  },
  {
    id: "accessible-form",
    question: "How do I design an accessible form?",
    core: ["form", "forms"],
    extra: ["accessible", "accessibility", "a11y", "field", "fields", "input", "label", "labels", "validation", "error", "errors"],
    pointer: "Give every field a visible label, ask only what you need, group related fields, mark the exception (required or optional), and validate at the right time with errors that say how to fix the problem. Make sure everything works with a keyboard and that errors are announced.",
    links: [
      { kind: "Reference", href: "/cheat-sheets/forms", label: "Forms cheat sheet" },
      { kind: "Pattern comparison", href: "/patterns/inline-submit-validation", label: "Inline vs on-submit validation" },
      { kind: "Pattern comparison", href: "/patterns/required-optional", label: "Marking required vs optional fields" },
      { kind: "Checklist", href: "/templates#accessibility-checklist", label: "Accessibility review checklist" },
      { kind: "Tool", href: "/tools/ux-writing", label: "UX Writing Helper: error messages and labels" },
    ],
  },
  {
    id: "ai-uncertainty",
    question: "How should I communicate AI uncertainty?",
    core: ["ai", "llm", "model", "chatbot", "assistant"],
    extra: ["uncertainty", "uncertain", "confidence", "communicate", "trust", "hallucination", "hallucinations", "wrong", "errors"],
    needsExtra: true,
    pointer: "Say what the AI can and cannot do before people rely on it, show sources where answers come from documents, and make it easy to check, edit or reject output. Avoid confidence percentages unless you can explain what they measure and know they are calibrated.",
    links: [
      { kind: "Guide", href: "/ai/designing-for-ai", label: "Designing for AI" },
      { kind: "Checklist", href: "/review", label: "Design Review: AI product mode" },
      { kind: "Tool", href: "/tools/ux-writing", label: "UX Writing Helper: AI response notice" },
    ],
  },
  {
    id: "choose-research-method",
    question: "Which research method should I use?",
    core: ["research method", "research methods", "which method", "what method", "research"],
    extra: ["which", "choose", "study", "interview", "survey", "testing", "users", "method"],
    needsExtra: true,
    pointer: "Start from the decision the research should inform and what you need to learn: what people do and why (interviews, observation), whether they can use something (usability testing), how they group information (card sorting, tree testing) or how many share a view (surveys). Choose the lightest method that answers the riskiest question.",
    links: [
      { kind: "Guide", href: "/practice/methods", label: "Research Methods" },
      { kind: "Template", href: "/templates#research-plan", label: "Research plan" },
      { kind: "Guide", href: "/practice/usability-test", label: "Usability testing guide" },
    ],
  },
  {
    id: "toast-or-banner",
    question: "Should I use a toast or a banner?",
    core: ["toast", "toasts", "snackbar", "banner", "banners"],
    extra: ["alert", "notification", "message", "inline", "or"],
    pointer: "A toast briefly confirms something the person just did. A banner describes a lasting condition that affects the whole page. An inline message is about one specific thing and sits next to it. Errors that need action rarely belong in a toast.",
    links: [
      { kind: "Pattern comparison", href: "/patterns/toast-banner-inline", label: "Toast vs banner vs inline alert" },
      { kind: "Reference", href: "/cheat-sheets/error-states", label: "Error states cheat sheet" },
    ],
  },
  {
    id: "colour-contrast",
    question: "Is my colour contrast accessible?",
    core: ["contrast"],
    extra: ["colour", "color", "accessible", "ratio", "wcag", "text"],
    pointer: "Check the ratio between text and its background: 4.5:1 for normal text and 3:1 for large text under WCAG 2.2 level AA, and 3:1 for icons, borders and focus indicators. Passing contrast is one requirement among many; it does not make a design accessible on its own.",
    links: [
      { kind: "Tool", href: "/tools/contrast-checker", label: "Colour Contrast Checker" },
      { kind: "Reference", href: "/cheat-sheets/accessibility", label: "Accessibility cheat sheet" },
      { kind: "Checklist", href: "/review", label: "Design Review: accessibility mode" },
    ],
  },
  {
    id: "vague-brief",
    question: "What do I do with a vague design request?",
    core: ["vague", "unclear", "ambiguous"],
    extra: ["brief", "requirements", "request", "requirement", "design"],
    pointer: "Do not start designing yet. Ask what problem the request solves, for whom, and how you will know it worked. Then write a one-page brief and send it back to check you understood.",
    links: [
      { kind: "Guide", href: "/in-practice/vague-requirements", label: "Receiving vague requirements" },
      { kind: "Template", href: "/templates#design-brief", label: "Design brief" },
      { kind: "Template", href: "/templates#discovery-questionnaire", label: "Project discovery questionnaire" },
    ],
  },
  {
    id: "review-own-work",
    question: "How do I review my own design?",
    core: ["review my", "my own", "own design", "own designs", "own work", "self review", "critique my"],
    extra: ["review", "check", "alone", "myself", "design"],
    pointer: "Create distance first, then use a structured checklist so you look at what you would otherwise skip. Try the main task yourself out loud, and watch one person outside design try it.",
    links: [
      { kind: "Checklist", href: "/review", label: "Design Review workspace" },
      { kind: "Guide", href: "/in-practice/reviewing-your-own-work", label: "Reviewing your own designs" },
      { kind: "Tool", href: "/tools/heuristic-evaluation", label: "Heuristic Evaluator" },
    ],
  },
  {
    id: "sg-cdxo",
    question: "What is GovTech's CDXO and A11y Playground?",
    core: ["cdxo", "chief digital experience", "digital experience office", "a11y playground", "singapore accessibility", "government accessibility", "govtech accessibility", "easytranslate", "oobee", "inclusive design week", "inclusive design challenge"],
    extra: ["govtech", "singapore", "government", "accessibility", "checklist", "what"],
    pointer: "GovTech's Chief Digital Experience Office helps government teams build accessible, usable services. Its A11y Playground has an accessibility checklist based on the Digital Service Standards: start with its ten Essential checks, sorted by project phase.",
    links: [
      { kind: "Reference", href: "/singapore/cdxo", label: "GovTech CDXO and A11y Playground" },
      { kind: "Checklist", href: "/singapore/cdxo#takeaways", label: "Takeaways for junior and solo designers" },
      { kind: "Reference", href: "/singapore#topic-accessibility", label: "Singapore accessibility controls" },
    ],
  },
  {
    id: "design-futures",
    question: "Where is design heading, and what should I learn next?",
    core: ["future of design", "design future", "design futures", "design heading", "future", "2027", "learn next", "what should i learn"],
    extra: ["design", "designer", "ai", "skills", "learn", "jobs", "roles", "agents", "next"],
    needsExtra: true,
    pointer: "Agents are starting to act for people, so approvals, activity logs and a route to a person are becoming core interface work. Judgement, critique, research and accessibility gain value as drafts get cheap. Design Futures rates each trend by maturity and horizon, with no predictions presented as certain.",
    links: [
      { kind: "Guide", href: "/futures", label: "Design Futures: 2027 and beyond" },
      { kind: "Guide", href: "/futures#learn-next", label: "What should I learn next?" },
      { kind: "Guide", href: "/ai/designing-for-ai", label: "Designing for AI" },
    ],
  },
];

function normalise(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}

const has = (q: string, phrase: string) => q.includes(` ${phrase} `);

/** The guide that best matches the question, or null when none clearly does. */
export function matchGuide(question: string): AskGuide | null {
  const q = ` ${normalise(question)} `;
  let best: AskGuide | null = null;
  let bestScore = 0;
  for (const g of askGuides) {
    if (normalise(g.question) === q.trim()) return g;
    const core = g.core.filter((t) => has(q, t)).length;
    const extra = g.extra.filter((t) => has(q, t)).length;
    if (core === 0 || (g.needsExtra && extra === 0)) continue;
    const score = core * 2 + extra;
    if (score > bestScore) {
      best = g;
      bestScore = score;
    }
  }
  return best;
}
