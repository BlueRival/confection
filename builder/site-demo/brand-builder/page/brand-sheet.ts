// The page with the samples of the brand holds everything whose look comes from the theme. Only the names of the fonts are written here.
import { FONT_USES } from '../fonts.ts';
import type { Preview } from '../preview-of.ts';
import { find } from './dom.ts';

/** Names the three fonts of the brand on the page of the samples. */
export function showFonts(page: Document, { fonts }: Preview): void {
  for (const use of FONT_USES) {
    find(`#brand-font-${use}`, page).textContent = fonts[use];
  }
}
