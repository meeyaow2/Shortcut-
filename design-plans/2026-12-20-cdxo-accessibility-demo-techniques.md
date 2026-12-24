# Accessibility demonstration techniques for the Lab lessons

Written against: d2f4f62 (main, after the merge of meeyaow2/Shortcut-#25), on branch `claude/cdxo-singapore-resource`

Status: decision 2 in progress (2026-12-23, branch `claude/cdxo-screen-reader-demo`); decisions 1 and 3 still backlog. On 2026-12-20 the author asked to keep this for a separate PR, starting with the screen reader demonstration. Nothing in this plan is built in the CDXO change (meeyaow2/Shortcut-#26).

### Progress, 2026-12-23

- Decision 2 is built as `ScreenReaderLesson` in `src/components/home/Lessons.tsx`, shown third on `/cheat-sheets/accessibility`. It is not a seventh Lab tab, because the plan's scope rules out changes to the Lab's tabs. Options: Visible label, Placeholder only, Text not connected.
- The plan's example caption was wrong. Chromium 158's accessibility tree gives a placeholder-only field the name "Work email (optional)" (placeholder used as a fallback), not a blank name. The lesson shows role, name (with its source), description and value as read from the tree. It does not show spoken wording.
- Still needed before merging: check the three cases with VoiceOver (Safari) and NVDA (Firefox or Chrome), and replace the caption's "Not yet checked" with the screen readers and browsers used. Neither can run in the cloud environment used for this change.
- Decision 3 (whether the live regions are announced) is untested for the same reason, so no client script was added.
- Found while testing, and present before this change: the cheat-sheet lessons sit in a wrapper that stays hidden until JavaScript runs, and axe reports `landmark-unique` in the contrast-by-source figure on `/cheat-sheets/accessibility` at 375 and 768 px.

## Evidence chain

- Observed source: the CDXO homepage (`https://experience.tech.gov.sg/`, read 20 Dec 2026, recorded in `src/data/verification.ts`). Under "Try the hero with different settings" it offers four controls that change the page's own headline: Readability, High contrast, Reading text size (100–200%) and Screen reader. Each control has a one-sentence description, read by assistive technology with the control. The size control says that browser zoom is the way to enlarge everything else. The screen reader control outlines one line at a time and shows the announced words in a caption. Three controls are switches; the size control is a button that also responds to the arrow keys. Shortcut's summary is on `/singapore/cdxo#demonstration`.
- Surface: the "Learn it by breaking it" Lab on `/` (`Lessons` in `src/components/home/Lessons.tsx`) and the "Try it before you read it" figures on cheat sheets (`LessonFigure`, used in `src/app/cheat-sheets/[slug]/page.tsx`).
- What the lessons already do well:
  - They change a realistic sample (a file list, an overdue-invoice notice, a form field), not an abstract box. This matches CDXO's "change the real thing".
  - They are native radio groups with a fieldset and legend, styled with CSS alone (`.choice` in `src/app/globals.css`), so they work before hydration and send no JavaScript. This matches "use native, keyboard-ready controls" and costs nothing against the performance budget.
- Gaps the CDXO techniques point at:
  1. **What the control does not do.** No lesson says where its effect stops. CDXO's size control does ("Use browser zoom for all content").
  2. **Non-visual experience.** The drawings are `aria-hidden`, and no lesson shows what assistive technology announces. A screen reader user hears the verdict text; a sighted reader never sees the screen reader's side at all.
  3. **Announcing the change.** Each lesson puts every verdict inside one `aria-live="polite"` container and shows the selected one with CSS. Whether every screen reader announces a child that changes from hidden to shown is not certain, and this has not been tested here.
- Owner: `src/components/home/Lessons.tsx`, the `.choice*` and `.lab*` rules in `src/app/globals.css`.
- Scope: the six existing lessons, plus at most one new lesson. No change to the Lab's layout, tabs or visual identity.

## Design decisions (proposed)

1. **Say where the effect stops.** Add one short line under each lesson's options, in the existing `text-ink-3` small style, naming what the control does not cover. Examples:
   - Contrast: "Only the sample changes. Check your own colours in the contrast checker."
   - Type scale: "This changes the sample's sizes, not the reader's zoom. Test your page at 200% zoom too (SC 1.4.4)."
   This is the cheapest technique to borrow: words only, no new markup patterns.

2. **Make the screen reader's side visible, in one lesson.** Extend the field anatomy lesson, or add a seventh lesson "What does a screen reader hear?", with two radio options: "With a label" and "Placeholder only". A caption under the drawing shows the announced text as plain text, for example "Work email, edit text, optional" against "Edit text, blank". The caption is ordinary visible text, so screen reader users get the same comparison. It cites SC 1.3.1, 3.3.2 and 4.1.2 by number. The announced text has to be checked against at least one real screen reader before it ships, and the caption has to say that wording differs between screen readers.

3. **Test the live announcements.** Before changing anything, test the current lessons with VoiceOver (Safari) and NVDA (Firefox or Chrome). If a change of option is not announced reliably, the fix is to keep the selected verdict in a single always-present element. That needs a few lines of client script, so weigh it against the budget for `/` (200.4 KB against a 206 KB limit after the CDXO change).

4. **Not borrowed.** A site-wide "try settings" panel on Shortcut's own header, the switch styling, the artwork, the hero layout and the wording of CDXO's controls. Shortcut's controls stay the existing radio chips.

## Reuse

- `Options`, `Lesson`, `.choice-views` and `.choice-pair` from `src/components/home/Lessons.tsx`.
- `LessonFigure` to show the new lesson at the top of `/cheat-sheets/forms` or `/cheat-sheets/accessibility`.
- WCAG references through the existing `wcag()` helper and citation rows.

No new primitive is needed for decisions 1 and 2. Decision 3 might need a small client component, only if the test shows the CSS-only approach is not announced.

## Acceptance checks

- Every lesson still works with JavaScript disabled, except any change that decision 3 shows to be necessary.
- Keyboard: arrow keys move between options in each group; focus is visible.
- At 375, 768 and 1280 px, light and dark: no horizontal overflow, and axe reports no violations.
- `npm run bench:search:perf` stays within budget, and the plan states the new size of `/`.
- Any announced-text caption names the screen reader and browser it was checked with.

## Open questions for the author

- Should decision 2 be a new seventh lesson, or a mode of the field anatomy lesson?
- Is it acceptable to add client script to a lesson if testing shows the CSS-only live regions are not announced?
