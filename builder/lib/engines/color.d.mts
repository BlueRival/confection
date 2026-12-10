import type { z } from 'zod';
import type { colorValueSchema } from '../../boundaries/token-tree.ts';

/** The WCAG contrast ratio of two colors, each a 6-digit hex such as #0052D8. */
export function contrast(hexA: string, hexB: string): number;

/** The DTCG color object of a 6-digit hex, with an alpha when it is not 1. */
export function dtcgColor(hex: string, alpha?: number): z.infer<typeof colorValueSchema>;

/** The red, green, and blue values (0 to 255) of a 6-digit hex such as #0052D8. A text that is not such a hex throws. */
export function hexToRgb(hex: string): readonly [number, number, number];
