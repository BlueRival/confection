// Which font of the stock looks most like the font of a brand. Everything here is pure: it compares measurements that measure-fonts.ts took.
// Every font is measured at the same height of the small letter x, so a font that is drawn larger in its file is not taken for a different design.
import { z } from 'zod';

/** What is measured of one font. Lengths are in em, the size of the type. */
export const measurementSchema = z
  .object({
    /** The mean width of a character in running text, divided by the height of the small x. */
    width: z.number(),
    /** How far the middle of a capital letter is above the middle of its line. 0 is centered, and below 0 the letter sits low. */
    offCenter: z.number(),
    /** The difference between the widest and the narrowest digit. */
    digitSpread: z.number(),
    /** The widths of the narrow i and the wide m. A monospace font gives both the same. */
    narrow: z.number(),
    wide: z.number(),
    /** The ink of the capital H along its foot, divided by its ink halfway up a leg. A serif makes the foot wider. */
    foot: z.number(),
    /** The thickness of the letter o at its side, divided by its thickness at its top. 1 is a line of one thickness. */
    contrast: z.number().positive(),
    /** The picture of each letter and digit: how dark each point is, from 0 to 255. */
    pictures: z.array(z.array(z.number()).readonly()).readonly(),
  })
  .readonly();
export type Measurement = z.infer<typeof measurementSchema>;

/** A font of the stock with its measurements. */
export interface MeasuredFont {
  readonly family: string;
  readonly measurement: Measurement;
}

export type Kind = 'serif' | 'sans serif' | 'monospace';
export type Likeness = 'close' | 'similar' | 'different';

/** A font of the stock beside the font of the brand. A difference of 0 is the same font. */
export interface Match {
  readonly family: string;
  readonly difference: number;
  readonly likeness: Likeness;
}

const SAME_WIDTH = 0.001;
// The foot of a sans serif H is as wide as its leg, and a flared one about a tenth wider. The smallest serif is half as wide again.
const SERIF_FOOT = 1.4;
// Set by eye with 20 well known fonts. Up to 0.35 the design is the same at a glance: Arial beside Inter, Rockwell beside Aleo. Above 0.42 it is
// another design: Futura, Didot and Courier New have no counterpart in the stock and come out above it.
const CLOSE = 0.35;
const SIMILAR = 0.42;
// How much the thickness of the strokes counts. It tells a slab serif, with strokes of one thickness, from a book serif of the same width and shape.
const CONTRAST_WEIGHT = 0.15;

export function kindOf({ narrow, wide, foot }: Measurement): Kind {
  if (Math.abs(narrow - wide) < SAME_WIDTH) {
    return 'monospace';
  }
  return foot >= SERIF_FOOT ? 'serif' : 'sans serif';
}

const sumOf = (values: readonly number[]): number => values.reduce((sum, value) => sum + value, 0);

// The share of the ink of two fonts that does not lie on top of each other, from 0 (all of it does) to 1 (none of it does). Two fonts that draw
// no ink at all have none apart.
function pictureDifference(a: Measurement, b: Measurement): number {
  const apart = a.pictures.map((picture, letter) => sumOf(picture.map((ink, point) => Math.abs(ink - (b.pictures[letter]?.[point] ?? 0)))));
  const ink = sumOf([...a.pictures, ...b.pictures].map(sumOf));
  return ink === 0 ? 0 : sumOf(apart) / ink;
}

const ratioDifference = (a: number, b: number): number => Math.abs(Math.log(a / b));

// The shape of the letters, the room that text takes (a font that is ten percent wider adds about 0.1), and the thickness of the strokes.
const differenceOf = (a: Measurement, b: Measurement): number =>
  pictureDifference(a, b) + ratioDifference(a.width, b.width) + CONTRAST_WEIGHT * ratioDifference(a.contrast, b.contrast);

function likenessOf(difference: number): Likeness {
  if (difference <= CLOSE) {
    return 'close';
  }
  return difference <= SIMILAR ? 'similar' : 'different';
}

/** The fonts of the stock of the same kind as `brand`, the most alike first. A serif font never stands in for a sans serif one. */
export function rankFonts(brand: Measurement, stock: readonly MeasuredFont[]): readonly Match[] {
  const kind = kindOf(brand);
  return stock
    .filter(({ measurement }) => kindOf(measurement) === kind)
    .map(({ family, measurement }) => ({ family, difference: differenceOf(brand, measurement) }))
    .map((match) => ({ ...match, likeness: likenessOf(match.difference) }))
    .toSorted((a, b) => a.difference - b.difference);
}
