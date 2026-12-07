import assert from "node:assert/strict";
import { test } from "node:test";
import { checkTarget, meetsSpacingException } from "../src/lib/targets.ts";
import { onGrid, spacingScale, tokenName, tokensToCSS, tokensToJSON, typeScale, typeScaleTokens } from "../src/lib/scales.ts";

const result = (w: number, h: number, gap: number, id: string) => checkTarget(w, h, gap).find((c) => c.id === id)!.result;

test("WCAG 2.5.8: 24 px passes, smaller passes only with spacing", () => {
  assert.equal(result(24, 24, 0, "wcag-aa"), "pass");
  assert.equal(result(20, 20, 0, "wcag-aa"), "fail");
  assert.equal(result(20, 20, 4, "wcag-aa"), "pass");
  assert.equal(meetsSpacingException(16, 7), false);
  assert.equal(meetsSpacingException(16, 8), true);
});

test("WCAG 2.5.5 and platform guidance use 44 and 48", () => {
  assert.equal(result(44, 44, 0, "wcag-aaa"), "pass");
  assert.equal(result(43, 44, 0, "wcag-aaa"), "fail");
  assert.equal(result(44, 44, 0, "apple"), "pass");
  assert.equal(result(44, 44, 0, "material"), "fail");
  assert.equal(result(48, 48, 0, "material"), "pass");
});

test("type scale steps multiply by the ratio and are ordered largest first", () => {
  const steps = typeScale(16, 1.25, 3, 1);
  assert.deepEqual(steps.map((s) => s.name), ["3", "2", "1", "0", "minus-1"]);
  assert.equal(steps.find((s) => s.name === "0")!.px, 16);
  assert.equal(steps.find((s) => s.name === "1")!.px, 20);
  assert.equal(steps.find((s) => s.name === "minus-1")!.px, 12.8);
  for (const s of steps) assert.equal(s.lineHeightPx % 4, 0);
});

test("spacing scales follow their method and stay on the base grid", () => {
  const linear = spacingScale(8, "linear", 4).map((s) => s.px);
  assert.deepEqual(linear, [4, 8, 12, 16]);
  const fib = spacingScale(4, "fibonacci", 6).map((s) => s.px);
  assert.deepEqual(fib, [2, 4, 8, 12, 20, 32]);
  assert.ok(onGrid(spacingScale(4, "doubling", 6).map((s) => s.px).filter((n) => n >= 4), 4));
});

test("token export produces valid CSS custom properties and JSON", () => {
  const tokens = typeScaleTokens(typeScale(16, 1.25, 1, 1));
  const css = tokensToCSS(tokens, "ds");
  assert.match(css, /^:root \{/);
  assert.match(css, /--ds-[a-z0-9-]+: [^;]+;/);
  assert.doesNotThrow(() => JSON.parse(tokensToJSON(tokens)));
  assert.equal(tokenName("Primary Button / Hover"), "primary-button-hover");
});
