# Shortcut development guide

How Shortcut is built, deployed and maintained. For what the project is and how to try it, see the [README](../README.md).

## Stack

Next.js 16.4.6 (App Router), React 19.3, TypeScript, Tailwind CSS v4, Lucide. Figtree (headings) and Instrument Sans (body) are loaded with `next/font/google`, which self-hosts them at build time. No backend. A few reader preferences (context, checklist ticks) live in `localStorage`.

`next` and `eslint-config-next` are pinned to the same exact version. Upgrade them together, and run `npm audit --omit=dev` afterwards: the deployed site depends only on the production tree.

## Running locally

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000/Shortcut-/. The site is served under the `/Shortcut-` base path everywhere, including in development, so links behave the same as on GitHub Pages.

## Building

```bash
npm run build
```

This writes a static site to `out/` (`output: "export"` in `next.config.ts`). `npm run lint` and `npx tsc --noEmit` check the code without building. `npm start` does not work with a static export; to look at a production build, deploy it or use `npm run dev`.

On Windows, Next.js 16.4 writes the export's prefetch files (`__next.*.txt`) into nested folders instead of flat files, so a Windows build served locally shows 404s for link prefetches. Pages and navigation still work. The GitHub Actions build runs on Linux and writes them correctly.

## Deployment

The site is a static export hosted on GitHub Pages at https://meeyaow2.github.io/Shortcut-/.

`.github/workflows/deploy-pages.yml` runs on every push to `main`, and can be run by hand from the Actions tab (Deploy to GitHub Pages → Run workflow). On Node.js 24 it installs dependencies with `npm ci` from `package-lock.json`, runs `npm run build`, and publishes `out/` to Pages. Pushes to other branches do not deploy, so work goes on a feature branch and reaches the live site by merging a pull request into `main`.

Before merging, run `npm ci`, `npm run lint`, `npx tsc --noEmit` and `npm run build`.

One-time setup in the repository on GitHub:

1. Settings → Pages → Build and deployment → Source: choose **GitHub Actions**.
2. Settings → Environments → `github-pages` (created by the first run): if a deployment branch rule is set, it must allow `main`.

What a static host changes:

- `basePath` is `/Shortcut-`. Use `next/link`, `useRouter` or `ButtonLink` for internal links so the base path is added; a hard-coded `href="/…"` on a plain `<a>`, or `window.location` set to `/…`, skips it and breaks on Pages.
- `trailingSlash: true` writes each route as `route/index.html`, so direct links and refreshes work with or without the slash.
- Dynamic routes must list every page in `generateStaticParams`. A path that is not listed is not built, and Pages shows the 404 page for it.
- `cacheComponents` and `partialPrefetching` are off. They turn on Partial Prerendering, which needs a server, and `next build` refuses it with a static export.
- Search, filters and the viewport selection read the query string in the browser, and reader preferences stay in `localStorage` (`shortcut.library.v1`), so they all work without a server. `localStorage` is shared by every project under `meeyaow2.github.io`, which is why the key is namespaced.
- Server features (API routes, Server Actions, `cookies()`, `headers()`, rewrites, redirects, middleware/proxy, ISR, default `next/image` optimisation) are not available.

## Environment variables

None.

## Development workflow

`main` is what the live site serves, so changes go through a branch and a pull request:

```bash
git checkout main && git pull
git checkout -b my-change
# make changes, then run the checks under Deployment
git add -A
git commit -m "Describe the change"
git push -u origin my-change
```

Open a pull request into `main`. Merging it deploys the site.

On a new computer, run `git clone https://github.com/meeyaow2/Shortcut-.git`, then `npm install` inside the folder.

## Where things live

