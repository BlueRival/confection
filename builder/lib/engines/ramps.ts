// Color ramps. Each grade is solved in OKLCH so its WCAG relative luminance hits a fixed target. Because the
// targets are fixed, the contrast between any two grades is known before any color is chosen.
import { converter, clampChroma } from 'culori';
import type { OklchColor } from 'culori';
import { hexToRgb, rgbToHex, luminanceRgb } from './color.ts';

/** A grade of a ramp. */
export type Grade = 5 | 10 | 20 | 30 | 40 | 50 | 60 | 70 | 80 | 90 | 95;

type Bytes = readonly [number, number, number];

/** The grades of a ramp, from the lightest to the darkest. */
export const GRADES: readonly Grade[] = [5, 10, 20, 30, 40, 50, 60, 70, 80, 90, 95];
/** The relative luminance that each grade is solved to, by grade. */
export const TARGET_Y: Readonly<Record<Grade, number>> = {
  5: 0.88,
  10: 0.78,
  20: 0.56,
  30: 0.4,
  40: 0.27,
  50: 0.18,
  60: 0.11,
  70: 0.06,
  80: 0.03,
  90: 0.012,
  95: 0.006,
};
export const TOLERANCE = 0.03;

// Neutral chroma for grades up to 30 and for darker grades. A low tint stays close to a plain gray.
const NEUTRAL_CHROMA: Readonly<Record<'none' | 'low' | 'medium', readonly [number, number]>> = {
  none: [0, 0],
  low: [0.006, 0.01],
  medium: [0.012, 0.018],
};

const toOklch = converter('oklch');
const toRgb = converter('rgb');

const toByte = (v: number): number => Math.min(255, Math.max(0, Math.round(v * 255)));

function rgbBytes(oklch: OklchColor): Bytes {
  const c = toRgb(clampChroma(oklch, 'oklch'));
  return [toByte(c.r), toByte(c.g), toByte(c.b)];
}

const lin = (v: number): number => {
  const x = Math.min(1, Math.max(0, v));
  return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
};
const inGamut = (c: { r: number; g: number; b: number }): boolean => c.r >= 0 && c.r <= 1 && c.g >= 0 && c.g <= 1 && c.b >= 0 && c.b <= 1;

// The color, or the color with its chroma lowered until it fits the sRGB gamut, as WCAG relative luminance. Most colors fit, and for
// those the conversion is done once. clampChroma would convert the same color again to find that it fits.
function exactY(oklch: OklchColor): number {
  const direct = toRgb(oklch);
  const c = inGamut(direct) ? direct : toRgb(clampChroma(oklch, 'oklch'));
  return 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
}

// 80 halvings of [0, 1]. Once the middle is one of the two ends, the interval cannot shrink: the next halvings change nothing.
function solveLightness(targetY: number, c: number, h: number | undefined): number {
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    const settled = mid === lo || mid === hi;
    if (exactY({ mode: 'oklch', l: mid, c, h }) < targetY) {
      lo = mid;
    } else {
      hi = mid;
    }
    if (settled) {
      break;
    }
  }
  return (lo + hi) / 2;
}

// Rounding to 8-bit hex can move luminance outside tolerance at the dark end.
// Search the 27 neighbouring byte triples for the closest luminance, in a fixed order.
const clamp = (v: number): number => Math.min(255, Math.max(0, v));

function fitBytes(bytes: Bytes, targetY: number): Bytes {
  const within = (b: Bytes): boolean => Math.abs(luminanceRgb(b) - targetY) <= TOLERANCE * targetY;
  if (within(bytes)) {
    return bytes;
  }
  let best: Bytes = bytes;
  let bestErr = Infinity;
  for (let dr = -1; dr <= 1; dr++) {
    for (let dg = -1; dg <= 1; dg++) {
      for (let db = -1; db <= 1; db++) {
        const cand: Bytes = [clamp(bytes[0] + dr), clamp(bytes[1] + dg), clamp(bytes[2] + db)];
        const err = Math.abs(luminanceRgb(cand) - targetY);
        if (err < bestErr) {
          bestErr = err;
          best = cand;
        }
      }
    }
  }
  return best;
}

function anchorGradeIndex(anchorHex: string): number {
  const y = luminanceRgb(hexToRgb(anchorHex));
  let best = 0;
  let bestDist = Infinity;
  GRADES.forEach((g, i) => {
    const d = Math.abs(Math.log(y / TARGET_Y[g]));
    if (d < bestDist) {
      bestDist = d;
      best = i;
    }
  });
  return best;
}

// 1 at the anchor's grade, 0.25 at grades 5 and 95, smooth cosine in between.
function bell(i: number, peak: number): number {
  if (i === peak) {
    return 1;
  }
  const t = i < peak ? (peak - i) / peak : (i - peak) / (GRADES.length - 1 - peak);
  return 0.25 + 0.75 * Math.cos((Math.PI * t) / 2) ** 2;
}

function hexToOklch(hex: string): OklchColor {
  const [r, g, b] = hexToRgb(hex);
  return toOklch({ mode: 'rgb', r: r / 255, g: g / 255, b: b / 255 });
}

function solveRamp(hue: number | undefined, chromaFor: (grade: Grade) => number): Record<Grade, string> {
  const hexOf = (g: Grade): string => {
    const c = chromaFor(g);
    const l = solveLightness(TARGET_Y[g], c, hue);
    return rgbToHex(fitBytes(rgbBytes({ mode: 'oklch', l, c, h: hue }), TARGET_Y[g]));
  };
  // Every grade is written out, so the compiler refuses a ramp that lacks one.
  return {
    5: hexOf(5),
    10: hexOf(10),
    20: hexOf(20),
    30: hexOf(30),
    40: hexOf(40),
    50: hexOf(50),
    60: hexOf(60),
    70: hexOf(70),
    80: hexOf(80),
    90: hexOf(90),
    95: hexOf(95),
  };
}

// Ramp for a colored family. Hue and chroma come from the anchor.
/** A ramp for a colored family: the hex of each grade, by grade. Hue and chroma come from the anchor, a 6-digit hex. */
export function colorRamp(anchorHex: string): Record<Grade, string> {
  const a = hexToOklch(anchorHex);
  const peak = anchorGradeIndex(anchorHex);
  return solveRamp(a.h, (g) => a.c * bell(GRADES.indexOf(g), peak));
}

// Ramp for the neutral family. The hue comes from another color, the chroma from the tint.
/** A ramp for the neutral family: the hex of each grade, by grade. The hue comes from `hueHex`, a 6-digit hex, and the chroma from the tint. */
export function neutralRamp(hueHex: string, tint: 'none' | 'low' | 'medium'): Record<Grade, string> {
  const [low, high] = NEUTRAL_CHROMA[tint];
  return solveRamp(hexToOklch(hueHex).h, (g) => (g <= 30 ? low : high));
}
