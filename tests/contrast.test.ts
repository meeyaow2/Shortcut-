import assert from "node:assert/strict";
import { test } from "node:test";
import { contrastRatio, evaluate, formatRatio, parseColor, suggestColor } from "../src/lib/contrast.ts";

const black = { r: 0, g: 0, b: 0 };
const white = { r: 255, g: 255, b: 255 };

test("black on white is 21:1 and white on white is 1:1", () => {
  assert.equal(contrastRatio(black, white), 21);
  assert.equal(contrastRatio(white, white), 1);
  assert.equal(contrastRatio(white, black), contrastRatio(black, white));
});

test("known WCAG boundary pairs", () => {
  // #767676 on white is the commonly cited lightest grey passing 4.5:1.
  const grey = parseColor("#767676")!;
  assert.ok(contrastRatio(grey, white) >= 4.5);
  const lighter = parseColor("#777777")!;
  assert.ok(contrastRatio(lighter, white) < 4.5);
});

test("evaluate applies AA, AAA and non-text thresholds", () => {
  const r = evaluate(parseColor("#767676")!, white);
  assert.equal(r.aaNormal, true);
  assert.equal(r.aaaNormal, false);
  assert.equal(r.aaLarge, true);
  assert.equal(r.nonText, true);
  const faint = evaluate(parseColor("#cccccc")!, white);
  assert.equal(faint.aaLarge, false);
  assert.equal(faint.nonText, false);
});

test("parseColor accepts common formats and rejects junk", () => {
  assert.deepEqual(parseColor("#fff"), white);
  assert.deepEqual(parseColor("000000"), black);
  assert.deepEqual(parseColor("rgb(255, 255, 255)"), white);
  assert.equal(parseColor("not a colour"), null);
});

test("formatRatio never rounds up across a threshold", () => {
  assert.equal(formatRatio(4.499), "4.49:1");
  assert.equal(formatRatio(21), "21.00:1");
});

test("suggestColor reaches the target, or returns the colour if it already passes", () => {
  const pale = parseColor("#9a9a9a")!;
  const s = suggestColor(pale, white, 4.5)!;
  assert.ok(contrastRatio(s, white) >= 4.5);
  assert.deepEqual(suggestColor(black, white, 4.5), black);
});
