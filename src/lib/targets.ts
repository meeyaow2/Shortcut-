/**
 * Target size checks for one platform at a time. Each platform's guidance is
 * in its own unit, and the units are not interchangeable, so a size entered
 * in pt or dp is never compared with a WCAG figure in CSS px.
 *
 * Sources (content-checked 11 Dec 2026, see src/data/verification.ts):
 * - WCAG 2.2 SC 2.5.8 Target Size (Minimum), Level AA: at least 24 by 24 CSS
 *   pixels, except when: Spacing (undersized targets are positioned so that
 *   a 24 CSS pixel diameter circle centred on the bounding box of each does
 *   not intersect another target or the circle of another undersized
 *   target), Equivalent, Inline, User agent control, Essential.
 * - WCAG 2.2 SC 2.5.5 Target Size (Enhanced), Level AAA: at least 44 by 44
 *   CSS pixels, except Equivalent, Inline, User agent control, Essential.
 *   There is no spacing exception at AAA.
 * - Apple HIG, Accessibility: iOS and iPadOS default control size 44 x 44 pt,
 *   minimum control size 28 x 28 pt. About 12 pt of padding around controls
 *   with a bezel and about 24 pt around controls without one "works well".
 * - Android Developers, Make apps more accessible: for touch, a touch target
 *   of at least 48dp x 48dp is recommended; larger is better; precise
 *   pointers can use smaller targets. No spacing value and no minimum given.
 */

export type Platform = "web" | "ios" | "android";

export const platformUnits: Record<Platform, string> = { web: "CSS px", ios: "pt", android: "dp" };

/**
 * - meets: the stated figure is met.
 * - preliminary: may be met, but the inputs cannot settle it.
 * - partial: above a platform's minimum but below its default.
 * - below: not met by size, and nothing entered here rescues it.
 * - advice: shown for information; not scored.
 */
export type TargetOutcome = "meets" | "preliminary" | "partial" | "below" | "advice";

export interface TargetCheck {
  id: "wcag-aa" | "wcag-aaa" | "apple-size" | "apple-spacing" | "android-size" | "android-spacing";
  label: string;
  /** Short status for the badge. */
  status: string;
  kind: "WCAG 2.2, Level AA" | "WCAG 2.2, Level AAA" | "Platform guidance" | "Platform advice";
  outcome: TargetOutcome;
  detail: string;
}

const fmt = (n: number) => String(Math.round(n * 10) / 10);

/**
 * The 2.5.8 spacing exception, for one undersized target with neighbours
 * along one axis at the given gap. Both cases use circles of 24 px centred
 * on each target:
 * - neighbour of the same size (also undersized): the circles must not
 *   intersect each other, so centre distance (size + gap) must be at least 24;
 * - neighbour that is 24 x 24 or larger: this circle must not reach it, so
 *   size / 2 + gap must be at least 12.
 */
export function meetsSpacingException(sizeAlongAxis: number, gap: number, neighbour: "same" | "large" = "same"): boolean {
  return neighbour === "same" ? sizeAlongAxis + gap >= 24 : sizeAlongAxis / 2 + gap >= 12;
}

const OTHER_EXCEPTIONS_AA =
  "It could still pass through another exception that this tool cannot see: an equivalent control on the same page that meets the size, a target inline in a sentence, a browser control the author has not restyled, or a size that is essential or legally required.";

const NOT_CONFORMANCE = "This checks one criterion for one target. It does not show that a page conforms to WCAG.";

