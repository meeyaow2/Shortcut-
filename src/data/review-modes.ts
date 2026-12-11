/**
 * Design Review workspace: what to look at in each kind of review.
 * Shortcut editorial. A review records your judgement; it is not a score
 * and does not prove a design is usable or accessible.
 */

export type ReviewModeId = "quick" | "comprehensive" | "accessibility" | "mobile" | "enterprise" | "ai" | "handoff";

export interface ReviewItem {
  id: string;
  group: string;
  text: string;
  /** What to actually do to check it. */
  how?: string;
  link?: { href: string; label: string };
}

export interface ReviewMode {
  id: ReviewModeId;
  title: string;
  when: string;
  minutes: string;
  items: ReviewItem[];
}

const i = (id: string, group: string, text: string, how?: string, link?: ReviewItem["link"]): ReviewItem => ({ id, group, text, how, link });

const quick: ReviewItem[] = [
  i("q-goal", "Purpose", "The main action on each screen is obvious within a few seconds", "Squint or blur the screen. Does one thing stand out, and is it the right thing?", { href: "/patterns/action-hierarchy", label: "Action hierarchy" }),
  i("q-copy", "Content", "Headings and buttons say what they do in plain words", "Read only the headings and buttons aloud. Do they tell the story?", { href: "/tools/ux-writing", label: "UX Writing Helper" }),
  i("q-states", "States", "Empty, loading and error states are designed", undefined, { href: "/tools/component-states", label: "Component State Generator" }),
  i("q-contrast", "Accessibility", "Text and important controls have enough contrast", undefined, { href: "/tools/contrast-checker", label: "Contrast Checker" }),
  i("q-long", "Content", "The longest realistic text still fits: names, translations, numbers"),
  i("q-narrow", "Layout", "The layout works at the narrowest supported width", undefined, { href: "/tools/responsive-preview", label: "Responsive Preview" }),
  i("q-consistent", "Consistency", "Same things look and behave the same across screens"),
  i("q-back", "Flow", "People can go back, cancel or undo from every step"),
];

const accessibility: ReviewItem[] = [
  i("a-contrast-text", "Perceivable", "Body text has at least 4.5:1 contrast, large text at least 3:1 (WCAG 1.4.3)", undefined, { href: "/tools/contrast-checker", label: "Contrast Checker" }),
  i("a-contrast-ui", "Perceivable", "Visual information needed to identify controls and their states, including focus indicators, and meaningful icons have at least 3:1 contrast (WCAG 1.4.11)"),
  i("a-colour", "Perceivable", "Colour is never the only way to convey meaning, such as errors or status (WCAG 1.4.1)", "Look at the design in greyscale."),
  i("a-reflow", "Perceivable", "Content reflows at 320 CSS px wide without horizontal scrolling, except data tables and similar (WCAG 1.4.10)"),
  i("a-zoom", "Perceivable", "Text can be enlarged to 200% without loss of content (WCAG 1.4.4)"),
  i("a-alt", "Perceivable", "Meaningful images have text alternatives; decorative ones are marked as decorative"),
  i("a-keyboard", "Operable", "Everything can be done with a keyboard, with no traps (WCAG 2.1.1, 2.1.2)", "Unplug the mouse and complete the main task."),
  i("a-focus-visible", "Operable", "Focus is always visible and not hidden behind sticky headers (WCAG 2.4.7, 2.4.11)"),
  i("a-focus-order", "Operable", "Focus order follows the visual and reading order (WCAG 2.4.3)"),
  i("a-targets", "Operable", "Targets are at least 24 by 24 CSS px, or meet an exception such as spacing (WCAG 2.5.8)", undefined, { href: "/tools/touch-targets", label: "Touch Target Checker" }),
  i("a-drag", "Operable", "Anything done by dragging also has a single-pointer alternative (WCAG 2.5.7)"),
  i("a-labels", "Understandable", "Every input has a visible label, and the label is its accessible name (WCAG 3.3.2, 2.5.3)"),
  i("a-errors", "Understandable", "Errors are described in text and say how to fix them (WCAG 3.3.1, 3.3.3)", undefined, { href: "/patterns/inline-submit-validation", label: "Validation patterns" }),
  i("a-redundant", "Understandable", "Information already entered in one process is filled in or offered, unless re-entry is essential or needed for security (WCAG 3.3.7)"),
  i("a-auth", "Understandable", "Sign-in does not rely on remembering or transcribing, or offers an alternative (WCAG 3.3.8)"),
  i("a-names", "Robust", "Custom controls have a name, role and state that assistive technology can read"),
  i("a-status", "Robust", "Status messages are announced without moving focus (WCAG 4.1.3)"),
];

