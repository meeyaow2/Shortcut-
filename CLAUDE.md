@AGENTS.md

## UI work

Three UI skills are installed in `.claude/skills/`. The versions are pinned in `skills-lock.json`. They are tools for the author's work and are not production dependencies. Load only what the task needs:

- **ui-skills-root**: for a UI task that isn't covered below, use it first to pick the smallest useful set of skills (one if possible, never more than three).
- **ui-ux-pro-max**: for a specific decision (hierarchy, type, colour, layout, interaction, responsive behaviour, accessibility). Query one domain at a time, for example `python3 -I .claude/skills/ui-ux-pro-max/scripts/search.py "<query>" --domain ux`. Treat the results as input, not as rules.
- **improve-ui**: for audits and plans only. It writes to `design-plans/` and never edits product code. Implement a plan only after the author approves it.

Precedence, highest first:
1. the author's brief;
2. the approved creative direction: the marked-up design canvas, area tones and playful interaction;
3. the author's five design references;
4. skill defaults.

Never let a skill's generic recommendation flatten the site into a documentation portal, a SaaS template or an editorial layout.

Accessibility: name formal requirements by WCAG success criterion. Label everything else as guidance or convention, and don't write "must" for it.

Every change keeps existing routes, content, search behaviour and locally saved data working. It also stays within `benchmarks/search/perf-budget.json`. Never raise those limits silently.
