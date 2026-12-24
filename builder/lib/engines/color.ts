// Color helpers. WCAG 2.x relative luminance and contrast on sRGB, and the DTCG color object.
import type { z } from 'zod';
import type { Token, colorValueSchema } from '../../boundaries/token-tree.ts';

/** The red, green, and blue values (0 to 255) of a 6-digit hex such as #0052D8. A text that is not such a hex throws. */
export function hexToRgb(hex: string): readonly [number, number, number] {
  const m = /^#([0-9a-fA-F]{6})$/.exec(hex);
  if (!m) {
    throw new Error(`Not a 6-digit hex color: ${hex}`);
  }
  const n = Number.parseInt(String(m[1]), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function rgbToHex([r, g, b]: readonly [number, number, number]): string {
  return (
    '#' +
    [r, g, b]
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  );
}

function channel(v8: number): number {
  const c = v8 / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

export function luminanceRgb([r, g, b]: readonly [number, number, number]): number {
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function luminance(hex: string): number {
  return luminanceRgb(hexToRgb(hex));
}

/** The color that a layer of one color makes at an alpha (0 to 1) over another, as a browser blends it in sRGB. */
export function blend(layer: string, alpha: number, under: string): string {
  const [r, g, b] = hexToRgb(layer);
  const [underR, underG, underB] = hexToRgb(under);
  const channelOf = (over: number, below: number): number => Math.round(over * alpha + below * (1 - alpha));
  return rgbToHex([channelOf(r, underR), channelOf(g, underG), channelOf(b, underB)]);
}

/** The WCAG contrast ratio of two colors, each a 6-digit hex such as #0052D8. */
export function contrast(hexA: string, hexB: string): number {
  const a = luminance(hexA);
  const b = luminance(hexB);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

// DTCG 2025.10 color object for an opaque or alpha sRGB color.
/** The DTCG color object of a 6-digit hex, with an alpha when it is not 1. */
export function dtcgColor(hex: string, alpha?: number): z.infer<typeof colorValueSchema> {
  const rgb = hexToRgb(hex);
  const value: { colorSpace: string; components: number[]; hex: string; alpha?: number } = {
    colorSpace: 'srgb',
    components: rgb.map((v) => Number((v / 255).toFixed(5))),
    hex: hex.toUpperCase(),
  };
  if (alpha !== undefined && alpha !== 1) {
    value.alpha = alpha;
  }
  return value;
}

/** A color token with its description, and with its extensions when it has any. */
export function colorToken(hex: string, description: string, extensions?: Token['$extensions']): Token {
  return { $type: 'color', $value: dtcgColor(hex), $description: description, ...(extensions ? { $extensions: extensions } : {}) };
}
