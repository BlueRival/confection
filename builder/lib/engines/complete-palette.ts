// The colors of a theme that a brand does not state, made from the ones that it states: the closest neighbors decide. A palette with nothing stated stays
// empty, and the ramps of the brand colors give every color.
import { blend, contrast } from './color.ts';
import type { StatedPalette } from './stated-colors.ts';

/** What a theme has where the brand states neither the surface nor the text: its surface, its text, and the text for a surface of the other brightness. */
export interface ThemeDefaults {
  readonly surface: string;
  readonly text: string;
  readonly other: string;
}

const MIN_TEXT = 4.5;
const MIN_SHAPE = 3;
const WHITE = '#FFFFFF';
// How much of the text color each part has. A line is there to be overlooked, and an outline is there to be seen.
const QUIET = 0.05;
const LINE = 0.14;
const LIFT = 0.05;
const SELECTED = 0.12;
const STEPS = Array.from({ length: 21 }, (_, step) => step / 20);

const isLight = (hex: string): boolean => contrast(hex, '#000000') > contrast(hex, WHITE);

/** The weakest mix of the text into the surface, from `start` on, that has this contrast on every background. */
function mixOver(text: string, unders: readonly string[], { start, min }: { readonly start: number; readonly min: number }): string {
  const [surface = WHITE] = unders;
  const mixes = STEPS.filter((share) => share >= start).map((share) => blend(text, share, surface));
  return mixes.find((mix) => unders.every((under) => contrast(mix, under) >= min)) ?? text;
}

/** The surface on a page that states none: white on a light page, as paper is, and a little lighter than the page on a dark one. */
export const surfaceOn = (page: string): string => (isLight(page) ? WHITE : blend(WHITE, LIFT, page));

type Ground = { readonly surface: string; readonly text: string };

function groundOf(stated: StatedPalette, defaults: ThemeDefaults): Ground {
  const surface = stated.surface ?? (stated.page === undefined ? defaults.surface : surfaceOn(stated.page));
  const readable = contrast(defaults.text, surface) >= contrast(defaults.other, surface) ? defaults.text : defaults.other;
  return { surface, text: stated.text ?? (contrast(defaults.text, surface) >= MIN_TEXT ? defaults.text : readable) };
}

/** The neutral colors, made from the surface and the text of the brand. */
function neutralsOf({ surface, text }: Ground, stated: StatedPalette): StatedPalette {
  const quiet = stated.quiet ?? blend(text, QUIET, surface);
  const unders = [surface, quiet];
  return {
    page: stated.page ?? surface,
    surface,
    raised: isLight(surface) ? surface : blend(WHITE, LIFT, surface),
    quiet,
    text,
    mutedText: mixOver(text, unders, { start: 0.65, min: MIN_TEXT }),
    line: blend(text, LINE, surface),
    outline: mixOver(text, unders, { start: 0.45, min: MIN_SHAPE }),
  };
}

/** The palette of a theme with what follows from the colors that the brand states. A stated color is never changed. */
export function completePalette(stated: StatedPalette, defaults: ThemeDefaults): StatedPalette {
  const ground = groundOf(stated, defaults);
  const statesNeutral = [stated.page, stated.surface, stated.text].some((hex) => hex !== undefined);
  return {
    ...(statesNeutral ? neutralsOf(ground, stated) : {}),
    ...(stated.primary === undefined ? {} : { selected: blend(stated.primary, SELECTED, ground.surface) }),
    ...stated,
  };
}
