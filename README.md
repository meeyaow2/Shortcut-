# Shortcut

**Everything UI/UX, without the rabbit hole.**

Shortcut is an interactive design companion that I built from my experience as a junior and solo designer. It helps designers find reliable guidance quickly, make informed design decisions, try UX principles out for themselves and review their own work without a senior designer nearby.

**[Open Shortcut → meeyaow2.github.io/Shortcut-](https://meeyaow2.github.io/Shortcut-/)**

![Shortcut homepage: the headline "Everything UI/UX, without the rabbit hole.", a search field with suggested topics, and a fan of colour-coded cards for UI fundamentals, accessibility, UX patterns, research, tools and workspace](docs/images/home.png)

## Why I made it

I work as a sole UI/UX designer. In a normal week I might check a contrast requirement, compare how three design systems handle the same component, plan a usability test and decide whether a new AI tool is worth trying, with no other designer nearby to ask.

The answers exist, but they are spread across standards, design system sites, research articles and release notes. I kept losing time switching between tabs and re-finding the same things. Shortcut brings that knowledge into one place and makes it quick to apply: the answer first, the reasoning when you want it, and always a link to where it came from.

## What you can do with it

### Learn and look things up
- **Cheat sheets and practical guidelines.** 35 quick references, from spacing and typography to forms and accessibility. Every rule names its source.
- **Interactive lessons.** The homepage Lab turns six rules designers look up most (tap targets, contrast, form anatomy, spacing, type scale and responsive layout) into controls you can push too far to see what breaks.
- **Pattern Decision Library.** 28 comparisons, such as modal vs drawer vs page or toast vs banner vs inline. Each has a quick decision, a working example, accessibility, mobile and enterprise notes, and how design systems name the options.
- **Design system comparisons.** See how SGDS, Material, Apple, GOV.UK, Atlassian, Carbon, Primer, USWDS and Fluent handle the same topic, side by side.
- **Accessibility guidance.** Requirements are named by WCAG 2.2 success criterion, kept separate from conventions and advice, and built into the cheat sheets, patterns, tools and reviews.

### Do the work
- **Design tools.** Ten tools that run in your browser: contrast checker, type scale, spacing scale, touch target checker, responsive preview, component states, UX writing helper, design token generator, heuristic evaluator and developer handoff generator.
- **Solo Designer Kit.** A project checklist from discovery to post-launch, tailored to the kind of project you're working on, with your progress saved.
- **Design Review.** Self-reviews in seven modes: quick, comprehensive, accessibility, mobile, enterprise, AI product and developer handoff. Each item is marked Pass, Needs improvement, Not reviewed or Not applicable, with notes and severity. There is no score. You can export a review as Markdown.
- **Editable templates.** 27 templates to copy and edit, from design briefs and interview scripts to decision records and post-launch reviews.

### Practise the craft
- **UX research methods.** 14 methods, each covering when to use it and when not to, the process, outputs, limits and a lightweight version for one designer. There are also longer guides to interviews, usability testing, workshops and synthesis.
- **Design in Practice.** 24 workplace situations, such as vague requirements, conflicting feedback, design QA and defining an MVP. Each has an approach, questions to ask, an example conversation and a message you can copy.
- **Enterprise UX.** 12 topics for data-heavy, permissioned products, including complex tables, filtering, roles, approvals, audit trails, bulk actions and long-running jobs, each with a working example.
- **Designing with AI and Designing for AI.** *Designing with AI* covers workflows, prompts, tools, context files and agents, and how to review AI-generated UI. *Designing for AI* covers expectations, uncertainty, sources, control, errors, agent permissions and data. Established practice and emerging practice are labelled separately.
- **Singapore UX.** Government standards (DSS and SGDS) and local conventions, such as addresses, phone numbers, NRIC, Singpass, PDPA and payments. Each point is labelled as law, government requirement, official guidance, convention or best practice. GovTech's Chief Digital Experience Office and its A11y Playground checklist have their own page. This is not legal advice.
- **What's new in design.** Dated industry and AI updates. Each one has its source, a summary and a note on why it matters to designers.

### Find and keep things
- **Search and Ask UX.** Search the whole site by pressing <kbd>/</kbd> or <kbd>Ctrl</kbd>/<kbd>⌘</kbd> <kbd>K</kbd>. Ask UX matches a question to sourced answers written in advance. It is a search, not a chatbot: nothing is generated or sent to an AI service.
- **Saved resources and progress.** Saved pages, recent pages, project checklists, reviews and template drafts stay in your browser. You can back them up and restore them as a JSON file.
- **Light and dark modes.** The site follows your system setting.

<table>
  <tr>
    <td width="33%"><img src="docs/images/lab.png" alt="The Lab: 'Learn it by breaking it.' The tap targets lesson, with a target size control set to 24 px and the note 'Meets the AA minimum.'"></td>
    <td width="33%"><img src="docs/images/patterns.png" alt="Pattern comparison 'Modal vs drawer vs full page', with a short answer and a quick decision panel that opens one invoice three ways"></td>
    <td width="33%"><img src="docs/images/tools.png" alt="Colour Contrast Checker showing a 5.42:1 ratio with pass and fail results for each WCAG 2.2 level"></td>
  </tr>
  <tr>
    <td>Interactive lessons in the Lab</td>
    <td>Pattern Decision Library</td>
    <td>Design tools</td>
  </tr>
</table>

## Who it's for

- **Junior and solo designers** who need a second opinion and a quick way to check a decision.
- **Product designers on small teams** who want sourced answers they can share with engineers and stakeholders.
- **People learning UI/UX** who want to see what standards and design systems actually say, and where reasonable designers disagree.

## How sources are handled

Shortcut mixes two kinds of content and keeps them visibly apart.

- **Official references** are what a standard (such as WCAG), a government source, a design system or a vendor says. They link to the original page and show what has been checked: the content against the source, only the link, or nothing yet. A date only appears for a check that actually happened.
- **Editorial guidance** is the conventions, craft advice, workflows and prompts that I wrote. It is labelled "Common practice", "Context-dependent" or "Shortcut editorial", and it is never shown as verified or as a requirement.

Each citation also carries a weight label, so a WCAG requirement, a design system's recommendation and a research article are never presented as equal. Shortcut summarises and links rather than reproducing other sites. Design system names, documentation and trademarks belong to their owners, and the original pages remain the authority. The [About page](https://meeyaow2.github.io/Shortcut-/about/) explains each status and lists every content check.

## Accessibility

Shortcut aims to meet WCAG 2.2 AA. Every page has a skip link, one `h1` and labelled landmarks. Focus is always visible, overlays use native `<dialog>` elements, and controls meet a 44 px touch target on small screens. The interactive lessons are built from native form controls, so they work with a keyboard and before JavaScript loads. Animation switches off when reduced motion is requested. Before merging, I run axe and check pages at phone, tablet and desktop widths in light and dark modes.

## Privacy

There is no account, backend, analytics or tracking. Everything you save is stored in your browser's `localStorage` under keys that start with `shortcut.`, and nothing you type is sent anywhere. You can back up, restore or clear your data from the Saved page.

## How it's built

- [Next.js](https://nextjs.org/) 16 (App Router) with React 19 and TypeScript, exported as a fully static site
- [Tailwind CSS](https://tailwindcss.com/) v4, [Lucide](https://lucide.dev/) icons, and Figtree and Instrument Sans, self-hosted at build time through `next/font`
- Hosted on GitHub Pages under the `/Shortcut-` path and deployed by GitHub Actions on every push to `main`
- Performance budgets for the homepage, Search and Ask UX are kept in `benchmarks/search/perf-budget.json` and checked with `npm run bench:search:perf`

```
src/app          routes
src/components   UI primitives, then one folder per feature
src/data         all content: sources, citations, cheat sheets, patterns, tools, templates, updates
src/lib          search, freshness rules, local storage and backup, scales, contrast
tests            unit tests (Node's built-in test runner)
benchmarks       search quality and performance benchmarks
docs             development guide, product documentation and screenshots
design-plans     design audits and plans awaiting approval
```

### Run it locally

You need [Node.js](https://nodejs.org/) 20.9 or newer. The unit tests need Node 22.18 or newer, which runs TypeScript directly.

```bash
git clone https://github.com/meeyaow2/Shortcut-.git
```

```bash
cd Shortcut-
npm install
npm run dev
```

Then open [http://localhost:3000/Shortcut-/](http://localhost:3000/Shortcut-/). The site uses the `/Shortcut-` path locally too, so links behave as they do on GitHub Pages.

Checks:

```bash
npm run lint
```

```bash
npm run typecheck
```

```bash
npm test
```

```bash
npm run build
```

`npm run build` writes the static site to `out/`. `.github/workflows/deploy-pages.yml` runs the same build on Node 24 and publishes `out/` to GitHub Pages on every push to `main`. There are no environment variables. The [development guide](docs/development.md) covers static-export limits, the link checker, content and verification rules, and design and accessibility conventions.

## Built with Claude Code

I designed and developed Shortcut myself with the help of [Claude Code](https://claude.com/claude-code). I set the direction, write the briefs, review every change and approve what reaches the live site. Claude Code helps with implementation, research and checks. Each change goes through a pull request. Before I merge it, the change is checked with linting, type checking, unit tests, the performance budgets and axe accessibility scans.

`CLAUDE.md` holds the project's rules for AI agents, and `AGENTS.md` holds notes on this version of Next.js. In `CLAUDE.md`, my brief comes first, then the approved creative direction, then my design references, then any skill's defaults. Three UI design skills are installed in `.claude/skills/`, with versions pinned in `skills-lock.json`. They are working tools, not dependencies of the site:

- **UI Skills Root** picks the smallest useful set of skills for a UI task.
- **UI/UX Pro Max** answers specific questions about hierarchy, type, colour, layout and accessibility. Its answers are treated as input, not rules.
- **Improve UI** audits a page and writes plans to `design-plans/`. It never edits product code, and a plan is only built once I approve it.

## Feedback

Shortcut is an independent project that I design and maintain on my own, so there is no formal contribution process. If you notice a broken link, an outdated source or an error, opening an issue is the most helpful thing you can do. Please open an issue before starting a pull request, so we can agree on the change first.

## Licence

No licence has been chosen for this repository yet. The code and content are viewable here, but they are not licensed for reuse. Please ask before copying or adapting them.
