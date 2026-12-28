// The brand itself, above the sample application: its colors, a sample of each font, and boxes and lines. The page holds the samples of the fonts, the boxes and
// the lines, whose looks come from the theme. The colors and the names of the fonts are written here.
import { PALETTE_LABELS } from '../fields.ts';
import type { FontUse, NamedColor, Preview } from '../preview-of.ts';
import { find, make } from './dom.ts';

const FONT_USES: readonly FontUse[] = ['headings', 'body', 'plain'];

function swatchOf({ name, hex }: NamedColor): HTMLElement {
  const color = make('span', { className: 'brand__color', ariaHidden: 'true' });
  color.style.backgroundColor = hex;
  return make('li', {}, color, make('span', { className: 'brand__name' }, name), make('span', { className: 'brand__hex' }, hex));
}

const named = (name: string): string => `${name.charAt(0).toUpperCase()}${name.slice(1)}`;

/** Shows the brand on the page of the preview, with the colors of one mode. */
export function showBrand(page: Document, { families, palette, fonts }: Preview, mode: string): void {
  const inUse = Object.entries(palette[mode === 'dark' ? 'dark' : 'light'])
    .filter(([, hex]) => hex !== '')
    .map(([setting, hex]) => ({ name: PALETTE_LABELS[setting] ?? setting, hex }));
  find('#brand-families', page).replaceChildren(...families.map(({ name, hex }) => swatchOf({ name: named(name), hex })));
  find('#brand-colors', page).replaceChildren(...inUse.map(swatchOf));
  for (const use of FONT_USES) {
    find(`#brand-font-${use}`, page).textContent = fonts[use];
  }
}
