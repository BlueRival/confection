// The fonts that a chart writes with. The chart engine measures each text once and keeps its width, so the fonts have to be there before it draws.
import type { OptionObject, Tokens } from './echart.types';

// A chart does not stay empty for a font that is slow: after this time it is drawn with the next font of the list, and again when the font comes.
const LONGEST_WAIT = 3000;

// The characters of an option, which say what files of a font are needed. An option that cannot be written as text counts as plain latin text.
function charactersOf(option: OptionObject): string {
  try {
    return [...new Set(JSON.stringify(option))].join('');
  } catch {
    return 'A';
  }
}

// Whether the page has the font for these characters. WebKit gives a font the status `error` while it loads, when the font is shown as soon as it
// is there (`font-display: swap`), and then says that it has the font. So a font with that status is asked for again; one that did fail fails at once.
const isThere = (font: string, characters: string): boolean =>
  document.fonts.check(font, characters) && ![...document.fonts].some((face) => face.status === 'error');

/** The loading of the fonts of an option: one result for each font. */
export type FontsLoading = Promise<PromiseSettledResult<FontFace[]>[]>;

/** Starts to load the fonts that the texts of the option need. Resolves when each is there or failed; null when nothing is to load. */
export function fontsOnTheirWay(option: OptionObject, t: Tokens): FontsLoading | null {
  // The font list of a page without the tokens of the library is empty, and an empty one is a syntax error.
  if (!t.family || !document.fonts?.check) {
    return null;
  }
  const characters = charactersOf(option);
  const missing = ['normal', t.weightMd].map((weight) => `${weight} ${t.sizeSm}px ${t.family}`).filter((font) => !isThere(font, characters));
  if (missing.length === 0) {
    return null;
  }
  return Promise.allSettled(missing.map((font) => document.fonts.load(font, characters)));
}

/** Waits for the fonts as long as a chart may stay empty. Tells whether they came in that time. */
export function inTime(fonts: FontsLoading): Promise<boolean> {
  const tooLong = new Promise<boolean>((resolve) => {
    setTimeout(() => resolve(false), LONGEST_WAIT);
  });
  return Promise.race([fonts.then(() => true), tooLong]);
}

/**
 * The tokens for a drawing while the fonts are late. The chart engine keeps the width of each text under the font list, for all charts of the page.
 * So this drawing has a list of its own, with the same fonts, and leaves no width of another font under the list of the page.
 */
export const withoutFonts = (t: Tokens): Tokens => ({ ...t, family: `${t.family}, sans-serif` });