| Folder | What it holds |
|---|---|
| `src/data` | All content: sources, citations, updates, cheat sheets, resources, Ask UX answers and guides, patterns, review modes, tools, templates, situations, enterprise topics, research methods, Designing for AI, Singapore conventions, GovTech CDXO (`cdxo.ts`) |
| `src/types` | The content shapes a backend or feed would need to return |
| `src/lib` | Search, freshness rules, dates, local storage and backup (`local.ts`), saved and recent pages, project checklists, reviews, worksheets, scales, contrast, targets, Singapore input parsing, the Ask UX provider interface |
| `src/hooks` | `useLibrary` (reader preferences), `useToday` |
| `src/components` | `ui` primitives, then one folder per feature |
| `src/app` | Routes |
| `tests` | Unit tests for `npm test` (Node's built-in runner) and `alias-loader.mjs`, which lets tests import `@/` paths |

Design tokens (colour, type, radii, widths) are in `src/app/globals.css`.

## Content and verification

Shortcut records two kinds of check, and never shows a date for a check that did not happen.

- **Content check.** Someone opened the source and compared Shortcut's wording with it. Record it in `src/data/verification-log.ts` with the URL, date, scope and method. If data that Search or Ask UX imports cites the page, also add the URL and date to `checkedDates` in `src/data/verification.ts`, the compact map that ships to the browser. Client data takes its date from `contentCheckedOn(url)`; page-only data (such as `cdxo.ts` and `futures.ts`) uses `loggedCheckedOn(url)`. Never type a date into `dateVerified` by hand, and never set one shared date for content that was not all checked that day. A test fails if a citation's date has no matching row, if the map and the log disagree, or if client data cites a logged page that is missing from the map.
- **Link check.** `node scripts/check-links.mjs` (after `npm run build`; behind a proxy add `NODE_USE_ENV_PROXY=1`) requests every external link in `out/` and rewrites `src/data/link-check.generated.ts`. It only says a page opened. Links it cannot reach are listed as not checked, never as broken.

The UI shows "Checked against source [date]", "Link checked [date]" or "Not yet checked". The About page (`/about`) explains the statuses and lists every content check.

In updates, `summary` restates the source. `whyItMatters` and `designerAction` are editorial.

## Regional context and authority

- `Context` (`global` or `sg`) is set on each source. The header switch filters Updates, Cheat Sheets and Search, and sets the Ask UX default. To add a region, add a value to `Context`, add its sources, and list it in `contexts` in `src/lib/authority.ts`.
- `src/data/guidance.ts` holds single-source `Guidance` records (the Singapore controls and SGDS entries). Official wording and Shortcut's reading are separate fields and are labelled apart in the UI.
- Every source has a `sourceType` and `requirementLevel`. `src/lib/authority.ts` turns them into the weight label shown beside each citation, so advice from a standard, a government control, a design system and a research article is never presented as equal.
- `src/data/cdxo.ts` holds the GovTech CDXO page (`/singapore/cdxo`). Only that server page imports it, so it adds nothing to the search or Ask bundles; Search finds the page through one `doc()` in `src/lib/search.ts`. Quoted text and Shortcut's reading are separate fields, and each editorial point carries an authority label (`AuthorityTag` in `src/components/singapore`). Government requirements are kept apart from advice for any team.
- `src/data/explorer.ts` holds the Design System Explorer. A system has a cell only for topics where Shortcut has read its own page; a missing cell shows as "Not yet read". Up to four systems show at once (`MAX_COMPARED`). `themes` and `differences` are editorial and may only repeat what a cell says.

## Editorial guidance

- `src/data/craft.ts` holds conventions and craft guidance written by Shortcut. Each entry is labelled "Common practice" or "Context-dependent" and shows "Shortcut editorial", never a verification date. What official sources say on the same subject sits in a separate `official` list with citations. Do not move text between the two.
- `src/data/checks.ts` holds the Design Checks, the Before You Send It checklist and the generated-UI quality check (`aiSignals`, route `/checks/ai-look`). Signals are grouped by the real problem (spacing, hierarchy, decoration, interactions, cards, density, content, consistency, colour). Do not add a signal that penalises a style only because it is associated with AI-generated interfaces.
- Safe Starting Points is generated from craft entries that have a `starter` field, so it cannot disagree with the cheat sheets.

## Viewports

- The Viewport control on the cheat sheets changes emphasis and order. It never hides a rule: guidance with no viewport fields is general and always shown.
- An entry's `viewportValues` are Shortcut's starting points by available width. A missing laptop or large value falls back to desktop; a missing fold state falls back to mobile (closed) or tablet (open), and the UI says so. Never attribute these to a design system; what a system says goes in `official`.
- `viewportApplicability` and `input` are separate fields, so input method can become its own control later.
- `src/data/viewports.ts` holds the reference ranges, the folding devices, the foldable guide, the component comparisons and the test matrix. Device facts restate the maker's specifications page. Physical pixels are never presented as a CSS width.
- Viewport context is used where it changes the guidance, not everywhere. A visible control: individual cheat sheets and Safe Starting Points. Content only: the Design System Library (`responsiveGuidance` in `systems.ts`, official notes only), Compare Design Systems (the "Viewport and platform" topics), the Figma Guide and Singapore UX. Tags only: Resources (`tags`) and Updates (`relevantTo`). There is no control in the site header.
- The selection is saved in the browser and written to the address (`?viewport=mobile`, `?viewport=foldable&device=iphone-duo&state=open`). The address wins when both exist.

## Accessibility

- Every page has a skip link to `#main` and one `h1`. Do not skip heading levels; where the design has no visible heading at a level, add a visually hidden one (`sr-only`), as on Compare Design Systems topic pages.
- Landmarks carry unique labels: the main navigation, the context switch ("Guidance region"), and search result groups, which name their region when results are split into Global and Singapore.
- Focus is always visible (`:focus-visible` in `globals.css`). Overlays (search palette, mobile menu) are native `<dialog>` elements, so focus is trapped and returned by the browser.
- Controls meet the 44 px target below tablet width (see Spacing).
- Reduced-motion preferences switch off all transitions (see Visuals and motion).
- The site has light and dark themes and follows the operating system's setting (`prefers-color-scheme` in `globals.css`). Check changed pages in both.
- Before merging, run an axe scan on the pages you changed, and check them at 375, 768 and 1280 px for horizontal overflow.

## Spacing

- Spacing comes from Tailwind's 4 px scale. Use 4, 8, 12, 16, 20, 24 and 32 inside a section; do not add arbitrary pixel values.
- Gaps between major sections use one responsive value, `--section-gap` in `globals.css` (40, 48, then 56 px), through `.section-gap`, `.section-space` or `.stack-sections`. Do not give a section its own top padding.
- Cards are `p-4 sm:p-5`; large content cards `p-4 sm:p-6`; compact tiles `p-3`.
- Controls are 44 px tall below tablet width and their compact height above it: write `min-h-11 md:min-h-9`, not a bare `min-h-9`.
- The navigation collapses at `--breakpoint-nav` (64rem).

## Scan first

- A page should give its answer in thirty seconds and its reasoning on request. Value, summary and takeaway are visible; common mistakes, official notes, examples and rationale sit behind an expandable row (the `Why` component).
- Nothing is removed to achieve this. A closed row still names its sources, so where guidance comes from is visible without opening it.
- `src/components/ui/Scan.tsx` holds `KeyTakeaway` and `InThirty`. Both carry Shortcut's summary and must never hold a source's wording. A cheat sheet gets its summary from `inThirty`.
- Cards are for standalone concepts, comparisons, values and warnings. Introductions and narrative stay as plain text.

## Visuals and motion

- `src/components/visual` holds the illustration language: thin ink lines, flat fills, and the highlighter yellow for the thing being measured. Everything is HTML, CSS and inline SVG; there is no animation library and no image files.
- `Specimens.tsx` draws values at their real size. `ViewportPreviews.tsx` draws schematic wireframes that follow the selected viewport. `BeforeAfter.tsx` holds paired wireframes keyed by check or signal id. `EntryVisual.tsx` maps a cheat sheet entry to its drawing; entries about judgement have none.
- Motion uses three durations and one curve, defined in `globals.css`: fast (hover, press), normal (panels, content arriving), slow (layout demonstrations). Do not add other timings. Reduced-motion preferences switch all of it off.
- A drawing must explain something. Do not add one for decoration, and do not redraw another design system's components or logo.

## AI + Design

- `src/data/ai.ts` holds AI updates, workflows, tools, comparisons and lessons. `src/data/prompts.ts` holds the prompt library and the Prompt Builder's assembly function.
- Tool descriptions and AI updates restate each vendor's own pages. `unverifiedTools` lists tools left out because their pages could not be read; do not describe a tool from memory.
- AI records older than `AI_REVIEW_AFTER_DAYS` (30) without a re-check show as "Needs review".
- Workflows, prompts, comparisons and lessons are Shortcut editorial.
- An update's `links` point to related Shortcut pages and appear under the update card.
- An AI detail for an update in `baseUpdates` goes in `aiDetails` in `ai.ts`, keyed by the update's id. An inline `ai` field on a base update is overwritten.
- `src/data/futures.ts` holds Design Futures (`/futures`). To update a trend, change its record and add a line to `changeLog` saying what new evidence confirmed, weakened or overturned. Keep earlier lines. A trend's review date comes from its citations' content checks. Move a direction from `watching` into `trends` only when there is evidence for it.

## Figma Guide

- `src/data/figma.ts` holds the tools, the decision helper, comparisons, recipes, the design-system steps, the handover checklist and three Figma cheat sheets.
- `what` and `keyFeatures` restate Figma's own pages. Everything else is Shortcut editorial. To add a product, add one record to `figmaTools`; its page, search entry and decision-helper options follow from the data.

## UX Practice

- `src/data/practice.ts` holds the guides, templates, mentor notes and the Open Design Library.
- Guides are Shortcut editorial with cited references. Licences in the library are what each project's GitHub repository reported; `null` means not checked and is shown as such. Do not infer a licence.

## Solo Designer Kit

- `/solo-designer`, listed under UX Practice → Start here, linked from the homepage and the AI + Design overview, and indexed in search.
- `src/data/solo.ts` holds the checkpoints and review prompts. All of it is craft guidance and is labelled "Shortcut editorial, reviewed [date]" (`SOLO_REVIEWED`).
- The "What changed" list does not hold its own text. `soloUpdateIds` names AI update records in `src/data/ai.ts`, and the page shows each one's `summary` as "Announced" (the vendor's words) and its `designerAction` as "Try" (Shortcut's suggestion). Change an update in `ai.ts`, not on the page.

## Design System Library and Generative UI

- `src/data/systems.ts` holds system profiles, product design references, case studies, the GPT-6 update and the Generative UI concepts.
- A company is only typed "Public design system" when its own site publishes one. Otherwise it is a "Product design reference".
- `src/data/references.ts` holds the product design references (Grab, Granola). In a UX breakdown, `problem`, `change` and `stated` restate the company's article; `principle` and `context` are Shortcut's reading and are labelled apart. Articles three or more years old are tagged "may be outdated".
- `status` is "profiled" (full page), "listed" (compared in the Explorer) or "planned" (named, not yet read). Say nothing about a planned system beyond its name and link.

## Saved work and privacy

- Everything a reader saves (saved and recent pages, searches, preferences, projects, reviews, heuristic evaluations, handoff notes, template drafts) is stored in `localStorage` under keys starting `shortcut.`, through `createStore` in `src/lib/local.ts`. Every store has a sanitiser, so corrupted or hand-edited data falls back to a safe default instead of breaking the page.
- `/saved` offers backup (download a JSON file), restore (replace or merge) and clear. `parseBackup` only accepts Shortcut keys.
- There is no account, server, analytics or tracking. Nothing a reader types is sent anywhere.

## Version 2 sections

| Route | Data | Notes |
|---|---|---|
| `/patterns`, `/patterns/[id]` | `src/data/patterns/*` | 28 comparisons. Live examples in `src/components/patterns/demos`. |
| `/review` | `src/data/review-modes.ts`, `src/lib/review.ts` | Seven modes. Statuses only, no scores. |
| `/tools/*` | `src/data/tools.ts`, `src/lib/scales.ts`, `targets.ts`, `contrast.ts`, `worksheets.ts` | Each tool page lists what it does not do. |
| `/templates` | `src/data/templates.ts` | `/practice/templates` redirects here, keeping the hash. |
| `/in-practice` | `src/data/in-practice/*` | Fictional scenarios only. |
| `/enterprise` | `src/data/enterprise.ts`, `src/components/enterprise` | Examples fall back to pattern demos by key. |
| `/practice/methods` | `src/data/methods.ts` | Every method page states that stakeholder, internal and AI-simulated feedback is not research with users. |
| `/ai/designing-for-ai` | `src/data/designing-for-ai.ts` | Each principle is labelled Common practice or Emerging, with the reason. No confidence percentages. |
| `/singapore/conventions` | `src/data/sg-conventions.ts`, `src/lib/sg.ts` | Every point carries an authority label. Not legal advice. |
| `/singapore/cdxo` | `src/data/cdxo.ts` | GovTech's Chief Digital Experience Office and A11y Playground. Describes nothing as new unless the source shows a date. |
| `/futures` | `src/data/futures.ts` | Design Futures. One record per trend, with maturity (Established, Emerging, Experimental, Speculative) and horizon; no confidence percentages. Page-only, like `cdxo.ts`. |
| `/ask` | `src/data/ask-guides.ts`, `src/data/answers.ts` | Guides are pointers written in advance; no AI is called. |

Reference links carry `dateVerified: null` and show as "Link checked" or "Not yet checked" until someone compares the content with the page and records it in `src/data/verification-log.ts` (and, for client data, `checkedDates` in `verification.ts`).

## Bundle budget: a priority for every content update

`/search` and `/ask` import everything that `src/lib/search.ts` imports, so most content added to client data ships to every visitor of those pages. After the December 2026 update, `/search` is at 474.3 of 475 KB gzipped, which leaves room for roughly two more feed updates. Before the next content update, make room first:

- Keep detail in page-only data modules (as `cdxo.ts` and `futures.ts` do) and give Search one `doc()` with keywords.
- Look for other large modules that Search imports only for a few fields, and give it a smaller projection instead, as `verification.ts` now does for content checks.
- Never raise `benchmarks/search/perf-budget.json`. Run `npm run bench:search:perf` and `npm run bench:search` after each update.

## Tests

```bash
npm test
```

Runs `tests/*.test.ts` with Node's test runner. Node 22.18 or newer runs TypeScript directly; on older Node 22 releases add `--experimental-strip-types`. The tests cover contrast maths, target sizes, type and spacing scales, storage, backup and restore, saved and recent pages, review and checklist state, Markdown exports, Singapore formats, search results, Ask UX matching, and that every menu, catalog and related link points at a page the build generates.

## Change history

### December 2026: screen reader lesson (draft)

- Added `ScreenReaderLesson` to the Accessibility cheat sheet: three ways of labelling a field, each with the role, name, description and value Chromium passes to assistive technology. See `design-plans/2026-12-20-cdxo-accessibility-demo-techniques.md` for what is still to check.

### December 2026: design update and Design Futures

- Four updates: W3C Web Sustainability Guidelines (Group Note), GovTech Digital Services Awards survey, W3C WAI on authoring tools, NN/g on UX in agentic software factories.
- Added `/futures` (Design Futures: 2027 and beyond): 16 trends in five categories, a timeline, what to learn next by career stage, directions being watched and a change log. Linked from the AI & Design nav, Designing for AI (new "When an agent should ask first" section on IMDA's approval checkpoints), Search and Ask UX.
- Split content checks: the full log moved to `verification-log.ts` (server pages and tests only); `verification.ts` keeps a URL-to-date map for client data. This took 1.2 KB off `/search` and `/ask` and made room for the new updates.
- Seventeen content checks recorded on 23 Dec 2026.

### December 2026: GovTech CDXO

- Added `/singapore/cdxo`: what GovTech's Chief Digital Experience Office is, its products (A11y Playground, SGDS, A11y Consult, EasyTranslate), A11y Playground's DSS-based checklist, where CDXO sits next to SGDS and the DSS, how its homepage demonstrates accessibility, and takeaways for junior and solo designers. Ten content checks recorded on 20 Dec 2026.
- Linked it from Singapore UX, Design Systems (SGDS), Research Methods (usability testing), Design in Practice, Resources (A11y Playground, Oobee), Updates (Inclusive Design Week 2026, a new `event` kind), Search and Ask UX.
- Moved `EditorialLabel` into `src/components/craft/EditorialLabel.tsx`, so Ask UX no longer loads the craft drawings. This keeps `/ask` inside its budget.
- Backlog for a separate PR: `design-plans/2026-12-20-cdxo-accessibility-demo-techniques.md`.
- Source badges are capped at 11 characters so they fit beside each citation; Microsoft Research now reads "Microsoft". Resource cards can say "Link not yet checked" (`linkNotChecked`), used for Oobee.

### December 2026 (Version 2)

- Reorganised navigation into Workspace and Library, with breadcrumbs, saved and recent pages, and backup and restore.
- Added the Pattern Decision Library, Design Review workspace, ten Design Tools, a combined Templates library, Design in Practice, Enterprise UX, Research Methods, Designing for AI and Singapore local conventions.
- Ask UX now points to the relevant patterns, tools, checklists and guides, and no longer simulates a delay.
- Reframed the AI-look signals as a generated-UI quality check.
- Added unit tests (`npm test`) and a `typecheck` script.

### November 2026

- Added the Solo Designer Kit: six checkpoints from brief to post-launch review, four reusable review prompts, and the October–November AI changes with vendor announcements and Shortcut's suggestions labelled apart.
- Added three AI updates: Figma's everyday agent workflows (9 Nov), Figma code layers in open beta (15 Oct) and Google's A2UI 1.0 (11 Nov), with Google for Developers as a new source.
- Upgraded Next.js and `eslint-config-next` from 16.4.0 to 16.4.6, which resolves the critical Next.js advisories reported by `npm audit` for 16.0.0–16.4.4. Updated `zod`, a lint-only dependency, to 4.6.7 within its existing range.
- Accessibility: Compare Design Systems topic pages and search results no longer skip a heading level, and the context switch bar is a labelled region.

## Replacing the sample layer

- Updates: replace the array in `src/data/updates.ts` with a fetch that returns `Update[]`.
- Ask UX: implement `AskProvider` (`src/lib/ask/provider.ts`) and swap the one line in `AskView.tsx`. A provider must return `null` when it has no sourced answer.
