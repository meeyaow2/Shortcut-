# Baseline, December 2026

This document records the state of Shortcut before the credibility and findability work. It summarises the December 2026 product audit. The full audit report is kept privately and is not in this repository.

**The audit was an AI-assisted product review** of the live site, the code and the cited sources, carried out by an AI model and directed by the author. It was not an independent human expert review, and it did not include research with users. Judgements in it are labelled **Review finding**.

## Release state

- **Fact.** V2 merged to `main` on 7 Dec 2026 (meeyaow2/Shortcut-#2). The site is deployed from `main` to GitHub Pages. This baseline describes `main` at `27ac502`, before the changes below.
- **Fact.** The Save button accessibility fix was pushed to the V2 branch after it had merged, so it never reached production. It was merged separately on 11 Dec 2026 (meeyaow2/Shortcut-#3).

### Status of the follow-up work (11 Dec 2026)

| Pull request | What | Status |
|---|---|---|
| meeyaow2/Shortcut-#3 | Save button accessible name | Merged and deployed |
| meeyaow2/Shortcut-#5 | Search benchmark and proposal; no change to search | Merged |
| meeyaow2/Shortcut-#6 | These product documents | Merged |
| meeyaow2/Shortcut-#4 | Credibility: check statuses, About page, WCAG wording, link repairs, tagline, guidance types, platform-aware Touch Target Checker | Merged and deployed |
| meeyaow2/Shortcut-#7 | Saved page: keep focus in place after removing an item | Merged and deployed |
| meeyaow2/Shortcut-#8 | Search implementation plan | Approved; merged as documentation |
- **Fact.** There are no analytics, tracking or feedback forms. Saved pages, reviews and drafts are stored only in the browser.

## Inventory

**Fact.** Counts come from the built site and `src/data` on 11 Dec 2026.

**Review finding.** The "Fit" column is the reviewer's judgement against the proposed purpose.

| Area | Size | Fit |
|---|---|---|
| Home and 6 task hubs | 7 pages | Strong |
| Pattern Decision Library | 28 + index | Strong |
| Cheat sheets | 35 | Strong |
| Compare Design Systems | 22 | Overlaps with cheat sheets |
| Design System Library | 6 + index | Partial |
| Design Checks | 2 + index | Overlaps with Design Review |
| Design Review | 1 page, 7 modes | Strong |
| Design Tools | 10 | Strong |
| Templates | 27 | Strong |
| Research and Practice Guides | 15 | Overlaps with Research Methods |
| Research Methods | 14 | Strong |
| Open Design Library | 1 | Overlaps |
| Design in Practice | 24 | Validate with users |
| Enterprise UX | 12 | Validate with users |
| Solo Designer Kit | 1 | Validate with users |
| AI and Design | 9 + 9-chapter agents guide | Partial; ages quickly |
| Figma Guide | 14 + index | Partial; ages quickly |
| Singapore UX | 2 | Validate with users |
| Safe Starting Points | 1 | Overlaps with cheat sheets |
| Updates | 17 + AI feed | Stale |
| Search, Ask UX, Saved | 3 | Strong |

### Duplication and entry points

**Decision, 11 Dec 2026.** Nothing here is changed in this phase. The overlaps are recorded so that a later decision, informed by research, can choose one main home per topic and cross-link the rest.

**Review finding.** Several topics have more than one home:

- **Spacing.** A cheat sheet, a comparison page and a tool.
- **Checking a design.** Seven names for overlapping jobs:
  - Design Review
  - Design Checks
  - Before You Send It
  - Generated-UI quality check
  - Heuristic Evaluator
  - "Reviewing your own work" in Design in Practice
  - the "Review my design" hub
- **Research guidance.** "Research and Practice Guides", "Design in Practice" and "Research Methods" have similar names but sit in different menu groups.
- **Starting values.** Safe Starting Points repeats values from the cheat sheets. It is generated from them, so the values cannot disagree.
- **Finding things.** Ask UX and search use the same index.

## Quality floor

**Fact.** Measured on the production build on 7 and 11 Dec 2026.

- **Accessibility.** axe-core found no WCAG 2.2 AA violations on 53 pages, apart from one deliberately broken example on the component-states page.
- **Layout.** No horizontal overflow or console errors on 236 pages at 8 widths from 320 to 1920 px.
- **JavaScript weight.** Most pages load about 200 KB of gzipped JavaScript. `/search` and `/ask` load about 460 KB, because the full search index loads up front.
- **Not tested:** real devices, screen readers, Safari and Firefox.

## Credibility findings

**Review finding,** with each claim checked against the code or source on 11 Dec 2026.

| Issue | Evidence | Status |
|---|---|---|
| One shared "verified" date | `VERIFIED = "2026-10-07"` was applied to 103 citations. Several other files had their own undocumented dates. Nothing recorded that each source had been checked. | Fixed in meeyaow2/Shortcut-#4 |
| AI assistance not disclosed | Much of the content was drafted with AI. No page said so. No expert review has taken place. | Fixed: About page in meeyaow2/Shortcut-#4 |
| Rules stated without exceptions | "The pointer target must be at least 24 by 24 CSS pixels" appeared as official text in 4 places. WCAG 2.5.8 has five exceptions. | Fixed in meeyaow2/Shortcut-#4 |
| One broken link and 3 redirects | The Material 3 list-detail page returned 404; two Figma help articles and the Claude release notes had moved. | Fixed in meeyaow2/Shortcut-#4 |
| Company statistics | Grab's figures match the source (checked 11 Dec 2026). Atlassian's figures could not be checked, because the host is blocked from this environment. | Atlassian still unverified. The figures are now worded as the company's own reported results, and the citations show "Not yet checked" |
| No way to report errors on the site | The README mentions GitHub issues, but no page linked to them. | Fixed: About page links to Issues in meeyaow2/Shortcut-#4 |

## Link and source checks

**Fact.**

### 11 Dec 2026, during the audit

- **What was checked.** 538 unique links: the 304 URLs written in the source, plus 234 that appear only in built pages.
- **Results.**
  - 1 returned 404.
  - 3 redirected to renamed pages.
  - About 94 could not be checked from this environment.
- **Not broken.** GitHub links refuse automated requests. They are not counted as broken.

### Later on 11 Dec 2026, with the new script in meeyaow2/Shortcut-#4

- **What was checked.** 454 unique external links (fragments removed).
- **Results.** Each link gets exactly one outcome, so the counts do not overlap and add up to 454:

  | Outcome | Links |
  |---|---|
  | Opened (2xx) | 367 |
  | Redirected | 0 |
  | Broken (404 or 410) | 0 |
  | Not checked: host not reachable from this environment's network | 71 |
  | Not checked: HTTP 403, refused automated requests (15 GitHub, 1 claude.ai) | 16 |
  | Not checked: timed out or server error | 0 |
  | **Total** | **454** |

- **Why the audit's numbers differ.** The audit used a one-off method with different counting rules, so its numbers cannot be compared directly with these. The script's counts are the ones to compare against from now on.

A link check only confirms that a page opens. Content checks are recorded separately, in `src/data/verification.ts`, in that PR.

## Network access used for the audit

**Fact.** Shortcut's code makes no network requests to these hosts. They were opened only from the development environment, to check Shortcut's cited links and to read competitor pages during the audit.

- **Approval.** The environment is a personal Claude Code cloud environment. On 11 Dec 2026, with the author's approval, 20 hosts were added to its network allowlist.
- **Limit.** The environment accepts at most 20 hosts per change. No further changes are to be made without approval.

| Host | Why it was needed |
|---|---|
| www.w3.org | WCAG 2.2 and the Understanding documents cited throughout |
| www.nngroup.com | Cited NN/g articles; competitor review |
| m3.material.io | Cited Material 3 pages; the 404 was found here |
| atlassian.design | Cited Atlassian Design System pages |
| www.designsystem.tech.gov.sg | Cited SGDS pages |
| design-system.service.gov.uk | Cited GOV.UK Design System pages; competitor review |
| designsystem.digital.gov | Cited USWDS pages |
| primer.style | Cited Primer pages |
| fluent2.microsoft.design | Cited Fluent 2 pages |
| www.carbondesignsystem.com | Cited Carbon pages (most Carbon links use the bare domain, which is still blocked) |
| developer.android.com | Cited Android guidance, such as touch targets and list-detail |
| info.standards.tech.gov.sg | Singapore Digital Service Standards |
| www.interaction-design.org | Competitor review only; Shortcut does not cite it. It redirects to ixdf.org, which is blocked |
| help.figma.com | Cited Figma help articles; the 2 redirects were found here |
| baymard.com | Cited Baymard articles |
| engineering.grab.com | Grab case study and its statistics |
| pair.withgoogle.com | Google PAIR guidebook, cited in Designing for AI |
| www.pdpc.gov.sg | PDPC guidance cited on the NRIC convention |
| www.singpass.gov.sg | To check Singpass guidance for the Singapore conventions. The page Shortcut actually cites is on docs.developer.singpass.gov.sg, which is still blocked |
| www.gov.uk | GOV.UK Service Manual pages cited in practice guides |

**Already allowed before the audit:** www.figma.com, developer.apple.com and meeyaow2.github.io.

**Still blocked, so not checked:**

- carbondesignsystem.com (the bare domain)
- www.atlassian.com
- openai.com and other AI tool vendors
- gojek.design
- nist.gov
- ixdf.org
- ui-patterns.com
- mobbin.com
- lawsofux.com

## Search

**Fact.** Search was measured on 11 Dec 2026, on `main` at `27ac502`.

- **Automated check.** These are scripted relevance scores, not evidence about users.
- **Benchmark:** 17 of 25 audit queries put relevant guidance in the top three.
- **Holdout:** 11 of 15 queries passed.
- **Target:** 23 of 25, with no regressions on queries that pass today.
- **Method and results:** see [`benchmarks/search`](../../benchmarks/search/README.md) (meeyaow2/Shortcut-#5, merged). The method and both query sets are fixed for future comparisons.

**Review finding.** In its first pass by eye, the audit counted 18 of 25 good results. Scoring against written criteria found two more failures and one query that passes the top-three rule but returns very broad results.

## Updates feed

- **Fact.** 17 items, dated 17 Sep to 6 Oct 2026. Every item carried the shared verification date. No upkeep schedule is written down.
- **Proposal.** See the Updates proposal in [roadmap.md](roadmap.md).
