import assert from "node:assert/strict";
import { test } from "node:test";
import { contexts } from "@/lib/authority";
import { searchDetailed } from "@/lib/search";
import { bestMatchCount, displayBlocks, displayOrder, hitGroups, isBroad, shownInGroup, visibleOrder, type SearchHit } from "@/lib/search-shared";
import { development } from "../benchmarks/search/dev-queries.ts";
import { benchmark, holdout } from "../benchmarks/search/queries.ts";

const groupIndex = (hit: SearchHit) => hitGroups.findIndex((g) => g.type === hit.type);

test("display order: Global before Singapore, then groups in their set order", () => {
  // A query that matches both regions, so the page splits by region.
  const { results } = searchDetailed("form", 50, "all");
  const blocks = displayBlocks(results, "all");
  assert.deepEqual(blocks.map((b) => b.context), ["global", "sg"]);
  const order = displayOrder(results, "all");
  const firstSg = order.findIndex((h) => h.context === "sg");
  assert.ok(firstSg > 0 && order.slice(firstSg).every((h) => h.context === "sg"));
  for (const block of blocks) {
    const indexes = block.groups.map((g) => hitGroups.findIndex((x) => x.type === g.type));
    assert.deepEqual(indexes, [...indexes].sort((a, b) => a - b));
  }
  assert.equal(order.length, blocks.reduce((n, b) => n + b.total, 0));
});

test("display order: one block when a region filter is on, or only one region matches", () => {
  const { results } = searchDetailed("form", 50, "all");
  const one = displayBlocks(results, "global");
  assert.equal(one.length, 1);
  assert.equal(one[0].context, null);
  const order = displayOrder(results, "global");
  for (let i = 1; i < order.length; i++) assert.ok(groupIndex(order[i - 1]) <= groupIndex(order[i]));
});

test("region order in search matches the site's region order", () => {
  const { results } = searchDetailed("form", 50, "all");
  assert.deepEqual(displayBlocks(results, "all").map((b) => b.context), contexts);
});

test("development queries are kept apart from the benchmark and holdout", () => {
  const fixed = new Set([...benchmark, ...holdout].map((q) => q.query.toLowerCase()));
  for (const q of development) assert.ok(!fixed.has(q.query.toLowerCase()), q.query);
  assert.equal(benchmark.length, 25);
  assert.equal(holdout.length, 15);
});

test("Best matches: 3 to 5 on the page, 3 in the dropdown, none for a handful", async () => {
  const { bestMatchCount } = await import("@/lib/search-shared");
  assert.equal(bestMatchCount(3, "page"), 0);
  assert.equal(bestMatchCount(4, "page"), 3);
  assert.equal(bestMatchCount(12, "page"), 4);
  assert.equal(bestMatchCount(100, "page"), 5);
  assert.equal(bestMatchCount(3, "dropdown"), 0);
  assert.equal(bestMatchCount(100, "dropdown"), 3);
});

test("Best matches are strong matches, listed once, and nothing is lost", async () => {
  const { BEST_BAND, displayLayout } = await import("@/lib/search-shared");
  for (const q of ["error message", "design handoff", "form", "chatbot"]) {
    const { results, total } = searchDetailed(q, 50, "all");
    const all = displayOrder(results, "all");
    const { best, blocks } = displayLayout(results, "all", 5);
    const rest = blocks.flatMap((b) => b.groups.flatMap((g) => g.hits));
    assert.equal(best.length + rest.length, total, q);
    for (const hit of best) assert.ok(!rest.includes(hit), `${q}: ${hit.title} listed twice`);
    const top = Math.max(...all.map((h) => h.score ?? 0));
    for (const hit of best) assert.ok((hit.score ?? 0) >= BEST_BAND * top, q);
    // Best matches keep the usual display order among themselves.
    const positions = best.map((hit) => all.indexOf(hit));
    assert.deepEqual(positions, [...positions].sort((a, b) => a - b), q);
  }
});

test("broad results: groups collapse to their top results, order unchanged", () => {
  assert.equal(isBroad(50), false);
  assert.equal(isBroad(51), true);
  assert.equal(shownInGroup(26, true), 2);
  assert.equal(shownInGroup(3, true), 3); // hiding one result would save nothing
  assert.equal(shownInGroup(26, false), 26);
  const { results, total } = searchDetailed("design handoff", 50, "all");
  const best = bestMatchCount(total, "page");
  const { shown, hidden } = visibleOrder(results, "all", best, isBroad(total));
  assert.equal(shown.length + hidden.length, total);
  assert.ok(shown.length < total);
  // Collapsing never changes what comes first.
  const full = displayOrder(results, "all", best);
  assert.deepEqual(shown.slice(0, best), full.slice(0, best));
  assert.deepEqual(new Set([...shown, ...hidden]), new Set(full));
});
