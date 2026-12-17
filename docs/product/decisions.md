# Decision log

One entry per decision, newest first.

- **Format.** Each entry gives the date, the decision, the reason and who made it.
- **Changing a decision.** Add a new entry that supersedes the old one; do not edit the old entry.

---

### 2026-12-17. Lighter typography and a simpler updates section (pending review)

- **Decision.** Headings move from Bricolage Grotesque to Figtree; Instrument Sans stays for everything else. This supersedes the type line of the 2026-12-11 and 2026-12-16 entries.
  - Headings use weight 600 (the hero 700), letter spacing of about −0.02em and line height 1.2; the hero, section and page titles are smaller.
  - Small labels use the body face in sentence case. Monospace is kept for code, tokens and measured values.
  - Decorative numbering goes: home section indexes and numbered article sections. Real sequences (process steps, Solo Kit stages) keep their numbers.
  - Selection boxes stay only where they teach: the spacing playground and the hero, where they now appear with "Show the specs". Section fronts lose the title selection and the dot grid.
  - "Industry and design updates" becomes "What's new in design": a tinted, text-only lead story beside a short dated list. No letter tiles, drawn previews or cursor graphics. Official article images are left out until their reuse is confirmed.
- **Reason.** Headings were heavy and tightly set, long titles were hard to read, and repeated canvas details had become decoration.
- **Made by.** The author.

### 2026-12-16. Extend the marked-up canvas across the site (pending review)

- **Decision.** Carry the direction to every page through shared templates rather than page by page:
  - *Section fronts*: the title selected on a dot-grid canvas, with the area's specimen pinned beside it. Singapore gets its own (local number formats).
  - *Knowledge pages*: a mono kicker (area / kind), a tighter title, numbered sections and a numbered "On this page" list.
  - *Workspace pages*: a compact header, so the work starts high up.
  - *Tools*: the tool sits in a window with a mono title bar on a canvas, and the other tools are lettered keys.
- **Content types.**
  - Method processes are drawn as a route.
  - Workplace situations are sticky notes.
  - Library groups and the search results carry their area's colour, and the Library opens with area tabs.
  - Single-choice filters are one segmented strip.
  - Interactive cards lift onto a hard shadow in the page's area colour.
- **Lessons.** Tap targets are shown on a phone's file list and contrast on a real notice with a button.
- **Unchanged.** Content, addresses, search, saved data and every tool's behaviour. Budgets are unchanged and met (home 205.2 KB of 206 KB).
- **Made by.** Proposed for the author's review; not merged or deployed.

### 2026-12-16. The lab: index tabs instead of a night panel (pending review)

- **Decision.** The home lab drops its permanent dark surface in light mode. The six experiments sit behind coloured index tabs, each in its own area colour. The chosen tab's colour floods the folder from where the tab sits. Each lesson lays its drawing beside its question, controls and answer, on a smaller canvas. "breaking" is set with its letters out of line, and they fall back into line on hover. Still CSS only; dark mode follows the site's theme.
- **Why.** The author found the dark purple section heavy and the sidebar conventional.
- **Made by.** Proposed for the author's review; not merged or deployed.

### 2026-12-16. Playground direction, art direction pass: the marked-up canvas (pending review)

