// The step "Colors": the colors of the visitor in the order of their priority, and below them the colors that confection makes from them.
import { useLine } from '../color-uses.ts';
import { canList, MOST_COLORS, yourColors } from '../your-colors.ts';
import type { Way } from '../your-colors.ts';
import { makeColorList } from './color-rows.ts';
import type { RowActions } from './color-rows.ts';
import { INTRO } from './color-words.ts';
import { make } from './dom.ts';
import { makeMadeGrid, makeMark } from './made-grid.ts';
import type { SetMade } from './made-grid.ts';
import type { Part, View } from './view.ts';

export interface ColorActions extends RowActions {
  readonly add: () => void;
  readonly logo: (file: File) => void;
  readonly made: SetMade;
}

/** What the builder says about a brand file that gives its colors another way than as a list of key colors. */
const NOTES: Readonly<Record<Way, string>> = {
  keys: '',
  listed: 'This brand file lists its color families itself. You can change each color here. To add or remove one, edit the brand file.',
  logo: 'This brand file takes its colors from a logo file. Choose the logo, and its colors are added here.',
  none: 'This brand file sets its colors one by one, below. A color that you add here is used for those it does not set.',
};

function yoursOf(actions: ColorActions): Part {
  const list = makeColorList(actions);
  const note = make('p', { className: 'builder__note' });
  const add = make('cf-button', { variant: 'secondary', iconStart: 'plus' }, 'Add a color');
  const file = make('input', {
    type: 'file',
    accept: '.svg,.png,image/svg+xml,image/png',
    hidden: true,
    ariaLabel: 'Choose your logo, an SVG or PNG file',
  });
  const logo = make('cf-button', { variant: 'secondary', iconStart: 'image' }, 'Use logo colors');
  add.addEventListener('click', actions.add);
  logo.addEventListener('click', () => file.click());
  file.addEventListener('change', () => {
    const [picture] = file instanceof HTMLInputElement ? (file.files ?? []) : [];
    if (picture !== undefined) {
      actions.logo(picture);
    }
    // The same file can be chosen again.
    Reflect.set(file, 'value', '');
  });
  return {
    element: make(
      'div',
      { className: 'builder__block' },
      note,
      list.element,
      list.status,
      make('div', { className: 'builder__row' }, add, logo, file),
    ),
    show: ({ brand, preview }) => {
      const { way, colors } = yourColors(brand);
      // A brand file that does not list its colors has a main color all the same. While a file cannot be shown, the lines stay.
      const useAt = (index: number): string | undefined =>
        preview === undefined ? undefined : useLine(preview.keyUses[index] ?? (index === 0 ? 'primary' : undefined));
      const listed = canList(brand);
      list.show(
        colors.map((hex, index) => ({ hex, use: useAt(index) })),
        listed,
      );
      note.textContent = NOTES[way];
      note.hidden = NOTES[way] === '';
      add.hidden = !listed || colors.length >= MOST_COLORS;
    },
  };
}

/** The step with the colors. */
export function makeColorsStep(actions: ColorActions): Part {
  const yours = yoursOf(actions);
  const grids = [makeMadeGrid('light', actions.made), makeMadeGrid('dark', actions.made)];
  const legend = make(
    'p',
    { className: 'builder__hint builder__key' },
    makeMark(),
    ' You changed this color ',
    make('span', { className: 'builder__warn builder__warn--key', ariaHidden: 'true' }, '!'),
    ' Hard-to-see text or borders',
  );
  const element = make(
    'div',
    { className: 'builder__step-body' },
    make('p', { className: 'builder__hint' }, INTRO.lead),
    make('ul', { className: 'builder__list builder__hint' }, ...INTRO.points.map((point) => make('li', {}, point))),
    yours.element,
    make('h3', { className: 'builder__subtitle' }, 'Suggested page colors'),
    make(
      'p',
      { className: 'builder__hint' },
      'Your brand colors give you up to 17 colors each for light and dark pages, and you can select any one to edit.',
    ),
    ...grids.map((grid) => grid.element),
    legend,
  );
  return {
    element,
    show: (view: View) => {
      yours.show(view);
      for (const grid of grids) {
        grid.show(view);
      }
    },
  };
}
