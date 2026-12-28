// The shape of a box, as its width and its height: the same names for the aspect ratio box, the image and the player.

/** A shape as width x height, such as 16x9. These are the usual ones. Any two numbers work, such as 5x2. */
export type Ratio = '16x9' | '21x9' | '4x3' | '3x2' | '1x1' | '2x3' | '3x4' | '9x16' | `${number}x${number}`;

const SHAPE = /^(\d+(?:\.\d+)?)x(\d+(?:\.\d+)?)$/u;

/** The value of `aspect-ratio` for a shape. A text that is no shape, or one without a width or a height, gives 16 by 9. */
export function cssRatio(ratio: string): string {
  const [width = 0, height = 0] = (SHAPE.exec(ratio) ?? []).slice(1).map(Number);
  return width > 0 && height > 0 ? `${width} / ${height}` : '16 / 9';
}
