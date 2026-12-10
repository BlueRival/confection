// The color arithmetic that the palette and images builders share: 6-digit sRGB hex, relative luminance, and the WCAG 2.x contrast ratio. Pure.
// The token engines (factory/lib/engines/color.mjs) and the template (template/design-system/tools/lib/color.mjs) hold their own copies on purpose: the formula is
// stable, and sharing it would tie those layers to the builders.
import { BuilderError } from '../pipeline/builder-error.ts';

/** The red, green, and blue of a color, each 0 to 255. */
export type Rgb = readonly [number, number, number];

/** The red, green, and blue of a `#RRGGBB` color, each 0 to 255. */
export function hexToRgb(hex: string): Rgb {
  const match = /^#([0-9a-fA-F]{6})$/.exec(hex);
  if (match?.[1] === undefined) throw new BuilderError(`Not a 6-digit hex color: ${hex}`);
  const value = parseInt(match[1], 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

const channel = (value: number): number => {
  const scaled = value / 255;
  return scaled <= 0.04045 ? scaled / 12.92 : ((scaled + 0.055) / 1.055) ** 2.4;
};

/** The relative luminance of a color given as channels, 0 for black to 1 for white. */
export function luminanceRgb([r, g, b]: Rgb): number {
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/** The relative luminance of a `#RRGGBB` color, 0 for black to 1 for white. */
export function luminance(hex: string): number {
  return luminanceRgb(hexToRgb(hex));
}

/** The contrast ratio of two `#RRGGBB` colors, 1 to 21, the same whichever comes first. */
export function contrast(hexA: string, hexB: string): number {
  const a = luminance(hexA);
  const b = luminance(hexB);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}
