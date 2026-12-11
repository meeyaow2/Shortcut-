# Shortcut

**Everything UI/UX, without the rabbit hole.**

A practical reference library for product designers: cheat sheets, design system comparisons, design checks, UX practice guides and AI guidance, each one linked back to its source.

**[Visit Shortcut → meeyaow2.github.io/Shortcut-](https://meeyaow2.github.io/Shortcut-/)**

![Shortcut homepage: the headline "Everything UI/UX, without the rabbit hole.", a search field and quick links to spacing, typography, colour, accessibility and the Solo Designer Kit](docs/images/home.png)

## Why I made it

I work as a sole UI/UX designer. On a normal week I might need to check a contrast requirement, see how three design systems handle the same component, plan a usability test and work out whether a new AI tool is worth trying, all without another designer nearby to ask.

The answers exist, but they are spread across standards, design system sites, articles and release notes. I kept losing time switching between tabs and re-finding the same things.

Shortcut is my attempt to bring that knowledge into one place and make it quick to apply: the answer first, the reasoning on request, and always a link to where it came from.

## What you can explore

**Workspace: do the work**
- **Solo Designer Kit.** A project checklist from discovery to post-launch, tailored to the kind of project and saved in your browser.
- **Design Review.** Structured self-reviews in seven modes (quick, comprehensive, accessibility, mobile, enterprise, AI product and developer handoff). Each item is marked Pass, Needs improvement, Not reviewed or Not applicable, with notes and severity. There is no score. Export as Markdown.
- **Design Tools.** Ten tools that run in the browser: contrast checker, type scale, spacing scale, touch target checker, responsive preview, component states, UX writing helper, design token generator, heuristic evaluator and developer handoff generator.
- **Templates.** 27 copyable, editable templates, from design briefs and interview scripts to decision records and post-launch reviews.

**Library: look things up**
- **Pattern Decision Library.** 28 comparisons, such as modal vs drawer vs page or toast vs banner vs inline, each with a quick decision table, a working example, accessibility, mobile and enterprise notes, and how design systems name the options.
- **Cheat sheets, Safe Starting Points and the Figma Guide.** Quick references where every rule names its source.
- **Design System Explorer and Library.** How SGDS, Material, Apple, GOV.UK, Atlassian, Carbon, Primer, USWDS and Fluent handle the same topic, side by side.
- **Research Methods and UX Practice.** 14 research methods, each with when to use it, when not to, process, outputs, limits and a lightweight version for one designer, plus longer guides for interviews, usability testing, workshops and synthesis.
- **Design in Practice.** 24 workplace situations, such as vague requirements, conflicting feedback, design QA and defining an MVP, each with an approach, questions to ask, an example conversation and a message to copy.
- **Enterprise UX.** 12 topics for data-heavy, permissioned products: complex tables, filtering, dashboards, density, roles, approvals, audit trails, document comparison, bulk actions, long-running jobs, admin settings and error recovery, each with a working example.
- **AI and Design.** Split into *Designing for AI* (expectations, uncertainty, sources, control, errors, agent permissions and data, with established and emerging practice labelled) and *Designing with AI* (workflow, prompts, tools and reviews), plus a generated-UI quality check that judges quality, not style.
- **Singapore UX.** Government standards (DSS and SGDS) and local conventions (addresses, phone numbers, currency, dates, names, NRIC, Singpass, PDPA, payments), each point labelled as law, government requirement, official guidance, convention or best practice. Not legal advice.

**Finding things**
- Site-wide search (press <kbd>/</kbd> or <kbd>Ctrl</kbd>/<kbd>⌘</kbd> <kbd>K</kbd>) and **Ask UX**, which matches a question to sourced answers and guided pointers written in advance. Ask UX is a search, not a chatbot: nothing is generated or sent to an AI service.
- **Saved and recent pages**, kept in your browser, with backup and restore as a JSON file.

<table>
  <tr>
    <td width="50%"><img src="docs/images/explorer.png" alt="Design System Explorer comparing how SGDS, Material, Apple and GOV.UK describe button hierarchy, side by side"></td>
    <td width="50%"><img src="docs/images/cheat-sheet.png" alt="Spacing cheat sheet with source badges for SGDS, GOV.UK and Atlassian, a verified date, a viewport control and an 'In 30 seconds' summary"></td>
  </tr>
  <tr>
    <td>Design System Explorer</td>
    <td>Spacing cheat sheet</td>
  </tr>
</table>

## Who it's for

- **Solo UI/UX designers** who need a second opinion and a quick way to check a decision.
- **Product designers** on small teams who want sourced answers they can share with engineers and stakeholders.
- **People learning UI/UX** who want to see what standards and design systems actually say, and where reasonable designers disagree.

![Solo Designer Kit: numbered checkpoints, each with what to do, what to leave with, a question to ask yourself and links to related guides and prompts](docs/images/solo-designer.png)

## How sources and guidance are handled

Shortcut mixes two kinds of content and keeps them visibly apart:

- **Official references.** What a standard (such as WCAG), a government control, a design system or a vendor says. These link to the original page and say what has been checked: the content against the source, only the link, or nothing yet.
- **Editorial guidance.** Conventions, craft advice, workflows and prompts that I wrote. These are labelled "Common practice" or "Context-dependent", and are never shown as verified or as a requirement.

Each citation also carries a weight label, so a WCAG requirement, a design system's recommendation and a research article are never presented as equal. Shortcut summarises and links rather than reproducing other sites. Design system names, documentation and trademarks belong to their owners, and the original pages remain the authority.

If something is out of date or misattributed, please let me know (see Feedback below).

## Built with

- [Next.js](https://nextjs.org/) 16 (App Router) with React 19 and TypeScript
- [Tailwind CSS](https://tailwindcss.com/) v4 and [Lucide](https://lucide.dev/) icons
- A fully static export with no backend, no account and no analytics; search, tools, checklists and saved work run in the browser and are stored in `localStorage`
- Hosted on GitHub Pages, deployed by GitHub Actions on every push to `main`

## Run it locally

You need [Node.js](https://nodejs.org/) 20.9 or newer.

```bash
git clone https://github.com/meeyaow2/Shortcut-.git
cd Shortcut-
npm install
npm run dev
```

Then open [http://localhost:3000/Shortcut-/](http://localhost:3000/Shortcut-/). The site uses the `/Shortcut-` path locally too, so links behave as they do on GitHub Pages.

Other scripts:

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

`npm test` runs the unit tests in `tests/` with Node's built-in test runner (Node 22.18 or newer, which runs TypeScript directly). `npm run build` writes the static site to `out/`. Project structure, the deployment workflow, static-export limits, content and sourcing rules, and design and accessibility conventions are in the [development guide](docs/development.md).

## Feedback

Shortcut is a personal portfolio project that I design and maintain on my own, so there is no formal contribution process. If you notice a broken link, an outdated source or an error, opening an issue is the most helpful thing you can do. Please open an issue before starting a pull request, so we can agree on the change first.

## Licence

No licence has been chosen for this repository yet. The code and content are viewable here, but they are not licensed for reuse. Please ask before copying or adapting them.
