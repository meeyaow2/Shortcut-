# Roadmap and backlog

Last updated 11 December 2026.

Everything here is a **Proposal** unless it is marked done. The order follows the three principles:

1. **Credible** comes first.
2. **Discoverable** comes next.
3. Anything structural waits until research has been done.

## Milestones

| Milestone | Contents | Exit criteria | Status |
|---|---|---|---|
| M0. Agree direction | Positioning, principles, documentation | Brief and decision log approved | Done: meeyaow2/Shortcut-#6 |
| M1. Credibility | Real check dates, About page, WCAG wording, link repairs, tagline, Save fix | No blanket dates; every check shown is recorded; About page live | Done: meeyaow2/Shortcut-#3, meeyaow2/Shortcut-#4 |
| M2. Research round 1 | Interviews and usability evaluation ([research-plan.md](research-plan.md)) | Assumptions A1–A6, A8 and A9 marked supported, weakened or unclear | Planned |
| M3. Findability | Search improvements measured against the benchmark; consolidation decisions informed by M2 | 23 of 25 benchmark queries pass with no regressions, holdout reported alongside; each overlap has a decision log entry | Baseline merged (meeyaow2/Shortcut-#5); plan approved (meeyaow2/Shortcut-#8); implementation in progress, one step per PR |
| M4. Upkeep | A sustainable routine for Updates, AI and Figma content, link checks and content checks | A routine written down and followed for one month | Planned |

## Backlog

### Now (M1)

| Item | Why | Status |
|---|---|---|
| Fix the Save button accessible name | Its accessible name changed when pressed | Done: meeyaow2/Shortcut-#3 |
| Replace the shared verification date with recorded checks | Dates claimed checks that had not happened | Done: meeyaow2/Shortcut-#4 |
| Fix the WCAG 2.5.8 wording and other overstatements | Rules were stated without their exceptions | Done: meeyaow2/Shortcut-#4 |
| About and editorial page | Discloses origins, AI assistance, no expert review and how checking works | Done: meeyaow2/Shortcut-#4 |
| Repair the broken link and redirects; add a link-check script | 1 broken link and 4 redirects (3 found in the audit, 1 by the new script) | Done: meeyaow2/Shortcut-#4 |
| Restore the tagline | It had been removed in V2 | Done: meeyaow2/Shortcut-#4 |
| Keep focus in place after removing an item on the Saved page | Focus moved to the page body | Done: meeyaow2/Shortcut-#7 |
| Check target sizes by platform, in each platform's own unit | The checker mixed CSS px, pt and dp | Done: meeyaow2/Shortcut-#4 |

### Next

| Item | Why | Effort |
|---|---|---|
| Work through content checks, starting with the most-viewed cheat sheets and WCAG references | Most citations now honestly say "Not yet checked" | Ongoing, small batches |
| Search improvements, following [search-plan.md](search-plan.md) | 8 of 25 benchmark queries fail | Medium; in progress |
| Load the search index lazily on `/search` and `/ask` | These pages load about 460 KB of JavaScript, against about 200 KB elsewhere | Low |
| Re-check the 87 links that could not be checked, from an environment that can reach them | Most could not be checked because of network limits | Low |
| Verify the Atlassian statistics | The host was blocked during the audit | Low |

### After research (M2)

These need evidence first. **Decision:** no change in this phase.

| Item | Depends on |
|---|---|
| Choose one main home per topic (spacing, design review and checks, research guides); cross-link the others | M2 findings, A4 |
| Decide the future of Ask UX alongside search | Whether participants use it |
| Decide the depth of Enterprise UX, Design in Practice and Singapore content | A6 and interviews |
| Simplify the Figma and AI vendor summaries, which age quickly | Upkeep data (A7) and research |
| Add date picker or onboarding guidance | Whether research shows people need it |
| Add guidance on designing a dark theme (colour, contrast, elevation) | Whether research shows people need it. Found as a gap in search Step 4; Figma pages cover light and dark modes only as variables |

**Confirmed future content (approved 14 Dec 2026):** dark mode (designing a dark theme), date pickers, and onboarding. These are scheduled additions; until published, search says they are not covered.

**Known search gaps.** Search tells readers plainly when they ask about one of these topics: date pickers, onboarding and first-run, and designing a dark theme. The list is in `src/data/search-gaps.ts`. Remove an entry when its guidance is published.

### Not planned

- Accounts or sync.
- AI-generated answers.
- Paid APIs or features.
- New major sections.
- Analytics. This needs a separate decision; see Measurement below.

## Updates feed proposal

**Fact.**

- **Volume.** The feed has 17 items, dated 17 Sep to 6 Oct 2026, with nothing newer.
- **Dates.** Every item carried the shared verification date.
- **Kinds of item.** Announcements from vendors sit beside changes to standards.

**Proposal.** A sustainable approach, with no automated publishing unless separately approved.

1. **Sources.** Use only primary, authoritative sources:
   - W3C and WAI publications
   - official design-system changelogs (Material, Apple, GOV.UK, SGDS, Atlassian, and others)
   - vendor release notes for tools already covered
   - Singapore government standards pages
2. **What each entry says:**
   - date published
   - date added
   - source link
   - what changed, in the source's terms
   - what it means for design, labelled as Shortcut's reading
   - whether it changes any existing guidance on the site, with a link
3. **Keep two kinds apart.**
   - *Changes to established guidance*, such as a new WCAG version or a design system deprecating a component. These should prompt an update to the affected pages.
   - *Recent announcements*, such as new tool features. These are dated news and are never presented as guidance.
4. **Archive.** After 6 months, move announcements to an archive section. Changes to guidance stay listed against the page they changed.
5. **Cadence.** Monthly, in one sitting of about an hour.
   - Say on the page when it was last reviewed.
   - If a month is missed, the page should show that, not hide it.
   - If monthly proves too much, reduce the scope to standards and design systems only.
6. **Content checks.** An entry counts as checked only when it is recorded in `src/data/verification.ts`.

## Measurement

**Fact.** Shortcut has no analytics. GitHub Pages provides no visitor logs to site owners.

**Proposal.** Start with measures that collect no personal data:

- **Search quality.** Run the fixed benchmark (`npm run bench:search`) before each release.
- **Corrections.** Count the GitHub issues opened from the About page link.
- **Upkeep effort.** Log the time spent on link checks, content checks and Updates for one month (this tests A7).

Decide on any visitor analytics only after M2, once it is clear which questions they would answer.

- **Hard requirements:** any service would need to be cookieless and aggregate-only, and would need your approval.
- **Never send:** raw search text or saved content.
