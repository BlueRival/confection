// A second color made from the main one by a turn on the color wheel, which designers call a harmony. The brand builder of the website shows the same colors.
import { clampChroma, converter } from 'culori';
import { rgbToHex } from './color.ts';

/** A color in OKLCH: its lightness, how strong it is, and its hue in degrees. */
export type Described = { readonly l: number; readonly c: number; readonly h: number };
/** How a second color is made from the main one. */
export type Harmony = keyof typeof HARMONY_STEP;
/** The way to turn on the color wheel. */
export type HarmonySide = 'clockwise' | 'counterclockwise';

const toOklch = converter('oklch');
const toRgb = converter('rgb');

/** The degrees that each harmony turns the hue by. */
export const HARMONY_STEP = { analogous: 30, complementary: 180, 'split-complementary': 150, triadic: 120, tetradic: 90, monochromatic: 0 };
// A second color has to be seen as a color: not nearly black beside a dark main color, not nearly white beside a light one, and not nearly gray.
const ACCENT_LIGHTNESS = { min: 0.5, max: 0.75 };
const ACCENT_CHROMA = 0.1;
// The second color of one hue is a lighter or a darker one.
const SAME_HUE_STEP = 0.18;
/** The middle of the scale of lightness. */
export const MID_LIGHTNESS = 0.55;
/** A color that is weaker than this is seen as a gray. */
export const MIN_ACHROMATIC = 0.04;

export const norm = (h: number): number => ((h % 360) + 360) % 360;
const toByte = (v: number): number => Math.min(255, Math.max(0, Math.round(v * 255)));

export function hexFromOklch(l: number, c: number, h: number): string {
  const rgb = toRgb(clampChroma({ mode: 'oklch', l, c, h }, 'oklch'));
  return rgbToHex([toByte(rgb.r), toByte(rgb.g), toByte(rgb.b)]);
}

export function describeColor(hex: string): Described {
  const c = toOklch(hex);
  return { l: c.l, c: c.c ?? 0, h: norm(c.h ?? 0) };
}

const between = (value: number, { min, max }: { readonly min: number; readonly max: number }): number => Math.min(max, Math.max(min, value));

/** The second color that a harmony makes from the main one. */
export function harmonyColor(main: string, harmony: Harmony, side: HarmonySide = 'clockwise'): string {
  const { l, c, h } = describeColor(main);
  if (harmony === 'monochromatic') {
    return hexFromOklch(l < MID_LIGHTNESS ? l + SAME_HUE_STEP : l - SAME_HUE_STEP, c, h);
  }
  const step = HARMONY_STEP[harmony];
  // A main color that is nearly gray says nothing about lightness either: its second color is dark enough for white text.
  const lightness = c < MIN_ACHROMATIC ? ACCENT_LIGHTNESS.min : between(l, ACCENT_LIGHTNESS);
  return hexFromOklch(lightness, Math.max(c, ACCENT_CHROMA), norm(side === 'clockwise' ? h + step : h - step));
}
