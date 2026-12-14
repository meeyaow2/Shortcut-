# Search improvement: implementation plan

**Status: Approved on 11 Dec 2026, with the three decisions below.** Implementation proceeds one step per PR. It covers milestone M3 (Findability) in [roadmap.md](roadmap.md) and the proposal in [`benchmarks/search`](../../benchmarks/search/README.md).

## Goal and limits

**Goal.** People find the right guidance in the words they actually use, and when Shortcut has nothing, they can tell why.

**Limits.**
- No new major features, no information-architecture changes, no analytics, no search logging, no backend, no paid service and no new runtime dependency.
- Search stays in the browser, using the existing index in `src/lib/search.ts`.
- Ask UX uses the same `searchDetailed` function, so every change is checked there too.

## How success is measured

**Automated check.** These are scripted relevance scores, not evidence about users.

| Measure | Baseline (11 Dec 2026) | Target |
|---|---|---|
| Benchmark, relevant result in the top 3 | 17 of 25 | 23 of 25 |
| Holdout, the same rule | 11 of 15 | Reported, not targeted |
| Queries that pass today | 17 + 11 | All still pass (no regressions) |
| Broad results (over 50 on the page for a short query; a presentation measure) | Benchmark: 2 (chatbot, design handoff). Holdout: 1 (breadcrumbs). The original report gave 1; see the correction in the benchmark README | 0 in the benchmark |

- **Fixed rules.** The method, the 25 benchmark queries and the 15 holdout queries stay exactly as they are. Nothing is added or tuned because of a holdout query.
- **No slack in the target.** Date picker and onboarding are content gaps, so reaching 23 of 25 requires all six other failures to be fixed. A clear empty state counts as done for the two gaps.
- **Report each kind of change separately.**
  - **Relevance:** benchmark and holdout scores.
  - **Presentation:** for example, collapsing broad results.
  - **Content coverage:** for example, known gaps.
  - **Performance:** against the Step 1 budget.
  - **User experience:** observed only through research.

  A change in one is not reported as a change in another. For example, collapsing broad results improves presentation, not relevance.
- **Original report preserved.** The baseline `benchmarks/search/results.md` is kept unchanged as the reference. Each step's results are written to a separate file.
- **Development queries are separate.** Any query used while building a step lives in its own development list, never in the benchmark or the holdout.
- **Evidence about users.** Usability task 7 in [research-plan.md](research-plan.md) observes real search wording. Only research can show whether people find things more easily.

## Why the 8 failures fail

| Query | Cause | Kind | Planned fix |
|---|---|---|---|
| design handoff | Weak pattern matches are shown above the handoff tool and checklist, because groups are shown in a fixed order | Ranking | Step 2 |
| grid columns | "Columns" on the layout cheat sheet is 5th, below patterns | Ranking | Step 2 |
| stakeholder disagrees | Practice guides are shown before Design in Practice | Ranking | Step 2 |
| how much space between sections | "sections" matches accordion and tabs patterns; "Section spacing" is a cheat-sheet entry, not a page title | Ranking and indexing | Steps 2 and 5 |
| label placement | "placement" appears nowhere, and every word must match, so there are no results | Vocabulary | Step 3 |
| dark mode | Figma variable modes rank first. Colour guidance does not say "dark mode" | Vocabulary, possibly content | Step 4 (only if a page covers dark themes) |
| date picker | No page covers date pickers | Content gap | Step 6 |
| onboarding | No first-run content | Content gap | Step 6 |

## Steps

Each step is its own small PR, measured on its own. It is merged only if both query sets show no regressions.

### Step 1. Better measurement (no change to search)

- **Report changes.** Add `npm run bench:search -- --compare`, which lists any query whose outcome or rank changed against `results.md`. A pass that turns into a fail stops the PR.
- **Label each failure.** Each failure gets one kind:
  - **Content gap:** the query is flagged in `queries.ts`.
  - **Vocabulary:** no relevant page is returned at all.
  - **Ranking:** a relevant page is returned, but below third.

  This makes it clear whether a fix belongs in content or in search. It adds a column to the report and does not change the pass rule.