const mobile: ReviewItem[] = [
  i("m-widths", "Layout", "Checked at 320, 375 and 390 px wide, and in landscape", undefined, { href: "/tools/responsive-preview", label: "Responsive Preview" }),
  i("m-thumb", "Layout", "Primary actions sit where they can be reached with one hand"),
  i("m-targets", "Touch", "Touch targets are comfortable to tap, and not crowded together", undefined, { href: "/tools/touch-targets", label: "Touch Target Checker" }),
  i("m-hover", "Touch", "Nothing important depends on hover"),
  i("m-keyboard", "Input", "Fields use the right on-screen keyboard: numeric, email, phone"),
  i("m-keyboard-cover", "Input", "The on-screen keyboard does not cover the field or the submit button"),
  i("m-autofill", "Input", "Fields support autofill with correct autocomplete values"),
  i("m-overlays", "Overlays", "Modals and drawers fit the screen and scroll inside themselves", undefined, { href: "/patterns/modal-drawer-page", label: "Modal vs drawer vs page" }),
  i("m-tables", "Content", "Tables and wide content have a mobile plan: scroll, stack or summarise"),
  i("m-safe-area", "Layout", "Content respects safe areas and is not hidden under notches or home indicators"),
  i("m-perf", "Performance", "Loading states exist for slow connections, and images are sized for the device"),
];

const enterprise: ReviewItem[] = [
  i("e-density", "Data", "Density suits people who use this all day: more rows, less decoration", undefined, { href: "/enterprise/complex-tables", label: "Complex tables" }),
  i("e-table", "Data", "Tables support sorting, column control and frozen key columns where needed"),
  i("e-filters", "Data", "Filters show which are active, are easy to clear, and persist when expected", undefined, { href: "/enterprise/advanced-filtering", label: "Advanced filtering" }),
  i("e-bulk", "Actions", "Bulk actions say how many items are affected and what happens to each", undefined, { href: "/enterprise/bulk-actions", label: "Bulk actions" }),
  i("e-permissions", "Access", "Unavailable actions explain why, and who can grant access", undefined, { href: "/enterprise/roles-permissions", label: "Roles and permissions" }),
  i("e-audit", "Trust", "Important changes show who did what and when"),
  i("e-long", "Process", "Long-running work shows progress, can run in the background and reports when done", undefined, { href: "/enterprise/long-running-processes", label: "Long-running processes" }),
  i("e-errors", "Process", "Partial failures say which items failed and let people retry only those"),
  i("e-keyboard", "Efficiency", "Frequent tasks can be done quickly, including with the keyboard"),
  i("e-defaults", "Efficiency", "Sensible defaults and remembered preferences reduce repeated setup"),
  i("e-empty", "States", "Empty states explain what belongs here and how it gets filled, including by other teams"),
];

const ai: ReviewItem[] = [
  i("ai-expect", "Expectations", "The product says what the AI can and cannot do, before people rely on it", undefined, { href: "/ai/designing-for-ai", label: "Designing for AI" }),
  i("ai-label", "Expectations", "AI-generated content is labelled as such where it matters"),
  i("ai-uncertainty", "Trust", "Uncertainty is shown honestly, without false precision"),
  i("ai-sources", "Trust", "Where answers come from sources, people can see and open them"),
  i("ai-review", "Control", "People can review, edit or reject AI output before it takes effect"),
  i("ai-undo", "Control", "AI actions can be undone, and risky ones need confirmation"),
  i("ai-permissions", "Control", "Agents ask before acting beyond what was clearly requested"),
  i("ai-errors", "Recovery", "When the AI is wrong or fails, people can correct it and carry on"),
  i("ai-feedback", "Recovery", "People can give feedback on outputs, and know what happens with it"),
  i("ai-data", "Privacy", "It is clear what data is used, stored or used for training"),
  i("ai-wait", "States", "Generating, partial, empty and failed states are designed"),
];

