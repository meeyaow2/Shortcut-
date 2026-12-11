# Decision log

One entry per decision, newest first.

- **Format.** Each entry gives the date, the decision, the reason and who made it.
- **Changing a decision.** Add a new entry that supersedes the old one; do not edit the old entry.

---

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