function web(w: number, h: number, g: number): TargetCheck[] {
  const smallest = Math.min(w, h);
  const bigEnough = w >= 24 && h >= 24;
  let aa: TargetCheck;
  if (bigEnough) {
    aa = { id: "wcag-aa", label: "Target Size (Minimum), 2.5.8", kind: "WCAG 2.2, Level AA", outcome: "meets", status: "Meets 24 × 24", detail: `At least 24 by 24 CSS px, so no exception is needed. ${NOT_CONFORMANCE}` };
  } else if (meetsSpacingException(smallest, g, "same")) {
    aa = {
      id: "wcag-aa",
      label: "Target Size (Minimum), 2.5.8",
      kind: "WCAG 2.2, Level AA",
      outcome: "preliminary",
      status: "Likely meets, through spacing",
      detail: `Smaller than 24 by 24, but ${fmt(smallest)} px plus a ${fmt(g)} px gap puts 24 px circles on neighbouring targets of the same size clear of each other. This is a preliminary check: it assumes same-size neighbours in a row or column, measured across the target's narrower side. Check the real layout: no target's 24 px circle may touch another target or another small target's circle.`,
    };
  } else if (meetsSpacingException(smallest, g, "large")) {
    aa = {
      id: "wcag-aa",
      label: "Target Size (Minimum), 2.5.8",
      kind: "WCAG 2.2, Level AA",
      outcome: "preliminary",
      status: "Depends on the neighbours",
      detail: `Smaller than 24 by 24. With a ${fmt(g)} px gap, the spacing exception can apply only if every nearby target is at least 24 by 24; if a neighbour is also small, it needs ${fmt(24 - smallest)} px of space. Preliminary: check the real layout. ${OTHER_EXCEPTIONS_AA}`,
    };
  } else {
    aa = {
      id: "wcag-aa",
      label: "Target Size (Minimum), 2.5.8",
      kind: "WCAG 2.2, Level AA",
      outcome: "below",
      status: "Below 24 × 24",
      detail: `Smaller than 24 by 24 and too close for the spacing exception. Enlarge the target, or give it ${fmt(24 - smallest - g)} px more space from same-size neighbours. ${OTHER_EXCEPTIONS_AA}`,
    };
  }
  const aaa: TargetCheck =
    w >= 44 && h >= 44
      ? { id: "wcag-aaa", label: "Target Size (Enhanced), 2.5.5", kind: "WCAG 2.2, Level AAA", outcome: "meets", status: "Meets 44 × 44", detail: `At least 44 by 44 CSS px. ${NOT_CONFORMANCE}` }
      : {
          id: "wcag-aaa",
          label: "Target Size (Enhanced), 2.5.5",
          kind: "WCAG 2.2, Level AAA",
          outcome: "below",
          status: "Below 44 × 44",
          detail:
            "Below 44 by 44 CSS px. Level AAA has no spacing exception; the others still apply (equivalent, inline, browser control, essential). WCAG notes that requiring Level AAA conformance as a general policy for entire sites is not recommended, so whether this matters depends on your organisation's target.",
        };
  return [aa, aaa];
}

function ios(w: number, h: number, g: number): TargetCheck[] {
  const size: TargetCheck =
    w >= 44 && h >= 44
      ? { id: "apple-size", label: "Control size, iOS and iPadOS", kind: "Platform guidance", outcome: "meets", status: "Meets the 44 × 44 pt default", detail: "Apple lists 44 by 44 pt as the default control size on iOS and iPadOS. This is Apple's guidance, not a WCAG requirement." }
      : w >= 28 && h >= 28
        ? { id: "apple-size", label: "Control size, iOS and iPadOS", kind: "Platform guidance", outcome: "partial", status: "Above the 28 × 28 pt minimum", detail: "Above Apple's 28 by 28 pt minimum control size, but below the 44 by 44 pt default. Apple asks you to strive for the recommended sizes so controls are comfortable for everyone. This is Apple's guidance, not a WCAG requirement." }
        : { id: "apple-size", label: "Control size, iOS and iPadOS", kind: "Platform guidance", outcome: "below", status: "Below the 28 × 28 pt minimum", detail: "Below Apple's minimum control size of 28 by 28 pt for iOS and iPadOS. The default is 44 by 44 pt. This is Apple's guidance, not a WCAG requirement." };
  const spacing: TargetCheck = {
    id: "apple-spacing",
    label: "Spacing between controls",
    kind: "Platform advice",
    outcome: "advice",
    status: "Not scored",
    detail: `Your gap is ${fmt(g)} pt. Apple says about 12 pt of padding around controls with a bezel, and about 24 pt around controls without one, generally works well. It is advice, not a fixed figure, so it is not scored.`,
  };
  return [size, spacing];
}

function android(w: number, h: number, g: number): TargetCheck[] {
  const size: TargetCheck =
    w >= 48 && h >= 48
      ? { id: "android-size", label: "Touch target size", kind: "Platform guidance", outcome: "meets", status: "Meets 48 × 48 dp", detail: "Android recommends a touch target of at least 48 by 48 dp for touch interfaces, and says larger is better. This is Android's guidance, not a WCAG requirement." }
      : { id: "android-size", label: "Touch target size", kind: "Platform guidance", outcome: "below", status: "Below 48 × 48 dp", detail: "Below Android's recommended 48 by 48 dp for touch. Android says targets can be smaller for precise input such as a mouse or trackpad. The guidance gives no separate minimum. This is Android's guidance, not a WCAG requirement." };
  const spacing: TargetCheck = {
    id: "android-spacing",
    label: "Spacing between targets",
    kind: "Platform advice",
    outcome: "advice",
    status: "Not scored",
    detail: `Your gap is ${fmt(g)} dp. The Android accessibility guidance Shortcut has checked gives no spacing value, so spacing is not scored.`,
  };
  return [size, spacing];
}

/** Checks a target's width, height and gap, all in the selected platform's unit. */
export function checkTarget(platform: Platform, width: number, height: number, gap: number): TargetCheck[] {
  const w = Math.max(0, Number.isFinite(width) ? width : 0);
  const h = Math.max(0, Number.isFinite(height) ? height : 0);
  const g = Math.max(0, Number.isFinite(gap) ? gap : 0);
  if (platform === "ios") return ios(w, h, g);
  if (platform === "android") return android(w, h, g);
  return web(w, h, g);
}