const handoff: ReviewItem[] = [
  i("h-final", "File", "It is clear which frames are final and which are exploration"),
  i("h-states", "Components", "Every component has its states documented", undefined, { href: "/tools/component-states", label: "Component State Generator" }),
  i("h-tokens", "Values", "Colours, type and spacing use named tokens, not one-off values", undefined, { href: "/tools/design-tokens", label: "Design Token Generator" }),
  i("h-responsive", "Layout", "Behaviour between breakpoints is described, not just two static frames"),
  i("h-content", "Content", "Real copy is in place, including errors, empty states and truncation rules"),
  i("h-interactions", "Behaviour", "Interactions, transitions and validation timing are written down"),
  i("h-a11y", "Accessibility", "Focus order, labels and accessible names are annotated where not obvious"),
  i("h-edge", "Behaviour", "Edge cases are covered: long text, no data, many items, slow network, no permission"),
  i("h-analytics", "Behaviour", "Events to track are listed, if the team measures them"),
  i("h-questions", "Process", "Open questions are listed with an owner"),
  i("h-walkthrough", "Process", "A walkthrough with developers is booked before build starts", undefined, { href: "/tools/handoff-generator", label: "Handoff Generator" }),
];

const comprehensive: ReviewItem[] = [
  i("c-problem", "Purpose", "The design solves the problem in the brief, for the people in the brief"),
  i("c-hierarchy", "Visual hierarchy", "The most important content and action stand out; secondary things recede", "Squint, or look from across the room. What do you see first, second, third?", { href: "/patterns/action-hierarchy", label: "Action hierarchy" }),
  i("c-type", "Typography and readability", "Text is large enough, lines are not too long, and headings are clearly distinct from body text", undefined, { href: "/tools/type-scale", label: "Type Scale Generator" }),
  i("c-spacing", "Spacing and alignment", "Spacing comes from a scale, related items are grouped, and edges line up", undefined, { href: "/tools/spacing-scale", label: "Spacing Scale Generator" }),
  i("c-consistent", "Consistency", "Same things look and behave the same, and match the design system"),
  i("c-a11y", "Accessibility", "Contrast, keyboard access, focus, labels and target sizes have been checked", "Run the accessibility review mode for the detail.", { href: "/tools/contrast-checker", label: "Contrast Checker" }),
  i("c-nav", "Navigation", "People can tell where they are, where they can go, and how to get back"),
  i("c-usability", "Usability", "The main journey works end to end, including where people arrive from and go next"),
  i("c-forms", "Forms and validation", "Fields are labelled, only necessary questions are asked, and validation is timely and specific", undefined, { href: "/patterns/inline-submit-validation", label: "Validation patterns" }),
  i("c-prevention", "Error prevention and recovery", "Risky actions are confirmed or undoable, and errors say how to fix them", undefined, { href: "/patterns/confirm-undo", label: "Confirm vs undo" }),
  i("c-responsive", "Responsive design", "Layouts work from the narrowest to the widest supported screen", undefined, { href: "/tools/responsive-preview", label: "Responsive Preview" }),
  i("c-content", "Content clarity", "Labels, headings and messages use the user's words, and the longest real content fits", undefined, { href: "/tools/ux-writing", label: "UX Writing Helper" }),
  i("c-states", "Loading and empty states", "Loading, empty, error and success states are designed for every screen", undefined, { href: "/tools/component-states", label: "Component State Generator" }),
  i("c-edge", "Edge cases", "Long names, no data, huge lists, slow networks and missing permissions are handled"),
  i("c-handoff", "Developer handoff readiness", "Specifications, states, tokens and open questions are ready for developers", undefined, { href: "/tools/handoff-generator", label: "Handoff Generator" }),
];

export const reviewModes: ReviewMode[] = [
  { id: "quick", title: "Quick review", when: "Before sharing work in progress", minutes: "10 minutes", items: quick },
  { id: "comprehensive", title: "Comprehensive review", when: "Before a design is signed off", minutes: "45 to 60 minutes", items: comprehensive },
  { id: "accessibility", title: "Accessibility review", when: "On every screen before handoff", minutes: "30 minutes", items: accessibility },
  { id: "mobile", title: "Mobile review", when: "For anything used on phones", minutes: "20 minutes", items: mobile },
  { id: "enterprise", title: "Enterprise review", when: "For data-heavy tools and internal products", minutes: "30 minutes", items: enterprise },
  { id: "ai", title: "AI product review", when: "For features that generate, recommend or act", minutes: "30 minutes", items: ai },
  { id: "handoff", title: "Developer handoff review", when: "Before you hand over to engineering", minutes: "20 minutes", items: handoff },
];

export function getReviewMode(id: string): ReviewMode | undefined {
  return reviewModes.find((m) => m.id === id);
}
