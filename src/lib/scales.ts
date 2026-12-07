/**
 * Type and spacing scales, and the token output for the design tools.
 * Pure functions, so they can be tested without a browser.
 */

export const typeRatios = [
  { value: 1.067, label: "Minor second (1.067)" },
  { value: 1.125, label: "Major second (1.125)" },
  { value: 1.2, label: "Minor third (1.2)" },
  { value: 1.25, label: "Major third (1.25)" },
  { value: 1.333, label: "Perfect fourth (1.333)" },
  { value: 1.414, label: "Augmented fourth (1.414)" },
  { value: 1.5, label: "Perfect fifth (1.5)" },
  { value: 1.618, label: "Golden ratio (1.618)" },
] as const;

export interface TypeStep {
  /** Token name: "0" is the base size, "1" one step up, "minus-1" one step down. */
  name: string;
  /** Steps from the base: negative is smaller. */
  step: number;
  px: number;
  rem: number;
  /** Unitless line height. */
  lineHeight: number;
  /** Line height in px, rounded to the grid. */
  lineHeightPx: number;
}

const round = (n: number, places = 2) => Math.round(n * 10 ** places) / 10 ** places;

/**
 * Line height that tightens as text grows: body text needs more space
 * between lines than headings. A starting point, not a rule.
 */
export function suggestedLineHeight(px: number, grid = 4): { ratio: number; px: number } {
  const ratio = px <= 18 ? 1.5 : px <= 24 ? 1.4 : px <= 36 ? 1.25 : 1.15;
  const linePx = Math.max(grid, Math.round((px * ratio) / grid) * grid);
  return { ratio: round(linePx / px, 3), px: linePx };
}

/** A modular scale: each step is the previous one multiplied by the ratio. */
export function typeScale(basePx: number, ratio: number, stepsUp: number, stepsDown: number, rootPx = 16, grid = 4): TypeStep[] {
  const base = clamp(basePx, 8, 48);
  const r = clamp(ratio, 1.01, 2);
  const up = Math.round(clamp(stepsUp, 0, 10));
  const down = Math.round(clamp(stepsDown, 0, 4));
  const steps: TypeStep[] = [];
  for (let step = -down; step <= up; step++) {
    const px = round(base * r ** step, 2);
    const lh = suggestedLineHeight(px, grid);
    steps.push({ name: step < 0 ? `minus-${-step}` : String(step), step, px, rem: round(px / rootPx, 4), lineHeight: lh.ratio, lineHeightPx: lh.px });
  }
  return steps.reverse();
}

export type SpacingMethod = "linear" | "doubling" | "fibonacci";

export interface SpaceStep {
  name: string;
  px: number;
  rem: number;
}

/**
 * A spacing scale from a base unit.
 * - linear: multiples of the base (0.5, 1, 1.5, 2, 3, 4, 6, 8, 12, 16)
 * - doubling: base × 2ⁿ, with a half step at the bottom
 * - fibonacci: base × 0.5, 1, 2, 3, 5, 8…
 */
export function spacingScale(basePx: number, method: SpacingMethod, count = 10, rootPx = 16): SpaceStep[] {
  const base = clamp(basePx, 1, 32);
  const n = Math.round(clamp(count, 3, 16));
  let multipliers: number[];
  if (method === "doubling") multipliers = [0.5, ...Array.from({ length: n - 1 }, (_, i) => 2 ** i)];
  else if (method === "fibonacci") {
    multipliers = [0.5, 1, 2];
    while (multipliers.length < n) multipliers.push(multipliers.at(-1)! + multipliers.at(-2)!);
  } else multipliers = [0.5, 1, 1.5, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32, 40];
  return multipliers.slice(0, n).map((m, i) => {
    const px = round(base * m, 2);
    return { name: String(i + 1), px, rem: round(px / rootPx, 4) };
  });
}

/** True when every value sits on the grid: a quick check for odd values such as 13 px. */
export function onGrid(values: number[], grid: number): boolean {
  return values.every((v) => Math.abs(v / grid - Math.round(v / grid)) < 1e-6);
}

export function clamp(n: number, min: number, max: number): number {
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}

// ---- Token output --------------------------------------------------------

export type TokenGroup = Record<string, string>;
export type TokenSet = Record<string, TokenGroup>;

/** Valid CSS custom property name segment. */
export function tokenName(text: string): string {
  return text.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "token";
}

/** CSS custom properties on :root, grouped with comments. */
export function tokensToCSS(tokens: TokenSet, prefix = ""): string {
  const p = prefix ? `${tokenName(prefix)}-` : "";
  const lines = [":root {"];
  for (const [group, values] of Object.entries(tokens)) {
    lines.push(`  /* ${group} */`);
    for (const [name, value] of Object.entries(values)) lines.push(`  --${p}${tokenName(group)}-${tokenName(name)}: ${value};`);
  }
  lines.push("}");
  return lines.join("\n");
}

/** Plain nested JSON. Convert to your token tool's own format as needed. */
export function tokensToJSON(tokens: TokenSet): string {
  const out: Record<string, Record<string, string>> = {};
  for (const [group, values] of Object.entries(tokens)) {
    out[tokenName(group)] = {};
    for (const [name, value] of Object.entries(values)) out[tokenName(group)][tokenName(name)] = value;
  }
  return JSON.stringify(out, null, 2);
}

export function typeScaleTokens(steps: TypeStep[]): TokenSet {
  const size: TokenGroup = {};
  const line: TokenGroup = {};
  for (const s of steps) {
    size[s.name] = `${s.rem}rem`;
    line[s.name] = String(s.lineHeight);
  }
  return { "font-size": size, "line-height": line };
}

export function spacingTokens(steps: SpaceStep[]): TokenSet {
  const space: TokenGroup = {};
  for (const s of steps) space[s.name] = s.px === 0 ? "0" : `${s.rem}rem`;
  return { space };
}
