/**
 * The record of what Shortcut has actually checked, and when.
 *
 * Two kinds of check, shown differently in the UI:
 *
 * - A content check: someone opened the source and compared Shortcut's
 *   wording with it. Only these set a citation's `dateVerified`. Add a row
 *   here only after the check has happened, and say what was compared.
 * - A link check: a script confirmed the link opened (see link-check.ts).
 *   It says nothing about whether the page still supports the claim.
 *
 * A citation with no row here shows "Not yet checked". That is the honest
 * default, not an error.
 */

export interface ContentCheck {
  /** The page that was read, without a fragment. */
  url: string;
  /** ISO date of the check. */
  date: string;
  /** What was compared. Specific enough for someone else to repeat it. */
  scope: string;
  /** How the check was done. */
  method: string;
}

const AI_ASSISTED = "Page fetched and read; Shortcut's statements compared with it line by line. AI-assisted, not a formal expert review.";

export const contentChecks: ContentCheck[] = [
  {
    url: "https://www.w3.org/TR/WCAG22/",
    date: "2026-12-11",
    scope:
      "SC 2.5.8 Target Size (Minimum) and 2.5.5 Target Size (Enhanced), including all five 2.5.8 exceptions, against every Shortcut statement that cites them. Also compared, and reworded where they overstated the criterion: 1.3.5, 1.4.3, 1.4.4, 1.4.10, 1.4.11, 1.4.12, 2.2.1, 3.2.2, 3.2.3, 3.3.1 and 3.3.7. Only 2.5.8 and 2.5.5 are marked checked, because only their statements were reviewed in full. Also read: conformance note 2, that Level AAA conformance is not recommended as a general policy for entire sites.",
    method: AI_ASSISTED,
  },
  {
    url: "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum",
    date: "2026-12-11",
    scope: "The five exceptions to 2.5.8 and how the spacing exception is measured, used to word the Touch Target Checker.",
    method: AI_ASSISTED,
  },
  {
    url: "https://developer.apple.com/design/human-interface-guidelines/accessibility",
    date: "2026-12-11",
    scope: "The control size table (iOS and iPadOS: 44 × 44 pt default, 28 × 28 pt minimum), the spacing advice (about 12 pt of padding around controls with a bezel, about 24 pt around controls without one) and the contrast table (up to 17 pt: 4.5:1; 18 pt or bold: 3:1).",
    method: AI_ASSISTED,
  },
  {
    url: "https://developer.apple.com/design/human-interface-guidelines/buttons",
    date: "2026-12-11",
    scope: "\"A button needs a hit region of at least 44x44 pt\" (60 × 60 pt in visionOS), one or two prominent buttons per view, prominence by style not size, and no primary role for a destructive action.",
    method: AI_ASSISTED,
  },
  {
    url: "https://developer.android.com/guide/topics/ui/accessibility/apps",
    date: "2026-12-11",
    scope: "\"For touch interfaces, we recommend that each interactive UI element have a focusable area, or touch target size, of at least 48dpx48dp. Larger is even better.\" Also that the target can be smaller for precise input such as a mouse or trackpad. The page gives no spacing value and no separate minimum.",
    method: AI_ASSISTED,
  },
  {
    url: "https://developer.android.com/develop/ui/compose/layouts/adaptive/list-detail",
    date: "2026-12-11",
    scope: "That list-detail is a dual-pane pattern whose detail pane sits beside the list when there is room. Replaces a Material 3 list-detail link that returned 404.",
    method: AI_ASSISTED,
  },
  {
    url: "https://help.figma.com/hc/en-us/articles/23870272542231-Get-started-with-Figma-AI",
    date: "2026-12-11",
    scope: "The list of individual AI tools and the Figma agent's abilities in the Figma AI entries. \"First Draft\" is not on the page any more and was removed. Replaces a link that now redirects here.",
    method: AI_ASSISTED,
  },
  {
    url: "https://engineering.grab.com/reshaping-chat-support",
    date: "2026-12-11",
    scope: "The figures quoted in the Grab chat support breakdown.",
    method: AI_ASSISTED,
  },
  {
    url: "https://www.microsoft.com/en-us/research/project/guidelines-for-human-ai-interaction/",
    date: "2026-12-07",
    scope: "That there are 18 guidelines grouped by when they apply, as summarised in Designing for AI.",
    method: AI_ASSISTED,
  },
];

const strip = (url: string) => url.split("#")[0].replace(/\/$/, "");

/** The date a page's content was last checked, or null when it never was. */
export function contentCheckedOn(url: string): string | null {
  const key = strip(url);
  const dates = contentChecks.filter((c) => strip(c.url) === key).map((c) => c.date);
  return dates.sort().at(-1) ?? null;
}
