// One field of the brand builder: an element of the library that shows a setting of the brand file and changes it.
import type { JsonValue } from '../../../pipeline/schemas.ts';
import { textAt } from '../brand-file.ts';
import type { Field } from '../fields.ts';
import { optionsOf, UNSET } from '../options.ts';
import type { Named } from '../options.ts';
import type { Preview } from '../preview-of.ts';
import { heldBy, make, setAll } from './dom.ts';

/** What the form shows: the brand file, what its lists offer, what is wrong, and the colors that were made. */
export interface View extends Named {
  readonly problems: ReadonlyMap<string, string>;
  readonly palette: Preview['palette'];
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

function listControl(field: Field, path: string, change: Change): Control {
  const element = make('cf-select', { label: field.label, hint: field.hint ?? '' });
  element.addEventListener('change', () => {
    const { value } = heldBy(element);
    change(path, value === UNSET ? undefined : value);
  });
  return {
    element,
    show: (view) => setAll(element, { options: optionsOf(field, path, view), value: textAt(view.brand, path) || UNSET, error: errorAt(view, path) }),
  };
}

const CONTROLS = { color: colorControl, text: textControl, flag: flagControl, steps: stepsControl } as const;

/** The control of a setting. `path` is its whole path, with the number of the item in a list. */
export function controlOf(field: Field, path: string, change: Change): Control {
  const { kind } = field;
  const makeOne = kind === 'color' || kind === 'text' || kind === 'flag' || kind === 'steps' ? CONTROLS[kind] : listControl;
  return makeOne(field, path, change);
}
