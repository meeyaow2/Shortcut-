/**
 * When each page's content was last checked, for data that ships to the
 * browser (anything Search or Ask UX imports). URL and date only, to keep
 * those bundles small: what was compared, and how, is in verification-log.ts,
 * the full record the About page lists.
 *
 * To record a check: add the full row to verification-log.ts. If client data
 * cites the page, also add its URL and date here. A test fails if this map
 * and the log disagree, or if client data shows "Not yet checked" for a page
 * the log says was checked. Page-only data uses `loggedCheckedOn` instead.
 */

export type { ContentCheck } from "./verification-log";

export const checkedDates: Record<string, string> = {
  "https://www.w3.org/TR/WCAG22/": "2026-12-11",
  "https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum": "2026-12-11",
  "https://developer.apple.com/design/human-interface-guidelines/accessibility": "2026-12-11",
  "https://developer.apple.com/design/human-interface-guidelines/buttons": "2026-12-11",
  "https://developer.android.com/guide/topics/ui/accessibility/apps": "2026-12-11",
  "https://developer.android.com/develop/ui/compose/layouts/adaptive/list-detail": "2026-12-11",
  "https://help.figma.com/hc/en-us/articles/23870272542231-Get-started-with-Figma-AI": "2026-12-11",
  "https://engineering.grab.com/reshaping-chat-support": "2026-12-11",
  "https://www.microsoft.com/en-us/research/project/guidelines-for-human-ai-interaction/": "2026-12-07",
  "https://experience.tech.gov.sg/initiatives/idw-2026": "2026-12-20",
  "https://a11y.tech.gov.sg/learn/empathy-lab": "2026-12-20",
  "https://www.w3.org/TR/web-sustainability-guidelines/": "2026-12-23",
  "https://www.w3.org/blog/2026/the-multiplier-effect-how-authoring-tools-can-transform-web-accessibility/": "2026-12-23",
  "https://www.tech.gov.sg/media/digital-services-awards-2026-spotlights-citizen-centric-government-digital-services/": "2026-12-23",
  "https://www.nngroup.com/articles/ux-agentic-software-factories/": "2026-12-23",
};

const strip = (url: string) => url.split("#")[0].replace(/\/$/, "");
const latest = new Map(Object.entries(checkedDates).map(([url, date]) => [strip(url), date]));

/** The date a page's content was last checked, or null when it never was (or is not listed here). */
export function contentCheckedOn(url: string): string | null {
  return latest.get(strip(url)) ?? null;
}
