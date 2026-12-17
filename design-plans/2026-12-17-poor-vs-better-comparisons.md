# Poor vs better comparisons on pattern pages

Written against: 19c3e96 (main, after the merge of meeyaow2/Shortcut-#21)

Status: proposed. Approved as a future improvement by the author on 2026-12-17; not scheduled. Recommended to build before the real product examples plan (`design-plans/2026-12-17-real-product-examples.md`), because every example here is fictional and needs no outside permission.

## Evidence chain

- Surface: `/patterns/[id]/`, rendered by `src/app/patterns/[id]/page.tsx`. The "Common mistakes" section (`<Section id="mistakes">`) is a plain bullet list (`<Bullets items={p.mistakes} />`).
- Problem: mistakes are only described in words. A reader cannot see what the mistake looks like next to the better version, although the page already has a live example and the situation picker for the options themselves.
- Design evidence:
  - The spacing playground already shows the same content in two states with a "Before: nudged by eye" / "After: on the scale" toggle (`src/components/cheats/SpacingPlayground.tsx`).
  - The situation picker shows that radios and CSS can drive a demo without client JavaScript (`SituationPicker` in `src/components/patterns/PatternViews.tsx`, morph selectors keyed on `[data-o]` in `src/app/globals.css`).
  - Accessibility notes already label every statement by basis (`A11yPoint`, with `basis: "standard" | "guidance" | "platform" | "shortcut"`, in `src/data/patterns/types.ts`, rendered by `A11yNotes`). `tests/pattern-a11y.test.ts` enforces that wording.
- Owner: pattern data in `src/data/patterns/*.ts`; pattern page composition in `src/app/patterns/[id]/page.tsx`; pattern components in `src/components/patterns/`.
- Scope and affected surfaces: the three pilot patterns first (inline-submit-validation, action-hierarchy, toast-banner-inline). Any pattern without comparisons renders exactly as today.
- Uncertainty: whether axe flags a deliberately poor example (for example a faint ghost button) as a violation on the page. See Stop conditions.

## Design decision

Add an optional "poor vs better" pair at the top of the existing "Common mistakes" section. Each pair:
- shows one fictional, generic interface in two versions;
- uses the same content in both, so only the decision differs;
- marks one to three differences, each with the same basis labels as the accessibility notes.

The labels are **Poor** and **Better**. "Better" avoids claiming that one version is perfect.

Two rules keep this from inventing claims:
1. The poor version must show one of the pattern's existing `mistakes` entries, referenced by its index.
2. Every difference marked "Formal standard" must name a WCAG success criterion that is already in that pattern's `references`.

The bullet list stays below the pair, unchanged.

## Reuse

- `A11yPoint` and the `basisLabel` map from `A11yNotes`, so the differences use the same chips ("Formal standard", "Published guidance", "Platform convention", "Shortcut recommendation").
- The radio-plus-CSS technique from `SituationPicker`, for the Poor/Better switch without JavaScript.
- The `.opt-tile` / `.picker` visual language and the area tones already in `src/app/globals.css`. No new colours.
- Exemplar for the two-state toggle and its labels: `src/components/cheats/SpacingPlayground.tsx`.
- Exemplar for a demo registry keyed by string: `src/components/patterns/Demos.tsx` (`PatternDemo`).

New primitive: a `ComparisonPair` component in `src/components/patterns/PatternViews.tsx`. It is needed because no existing component shows one interface in two states beside labelled differences. Pattern pages are its only consumer.

## Changes

1. `src/data/patterns/types.ts`
   - Change: add
     ```ts
     export interface MistakeComparison {
       /** Index into the pattern's `mistakes` array: the mistake the poor version shows. */
       mistake: number;
       /** What the person is trying to do, in one sentence. */
       task: string;
       /** Key into the comparison registry. */
       demo: string;
       poor: string;   // one-line caption
       better: string; // one-line caption
       differences: A11yPoint[]; // 1–3
     }
     ```
     Then add `comparisons?: MistakeComparison[]` to `Pattern`.
   - Preserve: all existing fields and types.
   - Verify: `npx tsc --noEmit` passes.

2. `src/components/patterns/comparisons/` (new folder) plus `index.tsx`
   - Change: one small server component per pair. Each takes `variant: "poor" | "better"` and renders the same fictional content in both. Register them in a map, the same way `Demos.tsx` does. Pilot pairs:
     - `inline-submit-validation`, mistake 1 ("Errors that say \"Invalid input\" without saying how to fix it"): a fictional sign-up field showing "Invalid input" vs a specific message that says how to fix it.
     - `action-hierarchy`, mistake 0 ("Two primary buttons side by side"): a fictional settings footer with two filled buttons vs one primary and one secondary.
     - `toast-banner-inline`, mistake 0 ("Error messages in toasts that vanish"): a fictional upload error in a toast vs an inline message beside the file. Show the vanishing toast as a still frame with a timer graphic; do not auto-dismiss real content.
   - Preserve: fictional, generic content only (no real product names or employer material). Server components with no client JavaScript.
   - Verify: each component renders both variants in isolation.

3. `src/components/patterns/PatternViews.tsx`
   - Change: add `ComparisonPair({ p })`. For each comparison it shows:
     - the task as a short heading;
     - on wide screens (≥ 48rem), the two versions side by side, each captioned **Poor** or **Better**;
     - on narrow screens, one version at a time, switched by a two-option radio group named "Poor" and "Better" (CSS-only, like `SituationPicker`);
     - the differences as a list with basis chips. Reuse the `A11yNotes` chip markup; extract a shared `BasisChip` only if the duplication is exact.
   - Preserve: `SituationPicker`, `OptionsCompared`, `A11yNotes` and `SystemShelf` unchanged.
   - Verify: keyboard arrows switch Poor/Better on a phone-width viewport; with JavaScript disabled both versions still render.

4. `src/app/patterns/[id]/page.tsx`
   - Change: inside `<Section id="mistakes" title="Common mistakes">`, render `{p.comparisons?.length ? <ComparisonPair p={p} /> : null}` above the existing `<Bullets items={p.mistakes} />`.
   - Preserve: the section id, title, order and the bullet list.
   - Verify: patterns without comparisons render byte-identical sections.

5. `src/data/patterns/feedback.ts`, `src/data/patterns/actions.ts`
   - Change: add `comparisons` to the three pilot patterns. Edit the single-line arrays with a script, as earlier PRs did. Do not run Prettier on these files.
   - Preserve: existing `mistakes`, `accessibility` and `references`, unedited.
   - Verify: `git diff` shows only added `comparisons` entries.

6. `src/app/globals.css`
   - Change: add `.pair*` rules beside the `.picker` rules. Use existing tokens: `--color-danger-wash` / `--color-ok-wash` as caption backgrounds only, never as the only signal (the words Poor/Better carry the meaning), plus `--radius-lg`, `--color-line`. Include dark-mode values through the existing token names.
   - Preserve: all current rules.
   - Verify: light and dark screenshots at 390 and 1280 px wide.

7. `tests/pattern-comparisons.test.ts` (new)
   - Change: for every pattern with `comparisons`, assert that:
     - `mistake` is a valid index into `mistakes`;
     - there are 1–3 differences;
     - every difference has a `basis`;
     - each `standard` difference names an SC present in the pattern's `references`;
     - only `standard` differences use must/has to/required to (reuse the regex in `tests/pattern-a11y.test.ts`);
     - `demo` exists in the comparison registry.
   - Verify: `npm test` passes and fails when an invalid index is introduced.

## Scope

- Inherit: the three pilot pattern pages.
- Verify: all 28 pattern pages still render, `/patterns/` listing, search results for pattern terms.
- Exclude: the other 25 patterns until the pilot is reviewed; the home page; search indexing of comparison text (no change to `benchmarks/search`).

## Validation

- Product: on `/patterns/action-hierarchy/`, a reader sees two filled buttons (Poor) beside one primary and one secondary (Better), with the differences labelled by basis.
- Interface: 1280 and 390 px wide, light and dark, keyboard only, JavaScript disabled. Check the longest task sentence and a three-difference pair.
- System: no second chip style and no new colour tokens. The poor example illustrates an existing `mistakes` entry, not a new claim.
- Repository:
  - `npm run lint` → no errors.
  - `npm test` → all pass, including the new test.
  - `rm -rf .next && npm run build` → clean.
  - `npm run bench:search:perf` → "Within budget", with no change to `/` JavaScript.
  - axe (WCAG 2.2 AA tags) on the three pilot pages at both widths and both schemes → no violations.

## Stop conditions

- Stop if axe flags a deliberately poor example (for example contrast on the faint ghost button). Do not disable or exclude the rule. Instead, render that poor version as an inert SVG drawing (`role="img"` with a text alternative that describes the problem) and re-run.
- Stop if a pair needs a claim that is not in the pattern's `mistakes` or `references`. Add the source to the pattern's references in a separate, reviewed change first.
- Stop if the CSS-only switch cannot meet keyboard expectations at phone width. Report it rather than adding client JavaScript to every pattern page.

## Design documentation

- After acceptance and validation: add an entry to `docs/product/decisions.md`. It records that pattern pages may show fictional Poor/Better pairs; that each poor version must illustrate an existing mistake; and that differences use the accessibility basis labels.
