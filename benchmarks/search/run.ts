/**
 * Runs the search benchmark against Shortcut's own search code, with no
 * browser and no network, so results are reproducible.
 *
 *   npm run bench:search                  print a summary
 *   npm run bench:search -- --compare     also list every change against baseline.json;
 *                                         exits with an error if a passing query now fails
 *   npm run bench:search -- --write       write results-current.md and current.json
 *
 * results.md and baseline.json are the frozen baseline from 11 Dec 2026 and
 * are never rewritten by this script.
 *
 * Results are read in the order the search page shows them, using
 * `displayOrder` from src/lib/search-shared.ts, which the results component
 * also uses, including Best matches where the page or dropdown shows them. The page asks for up to 50 results per group; the search box
 * dropdown asks for 5.
 *
 * This is an automated relevance check against hand-written expectations. It
 * is not user research and says nothing about what people actually type.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { searchDetailed } from "../../src/lib/search.ts";
import { knownGap } from "../../src/data/search-gaps.ts";
import { PARTIAL_DROPDOWN, PARTIAL_PAGE, bestMatchCount, displayOrder, isBroad, visibleOrder, type SearchHit } from "../../src/lib/search-shared.ts";
import { development } from "./dev-queries.ts";
import { benchmark, holdout, type BenchmarkQuery, type Destination } from "./queries.ts";

/** What src/app/search/page.tsx asks for. */
const PAGE_LIMIT = 50;
/** What the search box dropdown asks for (SearchBox, header variant). */
const DROPDOWN_LIMIT = 5;
const TOP = 3;
/** Related guidance shown below strict results: on the page, and in the dropdown. Matches PARTIAL_PAGE and PARTIAL_DROPDOWN in search-shared.ts. */
/** More results than this for a short query is flagged as broad, for review. A presentation measure, not relevance. */
const BROAD_AFTER = 50;
const DIR = "benchmarks/search";

type Outcome = "pass" | "no results" | "unrelated top results" | "relevant result ranked too low";
/** Why a query fails, so the fix goes to the right place. */
type FailureKind = "content gap" | "vocabulary" | "ranking";

interface Row {
  query: BenchmarkQuery;
  /** Results shown on the search page. */
  total: number;
  top: SearchHit[];
  firstRelevant: number | null;
  outcome: Outcome;
  kind: FailureKind | null;
  broad: boolean;
  /** Results shown before any group is expanded. */
  visible: number;
  /** Whether a relevant result is in the first three of the dropdown. */
  dropdownPass: boolean;
  /** The first relevant result is related guidance (a partial match), not a strict match. */
  viaRelated: boolean;
}

interface Snapshot {
  query: string;
  outcome: Outcome;
  firstRelevant: number | null;
}

function matches(hit: SearchHit, d: Destination): boolean {
  if (typeof d === "string") return hit.href.startsWith(d);
  return hit.href.startsWith(d.href) && d.title.test(hit.title);
}

function firstRelevant(hits: SearchHit[], query: BenchmarkQuery): number | null {
  const index = hits.findIndex((hit) => query.relevant.some((d) => matches(hit, d)));
  return index === -1 ? null : index + 1;
}

export function run(queries: BenchmarkQuery[]): Row[] {
  return queries.map((query) => {
    const { results, total, partial } = searchDetailed(query.query, PAGE_LIMIT, "all");
    // In the order a reader meets results before expanding any group (Step 7), then the hidden ones.
    const { shown, hidden } = visibleOrder(results, "all", bestMatchCount(total, "page"), isBroad(total));
    const strict = [...shown, ...hidden];
    const hits = [...strict, ...partial.slice(0, PARTIAL_PAGE)];
    const first = firstRelevant(hits, query);
    const outcome: Outcome = hits.length === 0 ? "no results" : first !== null && first <= TOP ? "pass" : first === null ? "unrelated top results" : "relevant result ranked too low";
    const kind: FailureKind | null = outcome === "pass" ? null : query.contentGap ? "content gap" : first === null ? "vocabulary" : "ranking";
    const drop = searchDetailed(query.query, DROPDOWN_LIMIT, "all");
    const dropdown = [...displayOrder(drop.results, "all", bestMatchCount(drop.total, "dropdown")), ...drop.partial.slice(0, PARTIAL_DROPDOWN)];
    const dropFirst = firstRelevant(dropdown, query);
    return { query, total, top: hits.slice(0, TOP), firstRelevant: first, outcome, kind, broad: total > BROAD_AFTER, visible: shown.length, dropdownPass: dropFirst !== null && dropFirst <= TOP, viaRelated: first !== null && first > strict.length };
  });
}

const cell = (s: string) => s.replace(/\|/g, "\\|");
const passed = (rows: Row[]) => rows.filter((r) => r.outcome === "pass").length;
const snapshot = (rows: Row[]): Snapshot[] => rows.map((r) => ({ query: r.query.query, outcome: r.outcome, firstRelevant: r.firstRelevant }));

