// The step "Colors": the colors of the visitor, and below them the colors that confection makes from them.
import { useLine } from '../color-uses.ts';
import { canList, MOST_COLORS, yourColors } from '../your-colors.ts';
import type { Way } from '../your-colors.ts';
import { heldBy, make, setAll } from './dom.ts';
import { makeMadeGrid, makeMark } from './made-grid.ts';
import type { SetMade } from './made-grid.ts';
import type { Part, View } from './view.ts';

export interface ColorActions {
  readonly add: () => void;
  readonly change: (index: number, hex: string) => void;
  readonly remove: (index: number) => void;
  readonly main: (index: number) => void;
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

interface Row {
  readonly element: HTMLElement;
  /** Shows the color, with the line under it: what the pages use it for. Without a line, the one that it has stays. */
  readonly show: (hex: string, more: boolean, use?: string) => void;
}

function rowOf(index: number, actions: ColorActions): Row {
  const title = index === 0 ? 'Main color' : `Color ${index + 1}`;
  const picker = make('cf-color-picker', { label: title, fullWidth: true, hint: index === 0 ? useLine('primary') : '' });
  const main = make('cf-button', { variant: 'secondary', size: 'sm' }, 'Set as main color');
  const remove = make('cf-button', { iconStart: 'trash', label: `Remove ${title.toLowerCase()}`, show: 'icon', variant: 'tertiary', size: 'sm' });
  // A code that is being typed has no value yet, and the color waits for it.
  const take = (): void => {
    const { value } = heldBy(picker);
    if (value !== '') {
      actions.change(index, value.toUpperCase());
    }
  };
  picker.addEventListener('input', take);
  picker.addEventListener('change', take);
  main.addEventListener('click', () => actions.main(index));
  remove.addEventListener('click', () => actions.remove(index));
  return {
    element: make('li', { className: 'builder__color' }, picker, main, remove),
    show: (hex, more, use) => {
      setAll(picker, use === undefined ? { value: hex } : { value: hex, hint: use });
      main.hidden = index === 0 || !more;
      remove.hidden = !more;
    },
  };
}

function yoursOf(actions: ColorActions): Part {
  const list = make('ul', { className: 'builder__colors' });
  const note = make('p', { className: 'builder__note' });
  const add = make('cf-button', { variant: 'secondary', iconStart: 'plus' }, 'Add a color');
  const file = make('input', {
    type: 'file',
    accept: '.svg,.png,image/svg+xml,image/png',
    hidden: true,
    ariaLabel: 'Choose your logo, an SVG or PNG file',
  });
  const logo = make('cf-button', { variant: 'secondary', iconStart: 'image' }, 'Use logo colors');
  let rows: readonly Row[] = [];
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
    element: make('div', { className: 'builder__block' }, note, list, make('div', { className: 'builder__row' }, add, logo, file)),
    show: ({ brand, preview }) => {
      const { way, colors } = yourColors(brand);
      // A brand file that does not list its colors has a main color all the same. While a file cannot be shown, the lines stay.
      const useAt = (index: number): string | undefined =>
        preview === undefined ? undefined : useLine(preview.keyUses[index] ?? (index === 0 ? 'primary' : undefined));
      if (rows.length !== colors.length) {
        rows = colors.map((_, index) => rowOf(index, actions));
        list.replaceChildren(...rows.map(({ element }) => element));
      }
      const listed = canList(brand);
      for (const [index, hex] of colors.entries()) {
        rows[index]?.show(hex, listed && colors.length > 1, useAt(index));
      }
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
    make('p', { className: 'builder__hint' }, 'Choose 1 to 8 brand colors by hand or from an SVG or PNG logo file that stays in your browser.'),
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
