/** The grades of a ramp, from the lightest to the darkest. */
export const GRADES: readonly number[];

/** The relative luminance that each grade is solved to, by grade. */
export const TARGET_Y: Readonly<Record<string, number>>;

/** A ramp for a colored family: the hex of each grade, by grade. Hue and chroma come from the anchor, a 6-digit hex. */
export function colorRamp(anchorHex: string): Record<string, string>;

/** A ramp for the neutral family: the hex of each grade, by grade. The hue comes from `hueHex`, a 6-digit hex, and the chroma from the tint. */
export function neutralRamp(hueHex: string, tint: 'none' | 'low' | 'medium'): Record<string, string>;
