/**
 * WCAG 2.x contrast, as defined in the "relative luminance" and "contrast
 * ratio" glossary entries of WCAG 2.2. No imports, so it is unit-tested directly.
 *
 * Note on the threshold: WCAG 2.2's definition uses 0.04045 for the sRGB
 * linearisation (the 2.0 text said 0.03928). The difference never changes a
 * result at 8-bit precision, but the current value is used here.
 */

export interface RGB {
  r: number;
  g: number;
  b: number;
}

const clamp = (n: number) => Math.min(255, Math.max(0, Math.round(n)));

/** Accepts #rgb, #rrggbb, rrggbb, rgb(1, 2, 3) and "1 2 3". Returns null for anything else. */
export function parseColor(input: string): RGB | null {
  const value = input.trim().toLowerCase();
  const hex = value.replace(/^#/, "");
  if (/^[0-9a-f]{3}$/.test(hex)) {
    return { r: parseInt(hex[0] + hex[0], 16), g: parseInt(hex[1] + hex[1], 16), b: parseInt(hex[2] + hex[2], 16) };
  }
  if (/^[0-9a-f]{6}$/.test(hex)) {
    return { r: parseInt(hex.slice(0, 2), 16), g: parseInt(hex.slice(2, 4), 16), b: parseInt(hex.slice(4, 6), 16) };
  }
  const rgb = value.match(/^(?:rgba?\()?\s*(\d{1,3})\s*[,\s]\s*(\d{1,3})\s*[,\s]\s*(\d{1,3})\s*(?:[,/]\s*[\d.]+%?\s*)?\)?$/);
  if (rgb) {
    const [r, g, b] = rgb.slice(1, 4).map(Number);
    if ([r, g, b].every((n) => n >= 0 && n <= 255)) return { r, g, b };
  }
  return null;
}

export function toHex({ r, g, b }: RGB): string {
  return `#${[r, g, b].map((n) => clamp(n).toString(16).padStart(2, "0")).join("")}`.toUpperCase();
}

export function toRgbString({ r, g, b }: RGB): string {
  return `rgb(${clamp(r)}, ${clamp(g)}, ${clamp(b)})`;
}

function channel(value: number): number {
  const c = value / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

export function relativeLuminance({ r, g, b }: RGB): number {
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/** (L1 + 0.05) / (L2 + 0.05), lighter over darker. Between 1 and 21. */
export function contrastRatio(a: RGB, b: RGB): number {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  const [light, dark] = la > lb ? [la, lb] : [lb, la];
  return (light + 0.05) / (dark + 0.05);
}

/**
 * WCAG says nothing about rounding, and a ratio of 4.499 does not pass 4.5:1.
 * So results are compared unrounded, and displayed truncated (not rounded up)
 * to two decimals, so a failing ratio never shows as "4.50".
 */
export function formatRatio(ratio: number): string {
  return `${(Math.floor(ratio * 100) / 100).toFixed(2)}:1`;
}

export interface ContrastResult {
  ratio: number;
  /** SC 1.4.3, Level AA: 4.5:1 normal text, 3:1 large text. */
  aaNormal: boolean;
  aaLarge: boolean;
  /** SC 1.4.6, Level AAA: 7:1 normal text, 4.5:1 large text. */
  aaaNormal: boolean;
  aaaLarge: boolean;
  /** SC 1.4.11, Level AA: 3:1 for UI components and meaningful graphics. */
  nonText: boolean;
}

export function evaluate(foreground: RGB, background: RGB): ContrastResult {
  const ratio = contrastRatio(foreground, background);
  return {
    ratio,
    aaNormal: ratio >= 4.5,
    aaLarge: ratio >= 3,
    aaaNormal: ratio >= 7,
    aaaLarge: ratio >= 4.5,
    nonText: ratio >= 3,
  };
}

/**
 * The colour closest to `color` in lightness that reaches `target` against
 * `against`, found by mixing towards black or white. Returns null when even
 * black or white cannot reach it.
 */
export function suggestColor(color: RGB, against: RGB, target: number): RGB | null {
  if (contrastRatio(color, against) >= target) return color;
  const candidates: RGB[] = [];
  for (const end of [{ r: 0, g: 0, b: 0 }, { r: 255, g: 255, b: 255 }]) {
    if (contrastRatio(end, against) < target) continue;
    // Binary search the smallest mix that passes, so the hue stays as close as possible.
    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 24; i++) {
      const mid = (lo + hi) / 2;
      const mixed = mix(color, end, mid);
      if (contrastRatio(mixed, against) >= target) hi = mid;
      else lo = mid;
    }
    const result = mix(color, end, hi);
    // Rounding to whole channels can drop it just below the target; nudge until it passes.
    let step = hi;
    let rounded = result;
    while (contrastRatio(rounded, against) < target && step < 1) {
      step = Math.min(1, step + 0.005);
      rounded = mix(color, end, step);
    }
    if (contrastRatio(rounded, against) >= target) candidates.push(rounded);
  }
  if (candidates.length === 0) return null;
  // Prefer the candidate that changed the colour least.
  return candidates.sort((a, b) => distance(a, color) - distance(b, color))[0];
}

function mix(a: RGB, b: RGB, amount: number): RGB {
  return { r: clamp(a.r + (b.r - a.r) * amount), g: clamp(a.g + (b.g - a.g) * amount), b: clamp(a.b + (b.b - a.b) * amount) };
}

function distance(a: RGB, b: RGB): number {
  return Math.abs(a.r - b.r) + Math.abs(a.g - b.g) + Math.abs(a.b - b.b);
}