- **Performance budget.** Record, in `benchmarks/search/perf.md`:
  - time to build the index
  - median and 95th-percentile query time over all 40 queries, in Node
  - gzipped JavaScript on `/search` and `/ask` (about 460 KB today)
- **Shared page order.** Move the code that puts results in page order into one function that the page and the benchmark both use. The rule "score what the page shows" stays the same; the benchmark then cannot drift from the page.

### Step 2. Best matches

- **What.** Above the grouped results, show a "Best matches" block of the top results by score, from any group.
- **Where.**
  - *Search page:* 3 to 5 matches, depending on how many results there are.
  - *Search box dropdown:* the top 3.
- **No duplicates.** A result shown in Best matches is not repeated in its group below.
- **How they are chosen (as built).** Results scoring at least half the top score, kept in the usual display order, which puts patterns, tools and cheat sheets ahead of prompts, answers and news. Pure score order was tried first. It fixed two queries but pushed "error message" from 1st to 6th, because loosely related items repeated the query words in their titles. Bands of 0.5 and 0.6 gave the same results; 0.5 was chosen as the less aggressive. The band was chosen against the benchmark, never the holdout.
- **Counts.** None when there are fewer than 4 results. The page shows 3 to 5 (one per three results, capped at 5); the dropdown shows 3.
- **Accessibility.** The block has its own heading. Its result count goes through the existing live region, and keyboard order in the dropdown follows what is shown.
- **Expected effect.** design handoff, grid columns and stakeholder disagrees, and possibly the sections query. The holdout query dashboard layout may also change, but it is not tuned for.

### Step 3. Partial matches, labelled as such

- **When.** The strict "every word must match" search returns fewer than 3 results.
- **What.** Search again, requiring all but one meaningful word. Show those results below any strict matches, labelled as related, never as an answer.
- **Wording.**
  - *Only when there are no exact matches at all:* "No exact matches. Showing related guidance."
  - *When exact matches exist:* the partial results go in a separate, lower group headed "Related guidance".
