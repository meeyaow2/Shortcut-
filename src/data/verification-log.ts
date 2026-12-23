/**
 * The full record of what Shortcut has actually checked, and when: the page,
 * the date, what was compared and how. The About page lists every row.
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
 *
 * This module is for server-rendered pages and tests only. Data that ships to
 * the browser (anything Search or Ask UX imports) takes its dates from
 * `checkedDates` in verification.ts instead, which holds the URL and date
 * alone. A test keeps the two in step.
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
  // GovTech CDXO and the official sites it links to, read for /singapore/cdxo.
  { url: "https://experience.tech.gov.sg/", date: "2026-12-20", scope: "CDXO's self-description, its three working principles, the four people it features, its checklist preview and the four controls of the homepage accessibility demonstration.", method: AI_ASSISTED },
  { url: "https://experience.tech.gov.sg/products", date: "2026-12-20", scope: "The four products and each one's description and listed uses.", method: AI_ASSISTED },
  { url: "https://experience.tech.gov.sg/initiatives/idw-2026", date: "2026-12-20", scope: "Inclusive Design Week 2026: dates, former name, format, who each day was open to and the session topics.", method: AI_ASSISTED },
  { url: "https://experience.tech.gov.sg/initiatives/idc-2026", date: "2026-12-20", scope: "Inclusive Design Challenge 2026: dates, the four sessions, the problem statement areas and the five teams shown.", method: AI_ASSISTED },
  { url: "https://a11y.tech.gov.sg/about", date: "2026-12-20", scope: "A11y Playground's purpose, its three goals and the 2030 target for high-traffic government websites.", method: AI_ASSISTED },
  { url: "https://a11y.tech.gov.sg/checklist", date: "2026-12-20", scope: "That the checklist is based on the DSS, its groups and counts, its sort options and the Essential group's 96% claim.", method: AI_ASSISTED },
  { url: "https://a11y.tech.gov.sg/resources", date: "2026-12-20", scope: "The curated tools named on /singapore/cdxo, their descriptions and GovTech's disclaimer.", method: AI_ASSISTED },
  { url: "https://a11y.tech.gov.sg/learn/empathy-lab", date: "2026-12-20", scope: "The Empathy lab's three kinds of activity and the GovTech-made games named.", method: AI_ASSISTED },
  { url: "https://www.designsystem.tech.gov.sg/get-started/", date: "2026-12-20", scope: "SGDS v3's accessibility-first and design-to-code statements.", method: AI_ASSISTED },
  { url: "https://www.easytranslate.gov.sg/", date: "2026-12-20", scope: "What EasyTranslate does, its three languages and the site and translation counts shown.", method: AI_ASSISTED },
  // Design update of 23 Dec 2026: Updates feed and /futures.
  { url: "https://www.w3.org/TR/web-sustainability-guidelines/", date: "2026-12-23", scope: "WSG published as a W3C Group Note on 14 Dec 2026 by the Sustainable Web Interest Group; its four sections; that it gives recommendations, not a standard, and has no implementation reports yet.", method: AI_ASSISTED },
  { url: "https://www.w3.org/blog/2026/the-multiplier-effect-how-authoring-tools-can-transform-web-accessibility/", date: "2026-12-23", scope: "Date (10 Nov 2026), author, the authoring-tool examples (draft alt text, accessible options and templates), the cited 74% AI-content figure and the pointer to ATAG.", method: AI_ASSISTED },
  { url: "https://www.tech.gov.sg/media/digital-services-awards-2026-spotlights-citizen-centric-government-digital-services/", date: "2026-12-23", scope: "Digital Services Awards 2026 (20 Nov 2026): the new Best User Engagement award and its winner, and the survey of 450 people (92%, 87.6%, 50.9%, close to 70%).", method: AI_ASSISTED },
  { url: "https://www.nngroup.com/articles/ux-agentic-software-factories/", date: "2026-12-23", scope: "Date (30 Oct 2026), the AI-native lifecycle it describes, where it says UX is left out, and its six recommended actions for UX teams.", method: AI_ASSISTED },
  { url: "https://www.nngroup.com/articles/agent-harness/", date: "2026-12-23", scope: "Date (6 Nov 2026) and its definition of an agent harness: the loop, permissions, context and when users are asked to confirm.", method: AI_ASSISTED },
  { url: "https://www.nngroup.com/articles/ux-vs-experience-design/", date: "2026-12-23", scope: "Date (30 Oct 2026) and its argument that agents acting for people widen UX into experience design.", method: AI_ASSISTED },
  { url: "https://www.tech.gov.sg/media/govtech-launches-antiscam-pango-beta-to-help-users-spot-suspicious-scam-messages-/", date: "2026-12-23", scope: "AntiScam Pango beta (4 Nov 2026): Android only, on-device analysis, explains why a conversation looks risky, cannot block or delete, built with Google DeepMind.", method: AI_ASSISTED },
  { url: "https://www.tech.gov.sg/media/opening-address-by-sms-tan-kiat-how-at-govtech-stack-conference-2026-day-2/", date: "2026-12-23", scope: "Speech of 5 Nov 2026: the ARC Framework, human approval for higher-risk actions, GovHarness as planned shared infrastructure, and \"automate the task, not the learning\".", method: AI_ASSISTED },
  { url: "https://www.imda.gov.sg/-/media/imda/files/about/emerging-tech-and-research/artificial-intelligence/mgf-for-agentic-ai.pdf", date: "2026-12-23", scope: "Version 1.5 (20 May 2026, updated 5 June 2026): the four dimensions and the four kinds of checkpoint that need human approval.", method: AI_ASSISTED },
  { url: "https://www.imda.gov.sg/resources/press-releases-factsheets-and-speeches/new-model-ai-governance-framework-for-agentic-ai", date: "2026-12-23", scope: "The framework's launch date, 22 Jan 2026. Only the date and title could be read from this page.", method: AI_ASSISTED },
  { url: "https://www.imda.gov.sg/resources/press-releases-factsheets-and-speeches/robot-precinct", date: "2026-12-23", scope: "Title and date (11 Dec 2026) of the Robot Precinct factsheet for Punggol, and its figure on robot rules for public safety and comfort. The body text could not be read.", method: AI_ASSISTED },
  { url: "https://www.figma.com/blog/2026-ai-report/", date: "2026-12-23", scope: "Date (24 Jun 2026), sample (8,403 responses, 639 interviews, ten markets) and the figures quoted: 41%, 41% and 60%, 76%, and design at least as important for 90%.", method: AI_ASSISTED },
  { url: "https://www.microsoft.com/en-us/worklab/work-trend-index/agents-human-agency-and-the-opportunity-for-every-organization", date: "2026-12-23", scope: "Date (5 May 2026), method (20,000 AI users in ten countries plus Microsoft 365 signals) and the skills figures: quality control of AI output 50%, critical thinking 46%.", method: AI_ASSISTED },
  { url: "https://hai.stanford.edu/ai-index/2026-ai-index-report", date: "2026-12-23", scope: "Takeaways quoted: OSWorld agent success near 66% against a 72% human baseline, 362 documented incidents in 2025, Singapore's 61% adoption and 91% trust in government regulation of AI.", method: AI_ASSISTED },
  { url: "https://developers.openai.com/changelog", date: "2026-12-23", scope: "Entries of 11, 14 and 18 Dec 2026: persistent reasoning (beta), an evaluator for agent outcomes (Agents API public beta), and live video during voice sessions.", method: AI_ASSISTED },
  { url: "https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/", date: "2026-12-23", scope: "That the Design Tokens Community Group announced the first stable version of its specification (2025.10) on 28 Oct 2025.", method: AI_ASSISTED },
  { url: "https://www.w3.org/WAI/adapt/", date: "2026-12-23", scope: "That the WAI-Adapt documents for adaptable, personalised content are Working Drafts.", method: AI_ASSISTED },
];

const strip = (url: string) => url.split("#")[0].replace(/\/$/, "");

/** The latest content-check date for a page in the full log, or null. For page-only data. */
export function loggedCheckedOn(url: string): string | null {
  const key = strip(url);
  const dates = contentChecks.filter((c) => strip(c.url) === key).map((c) => c.date);
  return dates.sort().at(-1) ?? null;
}
