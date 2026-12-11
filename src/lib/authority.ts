import { getSource } from "@/data/sources";
import type { Citation, Context, ContextFilter, RequirementLevel, SourceType } from "@/types";

// Shortcut never presents all advice as equal. Every citation resolves to one
// of these labels, shown wherever sources are compared.

export interface Authority {
  label: string;
  /** One line on what kind of weight this carries. */
  meaning: string;
}

const standard: Authority = {
  label: "Formal standard",
  meaning: "A testable criterion in a published standard such as WCAG. Whether you must meet it depends on your jurisdiction, contract or policy, and meeting one criterion does not make a product conform.",
};
const voluntaryFramework: Authority = {
  label: "Voluntary framework",
  meaning: "Published by a standards body for voluntary use, such as the NIST AI Risk Management Framework. Not a testable requirement.",
};
const governmentControl: Authority = {
  label: "Government requirement",
  meaning: "Set by a government for its own services. How it applies to a given project, including work by suppliers, depends on the agency and the contract. It does not apply to other organisations by default.",
};
const governmentRecommendation: Authority = {
  label: "Government recommendation",
  meaning: "The issuing government's suggested way to meet a control. Other ways may also meet it.",
};
const platform: Authority = {
  label: "Platform guidance",
  meaning: "What a platform owner, such as Apple or Google, recommends for apps on its platform. Not an accessibility or legal standard.",
};
const designSystem: Authority = {
  label: "Design-system guidance",
  meaning: "How one organisation's design system does it. Binding only on teams that have adopted that system.",
};
const research: Authority = {
  label: "Practitioner insight",
  meaning: "Published by a research or practitioner organisation, such as NN/g or Baymard. Persuasive, not mandatory.",
};
const tool: Authority = {
  label: "Tool documentation",
  meaning: "How a tool works, according to its maker.",
};
const guideline: Authority = {
  label: "Published guidance",
  meaning: "Advice from a recognised organisation, such as W3C WAI tutorials or a regulator's guide, without the standing of a standard.",
};
const article: Authority = {
  label: "Company case study",
  meaning: "A company describing its own work. Shows what worked for them, not a general rule.",
};

export function getAuthority(sourceType: SourceType, level: RequirementLevel): Authority {
  if (sourceType === "standard") return level === "requirement" ? standard : voluntaryFramework;
  if (sourceType === "government-control") return level === "requirement" ? governmentControl : governmentRecommendation;
  if (sourceType === "platform") return platform;
  if (sourceType === "design-system") return designSystem;
  if (sourceType === "research") return research;
  if (sourceType === "tool-documentation") return tool;
  if (sourceType === "article") return article;
  return guideline;
}

export function citationAuthority(citation: Citation): Authority {
  const source = getSource(citation.sourceId);
  return getAuthority(source.sourceType, citation.requirementLevel ?? source.requirementLevel);
}

/** Guidance types from published sources, shown under comparisons in order of formal weight. */
export const authorityLegend: Authority[] = [
  standard,
  governmentControl,
  platform,
  designSystem,
  research,
  guideline,
];

/** Shortcut's own recommendations. They carry the least formal weight, so they are listed separately and last. */
export const editorialLegend: Authority[] = [
  { label: "Common practice", meaning: "What many shipping products do. No standard or organisation requires it." },
  { label: "Context-dependent", meaning: "Judgement that depends on your product, users and constraints. Reasonable designers may disagree." },
  { label: "Emerging", meaning: "Practice that is still changing, with little agreement yet. Used for AI guidance. Test it with your users." },
];

export const contextLabels: Record<ContextFilter, string> = {
  all: "All",
  global: "Global",
  sg: "Singapore",
};

/** Regions in display order. Adding a region means adding it here and in the Context type. */
export const contexts: Context[] = ["global", "sg"];

export function matchesContext(itemContext: Context | undefined, filter: ContextFilter): boolean {
  return filter === "all" || (itemContext ?? "global") === filter;
}