- **Why it is safe.** Strict matches always rank first, so queries that pass today cannot lose their top results. The benchmark confirms this.
- **Expected effect.** label placement.
- **As built (meeyaow2/Shortcut-#11, pending review).**
  - **Rule.** Queries of two or more meaningful words; strict total below 3; items missing exactly one word. Up to 10 on the page and 3 in the dropdown, ordered by score, ties broken by the usual group order. Context filters apply as usual. Ask UX does not use them.
  - **Labelling.** Each related item says which word it does not match, as typed: "Does not match “placement”". The group note says they match some words, not all. They never appear in Best matches or in the match count.
  - **Benchmark scoring.** Related items are read after the strict list. A pass that depends on them is reported as "via related guidance", separately from strict passes.

### Step 4. Word forms, synonyms and abbreviations

- **Hyphens.** Join hyphenated compounds both ways, as a general rule: auto-save and autosave, e-mail and email, sign-up and signup.
- **Synonyms.** Each one is traced to a page that actually uses the term. A unit test fails if a synonym points to a word that is not in the index.

  | Term | Maps to | Condition |
  |---|---|---|
  | dark mode | dark theme | Only if the colour cheat sheet or another page covers dark themes; otherwise it is a content gap |
  | IA | information architecture | |
  | CTA | button | Already mapped; check it |
  | a11y | accessibility | Already mapped |
- **Excluded.** Stem pairs found only through the holdout diagnosis, such as competitor and competitive, are not added. Adding them would tune against the holdout.
- **Expected effect.** dark mode, if content supports it.

- **As built (Step 4 PR, pending review).**
  - **Phrases.** "hand off", "handing off" and "hand-off" search for "handoff".
  - **Hyphens.** Hyphenated compounds are joined both ways: the index also holds "autosave" for "Auto-save", and a query for "auto-save" searches for "autosave".
  - **Abbreviations.** "IA" becomes "information architecture". CTA (button) and a11y (accessibility) were already mapped and are unchanged.
  - **Word form.** "space" maps to "spacing", because "spacing" does not start with "space". It is a one-way mapping, so "padding" queries are unaffected.
  - **Question words.** "where", "go", "goes" and "put" are stop words, and a word is also dropped when its stem is a stop word ("designs").
  - **Test.** Every mapping target, and at least one word of every synonym group, must be in the index.
  - **Dark mode.** Not mapped. No page covers designing a dark theme: the colour cheat sheet does not mention it, and the Figma pages only mention light and dark modes as variables. Mapping "dark" to colour would be a misleading match, so dark mode is treated as a content gap.
  - **Considered and rejected.**
    - *A summary-line weight (1.5×).* No benchmark gain, and "line height" fell from 1st to 2nd.
    - *A disagree/conflict synonym.* "stakeholder disagrees" fell from 4th to 5th.
    - *Always including the top-scoring result in Best matches.* No gain, and the dropdown lost a pass.

### Step 5. Index cheat-sheet entry titles

- **What.** Give entries such as "Section spacing" and "Columns" title weight and their own anchors, so a query can land on the entry and not only the sheet.
- **Cost.** This enlarges the index. The Step 1 budget decides whether it is acceptable.
- **Expected effect.** how much space between sections and grid columns (supporting Step 2).
- **Found already in place.** The index already holds cheat-sheet entries with their own titles and anchors (for example "Section spacing: 40–64 px" at `/cheat-sheets/spacing#section-spacing`). No change was needed. "how much space between sections" failed on vocabulary ("space"), not on missing entries, and Step 4 fixes it.

### Step 6. Unsuccessful searches

- **Name the word.** Say which word matched nothing.
- **Closest pages.** Offer the closest page titles, using the existing typo-correction vocabulary.
- **Ask UX.** Keep "Ask UX instead".
- **Known gaps.** A small, reviewed list of gaps is kept in a data file: date picker and onboarding to start with. For these, Shortcut says plainly that it does not cover the topic yet. It then offers related guidance, without implying that it answers the question. No content is invented to fill a gap.
- **Heading order.** Fix the heading-order issue in the zero-results state, which axe reports.
- **Content decision.** Whether to write date-picker or onboarding guidance is a separate roadmap decision.
- **As built (Step 6 PR, pending review).**
  - **Known gaps** live in `src/data/search-gaps.ts`: date pickers, onboarding and first-run, and designing a dark theme (added after the Step 4 review). For these, the page shows a note: "Shortcut does not cover … yet". The note says what the results below do and do not offer, and links one nearest page. The dropdown and its status announcement say the same.
  - **Results are not hidden.** They still appear, but no longer read as an answer. The benchmark still counts these queries as failures and notes that search says the topic is not covered.
  - **Unknown words.** Words that appear nowhere on Shortcut, even allowing for typos, are named ("Nothing on Shortcut mentions “zzqxv”"). This also answers the Step 3 limitation for queries such as "asdf table".
  - **Closest pages.** Related guidance (Step 3) and typo correction already offer these; no separate list was added.
  - **Heading order.** The zero-results title is now an h2; axe reports no violations.

### Step 7. Broad results

- **What.** For short queries with more than 50 results, show Best matches and collapse each group to its top 2, with "Show more".
- **Expected effect.** Clears the broad flags (chatbot and design handoff). This is a presentation change and is reported as one, not as relevance.
- **As built (Step 7 PR, pending review).**
  - *Presentation:*
    - **Collapsed groups.** Above 50 matches, each group shows its top 2 with "Show all N …" (`aria-expanded`, focus stays on the button). A group is collapsed only when that hides at least 2 results.
    - **Filter by type.** A labelled "Show" select narrows the list to one type, with counts, and announces "Showing N of M". A row of buttons was tried first, but at 375 px its 18 buttons pushed results about 1,300 px down.
    - **Refine field.** The results page has a labelled refine field.
    - **Counts.** The lede still gives the full count, and each group heading gives its full count, so collapsing never hides how many there are.
  - **Save on the search page.** It saved "/search/" without the query, so every search shared one saved entry. On the live site, saving "toast" marked Save as pressed on "modal", and the saved entry opened an empty search. It now saves the search itself (for example "Search: “toast”" at `/search/?q=toast`), and there is no Save button when there is no query.
  - *Relevance (separate commit):* synonyms now match whole words (plus -s or -es), not word starts. "spec", a synonym of handoff, had been matching "specific", and "ai" had been matching "aims".
  - **Highlighting.** Highlights and snippets follow the same rule: a synonym is marked only as a whole word, while the reader's own words are marked at word starts.
  - **Measured.** Results counts fell: design handoff 116 → 75 (31 shown before expanding), chatbot 162 → 154 (24 shown), breadcrumbs 66 → 61 (28 shown). Benchmark, holdout and dev scores and ranks are unchanged.

## Natural-language queries

Common question words ("how", "what", "should") are already dropped as stop words. Every remaining word must still match, so question-style searches are uneven. Tested on 11 Dec 2026, on `main`:

| Query | Result |
|---|---|
| what size should a button be | 24 results; the Buttons cheat sheet is 3rd |
| how much space between sections | 3 results, none relevant (benchmark failure) |
| how big should a touch target be | 0 results: "big" matches nothing, so the touch-target guidance is never reached |

- **The fix.** Steps 3 (partial matches) and 2 (Best matches) are the main remedies. A word such as "big" is better handled by the partial-match fallback than by a growing stop-word list.
- **A separate development set.** Write about 15 natural-language queries, such as the third one above, for tuning. Keep them apart from the benchmark and the holdout, so neither becomes a training set.

## Performance

- **Budgets per step.**
  - Index growth no more than 5% gzipped.
  - 95th-percentile query time under 16 ms in Node for the 40 queries.
  - No more than 10 KB gzipped added to `/search` or `/ask`.
- **Loading.** Loading the index only when it is needed (in the roadmap's "Next" list) is a separate PR and does not change results.

## Testing for every step

- **Benchmark.** `npm run bench:search -- --compare` shows no regressions, with the holdout reported.
- **Unit tests.** Tests for `text-search.ts` and `search.ts`: hyphen joining, the partial-match fallback, Best matches ordering, and that every synonym is backed by a word in the index.
- **Accessibility and journeys.**
  - axe on /search and /ask with results, with no results and with a known gap.
  - Keyboard: the search box dropdown, Best matches, "Show more".
  - The existing journeys: `/` focuses search, and Ask routing.
- **Build checks.** Build, lint, types, the GitHub Pages base path, and no change to deployment configuration.

## Decisions (approved 11 Dec 2026)

1. **Best matches.** On both the search page (3 to 5) and the dropdown (top 3), with no duplicates between Best matches and the groups.
2. **Partial matches.** Yes. "No exact matches. Showing related guidance." is used only when there are no exact matches at all. Different wording is used when exact and related results appear together. Weak results are never presented as authoritative.
3. **Known gaps.** Date picker and onboarding.

**Stop rules.** A search change is not merged if any of these happen:
- a passing query regresses;
- a performance budget is exceeded without explanation;
- Search or Ask UX breaks;
- an accessibility issue is introduced.

## Out of scope

- Analytics or logging of search text.
- Server or third-party search.
- New content to fill gaps.
- Changes to the information architecture or navigation.
- Changes to the benchmark method or queries.
