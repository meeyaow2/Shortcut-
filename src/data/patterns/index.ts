import { actionPatterns } from "./actions";
import { dataPatterns } from "./data";
import { feedbackPatterns } from "./feedback";
import { formPatterns } from "./forms";
import { overlayPatterns } from "./overlays";
import type { PatternComparison } from "./types";

export * from "./types";

export const patterns: PatternComparison[] = [...overlayPatterns, ...dataPatterns, ...formPatterns, ...feedbackPatterns, ...actionPatterns];

export function getPattern(id: string): PatternComparison | undefined {
  return patterns.find((p) => p.id === id);
}
