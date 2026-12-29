// One field of the brand builder: an element of the library that shows a setting of the brand file and changes it.
import type { JsonValue } from '../../../pipeline/schemas.ts';
import { textAt } from '../brand-file.ts';
import type { Field, StripName } from '../field-types.ts';
import { optionsOf, UNSET } from '../options.ts';
import type { Named } from '../options.ts';
import type { Preview } from '../preview-of.ts';
import { heldBy, make, setAll } from './dom.ts';

/** What the form shows: the brand file, what its lists offer, what is wrong, and the colors that were made. */
export interface View extends Named {
  readonly problems: ReadonlyMap<string, string>;
  readonly palette: Preview['palette'];
  /** The colors of the light mode with what the library uses them for. */
  readonly uses: ReadonlyMap<string, readonly string[]>;
  readonly strips: Preview['strips'];
}

export interface Control {
  readonly element: HTMLElement;
  /** Shows the brand file as it is now. */
  readonly show: (view: View) => void;
}

/** Changes a setting. With undefined the setting is left out of the brand file. */
export type Change = (path: string, value: JsonValue | undefined) => void;

const errorAt = (view: View, path: string): string => view.problems.get(path) ?? '';

/** The color that a setting of color.palette has when the brand does not state it. */
function madeColor({ brand, palette }: View, path: string): string {
  const [, mode, name = ''] = /^color\.palette\.(light|dark)\.(\w+)$/u.exec(path) ?? [];
  const hex = mode === 'light' || mode === 'dark' ? (palette[mode][name] ?? '') : '';
  return textAt(brand, path) === '' && hex !== '' ? `Now ${hex}.` : '';
}

function colorControl(field: Field, path: string, change: Change): Control {
  const element = make('cf-color-picker', { label: field.label, fullWidth: true });
  // A code that is being typed has no value yet, and the setting waits for it.
  element.addEventListener('input', () => {
    const { value } = heldBy(element);
    if (value !== '') {
      change(path, value.toUpperCase());
    }
  });
  element.addEventListener('change', () => change(path, heldBy(element).value.toUpperCase() || undefined));
  return {
    element,
    show: (view) =>
      setAll(element, {
        value: textAt(view.brand, path),
        error: errorAt(view, path),
        hint: [field.hint, madeColor(view, path)].filter(Boolean).join(' '),
      }),
  };
}

function textControl(field: Field, path: string, change: Change): Control {
  const hint = [field.hint, field.unset === undefined ? undefined : `If blank, confection uses ${field.unset}.`].filter(Boolean).join(' ');
  const element = make('cf-text-input', { label: field.label, hint, autocomplete: 'off', spellcheck: 'false' });
  // The name of a family goes to every setting that names it, so it changes once it is complete.
  const event = /^color\.families\.\d+\.name$/u.test(path) ? 'change' : 'input';
  element.addEventListener(event, () => change(path, heldBy(element).value || undefined));
  return { element, show: (view) => setAll(element, { value: textAt(view.brand, path), error: errorAt(view, path) }) };
}

function flagControl(field: Field, path: string, change: Change): Control {
  const element = make('cf-switch', { label: field.label, hint: field.hint ?? '' });
  element.addEventListener('change', () => {
    const { checked } = heldBy(element);
    change(path, String(checked) === field.unset ? undefined : checked);
  });
  return {
    element,
    show: (view) => setAll(element, { checked: (textAt(view.brand, path) || field.unset) === 'true', error: errorAt(view, path) }),
  };
}

function stepsControl(field: Field, path: string, change: Change): Control {
  const buttons = (field.choices ?? []).map(({ value, label }) => make('cf-button', { value }, label));
  const group = make('cf-button-group', { label: field.label, selection: 'single' }, ...buttons);
  group.addEventListener('change', () => {
    const { value } = heldBy(group);
    change(path, /^\d+$/u.test(value) ? Number(value) : value);
  });
  // The group says its name to a screen reader itself.
  const label = make('span', { className: 'builder__label', ariaHidden: 'true' }, field.label);
  const element = make(
    'div',
    { className: 'builder__steps' },
    label,
    ...(field.hint === undefined ? [] : [make('span', { className: 'builder__hint' }, field.hint)]),
    group,
  );
  return { element, show: (view) => setAll(group, { value: textAt(view.brand, path) || field.unset }) };
}

/** What a list says under it: what the setting is for, and what the selected choice does. */
function hintOf({ hint, choices = [], unsetAbout }: Field, value: string): string {
  const about = value === '' ? unsetAbout : choices.find((one) => one.value === value)?.about;
  return [hint, about].filter(Boolean).join(' ');
}

function listControl(field: Field, path: string, change: Change): Control {
  const element = make('cf-select', { label: field.label });
  element.addEventListener('change', () => {
    const { value } = heldBy(element);
    change(path, value === UNSET ? undefined : value);
  });
  return {
    element,
    show: (view) => {
      const value = textAt(view.brand, path);
      setAll(element, { options: optionsOf(field, path, view), value: value || UNSET, hint: hintOf(field, value), error: errorAt(view, path) });
    },
  };
}

const CONTROLS = { color: colorControl, text: textControl, flag: flagControl, steps: stepsControl } as const;

const STRIPS: Readonly<Record<StripName, string>> = {
  second: 'Your main color and the second color',
  main: 'Your main color from light to dark',
  grays: 'Your grays from light to dark',
};

/** A row of colors with a line that says what they are. */
function stripControl(name: StripName): Control {
  const row = make('span', { className: 'builder__strip', ariaHidden: 'true' });
  const element = make('div', { className: 'builder__strip-block' }, row, make('span', { className: 'builder__caption' }, STRIPS[name]));
  let drawn = '';
  return {
    element,
    show: ({ strips }) => {
      const colors = strips[name];
      element.hidden = colors.length === 0;
      if (drawn !== colors.join()) {
        drawn = colors.join();
        const parts = colors.map((color) => {
          const part = make('span');
          part.style.background = color;
          return part;
        });
        row.replaceChildren(...parts);
      }
    },
  };
}

/** A button that opens an explanation of a word. */
export function helpButton(label: string, text: string): HTMLElement {
  const button = make('cf-button', {
    slot: 'trigger',
    iconStart: 'help',
    label: `What does "${label}" mean?`,
    show: 'icon',
    variant: 'tertiary',
    size: 'sm',
  });
  return make('cf-popover', { className: 'builder__help', heading: label, placement: 'end', closable: true }, button, make('p', {}, text));
}

/** The control of a setting, with what explains it. `path` is its whole path, with the number of the item in a list. */
export function controlOf(field: Field, path: string, change: Change): Control {
  const { kind, help, strip, label } = field;
  const makeOne = kind === 'color' || kind === 'text' || kind === 'flag' || kind === 'steps' ? CONTROLS[kind] : listControl;
  const control = makeOne(field, path, change);
  if (help === undefined && strip === undefined) {
    return control;
  }
  const controls = [control, ...(strip === undefined ? [] : [stripControl(strip)])];
  const parts = [...controls.map(({ element }) => element), ...(help === undefined ? [] : [helpButton(label, help)])];
  return {
    element: make('div', { className: 'builder__explained' }, ...parts),
    show: (view) => {
      for (const one of controls) {
        one.show(view);
      }
    },
  };
}
