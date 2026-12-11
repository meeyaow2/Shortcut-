import type { Level } from "@/lib/personal";
import type { Citation } from "@/types";

/**
 * Enterprise UX: guidance for data-heavy, permissioned, multi-user products.
 * Shortcut editorial, with fictional examples. Links added in V2 are not yet
 * verified against the live pages (dateVerified: null) until checked.
 */

export interface EnterpriseTopic {
  id: string;
  title: string;
  summary: string;
  level: Level;
  /** Why this is different in enterprise products. */
  context: string;
  principles: { title: string; body: string }[];
  /** Key in components/enterprise/EnterpriseDemos, or a pattern demo key. */
  demo: string;
  demoCaption: string;
  tradeoffs: { choice: string; gain: string; cost: string }[];
  accessibility: string[];
  mistakes: string[];
  checklist: string[];
  related: { href: string; label: string }[];
  references?: Citation[];
}

const unverified = (sourceId: Citation["sourceId"], label: string, url: string): Citation => ({ sourceId, label, url, dateVerified: null });

export const enterpriseTopics: EnterpriseTopic[] = [
  {
    id: "complex-tables",
    title: "Complex tables and large datasets",
    summary: "Freezing, density, column control, sorting and row actions for tables people work in all day.",
    level: "intermediate",
    context: "In consumer products a table is something people glance at. In enterprise tools it is often the main workspace: people scan, compare, sort, edit and act on hundreds of rows for hours. Small inefficiencies multiply across every working day.",
    principles: [
      { title: "Start from the task", body: "Ask what people do with the data: find one record, compare values, spot exceptions, or act in bulk. The task decides column order, default sort and which columns matter." },
      { title: "Keep the identifying column visible", body: "Freeze the column that says which row is which, so it stays in view when scrolling sideways. Freeze the header row when scrolling down." },
      { title: "Let people control columns", body: "Show the most-used columns by default, and let people add, hide and reorder the rest. Remember their choice." },
      { title: "Make sorting and state obvious", body: "Show which column is sorted and in which direction, how many rows there are, and which filters are on." },
      { title: "Handle scale on purpose", body: "For thousands of rows, use pagination or server-side loading with a clear total, not an endless scroll that loses people's place. Say when counts are approximate." },
      { title: "Align for comparison", body: "Right-align numbers and use tabular figures so digits line up. Left-align text. Keep units in the header, not in every cell." },
    ],
    demo: "density",
    demoCaption: "The same table at three densities. Dense rows fit more on screen for expert users; comfortable rows are easier to scan and to tap.",
    tradeoffs: [
      { choice: "Higher density", gain: "More rows visible; less scrolling for experts", cost: "Harder to scan and to tap; can overwhelm new users" },
      { choice: "Inline editing in cells", gain: "Fast for quick corrections", cost: "Easy to change something by accident; harder to validate several fields together" },
      { choice: "Row click opens detail", gain: "Large target, quick to browse records", cost: "Conflicts with selecting text and with row checkboxes" },
    ],
    accessibility: [
      "Use a real table with header cells, so screen readers announce the column for each value.",
      "Sort controls are buttons in the header with the sort direction announced (aria-sort on the header cell).",
      "If the table scrolls sideways, make the scroll area focusable and labelled, so keyboard users can scroll it.",
      "Do not rely on hover to reveal row actions; keyboard and touch users need them too.",
    ],
    mistakes: [
      "Showing every column by default because someone might need it.",
      "Truncating values with no way to see the full text.",
      "Losing sort, filters and scroll position when people return from a record.",
      "Using infinite scroll for data people need to reference or export.",
    ],
    checklist: [
      "Default columns, order and sort chosen from real tasks",
      "Identifying column and header stay visible when scrolling",
      "Sort direction and active filters are visible",
      "Total count shown, and approximate counts labelled as such",
      "Numbers right-aligned with tabular figures",
      "Loading, empty, no-results and error states designed",
      "Column choices and sort remembered between visits",
    ],
    related: [{ href: "/patterns/table-cards-list", label: "Tables vs cards vs lists" }, { href: "/patterns/pagination-infinite-loadmore", label: "Pagination vs infinite scroll" }, { href: "/cheat-sheets/tables", label: "Tables cheat sheet" }],
    references: [unverified("wai", "WAI Tables tutorial", "https://www.w3.org/WAI/tutorials/tables/"), unverified("carbon", "Carbon: Data table usage", "https://carbondesignsystem.com/components/data-table/usage/")],
  },
  {
    id: "advanced-filtering",
    title: "Advanced filtering, search and retrieval",
    summary: "Help people find the few records they need in thousands, and get back to them later.",
    level: "intermediate",
    context: "Enterprise users often know exactly what they are looking for (an invoice number, a customer, a date range) but the data set is large and the attributes are many. Retrieval is also repeated: the same views are needed every week.",
    principles: [
      { title: "Search for the known item, filter for the set", body: "Offer search by identifier and name for people who know what they want, and filters for narrowing a set by attributes." },
      { title: "Show what is applied", body: "Show active filters as removable chips above the results, with a count and a single way to clear them all." },
      { title: "Put common filters first", body: "Two or three filters inline cover most needs. Move the rest into a panel, rather than showing twenty dropdowns." },
      { title: "Save views", body: "Let people save a combination of filters, columns and sort as a named view, and share it with their team." },
      { title: "Explain empty results", body: "When filters exclude everything, say which filters are on and offer to remove the most restrictive." },
    ],
    demo: "filters",
    demoCaption: "Search, inline filters and a filter panel over the same records.",
    tradeoffs: [
      { choice: "Apply filters instantly", gain: "Immediate feedback", cost: "Slow on large data; results jump while people are still choosing" },
      { choice: "Apply with a button", gain: "One query, predictable", cost: "An extra step; people forget to press it" },
      { choice: "Filters in the URL", gain: "Views can be bookmarked and shared", cost: "Long, messy URLs" },
    ],
    accessibility: [
      "Announce the result count when filters change, without moving focus.",
      "Filter chips need accessible names that include what removing them does, such as “Remove filter: Status is Overdue”.",
      "A filter panel opened as a dialog needs focus management; one beside the results must not trap focus.",
    ],
    mistakes: [
      "Hiding which filters are active.",
      "Resetting filters when people go into a record and come back.",
      "Search that only matches exact text, with no tolerance for formatting differences in IDs.",
    ],
    checklist: [
      "Search by identifier and name works with partial and differently formatted input",
      "Active filters visible and individually removable",
      "Clear all is available",
      "Result count announced",
      "Filters survive navigating into and out of records",
      "Saved or shareable views, if people repeat the same filters",
    ],
    related: [{ href: "/patterns/filters-search", label: "Filters vs search" }, { href: "/patterns/dropdown-filters-panel", label: "Dropdown filters vs filter panel" }, { href: "/patterns/empty-zero-results", label: "Empty states vs no results" }],
  },
  {
    id: "dashboards",
    title: "Dashboards and data-heavy interfaces",
    summary: "Dashboards that answer a question, rather than displaying everything that can be measured.",
    level: "intermediate",
    context: "Enterprise dashboards are often requested as “show everything”. The result is a wall of charts nobody acts on. A useful dashboard is built around the few decisions its users make regularly.",
    principles: [
      { title: "One audience, one set of questions", body: "Write the questions the dashboard answers (“Which orders are stuck?”) before choosing any chart." },
      { title: "Lead with exceptions", body: "Put what needs attention first: overdue, failing, above threshold. Normal values can be quieter." },
      { title: "Give numbers context", body: "A number alone means little. Show the comparison: target, previous period, or normal range." },
      { title: "Link to the work", body: "Every alert or exception should link to the records behind it, so people can act." },
      { title: "Choose the chart for the comparison", body: "Bars for comparing categories, lines for change over time, tables for exact values. Offer the data as a table for anything important." },
    ],
    demo: "chart",
    demoCaption: "A chart shows the trend; the table gives exact values. Offer both for anything that matters.",
    tradeoffs: [
      { choice: "Real-time updates", gain: "Always current", cost: "Numbers change while people read them; costly to run" },
      { choice: "Customisable dashboards", gain: "Each person sees what they need", cost: "Harder to support; shared conversations reference different screens" },
    ],
    accessibility: [
      "Every chart needs a text alternative that states the key finding, and the data available as a table.",
      "Do not rely on colour alone to distinguish series or status.",
      "Avoid automatically refreshing content that moves focus or interrupts screen readers.",
    ],
    mistakes: [
      "Charts chosen for variety rather than for the comparison.",
      "Numbers without comparison or units.",
      "Alerts that do not link to the records behind them.",
    ],
    checklist: [
      "The questions the dashboard answers are written down",
      "Exceptions are shown first",
      "Every number has a comparison and units",
      "Each chart has a text summary and a data table",
      "Each alert links to the records behind it",
      "Last updated time is shown",
    ],
    related: [{ href: "/patterns/charts-tables", label: "Charts vs tables" }, { href: "/cheat-sheets/dashboards", label: "Dashboards cheat sheet" }],
  },
  {
    id: "information-density",
    title: "Information density",
    summary: "Fit more on screen for expert users without making it unreadable.",
    level: "intermediate",
    context: "Consumer design trends favour generous whitespace. People who use an enterprise tool for hours often need more information visible at once, and find large padding slows them down.",
    principles: [
      { title: "Density is for the expert task", body: "Increase density where people compare and scan; keep forms and first-time flows comfortable." },
      { title: "Reduce chrome, not legibility", body: "Remove decoration, borders and repeated labels before shrinking text or targets." },
      { title: "Offer a choice where needs differ", body: "A density setting (compact, default, comfortable) serves both power users and occasional users." },
      { title: "Group with space, not boxes", body: "Use spacing to group related values instead of a card around everything, which costs space twice." },
    ],
    demo: "density",
    demoCaption: "Switch density to compare how many rows fit, and how easy each is to read.",
    tradeoffs: [
      { choice: "Compact by default", gain: "Efficient for daily users", cost: "Intimidating for occasional users; smaller touch targets" },
      { choice: "Comfortable by default", gain: "Approachable, easier to tap", cost: "More scrolling for experts" },
    ],
    accessibility: [
      "Keep text at a readable size; density should come from spacing, not tiny fonts.",
      "Interactive targets must still meet WCAG 2.2 target size (24 by 24 CSS px, or one of its exceptions, such as spacing).",
      "Content must still reflow and zoom to 200% without loss.",
    ],
    mistakes: ["Shrinking text to fit more columns.", "Cards inside cards inside cards.", "Applying compact density to forms people fill in once."],
    checklist: ["Density chosen per screen, not globally", "Text stays readable at compact density", "Targets meet 24 px minimum or spacing", "A density preference is remembered, if offered"],
    related: [{ href: "/tools/touch-targets", label: "Touch Target Checker" }, { href: "/tools/spacing-scale", label: "Spacing Scale Generator" }],
  },
  {
    id: "roles-permissions",
    title: "Roles, permissions and security-related UX",
    summary: "Show people what they can do, explain what they cannot, and make security understandable.",
    level: "advanced",
    context: "Enterprise products serve many roles with different rights. Badly handled permissions leave people stuck in front of disabled buttons with no explanation, or expose actions they cannot complete.",
    principles: [
      { title: "Hide what is irrelevant, explain what is restricted", body: "If a role will never use a feature, hide it. If someone might reasonably expect to do something, show it and explain why they cannot and who can." },
      { title: "Say who can help", body: "“Only finance admins can approve refunds. Ask Priya or another admin” is better than a disabled button." },
      { title: "Make role changes visible", body: "Show people their role and what it allows. Show admins the effect of a permission before they grant it." },
      { title: "Security without blame", body: "Time-outs, re-authentication and lockouts should say what happened, why, and how to continue, without implying wrongdoing." },
      { title: "Protect without obstructing", body: "Ask for re-authentication before high-risk actions, not on every page." },
    ],
    demo: "permissions",
    demoCaption: "Three ways to handle an action someone cannot take. Switch role to compare.",
    tradeoffs: [
      { choice: "Hide unavailable actions", gain: "Cleaner interface", cost: "People do not learn the action exists, or who can do it" },
      { choice: "Disable with explanation", gain: "Discoverable and honest", cost: "Visual noise if overused" },
      { choice: "Allow, then request approval", gain: "No dead end", cost: "More process; needs an approval flow" },
    ],
    accessibility: [
      "Disabled buttons are often skipped by keyboard focus and read poorly. Consider an enabled button that explains the restriction when activated.",
      "If you use aria-disabled, the explanation must be reachable and announced.",
      "Session time-outs must warn people and let them extend the session where possible.",
    ],
    mistakes: [
      "Disabled buttons with no explanation.",
      "Error messages that reveal sensitive information, such as whether an account exists.",
      "Logging people out without saving their work.",
    ],
    checklist: [
      "Each role's view reviewed separately",
      "Restricted actions say why and who can help",
      "Admins can preview the effect of a permission",
      "Time-outs warn first and keep unsaved work",
      "High-risk actions ask for confirmation or re-authentication",
    ],
    related: [{ href: "/patterns/destructive-confirmation", label: "Destructive actions" }, { href: "/patterns/action-hierarchy", label: "Action hierarchy" }],
    references: [unverified("wcag", "WCAG 2.2: Understanding Timing Adjustable (2.2.1)", "https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html")],
  },
  {
    id: "approval-workflows",
    title: "Approval workflows and multi-step business processes",
    summary: "Make it clear where something is, who has it, and what happens next.",
    level: "intermediate",
    context: "Requests in enterprise tools move between people: submitted, reviewed, approved, rejected, returned. The most common question is “where is my request?”",
    principles: [
      { title: "Show the whole path", body: "Show every step, which is current, who is responsible, and what is still to come." },
      { title: "Make the next action obvious", body: "For the person whose turn it is, put the decision and its options at the top, with the information needed to decide." },
      { title: "Require reasons for rejection", body: "A rejection without a reason sends the requester back to guess. Ask for a reason and show it to them." },
      { title: "Handle the unhappy paths", body: "Design returned-for-changes, withdrawn, expired, and the approver being on leave." },
      { title: "Notify at handovers", body: "Tell people when something arrives for them and when their request moves, not at every minor change." },
    ],
    demo: "approval",
    demoCaption: "A request moving through approval. Approve, return or reject it and watch the history update.",
    tradeoffs: [
      { choice: "Strict sequential approval", gain: "Clear accountability", cost: "Slow; blocked when one person is away" },
      { choice: "Parallel approval", gain: "Faster", cost: "Conflicting decisions need resolving" },
    ],
    accessibility: [
      "Communicate step status in text, not only by colour or icons.",
      "A step indicator should be a list with the current step marked (for example aria-current=\"step\").",
    ],
    mistakes: ["Status names that mean something only to the system (“State 4”).", "No way to see who has the request now.", "Rejection without a reason."],
    checklist: ["Every status has a plain-language name", "Current owner visible", "Rejection and return need a reason", "History shows who did what and when", "Out-of-office and delegation handled"],
    related: [{ href: "/patterns/single-multistep", label: "Single-page vs multi-step forms" }],
  },
  {
    id: "audit-trails",
    title: "Audit trails, activity logs and version history",
    summary: "Show who changed what and when, and let people see or restore earlier versions.",
    level: "intermediate",
    context: "In regulated and multi-user settings, people need to know who changed a record and why. Audit trails serve compliance; activity logs serve day-to-day awareness; version history lets people recover from mistakes.",
    principles: [
      { title: "Who, what, when, and from where", body: "Each entry names the person, the action, the exact time and, where relevant, the old and new values." },
      { title: "Readable by people, not just auditors", body: "Write entries as sentences: “Wei Ling changed the amount from S$860 to S$960”." },
      { title: "Filter and search the history", body: "Long histories need filtering by person, action and date." },
      { title: "Restore with care", body: "Restoring a version should create a new version, not erase history, and say so." },
    ],
    demo: "audit",
    demoCaption: "An activity log with filtering, and a version you can restore.",
    tradeoffs: [
      { choice: "Log every field change", gain: "Complete record", cost: "Noisy; important changes are hard to find" },
      { choice: "Summarised entries", gain: "Readable", cost: "May not satisfy audit requirements; keep the full record available" },
    ],
    accessibility: ["Use a list or table with clear structure, so entries can be navigated.", "Use full dates and times in text; relative times (“2 hours ago”) should have the exact time available."],
    mistakes: ["System codes instead of names.", "Times without time zones in multi-region teams.", "Restore that silently overwrites."],
    checklist: ["Entries name person, action, time and values", "Exact time available, with time zone", "Filter by person, action and date", "Restore creates a new version and is logged"],
    related: [{ href: "/patterns/confirm-undo", label: "Confirmation vs undo" }],
  },
  {
    id: "document-viewers",
    title: "Document viewers and document comparison",
    summary: "Reading, annotating and comparing contracts, reports and records inside the product.",
    level: "advanced",
    context: "Many enterprise tasks involve reading a document while acting on it: checking a claim against a policy, reviewing contract changes, approving an invoice against its scan.",
    principles: [
      { title: "Side by side with the task", body: "Show the document next to the form or decision it supports, so people do not switch windows." },
      { title: "Show differences, not just versions", body: "When comparing, highlight what changed, with additions and removals distinguished by more than colour." },
      { title: "Navigate by structure", body: "Offer page thumbnails, headings or a list of changes to jump between." },
      { title: "Keep the original available", body: "Extracted text and summaries are helpful, but people must be able to check the source." },
    ],
    demo: "compare",
    demoCaption: "Two versions of a clause. Additions and removals are marked with text labels and strike-through, not colour alone.",
    tradeoffs: [
      { choice: "Inline diff", gain: "One reading flow", cost: "Hard to read when changes are dense" },
      { choice: "Side-by-side diff", gain: "Easy to see both versions", cost: "Needs width; poor on small screens" },
    ],
    accessibility: ["Mark insertions and deletions semantically (ins and del elements) and in text, not only colour.", "Scanned documents need a text layer or alternative; images of text are not accessible.", "Zoom and pan must work with the keyboard."],
    mistakes: ["Differences shown only in red and green.", "A viewer that cannot be used next to the task.", "Summaries with no link back to the source text."],
    checklist: ["Document viewable beside the task", "Changes marked by more than colour", "Jump between changes", "Original always reachable"],
    related: [{ href: "/patterns/master-detail", label: "Master-detail" }],
  },
  {
    id: "bulk-actions",
    title: "Bulk actions",
    summary: "Acting on many records at once, safely and with clear results.",
    level: "intermediate",
    context: "Enterprise users routinely act on dozens or thousands of records. Bulk actions save hours, and also make large mistakes possible.",
    principles: [
      { title: "Make selection visible", body: "Show how many are selected, including across pages, and offer “select all 1,240 matching”." },
      { title: "Say what will happen to each", body: "Before a large or irreversible bulk action, state the count and the effect, and mention exceptions." },
      { title: "Report partial results", body: "When some succeed and some fail, say how many of each, which failed, and why, and let people retry only those." },
      { title: "Keep it undoable where possible", body: "Undo is safer than confirmation for frequent, reversible bulk actions." },
    ],
    demo: "bulk",
    demoCaption: "Select rows to reveal bulk actions and a selection count.",
    tradeoffs: [
      { choice: "Select all across pages", gain: "Acts on the whole result set", cost: "Easy to act on records you never saw" },
      { choice: "Select visible only", gain: "Predictable", cost: "Tedious for large sets" },
    ],
    accessibility: ["Each row checkbox needs a name that identifies the row.", "Announce the selection count when it changes.", "The select-all checkbox shows a mixed state when some rows are selected."],
    mistakes: ["Selection lost when changing page.", "“Done” after a bulk action that partly failed.", "No count before a destructive bulk action."],
    checklist: ["Selection count visible and announced", "Select-all scope is clear", "Count and effect stated before destructive actions", "Partial failures reported with retry"],
    related: [{ href: "/patterns/bulk-individual", label: "Bulk vs individual actions" }, { href: "/patterns/destructive-confirmation", label: "Destructive actions" }],
  },
  {
    id: "long-running-processes",
    title: "Long-running processes and notifications",
    summary: "Imports, exports, reports and jobs that take minutes or hours.",
    level: "intermediate",
    context: "Enterprise jobs (importing 50,000 rows, generating a year-end report) can take minutes or hours. People should not have to watch a spinner, and should find out when the job is done or has failed.",
    principles: [
      { title: "Let people leave", body: "Run long jobs in the background, say so, and let people keep working." },
      { title: "Show real progress", body: "Show steps or counts (“3,200 of 50,000 rows”) where you can measure them. Do not fake a progress bar." },
      { title: "Notify at the end", body: "Notify when the job finishes or fails, in the product and, for long jobs, by email." },
      { title: "Handle failure in detail", body: "Say which rows failed and why, let people download the failures, fix and re-upload only those." },
      { title: "Notifications that matter", body: "Group and prioritise notifications; too many and people ignore all of them." },
    ],
    demo: "jobs",
    demoCaption: "Start a job and keep working: progress appears in a panel, and the result is announced when it finishes.",
    tradeoffs: [
      { choice: "Blocking progress dialog", gain: "Simple; people know to wait", cost: "Wastes time; fails if the page closes" },
      { choice: "Background job with notification", gain: "People keep working", cost: "More to build; people may miss the result" },
    ],
    accessibility: ["Announce completion and failure through a status message, without moving focus.", "Progress bars need a text equivalent.", "Do not use auto-dismissing notifications for failures."],
    mistakes: ["A spinner for a ten-minute job.", "“Import failed” with no detail.", "Notifying on every minor event."],
    checklist: ["Jobs over a few seconds run in the background", "Progress is real and measurable where possible", "Completion and failure are notified", "Failures list the items affected and allow retry", "Notification volume is controlled"],
    related: [{ href: "/patterns/skeleton-spinner-progress", label: "Skeleton vs spinner vs progress" }, { href: "/patterns/toast-banner-inline", label: "Toast vs banner vs inline" }],
  },
  {
    id: "configuration-admin",
    title: "Configuration interfaces and admin panels",
    summary: "Settings that change how a product works for a whole organisation.",
    level: "advanced",
    context: "Admin settings affect many people at once, are changed rarely, and are often changed by someone who is not an expert. A wrong setting can stop a team working.",
    principles: [
      { title: "Explain the effect", body: "Next to each setting, say what it changes and who it affects, in plain words." },
      { title: "Safe defaults", body: "Defaults should be the safe and common choice; risky options need explanation." },
      { title: "Review before saving", body: "For settings with wide effect, show a summary of changes before they apply." },
      { title: "Group by task", body: "Organise settings by what admins are trying to do (“Set up single sign-on”), not by system module." },
      { title: "Make changes traceable", body: "Log who changed which setting and when, and make it easy to revert." },
    ],
    demo: "config",
    demoCaption: "Change settings and see unsaved changes summarised before you save.",
    tradeoffs: [
      { choice: "Save each setting immediately", gain: "Fast for single changes", cost: "Risky for related settings that must change together" },
      { choice: "Save as a group", gain: "Review before applying", cost: "People may leave without saving" },
    ],
    accessibility: ["Group related settings with fieldsets and legends.", "Warn about unsaved changes before leaving the page.", "Help text should be associated with its control."],
    mistakes: ["Settings named after system internals.", "No indication of who a setting affects.", "No record of who changed what."],
    checklist: ["Each setting explains its effect", "Defaults are safe", "Wide-effect changes are reviewed before saving", "Unsaved changes are protected", "Changes are logged and revertible"],
    related: [{ href: "/patterns/autosave-explicit", label: "Autosave vs explicit save" }, { href: "/patterns/checkbox-toggle", label: "Checkbox vs switch" }],
  },
  {
    id: "error-recovery",
    title: "Error recovery in complex systems",
    summary: "Partial failures, conflicts and integrations that break.",
    level: "advanced",
    context: "Enterprise products connect to other systems, run batch jobs and have many people editing the same records. Errors are often partial, delayed or caused somewhere else.",
    principles: [
      { title: "Say what failed and what did not", body: "“12 of 240 invoices could not be sent” is actionable. “Something went wrong” is not." },
      { title: "Never lose work", body: "Keep what people entered when a save fails, and let them retry." },
      { title: "Resolve edit conflicts", body: "When two people edit the same record, show both versions and let people choose, rather than silently overwriting." },
      { title: "Name the system at fault, carefully", body: "If an integration is down, say so and what still works, without exposing internal details." },
      { title: "Give a reference", body: "For errors that need support, give a reference code people can quote." },
    ],
    demo: "validation",
    demoCaption: "Errors that say what to fix, with a summary that links to each problem.",
    tradeoffs: [
      { choice: "Fail the whole batch", gain: "Simple, consistent state", cost: "One bad row blocks thousands of good ones" },
      { choice: "Partial success", gain: "Most work gets done", cost: "People must handle the failures; needs clear reporting" },
    ],
    accessibility: ["Error messages are text, associated with the field or item, and announced.", "Error summaries link to each problem.", "Do not rely on colour to show which rows failed."],
    mistakes: ["Generic error messages.", "Losing form input on failure.", "Silent overwrites on concurrent edits."],
    checklist: ["Errors name what failed and what to do", "Input preserved on failure", "Partial results reported", "Conflicts handled explicitly", "Support reference provided where needed"],
    related: [{ href: "/patterns/inline-submit-validation", label: "Inline vs on-submit validation" }, { href: "/cheat-sheets/error-states", label: "Error states cheat sheet" }, { href: "/tools/ux-writing", label: "UX Writing Helper" }],
  },
];

export function getEnterpriseTopic(id: string): EnterpriseTopic | undefined {
  return enterpriseTopics.find((t) => t.id === id);
}
