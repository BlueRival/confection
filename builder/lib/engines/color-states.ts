// The colors a filled part takes under the pointer and while pressed, found on the color ramp of its family. A brand can have any color, so the steps
// start from the color itself and not from a fixed grade.
import { contrast } from './color.ts';

/** The smallest contrast between a fill and its state that a person sees as a change. Two neighbors on a ramp are further apart than this. */
const SEEN = 1.2;

/** Which way to look first, and whether a color can be used at all (the text of the fill is read on its states too). */
export interface StateRules {
  readonly first: 'darker' | 'lighter';
  readonly fits: (hex: string) => boolean;
}

const WHITE = '#FFFFFF';
const isDarker = (hex: string, than: string): boolean => contrast(WHITE, hex) > contrast(WHITE, than);

/** The hover and the pressed color of a fill: the two nearest colors of the ramp on one side of it, or null when neither side has two that fit. */
export function statesOf(rest: string, ramp: readonly string[], { first, fits }: StateRules): readonly [string, string] | null {
  const usable = ramp.filter((hex) => contrast(rest, hex) >= SEEN && fits(hex)).toSorted((one, other) => contrast(rest, one) - contrast(rest, other));
  const darker = usable.filter((hex) => isDarker(hex, rest));
  const lighter = usable.filter((hex) => !isDarker(hex, rest));
  const sides = first === 'darker' ? [darker, lighter] : [lighter, darker];
  for (const [hover, pressed] of sides) {
    if (hover !== undefined && pressed !== undefined) {
      return [hover, pressed];
    }
  }
  return null;
}
