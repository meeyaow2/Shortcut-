/**
 * Development queries: for checking work in progress on search, in
 * particular natural-language and partial-match behaviour.
 *
 * These are deliberately kept apart from `queries.ts`. They are not part of
 * the benchmark score or the 23 of 25 target, and they never replace a
 * benchmark or holdout query. None repeats a benchmark or holdout query
 * (a unit test checks this). They were written by the author's judgement on
 * 11 Dec 2026, before any search change, and are not user research.
 *
 * Tuning against these is allowed; that is their purpose. Because of that,
 * a score on them says little about how search generalises: the holdout
 * does that.
 */
import type { BenchmarkQuery } from "./queries.ts";

export const development: BenchmarkQuery[] = [
  { query: "how big should a touch target be", intent: "Minimum touch target size", relevant: ["/cheat-sheets/accessibility#target-size", "/cheat-sheets/accessibility", "/cheat-sheets/mobile", "/tools/touch-targets"] },
  { query: "what size should a button be", intent: "Button height and padding", relevant: ["/cheat-sheets/buttons"] },
  { query: "where should form labels go", intent: "Label position on forms", relevant: ["/cheat-sheets/forms"] },
  { query: "how many columns in a grid", intent: "Layout column count", relevant: ["/cheat-sheets/layout", "/cheat-sheets/responsive-design"] },
  { query: "spacing between page sections", intent: "Vertical rhythm between sections", relevant: ["/cheat-sheets/spacing"] },
  { query: "when to use a modal", intent: "Modal compared with alternatives", relevant: ["/patterns/modal-drawer-page", "/cheat-sheets/modals"] },
  { query: "how to write an error message", intent: "Wording errors", relevant: ["/cheat-sheets/error-states", "/cheat-sheets/ux-writing", "/tools/ux-writing"] },
  { query: "best font size for body text", intent: "Body text size", relevant: ["/cheat-sheets/typography"] },
  { query: "should I use tabs", intent: "Tabs compared with a segmented control", relevant: ["/patterns/tabs-segmented", "/cheat-sheets/tabs"] },
  { query: "handing off designs to developers", intent: "Preparing a handoff", relevant: ["/cheat-sheets/design-handoff", "/tools/handoff-generator", "/tasks/prepare-for-handoff"] },
  { query: "how to deal with conflicting feedback", intent: "Conflicting stakeholder feedback", relevant: ["/in-practice/conflicting-feedback"] },
  { query: "colour contrast for buttons", intent: "Contrast for button text and borders", relevant: ["/cheat-sheets/accessibility", "/tools/contrast-checker", "/cheat-sheets/colour", "/cheat-sheets/buttons"] },
  { query: "loading spinner or skeleton", intent: "Choosing a loading indicator", relevant: ["/patterns/skeleton-spinner-progress", "/cheat-sheets/loading-states"] },
  { query: "deleting something safely", intent: "Confirming destructive actions", relevant: ["/patterns/destructive-confirmation", "/patterns/confirm-undo"] },
  { query: "mobile navigation menu", intent: "Navigation on small screens", relevant: ["/cheat-sheets/navigation", "/patterns/sidebar-topnav", "/cheat-sheets/mobile"] },
];
