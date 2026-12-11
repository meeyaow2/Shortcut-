/**
 * Search performance, measured in Node and from the static build.
 *
 *   npm run build && npm run bench:search:perf               print and check against perf-budget.json
 *   npm run build && npm run bench:search:perf -- --write    also rewrite perf.md
 *
 * Measures:
 * - load: importing src/lib/search.ts, which loads the content and builds
 *   the index (median of fresh processes);
 * - query time: every benchmark, holdout and development query, run many
 *   times after a warm-up (median and 95th percentile);
 * - JavaScript: the gzipped size of the scripts each page loads first, read
 *   from the <script src> tags in out/. Prefetched chunks are not counted.
 *
 * Node timings depend on the machine; compare runs on the same machine. They
 * are an automated check, not a measure of what readers experience.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { development } from "./dev-queries.ts";
import { benchmark, holdout } from "./queries.ts";

const DIR = "benchmarks/search";
const RUNS = 30;
const LOAD_RUNS = 7;

interface Budget {
  measuredOn: string;
  baseline: { loadMs: number; queryMedianMs: number; queryP95Ms: number; jsKb: Record<string, number> };
  limit: { loadMs: number; queryP95Ms: number; jsKb: Record<string, number> };
}

const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
};
const percentile = (xs: number[], p: number) => {
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.ceil((p / 100) * s.length) - 1)];
};
const round = (n: number, d = 2) => Math.round(n * 10 ** d) / 10 ** d;

function loadTimes(): number[] {
  const script =
    "const t=performance.now(); await import('./src/lib/search.ts'); console.log(performance.now()-t)";
  const args = ["--disable-warning=ExperimentalWarning", "--disable-warning=MODULE_TYPELESS_PACKAGE_JSON", "--import", "./tests/alias-loader.mjs", "--input-type=module", "-e", script];
  return Array.from({ length: LOAD_RUNS }, () => Number(execFileSync(process.execPath, args, { encoding: "utf8" }).trim()));
}

async function queryTimes(): Promise<number[]> {
  const { searchDetailed } = await import("../../src/lib/search.ts");
  const queries = [...benchmark, ...holdout, ...development].map((q) => q.query);
  for (const q of queries) searchDetailed(q, 50, "all");
  const times: number[] = [];
  for (let i = 0; i < RUNS; i++)
    for (const q of queries) {
      const t = performance.now();
      searchDetailed(q, 50, "all");
      times.push(performance.now() - t);
    }
  return times;
}

/** Gzipped KB of the scripts a page loads first, from its exported HTML. */
function pageJsKb(route: string): number | null {
  const html = `out${route}index.html`;
  if (!existsSync(html)) return null;
  const srcs = [...readFileSync(html, "utf8").matchAll(/<script[^>]+src="([^"]+)"/g)].map((m) => m[1]);
  let bytes = 0;
  for (const src of new Set(srcs)) {
    const file = `out${src.replace(/^\/Shortcut-/, "")}`;
    if (existsSync(file)) bytes += gzipSync(readFileSync(file)).length;
  }
  return round(bytes / 1024, 1);
}

const routes = ["/", "/search/", "/ask/"];
const load = loadTimes();
const queries = await queryTimes();
const measured = {
  loadMs: round(median(load), 1),
  queryMedianMs: round(median(queries), 3),
  queryP95Ms: round(percentile(queries, 95), 3),
  jsKb: Object.fromEntries(routes.map((r) => [r, pageJsKb(r)])) as Record<string, number | null>,
};

console.log(`Load and index build: median ${measured.loadMs} ms over ${LOAD_RUNS} fresh processes`);
console.log(`Query time: median ${measured.queryMedianMs} ms, 95th percentile ${measured.queryP95Ms} ms (${queries.length} runs)`);
for (const r of routes) console.log(`JavaScript on ${r.padEnd(9)} ${measured.jsKb[r] ?? "not built"} KB gzipped`);

const budgetFile = `${DIR}/perf-budget.json`;
let over: string[] = [];
if (existsSync(budgetFile)) {
  const budget = JSON.parse(readFileSync(budgetFile, "utf8")) as Budget;
  if (measured.loadMs > budget.limit.loadMs) over.push(`load ${measured.loadMs} ms > ${budget.limit.loadMs} ms`);
  if (measured.queryP95Ms > budget.limit.queryP95Ms) over.push(`query p95 ${measured.queryP95Ms} ms > ${budget.limit.queryP95Ms} ms`);
  for (const r of Object.keys(budget.limit.jsKb)) {
    const kb = measured.jsKb[r];
    if (kb !== null && kb > budget.limit.jsKb[r]) over.push(`${r} ${kb} KB > ${budget.limit.jsKb[r]} KB`);
  }
  console.log(over.length ? `OVER BUDGET: ${over.join("; ")}` : "Within budget.");
  if (over.length) process.exitCode = 1;
} else {
  over = [];
  console.log("No perf-budget.json yet.");
}

if (process.argv.includes("--write")) {
  const date = new Date().toISOString().slice(0, 10);
  writeFileSync(
    `${DIR}/perf.md`,
    `# Search performance

Measured by \`npm run bench:search:perf -- --write\` on ${date}, in Node on the development container, after \`npm run build\`. Automated check: Node timings depend on the machine and are not what readers experience.

| Measure | Value |
|---|---|
| Load content and build the index (median of ${LOAD_RUNS} fresh processes) | ${measured.loadMs} ms |
| Query time, median (${queries.length} runs of ${benchmark.length + holdout.length + development.length} queries) | ${measured.queryMedianMs} ms |
| Query time, 95th percentile | ${measured.queryP95Ms} ms |
${routes.map((r) => `| JavaScript loaded first on \`${r}\`, gzipped | ${measured.jsKb[r] ?? "not built"} KB |`).join("\n")}

Budgets are in [perf-budget.json](perf-budget.json). They are regression guardrails, approved on 11 Dec 2026, not performance goals. A change that goes over a limit is reported in its PR with an explanation; limits are not raised silently.

**Node is not the browser.** Load and query times here come from Node on a development machine. They show whether a change made search slower, not how fast it feels on a phone. Browser and mobile performance have not been measured.
`,
  );
  console.log(`Wrote ${DIR}/perf.md`);
}
