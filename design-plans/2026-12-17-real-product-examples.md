# Real product examples on pattern pages

Written against: 19c3e96 (main, after the merge of meeyaow2/Shortcut-#21)

Status: proposed. Approved as a future improvement by the author on 2026-12-17; not scheduled. Build after `design-plans/2026-12-17-poor-vs-better-comparisons.md`.

## Evidence chain

- Surface: `/patterns/[id]/`, rendered by `src/app/patterns/[id]/page.tsx`. The page explains each option (`OptionsCompared`) and shows how design systems document it (`SystemShelf`), but never where a shipping product uses it.
- Problem: readers cannot connect an option to something they have used, so the guidance stays abstract.
- Design evidence:
  - The design systems shelf already shows how to present outside products accurately. It uses Shortcut drawings rather than screenshots, links to the source, gives a read date and flags a mismatch (`SystemShelf`, `SpecimenCell` and `specimenArt` in `src/components/patterns/PatternViews.tsx`; `SystemSpecimen` in `src/data/patterns/types.ts`).
  - Citations carry `dateVerified: string | null` (`Citation` in `src/types/index.ts`). Content counts as verified only after a recorded check (`contentCheckedOn`, `FULLY_CHECKED` in `src/data/citations.ts`).
  - `src/data/gojek.ts` shows the house rule for outside products: restate only what the product's own pages say and record what is absent.
- Owner: pattern data in `src/data/patterns/*.ts`; sources in `src/data/sources.ts`; pattern components in `src/components/patterns/`.
- Scope and affected surfaces: pilot on `modal-drawer-page` only, then `toast-banner-inline` and `confirm-undo`.
- Uncertainty: two things need confirming before each example ships.
  - Image permission: official screenshots and article images are third-party copyright, and their hosts (for example `cdn.sanity.io`) are blocked in the current environment.
  - Sources: each product behaviour has to be documented on the product's own public pages.

## Design decision

Add an optional "Seen in shipping products" section after "The options compared". Each example card says:
- which option the product uses (option chip);
- the product and where the option appears ("Product · Screen or flow");
- what happens, in one sentence that restates only the product's own documentation;
- a link to that documentation;
- a status line, either "Not yet checked" or "Checked <date>".

The visual is a Shortcut drawing chosen from the existing `specimenArt` set and captioned "Shortcut drawing, not a screenshot". An official image is used only when its reuse terms are recorded in the data (permission, a press-kit licence or an open licence). Without that record the card stays text and drawing only. No logos, brand colours or copied styling.

## Reuse

- `specimenArt` drawings (`dialog`, `side-standard`, `side-modal`, `page`, `full-phone`, `sheet-large`, `sheet-medium`) and the `.shelf*` card styles.
- The option keys `o` used by `SystemSpecimen`, so examples group under the same option letters as the shelf and picker.
- `Citation` with `dateVerified: null` until checked, and the existing "checked" label conventions.
- Exemplar: `SystemShelf` in `src/components/patterns/PatternViews.tsx`, and the shelf intro copy in `src/app/patterns/[id]/page.tsx` (it states the read date and "no logos and no copied styling").

New primitive: a `ProductExamples` component in `src/components/patterns/PatternViews.tsx`. The shelf compares systems row by row, while this is a list of single, sourced observations, so it shares the shelf's cells and drawings rather than its table. Pattern pages are its only consumer.

## Changes

1. `src/data/patterns/types.ts`
   - Change: add
     ```ts
     export interface ProductExample {
       o: string;            // option key, as in SystemSpecimen
       product: string;      // product name as written by its maker
       where: string;        // screen or flow, e.g. "Settings · Delete workspace"
       what: string;         // one sentence restating the source; ≤ 200 characters
       draw: SpecimenDrawing;
       source: Citation;     // the product's own help, docs or design-system page
       image?: { src: string; alt: string; credit: string; terms: string }; // only with recorded reuse terms
     }
     ```
     Then add `examples?: ProductExample[]` to `Pattern`.
   - Preserve: existing types.
   - Verify: `npx tsc --noEmit` passes.

2. `src/data/sources.ts`
   - Change: add a source entry for each product cited, following the existing entries.
   - Preserve: existing sources and colours.
   - Verify: `getSource` resolves every `source.sourceId` used.

3. Research step (before any data is written)
   - Change: for each pilot pattern, collect 3–6 examples. For each one, check that:
     - the product's own public page describes the behaviour;
     - the page is reachable from this environment, or the author confirms it is reachable;
     - the example contains nothing confidential and no employer material.
   - Record the page and the date read. Leave `dateVerified: null` until a recorded content check, and set it only through `contentCheckedOn` with the checked URL.
   - Preserve: no example from memory, and no example sourced from third-party blogs or screenshots.
   - Verify: every `what` sentence can be matched to wording on its source page.

4. `src/components/patterns/PatternViews.tsx`
   - Change: add `ProductExamples({ p })`, grouped by option key in option order. Each card has the option chip, product and where, the `what` sentence, the drawing (or the licensed image with its credit), "Read their documentation", and the status line.
     - Wide screens: up to three columns.
     - Phones: one column.
   - Preserve: `SystemShelf` and every other component unchanged.
   - Verify: cards render without images, and with a long product name and the longest `where` string.

5. `src/app/patterns/[id]/page.tsx`
   - Change: after `<Section id="options">`, render `<Section id="examples" title="Seen in shipping products">` only when `p.examples?.length`.
     - Intro line: "Drawn by Shortcut from each product's own documentation: no screenshots, logos or copied styling unless a licence is noted."
     - Add the section to the page's "On this page" list when present.
   - Preserve: section order otherwise, and every existing id.
   - Verify: patterns without examples are unchanged.

6. `src/data/patterns/overlays.ts`
   - Change: add `examples` to `modal-drawer-page` from the research step. Edit the single-line arrays with a script, and do not run Prettier on the file.
   - Preserve: existing fields.
   - Verify: `git diff` shows only the added `examples`.

7. `tests/pattern-examples.test.ts` (new)
   - Change: for every pattern with `examples`, assert that:
     - `o` matches an option key used by that pattern;
     - `source.url` is https;
     - `what` is at most 200 characters;
     - `image` is present only together with non-empty `credit` and `terms`;
     - no example has `dateVerified` set unless the URL was checked through `contentCheckedOn`.
   - Verify: `npm test` passes and fails on a missing `terms`.

## Scope

- Inherit: `modal-drawer-page` in the pilot.
- Verify: all 28 pattern pages, the `/patterns/` listing, search, and the link checker (`src/data/link-check.generated.ts`), which should list the new URLs as not yet checked.
- Exclude:
  - remote images until reuse terms exist;
  - any change to network settings without the author's approval;
  - adding example text to the search index in the pilot;
  - the other patterns until the pilot is reviewed.

## Validation

- Product: on `/patterns/modal-drawer-page/`, a reader finds at least one shipping product per option, can open its documentation, and can see whether Shortcut has checked it.
- Interface: 1280 and 390 px wide, light and dark. Check cards with and without a licensed image, and the longest strings.
- System: drawings come from `specimenArt`, with no new drawing set, and chips match the shelf and picker. No logos or brand colours.
- Repository:
  - `npm run lint` → no errors.
  - `npm test` → all pass.
  - `rm -rf .next && npm run build` → clean.
  - `npm run bench:search:perf` → "Within budget".
  - axe (WCAG 2.2 AA tags) on the pilot page at both widths and both schemes → no violations.

## Stop conditions

- Stop if a behaviour cannot be matched to the product's own public page. Drop that example rather than citing memory or a third party.
- Stop before adding any official image whose reuse terms are not recorded, or that needs a blocked host. Ask the author to confirm the terms and to approve any network change.
- Stop if a pilot option has no sourceable example. Show the options that do have one, and say plainly that one is missing. Do not fill the gap with a fictional product.

## Design documentation

- After acceptance and validation: add an entry to `docs/product/decisions.md`. It records that pattern pages may show real product examples; that each must be sourced from the product's own documentation and drawn by Shortcut; that official images need recorded reuse terms; and that examples stay "Not yet checked" until a recorded content check.
