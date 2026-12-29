// The first questions of the brand builder: where the colors come from, how many there are, and what each one is for.
import { contrast } from '../../../lib/engines/color.ts';
import type { Brand } from '../brand-file.ts';
import { valueAt } from '../brand-file.ts';
import {
  choicesOf,
  hasChoices,
  isGray,
  MOST_COLORS,
  PURPOSES,
  purposesFor,
  removed,
  resized,
  sameChoices,
  withChoices,
  withPurpose,
} from '../color-choices.ts';
import type { ColorChoice, Purpose } from '../color-choices.ts';
import { sourceOf } from '../color-source.ts';
import type { ColorSource } from '../field-types.ts';
import { helpButton } from './control.ts';
import type { Control, View } from './control.ts';
import { heldBy, make, setAll } from './dom.ts';

export interface ColorHandlers {
  readonly replace: (brand: Brand) => void;
  readonly source: (source: ColorSource) => void;
  readonly logo: (file: File) => void;
}

const READABLE = 4.5;
const HEX = /^#[0-9A-F]{6}$/u;
const lower = (text: string): string => `${text.charAt(0).toLowerCase()}${text.slice(1)}`;

/** A group of buttons with its question above it. */
function questionOf(
  label: string,
  options: readonly (readonly [value: string, label: string])[],
  hint = '',
): Readonly<Record<'element' | 'group', HTMLElement>> {
  const group = make('cf-button-group', { label, selection: 'single' }, ...options.map(([value, text]) => make('cf-button', { value }, text)));
  // The group says its name to a screen reader itself.
  const words = [
    make('span', { className: 'builder__label', ariaHidden: 'true' }, label),
    ...(hint === '' ? [] : [make('span', { className: 'builder__hint' }, hint)]),
  ];
  return { group, element: make('div', { className: 'builder__steps' }, ...words, group) };
}

/** What becomes of a color, in words. */
function noteOf({ purpose, hex }: ColorChoice, { uses, palette }: View): string {
  if (purpose === 'second' && isGray(hex)) {
    return 'This color is too close to gray for accent buttons, so they keep your main color. To make them gray anyway, choose "Accent buttons" here.';
  }
  const { page = '#FFFFFF', accent = '' } = palette.light;
  const link = [...uses].find(([, its]) => its.includes('Links'))?.[0] ?? '';
  if (purpose === 'main' && HEX.test(hex) && link !== '' && link !== hex && contrast(hex, page) < READABLE) {
    return `Links use ${link}, a shade of your main color that is easier to read on your page.`;
  }
  if (purpose === 'second' && accent !== '' && accent !== hex) {
    return `Accent buttons use ${accent}, a shade that text is easy to read on.`;
  }
  const own = (uses.get(hex) ?? []).filter((use) => !/brand color/iu.test(use));
  return own.length === 0 ? 'No part of the preview uses this exact color. Shades of it may appear.' : `Used for: ${own.map(lower).join(', ')}.`;
}

/** The setting that a problem of a color is about. */
function errorOf(choices: readonly ColorChoice[], index: number, { problems }: View): string {
  const choice = choices[index];
  const seeds = choices.filter(({ purpose }) => purpose === 'main' || purpose === 'second' || purpose === 'other');
  const place = [...seeds.filter(({ purpose }) => purpose === 'main'), ...seeds.filter(({ purpose }) => purpose !== 'main')].findIndex(
    (one) => one === choice,
  );
  const purpose = PURPOSES.find(({ value }) => value === choice?.purpose);
  const path = purpose !== undefined && 'setting' in purpose ? `color.palette.light.${purpose.setting}` : `color.seeds.keys.${place}.hex`;
  return problems.get(path) ?? '';
}

type Take = (choices: readonly ColorChoice[]) => void;
interface Row extends Pick<Control, 'element'> {
  readonly show: (choices: readonly ColorChoice[], view: View) => void;
}

function rowOf(index: number, held: () => readonly ColorChoice[], take: Take): Row {
  const title = `Color ${index + 1}`;
  const picker = make('cf-color-picker', { label: title, fullWidth: true });
  const purpose = make('cf-select', { label: `What is color ${index + 1} for?` });
  const remove = make('cf-button', { iconStart: 'trash', label: `Remove color ${index + 1}`, show: 'icon', variant: 'tertiary', size: 'sm' });
  const recolor = (): void => {
    const { value } = heldBy(picker);
    const choice = held()[index];
    // A code that is being typed has no value yet, and the color waits for it.
    if (value !== '' && choice !== undefined) {
      take(held().with(index, { ...choice, hex: value.toUpperCase() }));
    }
  };
  picker.addEventListener('input', recolor);
  picker.addEventListener('change', recolor);
  purpose.addEventListener('change', () => {
    const chosen = PURPOSES.find(({ value }) => value === heldBy(purpose).value);
    if (chosen !== undefined) {
      take(withPurpose(held(), index, chosen.value));
    }
  });
  remove.addEventListener('click', () => take(removed(held(), index)));
  const fields = make('div', { className: 'builder__color-fields' }, picker, purpose, remove);
  const note = make('p', { className: 'builder__caption' });
  return {
    element: make('div', { className: 'builder__item', role: 'group', ariaLabel: title }, fields, note),
    show: (choices, view) => {
      const choice = choices[index];
      if (choice === undefined) {
        return;
      }
      const allowed: ReadonlySet<Purpose> = new Set(purposesFor(choices, index));
      const options = PURPOSES.filter(({ value }) => allowed.has(value)).map(({ value, label }) => ({ value, label }));
      setAll(picker, { value: choice.hex, error: errorOf(choices, index, view) });
      setAll(purpose, { options, value: choice.purpose, hint: PURPOSES.find(({ value }) => value === choice.purpose)?.about });
      remove.hidden = removed(choices, index) === choices;
      setAll(note, { textContent: noteOf(choice, view) });
    },
  };
}

