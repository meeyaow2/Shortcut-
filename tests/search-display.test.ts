import assert from "node:assert/strict";
import { test } from "node:test";
import { contexts } from "@/lib/authority";
import { searchDetailed } from "@/lib/search";
import { displayBlocks, displayOrder, hitGroups, type SearchHit } from "@/lib/search-shared";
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
