/**
 * Search benchmark queries.
 *
 * `relevant` lists destinations that directly answer the query (relevance
 * grade 2). A destination is a path prefix, or a path plus a title pattern
 * when several results share one path (the review checklists all live at
 * /review). A query passes when one of these appears in the first three
 * results, in the order the search page shows them.
 *
 * Destinations were written by hand from the query's likely intent and the
 * pages Shortcut has. They are the author's judgement, not user research.
 *
 * - `benchmark`: the 25 queries from the December 2026 product audit. Use them
 *   to measure changes.
 * - `holdout`: queries written before any search change, with destinations
 *   fixed in advance. Do not tune synonyms or ranking against them; run them
 *   only to check that improvements generalise.
 */

export type Destination = string | { href: string; title: RegExp };

export interface BenchmarkQuery {
  query: string;
  /** What someone typing this most likely wants. */
  intent: string;
  relevant: Destination[];
  /** Shortcut has no page that answers this; the fix is content or a better empty state, not ranking. */
  contentGap?: boolean;
}

export const benchmark: BenchmarkQuery[] = [
  { query: "button padding", intent: "Padding inside a button", relevant: ["/cheat-sheets/buttons", "/cheat-sheets/spacing#padding"] },
  { query: "card spacing", intent: "Padding and gaps for cards", relevant: ["/cheat-sheets/cards", "/cheat-sheets/spacing"] },
  { query: "how much space between sections", intent: "Vertical spacing between page sections", relevant: ["/cheat-sheets/spacing#section-spacing", "/cheat-sheets/spacing"] },
  { query: "error message", intent: "How to show and word errors", relevant: ["/patterns/inline-submit-validation", "/patterns/toast-banner-inline", "/cheat-sheets/error-states", "/cheat-sheets/ux-writing", "/tools/ux-writing"] },
  { query: "date picker", intent: "When and how to use a date picker or date input", relevant: ["/cheat-sheets/forms", "/singapore/conventions#dates"], contentGap: true },
  { query: "dark mode", intent: "Designing a dark theme: colour, contrast, elevation", relevant: ["/cheat-sheets/colour", "/cheat-sheets/shadows-and-borders", "/checks#contrast"] },
  { query: "onboarding", intent: "First-run experience for new users", relevant: ["/cheat-sheets/empty-states", "/patterns/empty-zero-results"], contentGap: true },
  { query: "empty state", intent: "What to show when there is nothing yet", relevant: ["/patterns/empty-zero-results", "/cheat-sheets/empty-states"] },
  { query: "infinite scroll", intent: "Infinite scroll compared with alternatives", relevant: ["/patterns/pagination-infinite-loadmore"] },
  { query: "label placement", intent: "Where form labels go", relevant: ["/cheat-sheets/forms#form-layout", "/cheat-sheets/forms", "/patterns/required-optional"] },
  { query: "stakeholder disagrees", intent: "Handling a stakeholder who disagrees with a design", relevant: ["/in-practice/conflicting-feedback", "/in-practice/facilitating-discussions", "/in-practice/presenting-decisions", "/in-practice/feedback-from-non-designers", "/tasks/work-with-stakeholders"] },
  { query: "contrast ratio", intent: "Required contrast ratios and a checker", relevant: ["/tools/contrast-checker", "/cheat-sheets/accessibility#contrast", "/cheat-sheets/colour"] },
  { query: "font size mobile", intent: "Text sizes on mobile", relevant: ["/cheat-sheets/typography", "/cheat-sheets/mobile"] },
  { query: "table on mobile", intent: "Showing tables on small screens", relevant: ["/patterns/table-cards-list", "/cheat-sheets/tables"] },
  { query: "toast", intent: "When to use a toast", relevant: ["/patterns/toast-banner-inline"] },
  { query: "chatbot", intent: "Designing a conversational AI feature", relevant: ["/ai/designing-for-ai", "/ai/generative-ui", { href: "/review", title: /AI product review/ }] },
  { query: "accessibility checklist", intent: "A checklist to review accessibility", relevant: [{ href: "/review", title: /Accessibility review/ }, "/cheat-sheets/accessibility", "/checks"] },
  { query: "design handoff", intent: "Preparing designs for developers", relevant: ["/tools/handoff-generator", "/cheat-sheets/design-handoff", "/tasks/prepare-for-handoff", { href: "/review", title: /handoff/i }] },
  { query: "user interview questions", intent: "Questions to ask in a user interview", relevant: ["/practice/user-interview", "/practice/methods/user-interviews", "/templates#interview-guide"] },
  { query: "NRIC", intent: "Handling NRIC numbers in Singapore", relevant: ["/singapore/conventions#nric"] },
  { query: "password field", intent: "Designing a password field", relevant: ["/cheat-sheets/forms", "/ask?q=Can%20I%20block%20paste", "/patterns/inline-submit-validation"] },
  { query: "search results page", intent: "Designing search results, including no results", relevant: ["/patterns/empty-zero-results", "/patterns/filters-search", "/patterns/pagination-infinite-loadmore", "/enterprise/advanced-filtering"] },
  { query: "loading", intent: "Loading indicators", relevant: ["/patterns/skeleton-spinner-progress", "/cheat-sheets/loading-states"] },
  { query: "navigation bar", intent: "Main navigation design", relevant: ["/patterns/sidebar-topnav", "/cheat-sheets/navigation"] },
  { query: "grid columns", intent: "How many layout columns to use", relevant: ["/cheat-sheets/layout#columns", "/cheat-sheets/layout", "/cheat-sheets/responsive-design"] },
];

