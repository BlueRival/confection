// The text on a fill, for a brand that states its main button with less contrast than text needs.
import { contrast } from './color.ts';

/** The two colors of the main button, as far as the brand states them. */
interface MainButton {
  readonly primary?: string | undefined;
  readonly onPrimary?: string | undefined;
}

const MIN_TEXT = 4.5;

/**
 * A brand that states both colors of its main button with less contrast than 4.5 accepts that much for the text on its other fills: a brand that
 * draws white on a bright blue wants white on its bright red too, not black. Says which of the two inks, the light or the dark one, is on the side
 * of the brand's own text, when that ink reaches the contrast of the main button on every one of the fills. Says nothing otherwise: then the most
 * readable ink is taken, as for every brand whose main button can be read.
 */
export function ownInk(palette: MainButton, inks: readonly [light: string, dark: string], fills: readonly string[]): 'light' | 'dark' | undefined {
  const { primary, onPrimary } = palette;
  if (primary === undefined || onPrimary === undefined || fills.length === 0) {
    return undefined;
  }
  const least = contrast(onPrimary, primary);
  const side = contrast(onPrimary, '#000000') >= contrast(primary, '#000000') ? 'light' : 'dark';
  const ink = inks[side === 'light' ? 0 : 1];
  return least < MIN_TEXT && fills.every((fill) => contrast(ink, fill) >= least) ? side : undefined;
}
