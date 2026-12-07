import type { Level } from "@/lib/personal";

export type PracticeGroup = "Working with stakeholders" | "Working with developers" | "Working without a design team" | "Product thinking";

export const practiceGroups: PracticeGroup[] = ["Working with stakeholders", "Working with developers", "Working without a design team", "Product thinking"];

export interface Situation {
  id: string;
  group: PracticeGroup;
  title: string;
  summary: string;
  level: Level;
  /** A realistic, fictional workplace scenario. */
  scenario: string;
  /** What is actually going wrong. */
  problem: string;
  approach: string[];
  questions: string[];
  /** A short example exchange. "You" is the designer. */
  conversation: { who: string; says: string }[];
  /** A message or document the reader can copy and adapt. */
  template: { title: string; body: string };
  mistakes: string[];
  /** When to stop handling it alone. */
  escalate: string[];
  related?: { href: string; label: string }[];
}
