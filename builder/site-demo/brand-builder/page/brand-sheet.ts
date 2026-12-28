// The brand itself, above the sample application: its colors, a sample of each font, and boxes and lines. The page holds the samples of the fonts, the boxes and
// the lines, whose looks come from the theme. The colors and the names of the fonts are written here.
import type { ListedColor } from '../color-list.ts';
import type { FontUse, Preview } from '../preview-of.ts';
import { find, make } from './dom.ts';

const FONT_USES: readonly FontUse[] = ['headings', 'body', 'plain'];

function swatchOf({ name, hex, uses }: ListedColor): HTMLElement {
  const color = make('span', { className: 'brand__color', ariaHidden: 'true' });
  color.style.backgroundColor = hex;
  const words = make('div', { className: 'brand__words' });
  words.append(make('span', { className: 'brand__name' }, name), make('span', { className: 'brand__hex' }, hex));
  if (uses.length > 0) {
    words.append(make('span', { className: 'brand__uses' }, uses.join(', ')));
  }
  return make('li', {}, color, words);
}

/** Shows the brand on the page of the preview, with the colors of one mode. */
export function showBrand(page: Document, { colors, fonts }: Preview, mode: string): void {
  const { main, used, others } = colors[mode === 'dark' ? 'dark' : 'light'];
  find('#brand-colors', page).replaceChildren(...main.map(swatchOf));
  find('#brand-more-count', page).textContent = String(used.length + others.length);
  find('#brand-more', page).replaceChildren(...used.map(swatchOf));
  find('#brand-shades', page).replaceChildren(...others.map(swatchOf));
  for (const use of FONT_USES) {
    find(`#brand-font-${use}`, page).textContent = fonts[use];
  }
}
