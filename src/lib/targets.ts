/**
 * Touch and pointer target checks against WCAG 2.2 and platform guidance.
 *
 * WCAG 2.2 SC 2.5.8 Target Size (Minimum), level AA: targets are at least
 * 24 by 24 CSS pixels, unless an undersized target is spaced so that a
 * 24 px circle centred on it does not intersect another target or another
 * target's circle (there are also exceptions for inline links, equivalent
 * controls, user-agent controls and essential presentation).
 * WCAG 2.2 SC 2.5.5 Target Size (Enhanced), level AAA: at least 44 by 44.
 * Apple's Human Interface Guidelines: at least 44 by 44 points.
 * Material Design: touch targets of at least 48 by 48 dp.
 */

export type TargetResult = "pass" | "fail";

export interface TargetCheck {
  id: "wcag-aa" | "wcag-aaa" | "apple" | "material";
  label: string;
  requirement: string;
  /** Whether this is a WCAG success criterion or platform guidance. */
  kind: "WCAG success criterion" | "Platform guidance";
  result: TargetResult;
  detail: string;
}

/**
 * Spacing exception for 2.5.8, simplified to one neighbour of the same size
 * beside it in a row or column. Circles of 24 px centred on each target do
 * not intersect when centre distance (size + gap) is at least 24, which
 * also keeps each circle clear of the neighbouring target.
 */
export function meetsSpacingException(sizeAlongAxis: number, gap: number): boolean {
  return sizeAlongAxis + gap >= 24;
}

export function checkTarget(width: number, height: number, gap: number): TargetCheck[] {
  const w = Math.max(0, width);
  const h = Math.max(0, height);
  const g = Math.max(0, gap);
  const smallest = Math.min(w, h);
  const bigEnough = w >= 24 && h >= 24;
  const spaced = meetsSpacingException(smallest, g);

  return [
    {
      id: "wcag-aa",
      label: "WCAG 2.2 Target Size (Minimum), 2.5.8",
      requirement: "24 × 24 CSS px, or enough spacing",
      kind: "WCAG success criterion",
      result: bigEnough || spaced ? "pass" : "fail",
      detail: bigEnough
        ? "The target is at least 24 by 24."
        : spaced
          ? `Smaller than 24 by 24, but passes through the spacing exception: ${smallest} px plus a ${g} px gap gives at least 24 px between centres.`
          : `Smaller than 24 by 24, and ${smallest} px plus a ${g} px gap is under 24 px between centres. Enlarge the target or add ${Math.ceil(24 - smallest - g)} px of space.`,
    },
    {
      id: "wcag-aaa",
      label: "WCAG 2.2 Target Size (Enhanced), 2.5.5",
      requirement: "44 × 44 CSS px",
      kind: "WCAG success criterion",
      result: w >= 44 && h >= 44 ? "pass" : "fail",
      detail: w >= 44 && h >= 44 ? "Meets the enhanced size, level AAA." : "Below 44 by 44. Level AAA is not required for most products, but larger targets help everyone on touch screens.",
    },
    {
      id: "apple",
      label: "Apple Human Interface Guidelines",
      requirement: "44 × 44 pt",
      kind: "Platform guidance",
      result: w >= 44 && h >= 44 ? "pass" : "fail",
      detail: "Apple recommends a hit target of at least 44 by 44 points for controls on iOS and iPadOS.",
    },
    {
      id: "material",
      label: "Material Design",
      requirement: "48 × 48 dp",
      kind: "Platform guidance",
      result: w >= 48 && h >= 48 ? "pass" : "fail",
      detail: "Material recommends touch targets of at least 48 by 48 dp. The visible icon can be smaller than the target.",
    },
  ];
}