const COUNT_HINT = 'One color is enough to start. You can add more later.';
const PURPOSE_HELP =
  'If you are not sure where to start, enter the main color of your logo and choose "Main brand color" for it. You can also enter colors that you already use for text, backgrounds or buttons.';

/** The colors of a visitor, one row for each. */
function choicesControl({ replace }: ColorHandlers): Control {
  const counts = Array.from({ length: MOST_COLORS }, (_, index) => [String(index + 1), String(index + 1)] as const);
  const { element: count, group } = questionOf('How many colors do you want to enter?', counts, COUNT_HINT);
  const rows = make('div', { className: 'builder__fields' });
  const dark = make(
    'p',
    { className: 'builder__hint' },
    'Your brand file also sets colors for dark mode. They are under "Exact colors for dark mode" below.',
  );
  let held: readonly ColorChoice[] = [];
  let drawn: readonly Row[] = [];
  let seen: View | undefined;
  const take: Take = (choices) => {
    if (seen !== undefined) {
      held = choices;
      replace(withChoices(seen.brand, choices));
    }
  };
  group.addEventListener('change', () => take(resized(held, Number(heldBy(group).value), seen?.palette.light ?? {})));
  return {
    element: make(
      'div',
      { className: 'builder__fields' },
      make('div', { className: 'builder__explained' }, count, helpButton('What each color is for', PURPOSE_HELP)),
      rows,
      dark,
    ),
    show: (view) => {
      seen = view;
      const given = choicesOf(view.brand);
      // The brand file has an order of its own. The rows keep theirs while they say the same.
      held = held.length > 0 && sameChoices(choicesOf(withChoices(view.brand, held)), given) ? held : given;
      if (drawn.length !== held.length) {
        drawn = held.map((_, index) => rowOf(index, () => held, take));
        rows.replaceChildren(...drawn.map(({ element }) => element));
      }
      setAll(group, { value: String(held.length) });
      for (const row of drawn) {
        row.show(held, view);
      }
      dark.hidden = valueAt(view.brand, 'color.palette.dark') === undefined;
    },
  };
}

function logoControl({ logo }: ColorHandlers): Control {
  const element = make('cf-file-upload', {
    label: 'Your logo',
    hint: 'Choose an SVG or PNG file to start with its strongest colors. The file stays in your browser.',
    accept: '.svg,.png',
  });
  element.addEventListener('change', () => {
    const [file] = heldBy(element).files;
    if (file !== undefined) {
      logo(file);
    }
  });
  return { element, show: ({ brand }) => Object.assign(element, { hidden: sourceOf(brand) !== 'logo' }) };
}

function familiesNote({ source }: ColorHandlers): Control {
  const button = make('cf-button', { variant: 'secondary', size: 'sm' }, 'Start from brand colors instead');
  button.addEventListener('click', () => source('keys'));
  const text = 'This file sets eight groups of shades, each from light to dark. To change them, open "Color names and lists" below.';
  const element = make('div', { className: 'builder__fields' }, make('p', { className: 'builder__hint' }, text), button);
  return { element, show: ({ brand }) => Object.assign(element, { hidden: sourceOf(brand) !== 'families' }) };
}

/** The questions about the colors of the brand. */
export function makeColorForm(handlers: ColorHandlers): Control {
  const { element: way, group } = questionOf('Where do your colors come from?', [
    ['colors', 'Enter them myself'],
    ['logo', 'Read them from my logo'],
  ]);
  group.addEventListener('change', () => handlers.source(heldBy(group).value === 'logo' ? 'logo' : 'keys'));
  const choices = choicesControl(handlers);
  const others = [logoControl(handlers), familiesNote(handlers)];
  return {
    element: make('div', { className: 'builder__fields' }, way, choices.element, ...others.map(({ element }) => element)),
    show: (view) => {
      setAll(group, { value: sourceOf(view.brand) === 'logo' ? 'logo' : 'colors' });
      choices.element.hidden = !hasChoices(view.brand);
      if (hasChoices(view.brand)) {
        choices.show(view);
      }
      for (const control of others) {
        control.show(view);
      }
    },
  };
}
