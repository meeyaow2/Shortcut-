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

Budgets are in [perf-budget.json](perf-budget.json). A search change that goes over a budget needs an explanation in its PR, or it is not merged.
