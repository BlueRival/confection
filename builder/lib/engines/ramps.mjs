// Color ramps. Each grade is solved in OKLCH so its WCAG relative luminance hits a fixed target. Because the
// targets are fixed, the contrast between any two grades is known before any color is chosen.
import { converter, clampChroma } from 'culori';
import { hexToRgb, rgbToHex, luminanceRgb } from './color.mjs';

export const GRADES = [5, 10, 20, 30, 40, 50, 60, 70, 80, 90, 95];
export const TARGET_Y = {
  5: 0.88, 10: 0.78, 20: 0.56, 30: 0.4, 40: 0.27, 50: 0.18,
  60: 0.11, 70: 0.06, 80: 0.03, 90: 0.012, 95: 0.006,
};
export const TOLERANCE = 0.03;

// Neutral chroma for grades up to 30 and for darker grades. A low tint stays close to a plain gray.
const NEUTRAL_CHROMA = { none: [0, 0], low: [0.006, 0.01], medium: [0.012, 0.018] };

const toOklch = converter('oklch');
const toRgb = converter('rgb');

function rgbBytes(oklch) {
  const c = toRgb(clampChroma(oklch, 'oklch'));
  return [c.r, c.g, c.b].map((v) => Math.min(255, Math.max(0, Math.round(v * 255))));
}

const lin = (v) => {
  const x = Math.min(1, Math.max(0, v));
  return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
};
const inGamut = (c) => c.r >= 0 && c.r <= 1 && c.g >= 0 && c.g <= 1 && c.b >= 0 && c.b <= 1;

// The color, or the color with its chroma lowered until it fits the sRGB gamut, as WCAG relative luminance. Most colors fit, and for
// those the conversion is done once. clampChroma would convert the same color again to find that it fits.
function exactY(oklch) {
  const direct = toRgb(oklch);
  const c = inGamut(direct) ? direct : toRgb(clampChroma(oklch, 'oklch'));
  return 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
}

// 80 halvings of [0, 1]. Once the middle is one of the two ends, the interval cannot shrink: the next halvings change nothing.
function solveLightness(targetY, c, h) {
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    const settled = mid === lo || mid === hi;
    if (exactY({ mode: 'oklch', l: mid, c, h }) < targetY) lo = mid;
    else hi = mid;
    if (settled) break;
  }
  return (lo + hi) / 2;
}

// Rounding to 8-bit hex can move luminance outside tolerance at the dark end.
// Search the 27 neighbouring byte triples for the closest luminance, in a fixed order.
function fitBytes(bytes, targetY) {
  const within = (b) => Math.abs(luminanceRgb(b) - targetY) <= TOLERANCE * targetY;
  if (within(bytes)) return bytes;
  let best = bytes;
  let bestErr = Infinity;
  for (let dr = -1; dr <= 1; dr++) {
    for (let dg = -1; dg <= 1; dg++) {
      for (let db = -1; db <= 1; db++) {
        const cand = [bytes[0] + dr, bytes[1] + dg, bytes[2] + db].map((v) => Math.min(255, Math.max(0, v)));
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

function anchorGradeIndex(anchorHex) {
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
function bell(i, peak) {
  if (i === peak) return 1;
  const t = i < peak ? (peak - i) / peak : (i - peak) / (GRADES.length - 1 - peak);
  return 0.25 + 0.75 * Math.cos((Math.PI * t) / 2) ** 2;
}

function hexToOklch(hex) {
  const [r, g, b] = hexToRgb(hex);
  return toOklch({ mode: 'rgb', r: r / 255, g: g / 255, b: b / 255 });
}

function solveRamp(hue, chromaFor) {
  const ramp = {};
  for (const g of GRADES) {
    const c = chromaFor(g);
    const l = solveLightness(TARGET_Y[g], c, hue);
    ramp[g] = rgbToHex(fitBytes(rgbBytes({ mode: 'oklch', l, c, h: hue }), TARGET_Y[g]));
  }
  return ramp;
}

// Ramp for a colored family. Hue and chroma come from the anchor.
export function colorRamp(anchorHex) {
  const a = hexToOklch(anchorHex);
  const peak = anchorGradeIndex(anchorHex);
  return solveRamp(a.h, (g) => a.c * bell(GRADES.indexOf(g), peak));
}

// Ramp for the neutral family. The hue comes from another color, the chroma from the tint.
export function neutralRamp(hueHex, tint) {
  const [low, high] = NEUTRAL_CHROMA[tint];
  return solveRamp(hexToOklch(hueHex).h, (g) => (g <= 30 ? low : high));
}
