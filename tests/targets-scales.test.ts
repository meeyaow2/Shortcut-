import assert from "node:assert/strict";
import { test } from "node:test";
import { checkTarget, meetsSpacingException } from "../src/lib/targets.ts";
import { onGrid, spacingScale, tokenName, tokensToCSS, tokensToJSON, typeScale, typeScaleTokens } from "../src/lib/scales.ts";

const outcome = (p: "web" | "ios" | "android", w: number, h: number, gap: number, id: string) =>
  checkTarget(p, w, h, gap).find((c) => c.id === id)!.outcome;

test("WCAG 2.5.8: 24 px meets; smaller is only preliminary through spacing", () => {
  assert.equal(outcome("web", 24, 24, 0, "wcag-aa"), "meets");
  assert.equal(outcome("web", 20, 20, 0, "wcag-aa"), "below");
  assert.equal(outcome("web", 20, 20, 4, "wcag-aa"), "preliminary");
  // 16 px with 4 px: only clear of neighbours that are 24 px or larger.
  assert.equal(outcome("web", 16, 16, 4, "wcag-aa"), "preliminary");
  assert.equal(outcome("web", 16, 16, 3, "wcag-aa"), "below");
  assert.equal(meetsSpacingException(16, 7), false);
  assert.equal(meetsSpacingException(16, 8), true);
  assert.equal(meetsSpacingException(16, 3, "large"), false);
  assert.equal(meetsSpacingException(16, 4, "large"), true);
});

test("WCAG 2.5.5 (AAA) needs 44 px and has no spacing exception", () => {
  assert.equal(outcome("web", 44, 44, 0, "wcag-aaa"), "meets");
  assert.equal(outcome("web", 43, 44, 40, "wcag-aaa"), "below");
});

test("web results never claim WCAG conformance", () => {
  for (const c of checkTarget("web", 48, 48, 0)) assert.match(c.detail, /does not show that a page conforms/);
});

test("iOS uses Apple's 44 pt default and 28 pt minimum, and no WCAG check", () => {
  const ids = checkTarget("ios", 44, 44, 0).map((c) => c.id);
  assert.deepEqual(ids, ["apple-size", "apple-spacing"]);
  assert.equal(outcome("ios", 44, 44, 0, "apple-size"), "meets");
  assert.equal(outcome("ios", 30, 30, 0, "apple-size"), "partial");
  assert.equal(outcome("ios", 27, 44, 0, "apple-size"), "below");
  assert.equal(outcome("ios", 44, 44, 0, "apple-spacing"), "advice");
});

test("Android uses 48 dp, with spacing not scored", () => {
  const ids = checkTarget("android", 48, 48, 0).map((c) => c.id);
  assert.deepEqual(ids, ["android-size", "android-spacing"]);
  assert.equal(outcome("android", 48, 48, 0, "android-size"), "meets");
  assert.equal(outcome("android", 44, 48, 0, "android-size"), "below");
  assert.equal(outcome("android", 48, 48, 8, "android-spacing"), "advice");
  for (const c of checkTarget("android", 20, 20, 0)) assert.match(c.detail, /not a WCAG requirement|not scored/);
});

test("platform guidance is never labelled as WCAG", () => {
  for (const p of ["ios", "android"] as const)
    for (const c of checkTarget(p, 10, 10, 0)) assert.doesNotMatch(c.kind, /WCAG/);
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
