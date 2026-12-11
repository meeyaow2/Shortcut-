# Product documentation

These documents record what Shortcut is for, what is known about it, what is only assumed, and what is planned. They are working documents and are kept short on purpose.

| Document | What it covers |
|---|---|
| [brief.md](brief.md) | Vision, positioning, audience hypotheses, principles and scope |
| [baseline.md](baseline.md) | The current state as of December 2026: inventory, audit summary, link and source checks, network access used |
| [assumptions.md](assumptions.md) | Assumptions and the research questions that would test them |
| [competitive-analysis.md](competitive-analysis.md) | What the alternatives do well and where Shortcut might complement them |
| [research-plan.md](research-plan.md) | Interviews and usability evaluation: questions, tasks, consent and data handling |
| [roadmap.md](roadmap.md) | Prioritised roadmap and backlog, including the Updates proposal and measurement |
| [search-plan.md](search-plan.md) | Implementation plan for the search improvement milestone (proposal) |
| [decisions.md](decisions.md) | Dated log of product decisions |

The search benchmark has its own folder: [`benchmarks/search`](../../benchmarks/search/README.md).

## Evidence labels

Every claim in these documents carries one of these labels, so it is clear how much weight it can bear.

| Label | Meaning |
|---|---|
| **Fact** | Confirmed by inspecting the code, the build or a source, with a date where it matters |
| **Automated check** | Produced by a script, such as the link check or the search benchmark. Not evidence about users |
| **Review finding** | From the AI-assisted product review of December 2026. A judgement, not research with users |
| **Experience** | The author's own experience as a sole UI/UX designer, which shaped Shortcut |
| **Assumption** | Believed but not tested |
| **Proposal** | A suggested change that has not been made |
| **Planned research** | Research designed but not yet run |
| **Completed research** | Research that has been run, summarised and anonymised. **None yet.** |

The December 2026 audit was an AI-assisted product review: an AI model reviewed the site, code and sources, directed by the author. It was not an independent human expert review and not user research, and is never described as either.

## What stays out of this repository

This repository is public. GitHub Pages publishes only the built site (`out/`), but everything in `docs/` can be read on GitHub.

- **Keep private:** the full audit report, research notes, recordings, consent forms, screener answers and anything that could identify a participant. Store them in private storage, such as a private repository or a personal drive.
- **Safety net:** `research/private/` is in `.gitignore`.
- **What can be published here:** anonymised, aggregated summaries only. Refer to participants as P1, P2 and so on, with no names or employers.
- **No employer material:** never use confidential or proprietary material from an employer. Examples in these documents are fictional and generic.