export const holdout: BenchmarkQuery[] = [
  { query: "modal or drawer", intent: "Choosing between a modal and a drawer", relevant: ["/patterns/modal-drawer-page", "/cheat-sheets/modals", "/cheat-sheets/drawers"] },
  { query: "required field asterisk", intent: "Marking required fields", relevant: ["/patterns/required-optional", "/cheat-sheets/forms"] },
  { query: "skeleton screen", intent: "Skeleton loading", relevant: ["/patterns/skeleton-spinner-progress", "/cheat-sheets/loading-states"] },
  { query: "focus indicator", intent: "Visible keyboard focus", relevant: ["/cheat-sheets/accessibility#focus", "/cheat-sheets/accessibility"] },
  { query: "checkbox or switch", intent: "Checkbox compared with a toggle", relevant: ["/patterns/checkbox-toggle"] },
  { query: "breadcrumbs", intent: "When to use breadcrumbs", relevant: ["/patterns/breadcrumbs-back"] },
  { query: "line height", intent: "Line height for body text", relevant: ["/cheat-sheets/typography"] },
  { query: "usability test plan", intent: "Planning a usability test", relevant: ["/practice/usability-test", "/practice/methods/usability-testing", "/templates#usability-plan"] },
  { query: "PDPA consent", intent: "Consent under Singapore's PDPA", relevant: ["/singapore/conventions#pdpa"] },
  { query: "design token naming", intent: "Naming design tokens", relevant: ["/cheat-sheets/design-tokens", "/tools/design-tokens"] },
  { query: "icon only button", intent: "Icon-only buttons", relevant: ["/patterns/icon-labelled-buttons"] },
  { query: "tablet breakpoint", intent: "Breakpoints for tablets", relevant: ["/cheat-sheets/responsive-design", "/cheat-sheets/layout"] },
  { query: "autosave", intent: "Autosave compared with a save button", relevant: ["/patterns/autosave-explicit"] },
  { query: "dashboard layout", intent: "Laying out a dashboard", relevant: ["/cheat-sheets/dashboards", "/enterprise/dashboards"] },
  { query: "competitor analysis", intent: "Running a competitive analysis", relevant: ["/practice/methods/competitive-analysis"] },
];
