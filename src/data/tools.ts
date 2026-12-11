export interface DesignTool {
  slug: string;
  letter: string;
  title: string;
  summary: string;
  /** What it does not do, said plainly. */
  limits: string;
}

export const designTools: DesignTool[] = [
  { slug: "contrast-checker", letter: "A", title: "Colour Contrast Checker", summary: "Contrast ratio between two colours, checked against WCAG 2.2 for text and non-text, with the nearest passing colour.", limits: "Checks solid colours only. Text on images, gradients or transparent layers needs checking against the worst-case background." },
  { slug: "type-scale", letter: "B", title: "Typography Scale Generator", summary: "A modular type scale from a base size and ratio, with suggested line heights, a preview and CSS or JSON tokens.", limits: "Line heights are starting points. Check them with your actual typeface and content." },
  { slug: "spacing-scale", letter: "C", title: "Spacing Scale Generator", summary: "A spacing scale from a base unit, with token names, a visual preview and exports.", limits: "A scale gives you consistent options. It does not decide which space goes where." },
  { slug: "touch-targets", letter: "D", title: "Touch Target Checker", summary: "Checks a target's size for web (CSS px, WCAG 2.2 AA and AAA), iOS and iPadOS (pt) or Android (dp), each in its own unit.", limits: "Checks one target against one gap, so spacing results are preliminary. It does not convert pt or dp to CSS px, and it does not show WCAG conformance." },
  { slug: "responsive-preview", letter: "E", title: "Responsive Layout Preview", summary: "Example layouts shown at common viewport widths side by side, with a reflow checklist.", limits: "Previews example layouts, not your own design. It cannot load other websites." },
  { slug: "component-states", letter: "F", title: "Component State Generator", summary: "The states a component needs, with descriptions, a live preview for common controls and an exportable checklist.", limits: "Lists the usual states. Your component may need others, such as read-only or partially loaded." },
  { slug: "ux-writing", letter: "G", title: "UX Writing Helper", summary: "Fill-in templates for error messages, empty states, confirmations and more, with examples and why they work.", limits: "Templates, not generated text. Adapt the voice to your product's own guidelines." },
  { slug: "design-tokens", letter: "H", title: "Design Token Generator", summary: "Colour, type, spacing, radius, shadow and border tokens, exported as CSS custom properties or plain JSON.", limits: "A starting set for small projects. It does not produce theme modes or platform-specific formats." },
  { slug: "heuristic-evaluation", letter: "I", title: "Heuristic Evaluator", summary: "Nielsen's ten heuristics with prompts, a findings log with severity, and a Markdown report.", limits: "A heuristic evaluation finds likely problems. It does not replace testing with real users." },
  { slug: "handoff-generator", letter: "J", title: "Developer Handoff Generator", summary: "A structured handoff document you fill in section by section, then copy or download.", limits: "Organises what you write. It does not read your design files." },
];

export function getDesignTool(slug: string): DesignTool | undefined {
  return designTools.find((t) => t.slug === slug);
}
