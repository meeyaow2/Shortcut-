import type { Level } from "@/lib/personal";
import type { Citation, SourceId } from "@/types";

/**
 * The Pattern Decision Library: comparisons of patterns that solve the same
 * problem. Shortcut editorial (craft guidance), grounded in the cited design
 * systems and research. Recommendations depend on context; none of these
 * patterns is better in general.
 */

export interface A11yPoint {
  text: string;
  /**
   * standard: a WCAG success criterion, the only kind worded as a requirement.
   * guidance: published practice, such as the WAI-ARIA APG, WAI tutorials or a design system.
   * platform: how HTML, CSS or the operating system behaves or expects to be used.
   * shortcut: Shortcut's own recommendation, with no single source behind it.
   */
  basis: "standard" | "guidance" | "platform" | "shortcut";
  /** What it rests on, e.g. "WCAG 2.2 SC 2.1.2 No Keyboard Trap" or "WAI-ARIA APG, Dialog (modal)". */
  ref: string;
}

/** How a drawing in the design-systems shelf is composed. */
export type SpecimenDrawing = "dialog" | "dialog-zones" | "side-standard" | "side-modal" | "page" | "full-phone" | "sheet-large" | "sheet-medium";

/** One system's component for one option, drawn from that system's own documentation. */
export interface SystemSpecimen {
  /** Which option it corresponds to: 1 is A. */
  o: number;
  /** The component's name as the system writes it. */
  name: string;
  draw: SpecimenDrawing;
  /** What the documentation says, paraphrased closely. */
  note: string;
  /** Named parts or sizes listed in the documentation. */
  parts?: string;
  /** True when the behaviour differs from what the option's name suggests. */
  watch?: boolean;
  url?: string;
}

export interface DesignSystemEntry {
  system: string;
  note: string;
  url: string;
  sourceId?: SourceId;
  specimens?: SystemSpecimen[];
}

export type PatternCategory = "Overlays and navigation" | "Data presentation" | "Forms" | "Feedback" | "Actions";

export const patternCategories: PatternCategory[] = ["Overlays and navigation", "Data presentation", "Forms", "Feedback", "Actions"];

export interface PatternOption {
  name: string;
  definition: string;
  useWhen: string[];
  avoidWhen: string[];
  pros: string[];
  cons: string[];
}

export interface PatternComparison {
  id: string;
  title: string;
  category: PatternCategory;
  /** The question a designer is asking when they land here. */
  question: string;
  /** The short answer: what usually decides it. */
  summary: string;
  options: PatternOption[];
  /** If this is true of your situation, lean towards this option. */
  decide: { when: string; choose: string }[];
  /** Each point says what kind of weight it carries, so formal criteria are not mixed with advice. */
  accessibility: A11yPoint[];
  mobile: string[];
  enterprise?: string[];
  mistakes: string[];
  /** How design systems name and document the options. */
  systems: DesignSystemEntry[];
  references: Citation[];
  /** Key in components/patterns/Demos. */
  demo: string;
  level: Level;
  related?: { href: string; label: string }[];
}

/**
 * The day the links added for V2 were last opened and checked. Null means
 * they have not been checked against the live pages yet, and the UI says so.
 */
export const PATTERN_LINKS_CHECKED: string | null = null;

export function ref(sourceId: SourceId, label: string, url: string): Citation {
  return { sourceId, label, url, dateVerified: PATTERN_LINKS_CHECKED };
}

// Frequently cited pages.
export const apg = (pattern: string, label: string) => ref("wai", `ARIA Authoring Practices: ${label}`, `https://www.w3.org/WAI/ARIA/apg/patterns/${pattern}/`);
export const govuk = (path: string, label: string) => ref("govuk", `GOV.UK Design System: ${label}`, `https://design-system.service.gov.uk/${path}/`);
export const m3 = (component: string, label: string) => ref("material", `Material 3: ${label}`, `https://m3.material.io/components/${component}/overview`);
export const carbon = (component: string, label: string) => ref("carbon", `Carbon: ${label}`, `https://carbondesignsystem.com/components/${component}/usage/`);
export const atlassian = (component: string, label: string) => ref("atlassian", `Atlassian: ${label}`, `https://atlassian.design/components/${component}`);
export const nng = (slug: string, label: string) => ref("nng", `NN/g: ${label}`, `https://www.nngroup.com/articles/${slug}/`);
export const hig = (page: string, label: string) =>
  ref("apple", `Apple HIG: ${label}`, `https://developer.apple.com/design/human-interface-guidelines/${page}`);
