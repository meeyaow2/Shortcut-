# Search performance

Measured by `npm run bench:search:perf -- --write` on 2026-12-11, in Node on the development container, after `npm run build`. Automated check: Node timings depend on the machine and are not what readers experience.

| Measure | Value |
|---|---|
| Load content and build the index (median of 7 fresh processes) | 305.3 ms |
| Query time, median (1650 runs of 55 queries) | 1.595 ms |
| Query time, 95th percentile | 5.432 ms |
| JavaScript loaded first on `/`, gzipped | 203.7 KB |
| JavaScript loaded first on `/search/`, gzipped | 465 KB |
| JavaScript loaded first on `/ask/`, gzipped | 475.5 KB |

Budgets are in [perf-budget.json](perf-budget.json). They are regression guardrails, approved on 11 Dec 2026, not performance goals. A change that goes over a limit is reported in its PR with an explanation; limits are not raised silently.

**Node is not the browser.** Load and query times here come from Node on a development machine. They show whether a change made search slower, not how fast it feels on a phone. Browser and mobile performance have not been measured.
