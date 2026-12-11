# Search benchmark and improvement proposal

This folder holds a reproducible baseline for Shortcut's site search and a proposal for improving it. **This PR does not change search behaviour.** Improvements will come in a later PR and will be measured against this baseline.

This is an automated relevance check against expectations written by hand. It is **not user research**. It says nothing about what people actually type, whether they find what they need, or how they judge the results. Those questions belong to the research plan.

## Files

| File | What it is |
|---|---|
| `queries.ts` | The 25 benchmark queries and 15 holdout queries, each with its intent and the destinations that count as relevant |
| `run.ts` | Runs every query through `searchDetailed` and scores the results. No browser, no network |
| `results.md` | The original baseline report from 11 Dec 2026. Frozen: nothing rewrites it |
| `baseline.json` | The same baseline in a form the script can compare against (outcome and first relevant rank per query). Frozen. Checked row by row against `results.md`: 40 of 40 match |
| `results-current.md`, `current.json` | The latest run, written by `--write` |
| `dev-queries.ts` | 15 development queries, mostly natural-language questions. Not part of the score or the target; kept apart so the benchmark and holdout do not become training sets |
| `perf.ts`, `perf.md`, `perf-budget.json` | Load time, query time and page JavaScript, with budgets |

Run it:

```bash
npm run bench:search
```

List every change against the frozen baseline. This exits with an error if a passing query now fails:

```bash
npm run bench:search -- --compare
```

Write `results-current.md` and `current.json`:

```bash
npm run bench:search -- --write
```

Measure performance after a build, and check it against the budgets:

```bash
npm run build
```

```bash
npm run bench:search:perf
```

## Method

- **Source of the queries.** The 25 queries come from the December 2026 product audit, an AI-assisted review directed by the project's author. It was not an independent human expert review. The queries were written to cover common tasks; they were not collected from users.
- **What runs.** `searchDetailed(query, 50, "all")` is called, the same call the search page makes. Results are put in the order the page shows them by `displayOrder` in `src/lib/search-shared.ts`, which the results component also uses: Global before Singapore, then by result group in `hitGroups` order, then by score. The dropdown (5 per group) is reported alongside.
- **Correction (11 Dec 2026).** The baseline run called `searchDetailed(query, 6, "all")` and described that as the page's call. The page actually asks for 50 per group, and the dropdown for 5.
  - *Relevance is unaffected.* Re-running all 40 queries at 6, 50, 5 and 4 per group gave the same outcome and the same first-relevant rank for every query.
  - *Result counts differ.* At the page's limit, "chatbot" shows 162 results (the baseline reported 53), "design handoff" 116 and the holdout query "breadcrumbs" 66. So three queries, not one, are broad on the page.
  - *What changed.* Counts are now taken at the page's limit. The method, queries, destinations and pass rule are unchanged.
- **Failure kinds.** Each failure is labelled so that its fix goes to the right place. The pass rule is unchanged.
  - *Content gap:* flagged in `queries.ts`.
  - *Vocabulary:* no relevant result is shown at all.
  - *Ranking:* a relevant result is shown, but below third.
- **Relevance.** Each query lists the destinations that answer it directly. A destination is a path prefix, or a path plus a title pattern where several results share one path (all review checklists live at `/review`). Partly related results do not count.
- **Pass.** A relevant destination appears in the first three results.
- **Failure types.**
  - *No results*: nothing returned.
  - *Unrelated top results*: results returned, but none relevant are shown.
  - *Relevant result ranked too low*: a relevant result is shown, but below third.
- **Flags.**
  - *Broad*: more than 50 results for a short query.
  - *Content gap*: Shortcut has no page that answers the query, so the fix is content or a better empty state, not ranking.
- **Holdout set.** 15 further queries, with destinations fixed before any search change. Do not tune synonyms or ranking against them. Run them after a change to check that it generalises.
- **Limits.**
  - Destinations are one person's judgement and can be argued with.
  - Top-three placement is a proxy for "found it".
  - Twenty-five queries is a small sample.

## Fixed for future comparisons

So that later results can be compared with this baseline:

- **Do not change the method.** Keep `run.ts`'s scoring rule (a relevant result in the top three), the result ordering and the relevance destinations as they are. If the method has to change, keep this version, add the new one alongside it, and report both.
- **Do not change the queries.** The 25 benchmark queries and the 15 holdout queries stay as written. New queries go in a new, dated set.
- **Do not tune against the holdout.** Synonyms, stems and ranking must not be added because of a holdout query.
- **No regressions.** A search change passes only if every query that passes today still passes, in both sets.

## Baseline (11 December 2026, main at `27ac502`)

**Benchmark: 17 of 25 pass. Holdout: 11 of 15. Target: 23 of 25.**

These are automated relevance scores, not measures of what users find. Evidence about real searches will come only from the research plan in `docs/product/research-plan.md`.