function table(rows: Row[]): string {
  const head = "| # | Query | Outcome | Failure kind | First relevant | Results on page | Top 3 shown |\n|---|---|---|---|---|---|---|";
  const body = rows.map((r, i) => {
    const top = r.top.map((h) => `${cell(h.title)} (\`${cell(h.href)}\`)`).join("<br>") || "none";
    const outcome = r.outcome === "pass" ? "Pass" : `**Fail: ${r.outcome}**`;
    return `| ${i + 1} | ${cell(r.query.query)} | ${outcome}${r.broad ? " (broad)" : ""}${r.viaRelated ? " (via related guidance)" : ""} | ${r.kind ?? ""} | ${r.firstRelevant ?? "not shown"} | ${r.total} | ${top} |`;
  });
  return [head, ...body].join("\n");
}

function summary(name: string, rows: Row[]) {
  console.log(`${name.padEnd(10)} ${passed(rows)}/${rows.length} with relevant guidance in the top ${TOP} (dropdown: ${rows.filter((r) => r.dropdownPass).length}/${rows.length})`);
  for (const r of rows.filter((r) => r.outcome !== "pass"))
    console.log(`  FAIL  ${r.query.query.padEnd(34)} ${r.kind?.padEnd(11)} ${r.outcome}${r.firstRelevant ? ` (first relevant at ${r.firstRelevant})` : ""}${knownGap(r.query.query) ? "; says it is not covered yet" : ""}`);
  for (const r of rows.filter((r) => r.broad)) console.log(`  BROAD ${r.query.query.padEnd(34)} ${r.total} results on the page; ${r.visible} shown before expanding groups`);
  for (const r of rows.filter((r) => r.outcome === "pass" && r.viaRelated)) console.log(`  RELATED ${r.query.query.padEnd(32)} passes through related guidance (a partial match), not a strict match`);
}

/** Lists changes against the frozen baseline. Returns the number of regressions (pass to fail). */
function compare(name: string, rows: Row[], baseline: Snapshot[]): number {
  let regressions = 0;
  const changes: string[] = [];
  for (const r of rows) {
    const before = baseline.find((b) => b.query === r.query.query);
    if (!before) {
      changes.push(`  NEW        ${r.query.query}`);
      continue;
    }
    if (before.outcome === r.outcome && before.firstRelevant === r.firstRelevant) continue;
    const was = `${before.outcome}, first relevant ${before.firstRelevant ?? "not shown"}`;
    const now = `${r.outcome}, first relevant ${r.firstRelevant ?? "not shown"}`;
    const label = before.outcome === "pass" && r.outcome !== "pass" ? "REGRESSION" : before.outcome !== "pass" && r.outcome === "pass" ? "FIXED     " : "CHANGED   ";
    if (label === "REGRESSION") regressions++;
    changes.push(`  ${label} ${r.query.query.padEnd(34)} ${was} -> ${now}`);
  }
  console.log(`${name}: ${changes.length === 0 ? "no change against the baseline" : `${changes.length} change(s) against the baseline`}`);
  for (const c of changes) console.log(c);
  return regressions;
}

const main = run(benchmark);
const held = run(holdout);
const dev = run(development);

summary("Benchmark:", main);
summary("Holdout:", held);
console.log(`Development queries (not part of the target): ${passed(dev)}/${dev.length}`);
for (const r of dev.filter((r) => r.outcome !== "pass")) console.log(`  dev   ${r.query.query.padEnd(34)} ${r.kind?.padEnd(11)} ${r.outcome}`);
for (const r of dev.filter((r) => r.outcome === "pass" && r.viaRelated)) console.log(`  dev   ${r.query.query.padEnd(34)} passes via related guidance`);

const baselineFile = `${DIR}/baseline.json`;
if (process.argv.includes("--write-baseline")) {
  if (existsSync(baselineFile)) throw new Error("baseline.json is frozen. Delete it by hand only if the author decides to re-baseline.");
  writeFileSync(baselineFile, JSON.stringify({ date: new Date().toISOString().slice(0, 10), benchmark: snapshot(main), holdout: snapshot(held) }, null, 2) + "\n");
  console.log(`Wrote ${baselineFile}`);
}

if (process.argv.includes("--compare")) {
  const baseline = JSON.parse(readFileSync(baselineFile, "utf8")) as { benchmark: Snapshot[]; holdout: Snapshot[] };
  const regressions = compare("Benchmark", main, baseline.benchmark) + compare("Holdout", held, baseline.holdout);
  if (regressions > 0) {
    console.error(`${regressions} passing quer${regressions === 1 ? "y" : "ies"} now fail. Do not merge.`);
    process.exitCode = 1;
  }
}

if (process.argv.includes("--write")) {
  const date = new Date().toISOString().slice(0, 10);
  writeFileSync(`${DIR}/current.json`, JSON.stringify({ date, benchmark: snapshot(main), holdout: snapshot(held) }, null, 2) + "\n");
  writeFileSync(
    `${DIR}/results-current.md`,
    `# Search benchmark: current results

Generated by \`npm run bench:search -- --write\` on ${date}. Do not edit by hand. The frozen baseline is [results.md](results.md).

Pass means a result that directly answers the query appears in the first ${TOP} results, in the order the search page shows them. See \`queries.ts\` for the destinations counted as relevant and \`README.md\` for the method. "Broad" (more than ${BROAD_AFTER} results on the page) is a presentation measure, not a relevance one.

## Benchmark: ${passed(main)} of ${main.length} pass

${table(main)}

## Holdout: ${passed(held)} of ${held.length} pass

Not for tuning. See \`README.md\`.

${table(held)}
`,
  );
  console.log(`Wrote ${DIR}/results-current.md and ${DIR}/current.json`);
}