- **Decision.** Push the playground further, on the home page, the Spacing cheat sheet and the modal, drawer or page comparison first. Shortcut is drawn as a design marked up by a senior designer: selection handles, redline measurements, cursor tags, mono labels and a dot-grid canvas. These are original CSS and SVG, not illustrations.
- **Why.** The author reviewed the refinement (meeyaow2/Shortcut-#18) and found it consistent but conventional. The marks are the vocabulary designers already use, so the site can demonstrate the principles it teaches.
- **Home.**
  - The deck fan is replaced by a board of six tilted specimens, one per area. Hovering or focusing one shows its principle being fixed.
  - "Show the specs" (CSS only) annotates the hero with its real sizes and contrast ratios.
  - The lessons become a lab with a rail of six experiments; the responsive frame can now be dragged.
  - The task phases become a route. The quick answers are drawn to size. Tools and Workspace overlap.
  - Home stays without client JavaScript beyond the existing budget.
- **Spacing cheat sheet.** An inspector header, a "Space this form" playground (rulers, snapping, before and after, live verdict), and scales drawn to size.
- **Pattern comparison.** One fictional invoice panel morphs between modal, drawer and full page. The quick decision maps each condition to its option, and the options sit in one aligned table.
- **Type.** Bricolage Grotesque now loads its width axis for condensed figures. Still predominantly sans-serif.
- **Budgets.** Unchanged and met (home JS 204.9 KB of 206 KB).
- **Made by.** Proposed for the author's review; not merged or deployed.

### 2026-12-14. Playground direction, refinement: area colours, header variants, the deck and more lessons (pending review)

- **Decision.** Build on the approved playground direction rather than restart it. Give each knowledge area one colour and use that colour, not a new composition, to tie pages together.
- **Area colours.** UI fundamentals coral, Accessibility mint, UX patterns and systems sky, Research and practice pink, Tools and AI violet, Workspace sun (muted, so yellow stays rare), Singapore UX coral. One map (`src/data/areas.ts`) sets the colour from a page's address, so the navigation, headers, task lists and the home deck agree.
- **Headers.** Two variants of one component. *Panel*, the area's tint with a small composition, only on the front page of a section. *Strip*, a compact header with the area's label and a short colour bar, on pages people work in. Search, Ask, Updates and Library keep a neutral strip.
- **Home.** The fan is now the Shortcut deck: one card per area, each stating one principle with a small drawing of it, linking to the page that explains it. It is highest in the middle, makes room for the card under the pointer, and becomes a tilted grid on phones. Task phases sit on one surface with coloured keys rather than three tints. Tools sit on one violet band. A new "Explore by area" section lists each area's main pages.
- **Lessons.** Four new CSS-only lessons (spacing steps, type scale ratios, responsive widths, button states), used as the lead on the Spacing, Typography, Responsive design and Buttons sheets and linked from the home band. Pattern demos sit on a dotted "lab" stage.
- **Performance.** `PageHeader` moved to its own module so client components that use the shared primitives do not bundle the area map; home JavaScript went from 205.9 KB to 204.9 KB.
- **Made by.** Pending the author's review of the pull request.

### 2026-12-14. Playground direction, first pass: home page, cheat sheets and tools (approved)

- **Decision.** Start again from the pre-redesign site (`df8681f`), which already had every functional and search improvement, and give it a playful but practical identity. The editorial redesign (draft PR #16) is kept for reference only.
- **Colour.** Six hues (coral, mint, violet, sky, pink, sun), each with a solid for shapes, a tint for surfaces and a deep shade for text on the tint. Cobalt stays the colour of interaction. Sun (yellow) appears at most once or twice a page. One night surface carries the home lessons.
- **Type.** Sans throughout: Bricolage Grotesque for headings, Instrument Sans for everything else. No serif display type and no oversized headlines.
- **Home.** A fan of six specimen cards (spacing, contrast, tap targets, forms, type scale, patterns), each a small working example drawn in type and solid shapes, linking to its page. The three interactive lessons on the night band, where options are pills and the drawing moves between values. Tasks grouped by phase on three tints. Quick answers, read from the cheat-sheet data. All CSS: no JavaScript added to the home page.
- **Inner pages.** Cheat sheets and tools open with a toned header panel (mint and violet) holding one fact on a tilted card. The reading and tool layouts below it are unchanged. The Accessibility, Forms and Mobile sheets open with a lesson.
- **Appearance.** Dark follows the system setting through the same token names.
- **Not yet applied.** Other templates (patterns, research, search, workspace) keep the earlier look until this pass is approved.
- **Made by.** The author, on review of PR #17.

### 2026-12-14. Search Step 7: broad results, and what Save saves on the search page

- **Problem.**
  - *Too many results:* "design handoff" returned 116 matches as one long list.
  - *Weak matches:* some came from synonyms matching word starts ("spec" in "specific").
  - *Save:* on the search page, Save stored "/search/" with no query. Every search shared one saved entry, which opened an empty search. Confirmed on the live site.
- **Baseline.** Benchmark 21 of 25, holdout 14 of 15. Broad: design handoff 116, chatbot 162, breadcrumbs 66.
- **Presentation decisions** (not relevance):
  - *Collapsed groups:* above 50 matches, each group shows its top 2 with "Show all".
  - *Filter by type:* a select. A row of 18 buttons pushed results off a phone screen.
  - *Refine field:* a labelled field on the results page.
  - *Counts:* full counts in the lede and in every group heading.
  - *Save:* now saves the search, query included, as "Search: “…”".
- **Relevance decision** (separate commit). Synonyms match whole words, with plural -s or -es. The reader's own words still match word starts. Highlights and snippets follow the same rule, so a page is never shown with "specific" marked for "spec".
- **Considered and rejected.**
  - *Removing Save from the search page.* It is useful once it saves the query, and removing it would drop working functionality.
  - *Hiding groups entirely.* It would make counts misleading.
  - *Raising the query-time budget.* The first whole-word check took p95 to 13.7 ms. It was rewritten as a single scan instead, bringing p95 back to about 6.2 ms.
- **Measured result.** Automated checks, not user research.
  - *Shown before expanding:* design handoff 116 matches → 75, with 31 shown; chatbot 162 → 154, with 24 shown; breadcrumbs 66 → 61, with 28 shown.
  - *Scores and ranks:* benchmark 21 of 25, holdout 14 of 15 and dev 14 of 15, with no rank changes.
- **Limitations.**
  - *Collapse threshold:* "Top 2" and "above 50" come from the plan and have not been tested with people.
  - *Shorter word forms:* synonyms no longer match them (for example "validating" for "validation").
  - *Homepage JavaScript:* 205.7 KB, close to the 206 KB budget.
  - *Testing:* Chromium only.
- **Validation needed.** Usability task 7: whether people use "Show all" and the filter, and whether they understand what Save stores.
- **Made by.** Proposed by Claude Code for the author's review.

### 2026-12-14. Search Step 6: unsuccessful searches and known gaps

- **Problem.**
  - *Known gaps:* searches for topics Shortcut does not cover (date picker, onboarding) return loosely related pages that can look like an answer.
  - *Unknown words:* words that appear nowhere on the site were not named.
  - *Heading order:* the zero-results state skipped a heading level (h1 to h3).
- **Baseline.** After Step 4: benchmark 21 of 25, holdout 14 of 15. Date picker and onboarding are flagged content gaps, and dark mode is a gap in practice.
- **Decisions.**
  - *Known-gaps file:* a small, hand-reviewed list in `src/data/search-gaps.ts`. Each entry gives a plain note, what the results do and do not offer, and one nearest page.
  - *Dark mode:* added to the list, because no page covers dark themes.
  - *Unknown words:* named in the message.
  - *Heading order:* the zero-results title is now an h2.
  - *Backlog:* dark-theme guidance added to the roadmap alongside date picker and onboarding.
- **Considered and rejected.**
  - *Hiding results for gap queries.* Some are still useful (the Singapore date formats page); hiding them removes working functionality.
  - *Writing stub guidance to fill the gaps.* That would be inventing content.
  - *Marking these queries as passes in the benchmark.* A notice is not relevant guidance.
- **Measured result.** Benchmark 21 of 25 and holdout 14 of 15, both unchanged, with no rank changes. This step changes what unsuccessful searches say, not ranking. The three gap queries still fail, now with an explicit "not covered yet" message.
- **Limitations.**
  - *Exact patterns only:* the list covers just the patterns written into it, so a gap phrased differently is missed.
  - *Nearest page:* chosen by hand.
  - *Testing:* Chromium only; no screen reader or real devices.
- **Validation needed.** Whether readers understand the notice and find the nearest page useful.
- **Made by.** Proposed by Claude Code for the author's review.

### 2026-12-14. Search Steps 4 and 5: vocabulary

- **Problem.** Some queries fail because the reader's words differ from the page's: "space" for spacing, "handing off" for handoff, hyphenated spellings, "IA", and question words such as "where" and "go" that match unrelated pages.
- **Baseline.** After Step 3: benchmark 20 of 25, holdout 13 of 15, development 12 of 15.
- **Decisions.**
  - *Phrase joining:* hand off becomes handoff.
  - *Hyphenated compounds:* joined both ways, as a general rule.
  - *Abbreviation:* IA expands to information architecture.
  - *Word form:* space maps to spacing, one way only.
  - *Question words:* four more stop words, with stop words also checked after stemming.
  - *Traceability:* a unit test checks that every mapping lands on words the index contains.
  - *Step 5:* cheat-sheet entries were already indexed with their own titles and anchors, so no change was made.
- **Considered and rejected.**
  - *Summary-line weight.* No gain, and a rank loss on "line height".
  - *Disagree/conflict synonym.* It made "stakeholder disagrees" worse (4th to 5th).
  - *Always putting the top-scoring result in Best matches.* No gain, and a dropdown regression.
  - *Mapping "dark" to colour guidance.* Misleading; no page covers dark themes.
- **Measured result.** Automated checks, not user research.
  - *Benchmark:* 20 to 21 of 25. "how much space between sections" now ranks 1st, a strict match.
  - *Holdout:* 13 to 14 of 15. "autosave" now ranks 1st. That comes from the general hyphen rule. The approved plan named auto-save as an example of that rule, so this holdout gain is less independent than the others.
  - *Development:* 12 to 14 of 15.
  - *Ranks:* no regressions, and no first-relevant rank got worse against main.
- **Why 23 of 25 is not reached.** Two failures are content gaps (date picker, onboarding). Dark mode is effectively a third: no page covers it, so it cannot pass without a misleading match. That leaves "stakeholder disagrees". The relevant page ranks 4th because every candidate matches both words only in its body, so the group order decides. Each fix tried made it worse or caused a regression. Without new content, the honest ceiling is 22 of 25; the measured result is 21.
- **Limitations.**
  - *Fixed rules.* The phrase and abbreviation lists are short, hand-written rules.
  - *Stop words.* "where" and "go" are now ignored, so a query that genuinely needs them loses them.
  - *Testing.* Chromium only.
- **Validation needed.** The vocabulary people actually use, from usability sessions and (if approved later) search logs.
- **Made by.** Proposed by Claude Code for the author's review.

### 2026-12-14. Search Step 3: partial matches as related guidance

- **Problem.** Search requires every meaningful word, so one unmatched word ("placement", "analysis", "safely") hides useful guidance and leaves "Nothing matches".
- **Baseline.** Benchmark 19 of 25, holdout 11 of 15, development queries 9 of 15 (after Step 2).
- **Decision.** When strict search finds fewer than 3 results for a query of 2 or more words, show items that match all words but one in a separate "Related guidance" group. Each says which word it does not match. "No exact matches. Showing related guidance." appears only when there are no exact matches.
- **Considered and rejected.**
  - *Merging partial matches into the main list by score.* It would present weak results as answers and could displace exact ones.
  - *Partial matches for every query.* Broad queries would gain more noise.
  - *Single-word queries.* With one word, "all but one" is nothing, so these keep their current behaviour.
  - *Tuning the threshold or wording against the holdout.* Not done; the threshold of 3 comes from the approved plan.
- **Measured result.** Benchmark 19 to 20 of 25: "label placement" now passes at rank 3, via related guidance. Holdout 11 to 13 of 15: "design token naming" (rank 2) and "competitor analysis" (rank 1), both via related guidance. These holdout gains come from the general rule, not from tuning. Development queries 9 to 12 of 15, all 3 via related guidance. There are no regressions and no strict ranks changed. These are automated relevance checks, not user research.
- **Limitations.**
  - *Gibberish.* A query with one unknown word (for example "asdf table") now shows related guidance for the other word, labelled "Does not match “asdf”", instead of "Nothing matches".
  - *Two-word queries.* For these, related guidance is effectively a one-word search; the labelling makes that clear, but some items are loose (for example icon-label guidance for "label placement").
  - *Testing so far.* Chromium only, at 1280 and 375 px. No screen readers or real devices.
- **Validation needed.** Whether readers notice the "Does not match" label and treat related items as leads rather than answers (research plan, search tasks).
- **Made by.** Proposed by Claude Code for the author's review.

### 2026-12-11. Search Steps 1 and 2: measurement and Best matches

- **Problem.** Search failed 8 of 25 benchmark queries. The benchmark also read results at a different limit from the page, so it could drift from what readers see.
- **Baseline.** Benchmark 17 of 25, holdout 11 of 15 (automated relevance checks, not user research).
- **Step 1 decisions (meeyaow2/Shortcut-#9).**
  - **Shared layout.** One function, `displayLayout`, decides how results are laid out. The page renders it and the benchmark reads it.
  - **Frozen baseline.** `results.md` and `baseline.json` stay frozen; `--compare` fails on any regression.
  - **Measurement.** Development queries are kept apart from the fixed sets, and each failure is labelled by kind.
  - **Performance budgets.** Index load 400 ms; query p95 8 ms; JavaScript 206 KB on `/`, 475 KB on `/search/` and 485 KB on `/ask/`, all gzipped. They are approved as regression guardrails, not goals, and are Node and build measurements, not browser or mobile ones.
  - **Correction.** The page asks for 50 results per group, not 6. Outcomes and ranks are identical at either limit; only result counts changed.
- **Step 2 decisions (meeyaow2/Shortcut-#10).**
  - **Where.** Best matches appear on the search page (3 to 5) and in the dropdown (3), with no duplicates in the groups below.
  - **How they are chosen.** Results scoring at least half the top score, in the usual display order.
- **Considered and rejected: pure score order for Best matches.** It fixed "design handoff" and "grid columns" but pushed "error message" from 1st to 6th. Loosely related items (a prompt, an Ask UX answer, a design-system comparison) repeated both query words in their titles, so they outscored the pattern and cheat sheets that answer the question. The score does not know which kinds of content help most; the existing group order does.
- **Considered: tighter score bands (0.67 to 1.0).** Each regressed "error message". Bands of 0.5 and 0.6 gave the same results; 0.5 was chosen as the less aggressive. The band was chosen against the benchmark, never the holdout.
- **Measured result.** The benchmark rose from 17 of 25 to 19 of 25 ("design handoff" 4th to 1st; "grid columns" 5th to 3rd, a narrow pass). The holdout is unchanged at 11 of 15, with no regressions. These are automated relevance scores. They say nothing about whether people find things more easily or are more satisfied.
- **Limitations.** The 0.5 band is a heuristic. "Grid columns" passes only just. Browser, screen-reader and real-device behaviour has not been tested.
- **Validation needed.** Usability task 7 in the research plan: whether people notice and use Best matches, and what they actually type.
- **Made by.** The author (approved 11 Dec 2026).

### 2026-12-11. Release credibility and Saved focus; approve the search plan

- **Decision.**
  - Merge and deploy meeyaow2/Shortcut-#4 (after the refinements below passed QA) and meeyaow2/Shortcut-#7.
  - Merge the search plan, meeyaow2/Shortcut-#8, as documentation, with its three decisions: Best matches on the page and in the dropdown; labelled partial matches; date picker and onboarding as known gaps.
  - Build search one step per PR, running the benchmark after each step.
- **Rules.**
  - The benchmark, holdout and relevance criteria stay fixed.
  - Relevance, presentation, coverage, performance and user experience are reported separately.
  - A step is not merged if it regresses a passing query, breaks Search or Ask UX, adds an accessibility issue, or exceeds a performance budget without explanation.
- **Made by.** The author.

### 2026-12-11. Touch Target Checker by platform; dates, not "today"; tables by container width

- **Decision.** Approved as refinements to meeyaow2/Shortcut-#4.
  - **Touch Target Checker.** Add a platform choice: Web (CSS px), iOS and iPadOS (pt), Android (dp). Each platform is checked only in its own unit.
    - *Web.* Shows WCAG 2.5.8 (AA) and 2.5.5 (AAA) separately. A target under 24 px that passes only through spacing is marked preliminary, because one gap cannot describe a real layout. The other exceptions are listed, not scored.
    - *iOS and Android.* Shows platform guidance: Apple's 44 pt default and 28 pt minimum; Android's recommended 48 dp. Spacing is advice and is not scored. No WCAG result is shown, because the tool does not convert units.
  - **Freshness.** Labels always show the recorded check date, never "today", "yesterday" or "N days ago". The viewer's date only decides colour and the 90-day flag.
  - **Comparison tables.** Switch between the table and the stacked layout on the figure's own width (a container query), not the viewport's. Any other table that has to scroll sideways becomes a named, focusable region with a visible hint.
- **Why.** A relative date can be wrong on a mis-set clock, in a cached copy or in a screenshot. The Checked column was cut off at intermediate widths. The checker mixed units and could read as a WCAG verdict.
- **Made by.** The author.

### 2026-12-11. Refine the guidance types

- **Decision.** Supersedes "One classification vocabulary" below. Comparison tables call the column "Guidance type". The legend has two groups.
  - **From published sources:** Formal standard; Government requirement (or Government recommendation); Platform guidance (Apple, Google); Design-system guidance; Practitioner insight; Published guidance. Two further types appear where they apply: Voluntary framework (for example NIST AI RMF) and Company case study.
  - **Shortcut editorial:** Common practice; Context-dependent; Emerging.
- **Why.** Platform recommendations, such as Apple's 44 pt, were labelled the same as an organisation's design system, and a voluntary framework was labelled a formal standard.
- **Made by.** The author (refinements requested on meeyaow2/Shortcut-#4).

### 2026-12-11. Merge the Save fix, search benchmark and product documents; refine the credibility PR

- **Decision.** Merge meeyaow2/Shortcut-#3, meeyaow2/Shortcut-#5 and meeyaow2/Shortcut-#6. Refine meeyaow2/Shortcut-#4 before it merges:
  - Home page eyebrow "Your practical design companion", with a shorter supporting line and the search placeholder "Search design guidance..."
  - Footer: "An independent design reference project."
  - Comparison tables: the "Weight" column becomes "Guidance type"; labels separate formal standards, platform guidance, design-system guidance and editorial recommendations.
  - Touch-target comparison: state that CSS px, pt and dp are different units.
- **Also.** Fix focus loss on the Saved page in a separate PR. Prepare a search implementation plan for review before any search change.
- **Made by.** The author.

### 2026-12-11. Keep product docs public, research private

- **Decision.** The documents in `docs/product/` are public. The full audit report, research notes, recordings, consent forms and participant details stay in private storage. `research/private/` is ignored by git.
- **Why.** The repository is public. Participants' privacy and employers' confidentiality come first.
- **Made by.** The author.

### 2026-12-11. Measure search before changing it

- **Decision.** Commit a fixed 25-query benchmark and a 15-query holdout set, with written relevance criteria, before any change to search.
- **Target.** 23 of 25 queries pass.
- **Why.** Changes should be judged against a baseline, not by eye.
- **Made by.** The author (approved), proposed in the audit.

### 2026-12-11. One classification vocabulary

- **Decision.** Labels across the site use these terms:
  - Formal standard
  - Government requirement or recommendation
  - Design-system specific
  - Practitioner insight
  - Common practice
  - Context-dependent
  - Emerging
- **Rules.** Classify only where the evidence supports it. Keep the labels visually quiet.
- **Made by.** The author (approved).

### 2026-12-11. Show only checks that happened

- **Decision.** Remove the shared verification date and every other undocumented date. Use three statuses:
  - "Checked against source" shows a date only when a content check is recorded.
  - "Link checked" covers checks by script.
  - "Not yet checked" covers everything else.
- **Rule.** Sources that could not be reached are never marked broken.
- **Why.** The old dates claimed checks that had not happened.
- **Made by.** The author (approved). Implemented in meeyaow2/Shortcut-#4.

### 2026-12-11. Disclose AI assistance and the lack of expert review

- **Decision.** Add an About page, linked from the footer. It explains:
  - Shortcut's origins
  - where content comes from
  - the use of AI in research, drafting and development
  - that not every entry has been personally checked
  - that there has been no formal expert review
- **Placement.** No repeated disclaimers elsewhere.
- **Made by.** The author (approved).

### 2026-12-11. No information-architecture changes in this phase

- **Decision.** No section is removed, merged or substantially restructured, and no major feature is added.
- **Why.** Duplication is recorded instead, and decisions wait for research (M2).
- **Made by.** The author.

### 2026-12-11. Positioning and principles

- **Decision.** Shortcut is a practical design companion, especially for junior and solo designers, and useful at any level. The audience segments are hypotheses.
- **Tagline restored.** "Everything UI/UX, without the rabbit hole."
- **Principles.** Credible, Discoverable, Actionable.
- **Unchanged.** Brand and visual design.
- **Made by.** The author.

### 2026-12-11. Allow 20 hosts for source checking

- **Decision.** Add 20 hosts to the personal development environment's network allowlist, to check cited links and read competitor pages. The hosts and reasons are listed in [baseline.md](baseline.md).
- **Rule.** No further environment changes without approval.
- **Made by.** The author (approved at the time).

### 2026-12-07. Ship V2

- **Decision.** Merge V2 (meeyaow2/Shortcut-#2) to `main` and deploy it.
- **Made by.** The author.