| Query | Outcome | Notes |
|---|---|---|
| label placement | No results | "placement" appears nowhere, and every word must match. The forms cheat sheet's "Label above the field" is never reached. |
| how much space between sections | Unrelated top results | Accordion and tabs patterns match "sections". The spacing cheat sheet's "Section spacing" is not shown. |
| date picker | Unrelated top results (content gap) | No page covers date pickers. The top result is "Tooltip vs popover vs dialog". |
| dark mode | Unrelated top results | Figma variable modes rank first. Colour and contrast guidance is not shown. |
| onboarding | Unrelated top results (content gap) | No onboarding or first-run content. The results match "onboarding" in passing. |
| stakeholder disagrees | Relevant result ranked too low (4th) | The practice guides group is shown before Design in Practice, where "Handling conflicting feedback" lives. |
| design handoff | Relevant result ranked too low (4th) | Three pattern pages that mention handoff in passing come first, because the pattern group is shown before tools and checklists. |
| grid columns | Relevant result ranked too low (5th) | "Columns: 2–4 columns" on the layout cheat sheet sits below patterns and the review workspace. |
| chatbot | Passes, flagged broad | "AI product review checklist" is first, but 53 results are returned and most are unrelated. |

Full results, including the 17 passes and the holdout set, are in `results.md`.

### How this relates to the audit's seven

The audit judged results by eye on the live site and listed seven weak queries: label placement, date picker, how much space between sections, onboarding, dark mode, chatbot and design handoff. All seven reproduce here:

- Six fail the top-three rule.
- Chatbot passes it but is flagged as broad, which is why the audit called it weak.

Writing the criteria down also caught two queries the audit had marked as good:

- **grid columns.** The relevant result is 5th.
- **stakeholder disagrees.** The best answer is 4th; the top three are practice guides that are only partly related.

The written rule is the one to measure against from now on.

### Holdout failures (diagnosis only, not for tuning)

| Query | Cause |
|---|---|
| autosave | The pattern is titled "Auto-save"; the hyphen splits the word. |
| competitor analysis | The method is "Competitive analysis"; "competitor" does not match "competitive". |
| design token naming | "naming" matches almost nothing, and every word must match. |
| dashboard layout | The dashboards cheat sheet does not rank above the review workspace and layout entries. |

## Root causes

1. **Every word must match.** One unmatched word gives zero results or pushes the right page out: "placement", "naming", "competitor".
2. **Group order outranks score.** The page shows groups in a fixed order (Sections, Pattern decisions, Design tools, Cheat sheets, and so on). A weak pattern match is shown above a strong cheat-sheet match: design handoff, grid columns, stakeholder disagrees, dashboard layout.
3. **Word forms and compounds are not joined.** "autosave" and "auto-save", "competitor" and "competitive", and "space" and "spacing" in some positions.
4. **Missing everyday terms.** "dark mode" should lead to colour and contrast; "chatbot" to conversational AI; "date picker" to date input; "onboarding" to first-run and empty states.
5. **Content gaps.** Date pickers and onboarding have no dedicated content.
6. **The empty state is a dead end for near misses.** It suggests fewer words and offers Ask UX, but it does not say which word failed or suggest close pages.

## Proposed improvements (for a later PR)

In order of expected effect. Each change should be re-measured on its own.

1. **Rank across groups by score.** Show a "Best matches" block of the top three to five results by score, whatever their group, above the grouped results. Keep the groups below so nothing is lost. This addresses design handoff, grid columns, stakeholder disagrees and dashboard layout.
2. **Relax the all-words rule.** When the strict search returns fewer than three results, run again requiring all but one meaningful word, ranked below strict matches. Say so on the page ("Showing results for 'label'; nothing matched 'placement'"). This addresses label placement and design token naming.
3. **Normalise word forms.**
   - Join hyphenated compounds both ways (auto-save and autosave, e-mail and email).
   - Add a small list of stem pairs: competitor and competitive, space and spacing, column and columns.
4. **Add synonyms and abbreviations, each traced to a page that uses the term.**

   | Term | Maps to |
   |---|---|
   | dark mode | dark theme, colour, contrast |
   | chatbot | conversational, AI feature |
   | date picker | date input, date |
   | onboarding | first run, first use, empty state |
   | handoff | hand-off, dev handoff, specs |
   | a11y | accessibility |
   | CTA | button |
   | IA | information architecture |

   Do not add a synonym that points to a page that does not cover the term.
5. **Index more of each page.**
   - Index cheat-sheet entry titles with their section headings, so "Section spacing" and "Columns" carry more weight.
   - Give entries their own anchors where they lack them.
6. **Narrow broad results.** For short queries that return more than 50 results, show the best matches block and collapse the groups to their top two, with "Show more".
7. **Better unsuccessful states.**
   - Name the word that matched nothing.
   - Offer the closest page titles.
   - Keep "Ask UX instead".
   - Where there is a known content gap (date pickers, onboarding), say Shortcut does not cover it yet and link the nearest related guidance.

   No content is invented to fill a gap.
8. **Content (separate decision).** Whether to write date picker and onboarding guidance is a roadmap question, not a search fix.

## Target

**23 of 25** benchmark queries pass, with no pass turning into a fail.

- Date picker and onboarding are content gaps, so they may legitimately stay failing until content exists. A clear empty state for them counts as done.
- The holdout result is reported alongside. A large gap between the benchmark and holdout scores would suggest over-fitting.
- Chatbot's broad flag should also clear.

Beyond the automated benchmark:

- **Keep the 25 queries fixed.** Add new queries only to a new, dated set, so results stay comparable over time.
- **Do not treat a higher score as proof that people find things more easily.** The research plan covers observing real searches.
