import { practiceTemplates, type PracticeTemplate } from "./practice";

/**
 * The template collection: the research templates from Design Practice plus
 * project, design, review and handoff templates added in V2. Shortcut
 * editorial. Plain text, so they paste cleanly into any document or board.
 */

export type TemplateGroup = "Project setup" | "Research" | "Design and decisions" | "Review and handoff";

export const templateGroups: TemplateGroup[] = ["Project setup", "Research", "Design and decisions", "Review and handoff"];

export interface ShortcutTemplate extends PracticeTemplate {
  group: TemplateGroup;
  /** Where in Shortcut this template is used. */
  related?: { href: string; label: string };
}

const v2: ShortcutTemplate[] = [
  {
    id: "design-brief",
    group: "Project setup",
    title: "Design brief",
    purpose: "Agree the problem, the people and what success looks like before anyone opens a design tool.",
    howToUse: "Write it with the person who asked for the work. If a section is blank, that is the first question to answer.",
    example: "Problem: customers abandon the renewal form at the payment step, and renewals by phone cost the support team time.",
    related: { href: "/tasks/start-a-project", label: "Start a project" },
    blank: `DESIGN BRIEF

Project:
Requested by:                     Date:

THE PROBLEM
What is happening now, and why does it matter? (No solution in this section.)

Evidence that it is a problem:

WHO IS AFFECTED
Primary users:
Other people affected:

GOAL
What should be true when this works?

How we will know (measures or signals):

SCOPE
In scope:
Out of scope:

CONSTRAINTS
Technical:
Time:
Policy, legal or brand:

STAKEHOLDERS
Decision-maker:
Need to be consulted:
Need to be kept informed:

RISKS AND ASSUMPTIONS
Biggest assumption:
What happens if it is wrong:

TIMELINE AND CHECKPOINTS
`,
  },
  {
    id: "discovery-questionnaire",
    group: "Project setup",
    title: "Project discovery questionnaire",
    purpose: "Questions to ask at the start of a project, so you do not find the real constraints during handoff.",
    howToUse: "Send it ahead of a kick-off meeting, or work through it together. Strike out what does not apply.",
    example: "Who will use this, and what are they doing just before they need it?",
    related: { href: "/in-practice/vague-requirements", label: "Receiving vague requirements" },
    blank: `PROJECT DISCOVERY QUESTIONNAIRE

BACKGROUND
1. What prompted this project now?
2. What has been tried before, and what happened?
3. Is there existing research, data or feedback I should see?

PEOPLE
4. Who will use this? Who else is affected by it?
5. What are they doing just before and just after they use it?
6. How often will they use it, and on which devices?

SUCCESS
7. What does success look like in six months?
8. What would make this project a failure?
9. How is the current situation measured, if at all?

CONSTRAINTS
10. What is fixed: deadline, platform, budget, design system, regulations?
11. Which systems does this connect to?
12. Are there accessibility, security or legal requirements?

PEOPLE ON THE PROJECT
13. Who makes the final decision?
14. Who needs to review the design, and when?
15. Who will build it, and when can I talk to them?

OPEN QUESTIONS
`,
  },
  {
    id: "assumptions-log",
    group: "Project setup",
    title: "Assumptions log",
    purpose: "Write down what you are taking for granted, so the riskiest beliefs get checked instead of built on.",
    howToUse: "Add assumptions as they come up in conversation. Rate each one, then test the high-risk, low-confidence ones first.",
    example: "We assume most users renew on a phone. Risk: high. Confidence: low. Check: look at last quarter's device data.",
    blank: `ASSUMPTIONS LOG

Project:

| # | We assume that… | Risk if wrong (H/M/L) | Confidence (H/M/L) | How we will check | Owner | Status |
|---|-----------------|------------------------|--------------------|-------------------|-------|--------|
| 1 |                 |                        |                    |                   |       |        |
| 2 |                 |                        |                    |                   |       |        |
| 3 |                 |                        |                    |                   |       |        |

Check first: high risk and low confidence.
Status values: untested, testing, confirmed, disproved.
`,
  },
  {
    id: "prioritisation-matrix",
    group: "Project setup",
    title: "Feature prioritisation matrix",
    purpose: "Compare candidate features on value and effort, and make the trade-off visible to everyone.",
    howToUse: "Score with the team, not alone. Agree what each score means before scoring. The matrix informs a decision; it does not make it.",
    example: "Saved payment details: user value 3, business value 2, effort 2, confidence 2.",
    blank: `FEATURE PRIORITISATION MATRIX

Scoring (agree before you start):
- User value: 1 nice to have, 2 helpful, 3 solves a real problem
- Business value: 1 low, 2 medium, 3 high
- Effort: 1 days, 2 weeks, 3 months
- Confidence in the estimates: 1 low, 2 medium, 3 high

| Feature | User value | Business value | Effort | Confidence | Notes |
|---------|-----------|----------------|--------|------------|-------|
|         |           |                |        |            |       |
|         |           |                |        |            |       |
|         |           |                |        |            |       |

Quick wins: high value, low effort.
Big bets: high value, high effort. Worth a closer look.
Reconsider: low value, high effort.

Decision and reasons:
`,
  },
  {
    id: "usability-plan",
    group: "Research",
    title: "Usability testing plan",
    purpose: "Agree what you are testing, with whom and how you will judge success, before writing the script.",
    howToUse: "Fill it in, share it with stakeholders, and get agreement on the tasks and success criteria before recruiting.",
    example: "Task: renew a policy using a saved card. Success: completes without help in under three minutes.",
    related: { href: "/practice/usability-test", label: "Usability testing guide" },
    blank: `USABILITY TESTING PLAN

What we are testing (prototype, build, version):

Decision this test informs:

Research questions:
1.
2.

PARTICIPANTS
Who:                         How many:
Recruiting criteria:
Who we are excluding, and why:

FORMAT
Moderated or unmoderated:
Remote or in person:
Session length:
Devices and assistive technology:

TASKS
| # | Task given to participant | Success looks like | Time limit |
|---|---------------------------|--------------------|------------|
| 1 |                           |                    |            |
| 2 |                           |                    |            |
| 3 |                           |                    |            |

WHAT WE WILL RECORD
Task completion, errors, time, quotes, confidence rating after each task:

LOGISTICS
Facilitator:          Note-taker:          Observers:
Dates:
Consent and recording:

HOW RESULTS WILL BE SHARED
`,
  },
  {
    id: "decision-record",
    group: "Design and decisions",
    title: "Design decision record",
    purpose: "Record what was decided, the options considered and why, so the debate does not restart in six months.",
    howToUse: "Write one when a decision was hard, contested or easy to reverse by accident. Keep it short. Link it from the design file.",
    example: "Decision: show filters in a side panel, not inline. Rejected: inline dropdowns, which did not fit 12 filters.",
    related: { href: "/in-practice/presenting-decisions", label: "Presenting design decisions" },
    blank: `DESIGN DECISION RECORD

Title:
Date:                     Status: proposed / decided / superseded
Decided by:
Consulted:

CONTEXT
What problem or question needed a decision?

OPTIONS CONSIDERED
1.
   For:
   Against:
2.
   For:
   Against:
3.
   For:
   Against:

DECISION
What we chose:

Why:

CONSEQUENCES
What this makes easier:
What this makes harder:
What would make us revisit it:

LINKS
Design file, research, discussion:
`,
  },
  {
    id: "feedback-tracker",
    group: "Design and decisions",
    title: "Feedback tracker",
    purpose: "Keep every piece of feedback, who gave it and what you did with it, so nothing is lost and nobody is surprised.",
    howToUse: "Log feedback the same day. Reply to each person with the outcome, including when you decided not to act on it.",
    example: "Finance lead: wants totals at the top. Action: moved totals above the table. Status: done, shared 12 Mar.",
    related: { href: "/in-practice/conflicting-feedback", label: "Handling conflicting feedback" },
    blank: `FEEDBACK TRACKER

Project:              Design version:

| # | From | Date | Feedback (in their words) | Underlying concern | Action | Status | Replied |
|---|------|------|---------------------------|--------------------|--------|--------|---------|
| 1 |      |      |                           |                    |        |        |         |
| 2 |      |      |                           |                    |        |        |         |
| 3 |      |      |                           |                    |        |        |         |

Status values: new, accepted, partly accepted, not actioned (with reason), needs decision.

Conflicts that need a decision (who decides, by when):
`,
  },
  {
    id: "user-flow-checklist",
    group: "Design and decisions",
    title: "User flow checklist",
    purpose: "Check a flow for the paths that screen-by-screen design misses: entry points, alternatives, errors and exits.",
    howToUse: "Walk the flow from each entry point. Tick each item, or note why it does not apply.",
    example: "Entry from an email link while signed out: lands on sign-in, then returns to the right step.",
    blank: `USER FLOW CHECKLIST

Flow:

ENTRY
[ ] Every entry point is listed (navigation, search, email, notification, deep link)
[ ] Signed-out and first-time users are handled
[ ] People arriving mid-flow land somewhere sensible

THE MAIN PATH
[ ] Each step has one clear next action
[ ] People know where they are and how much is left
[ ] Information is asked for once, when it is needed

ALTERNATIVE PATHS
[ ] People can go back without losing what they entered
[ ] People can stop and resume later, if the flow is long
[ ] Optional branches return to the main path

ERRORS AND EDGE CASES
[ ] Validation errors keep the user's input and explain the fix
[ ] Network and server failures are handled
[ ] No permission, expired session and timeouts are handled
[ ] Empty data and very large data are handled

EXIT
[ ] Success is confirmed and says what happens next
[ ] People can get to where they most likely want to go next
[ ] Cancelling is possible and says what is kept
`,
  },
  {
    id: "design-system-checklist",
    group: "Design and decisions",
    title: "Design system starter checklist",
    purpose: "The minimum a small team needs to stay consistent, without building a full design system.",
    howToUse: "Work top to bottom. Stop when consistency problems stop. Most small products need only the first two sections.",
    example: "Tokens defined for colour roles, type scale and spacing; buttons, inputs and alerts built from them.",
    related: { href: "/tools/design-tokens", label: "Design Token Generator" },
    blank: `DESIGN SYSTEM STARTER CHECKLIST

FOUNDATIONS
[ ] Colour tokens named by role (text, surface, border, primary, danger)
[ ] Text and control colours checked for contrast
[ ] Type scale with no more than 6 to 8 sizes
[ ] Spacing scale
[ ] Radius, border and shadow values
[ ] Breakpoints, chosen from content rather than devices

CORE COMPONENTS
[ ] Button (primary, secondary, tertiary, destructive), with all states
[ ] Text input, select, checkbox, radio, with labels, hints and errors
[ ] Link
[ ] Alert or message
[ ] Modal or dialog
[ ] Table or list
[ ] Navigation

DOCUMENTATION
[ ] When to use each component, and when not to
[ ] Content guidelines: tone, capitalisation, button labels
[ ] Accessibility notes per component

PROCESS
[ ] One source of truth for design and one for code
[ ] Who can add or change components
[ ] How changes are announced
`,
  },
  {
    id: "presentation-outline",
    group: "Design and decisions",
    title: "Design presentation outline",
    purpose: "Present design work so the audience understands the problem, sees the trade-offs and knows what you need from them.",
    howToUse: "Fill it in before making slides. Lead with the problem and the decision you need, not the screens.",
    example: "Ask: approve the side-panel filter approach so engineering can start next sprint.",
    related: { href: "/in-practice/presenting-decisions", label: "Presenting design decisions" },
    blank: `DESIGN PRESENTATION OUTLINE

Audience:                         Time available:
What I need from them (decision, feedback, awareness):

1. THE PROBLEM (1 minute)
   What is wrong today, for whom, with evidence.

2. WHAT WE LEARNED (2 minutes)
   The two or three findings that shaped the design.

3. THE APPROACH (5 minutes)
   Walk through the main flow as a user would.
   Show real content and the hardest case, not the happy path only.

4. OPTIONS AND TRADE-OFFS (2 minutes)
   What else we considered, and why we did not choose it.

5. RISKS AND OPEN QUESTIONS (1 minute)

6. THE ASK (1 minute)
   Repeat exactly what you need, and by when.

Questions I expect, and my answers:
`,
  },
  {
    id: "accessibility-checklist",
    group: "Review and handoff",
    title: "Accessibility review checklist",
    purpose: "A design-stage check of the WCAG 2.2 issues designers can catch before build.",
    howToUse: "Run it on each screen before handoff. It does not replace testing the built product with assistive technology.",
    example: "Error messages: shown in text next to the field, not only as a red border.",
    related: { href: "/review", label: "Design Review: accessibility mode" },
    blank: `ACCESSIBILITY REVIEW CHECKLIST (design stage)

Screen or flow:                  Reviewed by:            Date:

PERCEIVABLE
[ ] Text contrast at least 4.5:1, large text at least 3:1 (1.4.3)
[ ] Control borders, focus indicators and meaningful icons at least 3:1 (1.4.11)
[ ] Colour is not the only way meaning is shown (1.4.1)
[ ] Layout reflows at 320 CSS px without horizontal scrolling (1.4.10)
[ ] Images have text alternatives noted, or are marked decorative

OPERABLE
[ ] Focus order annotated where it is not obvious (2.4.3)
[ ] Focus indicator designed and visible (2.4.7)
[ ] Targets at least 24 by 24 CSS px, or spaced (2.5.8)
[ ] Dragging has a single-pointer alternative (2.5.7)
[ ] No content flashes more than three times a second

UNDERSTANDABLE
[ ] Every input has a visible label (3.3.2)
[ ] Errors are described in text, with how to fix them (3.3.1, 3.3.3)
[ ] Information is not asked for twice in one process (3.3.7)
[ ] Help appears in the same place on each page (3.2.6)

ROBUST
[ ] Custom components have a documented role, name and state
[ ] Status messages are marked to be announced (4.1.3)

Notes for developers:
`,
  },
  {
    id: "handoff-document",
    group: "Review and handoff",
    title: "Developer handoff document",
    purpose: "Everything a developer needs that is not obvious from the frames.",
    howToUse: "Fill it in alongside the final designs. For a guided version that saves as you type, use the Handoff Generator.",
    example: "Validation: postal code checked on blur; must be 6 digits; error text: “Enter a 6-digit postal code”.",
    related: { href: "/tools/handoff-generator", label: "Developer Handoff Generator" },
    blank: `DEVELOPER HANDOFF

Feature:                    Designer:                 Date:
Design file (final frames):
Ticket:

OVERVIEW
What it does and for whom:

USER FLOWS
Entry points, main path, alternatives, exits:

SCREENS
For each: purpose, content, actions:

COMPONENTS
Reused:
New or changed:

STATES
Loading, empty, error, success, disabled, no permission:

VALIDATION RULES
| Field | Required | Format and length | When checked | Error message |
|-------|----------|-------------------|--------------|---------------|
|       |          |                   |              |               |

INTERACTIONS
Click, hover, focus, transitions and durations:

RESPONSIVE BEHAVIOUR
What changes between breakpoints:

ACCESSIBILITY
Focus order, accessible names, announcements:

EDGE CASES
Long text, no data, many items, slow network:

OPEN QUESTIONS (owner, date)
`,
  },
  {
    id: "design-qa-report",
    group: "Review and handoff",
    title: "Design QA report",
    purpose: "Log differences between the design and the build, ranked by impact on users, without blame.",
    howToUse: "Review at the narrowest and widest supported widths. One row per issue, with a screenshot. Agree priorities with the developer.",
    example: "Checkout, 375 px: Pay button hidden behind the keyboard. Impact: high. Expected: button stays visible above the keyboard.",
    related: { href: "/in-practice/design-qa", label: "Design QA with developers" },
    blank: `DESIGN QA REPORT

Feature:                Build or URL:              Date:
Reviewed on (devices, browsers, widths):

SUMMARY
Ready to release: yes / with fixes / no
High-impact issues:

ISSUES
| # | Where (screen, width) | What happens | What was expected | Impact (H/M/L) | Screenshot | Owner | Status |
|---|-----------------------|--------------|-------------------|----------------|------------|-------|--------|
| 1 |                       |              |                   |                |            |       |        |
| 2 |                       |              |                   |                |            |       |        |
| 3 |                       |              |                   |                |            |       |        |

Impact:
- High: blocks a task, causes errors, or is an accessibility failure
- Medium: slows people down or looks broken
- Low: visual polish

Things that work better than designed (worth keeping):
`,
  },
  {
    id: "post-launch-review",
    group: "Review and handoff",
    title: "Post-launch review",
    purpose: "Find out whether the design worked, and what to do next, a few weeks after release.",
    howToUse: "Hold it two to six weeks after launch. Compare against the success measures in the brief, not against opinions.",
    example: "Goal: fewer phone renewals. Result: phone renewals down from 30% to 18% of renewals in four weeks.",
    blank: `POST-LAUNCH REVIEW

Feature:                Launched:              Reviewed:
People involved:

GOALS AND RESULTS
| Goal from the brief | Measure | Before | After | Met? |
|---------------------|---------|--------|-------|------|
|                     |         |        |       |      |

WHAT USERS ARE SAYING
Support tickets, feedback, reviews, observed issues:

WHAT WENT WELL
In the design:
In the process:

WHAT DID NOT
In the design:
In the process:

SURPRISES

NEXT STEPS
| Action | Owner | When |
|--------|-------|------|
|        |       |      |

What we would do differently next time:
`,
  },
];

const research = new Set(["research-plan", "interview-guide", "usability-script", "consent-checklist", "session-notes", "synthesis", "finding-card", "research-report", "stakeholder-interview", "journey-map", "research-readout"]);

/** Research and workshop templates from Design Practice, placed in the right group. */
const existing: ShortcutTemplate[] = practiceTemplates.map((t) => ({
  ...t,
  title: t.id === "interview-guide" ? "User interview script" : t.id === "stakeholder-interview" ? "Stakeholder interview guide" : t.title,
  group: research.has(t.id) ? "Research" : t.id === "critique-brief" ? "Review and handoff" : "Design and decisions",
}));

export const templates: ShortcutTemplate[] = [...v2, ...existing];

export function getTemplate(id: string): ShortcutTemplate | undefined {
  return templates.find((t) => t.id === id);
}
