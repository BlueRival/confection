// The form of the brand builder: its sections, with a control for each setting that works with the way the brand gives its colors.
import type { JsonValue } from '../../../pipeline/schemas.ts';
import { countAt, valueAt } from '../brand-file.ts';
import type { Brand } from '../brand-file.ts';
import { sourceOf } from '../color-source.ts';
import { COLOR_SOURCES, isList, SECTIONS, worksWith } from '../fields.ts';
import type { ColorSource, Field, FieldList, Section } from '../fields.ts';
import { controlOf } from './control.ts';
import type { Change, Control, View } from './control.ts';
import { heldBy, make, setAll } from './dom.ts';

export interface Handlers {
  readonly change: Change;
  readonly source: (source: ColorSource) => void;
  readonly logo: (file: File) => void;
}

const SOURCE_LABELS: Readonly<Record<ColorSource, string>> = {
  keys: 'A few brand colors',
  logo: 'The colors of a logo',
  families: 'Every color family by hand',
  exact: 'Exact colors only',
};

const SOURCE_HINTS: Readonly<Record<ColorSource, string>> = {
  keys: 'Every other color is made from them.',
  logo: 'Your brand colors are read from the picture.',
  families: 'You name the eight color families and the color each is made from.',
  exact: 'Every color is made from the exact colors in the sections below.',
};

function sourceControl({ source }: Handlers): Control {
  const options = COLOR_SOURCES.map((value) => ({ value, label: SOURCE_LABELS[value] }));
  const element = make('cf-select', { label: 'Where the colors come from', options });
  element.addEventListener('change', () => {
    const chosen = COLOR_SOURCES.find((one) => one === heldBy(element).value);
    if (chosen !== undefined) {
      source(chosen);
    }
  });
  return {
    element,
    show: ({ brand }) => {
      const value = sourceOf(brand);
      setAll(element, { value, hint: SOURCE_HINTS[value] });
    },
  };
}

function logoControl({ logo }: Handlers): Control {
  const element = make('cf-file-upload', { label: 'Logo', hint: 'An SVG or a PNG. It stays in your browser.', accept: '.svg,.png' });
  element.addEventListener('change', () => {
    const [file] = heldBy(element).files;
    if (file !== undefined) {
      logo(file);
    }
  });
  return { element, show: () => undefined };
}

const itemsOf = (brand: Brand, path: string): readonly JsonValue[] => {
  const items = valueAt(brand, path);
  return Array.isArray(items) ? items : [];
};

/** The buttons of an item: the first item of the brand colors is the main one, so an item can move up. */
function itemButtons({ list, index, brand }: ItemPlace, change: Change): readonly HTMLElement[] {
  const items = itemsOf(brand, list.path);
  const name = `${list.item.toLowerCase()} ${index + 1}`;
  const button = (icon: string, label: string, next: readonly JsonValue[]): HTMLElement => {
    const element = make('cf-button', { iconStart: icon, label, show: 'icon', variant: 'tertiary', size: 'sm' });
    element.addEventListener('click', () => change(list.path, next));
    return element;
  };
  const [item, before] = [items[index] ?? {}, items[index - 1] ?? {}];
  const up = index === 0 ? [] : [button('arrow-up', `Move ${name} up`, items.with(index - 1, item).with(index, before))];
  return items.length < 2 ? [] : [...up, button('trash', `Remove ${name}`, items.toSpliced(index, 1))];
}

interface ItemPlace {
  readonly list: FieldList;
  readonly index: number;
  readonly brand: Brand;
}

interface Drawn {
  readonly elements: readonly HTMLElement[];
  readonly controls: readonly Control[];
}

function itemOf(place: ItemPlace, change: Change): Drawn {
  const { list, index } = place;
  const controls = list.fields.map((field) => controlOf(field, `${list.path}.${index}.${field.path}`, change));
  const title = `${list.item} ${index + 1}`;
  const head = make(
    'div',
    { className: 'builder__item-head' },
    make('strong', {}, title),
    make('span', {}, ...(list.fixed ? [] : itemButtons(place, change))),
  );
  const fields = make('div', { className: 'builder__fields' }, ...controls.map(({ element }) => element));
  return { elements: [make('div', { className: 'builder__item', role: 'group', ariaLabel: title }, head, fields)], controls };
}

function listOf(list: FieldList, brand: Brand, change: Change): Drawn {
  const count = countAt(brand, list.path);
  const items = Array.from({ length: count }, (_, index) => itemOf({ list, index, brand }, change));
  const add = make('cf-button', { variant: 'secondary', size: 'sm', iconStart: 'plus' }, `Add a ${list.item.toLowerCase()}`);
  add.addEventListener('click', () => change(list.path, [...itemsOf(brand, list.path), {}]));
  const full = list.fixed || count >= (list.max ?? Infinity);
  const hint = list.hint === undefined ? [] : [make('p', { className: 'builder__hint' }, list.hint)];
  return {
    elements: [...hint, ...items.flatMap(({ elements }) => elements), ...(full ? [] : [add])],
    controls: items.flatMap(({ controls }) => controls),
  };
}

function partOf(part: Field | FieldList, brand: Brand, change: Change): Drawn {
  if (isList(part)) {
    return listOf(part, brand, change);
  }
  const control = controlOf(part, part.path, change);
  return { elements: [control.element], controls: [control] };
}

function sectionOf({ id, intro, parts }: Section, brand: Brand, handlers: Handlers): Drawn {
  const source = sourceOf(brand);
  const first = id === 'colors' ? [sourceControl(handlers), ...(source === 'logo' ? [logoControl(handlers)] : [])] : [];
  const drawn = parts.filter((part) => worksWith(part, source)).map((part) => partOf(part, brand, handlers.change));
  const text = intro === undefined ? [] : [make('p', { className: 'builder__hint' }, intro)];
  return {
    elements: [...text, ...first.map(({ element }) => element), ...drawn.flatMap(({ elements }) => elements)],
    controls: [...first, ...drawn.flatMap(({ controls }) => controls)],
  };
}

/** What decides which controls there are: the way the colors are given, and the number of items of each list. */
const shapeOf = (brand: Brand): string =>
  [sourceOf(brand), ...SECTIONS.flatMap(({ parts }) => parts.filter(isList).map(({ path }) => countAt(brand, path)))].join(' ');

/** The form. `show` draws the controls anew only when there are others than before, so the field that a person is in stays. */
export function makeForm(handlers: Handlers): Control {
  const bodies = SECTIONS.map((section) => ({ section, body: make('div', { className: 'builder__fields' }) }));
  const items = bodies.map(({ section, body }) => make('cf-accordion-item', { heading: section.heading, open: section.open ?? false }, body));
  let shape = '';
  let controls: readonly Control[] = [];
  const draw = (brand: Brand): void => {
    controls = bodies.flatMap(({ section, body }) => {
      const drawn = sectionOf(section, brand, handlers);
      body.replaceChildren(...drawn.elements);
      return drawn.controls;
    });
  };
  return {
    element: make('cf-accordion', { headingLevel: 2 }, ...items),
    show: (view: View) => {
      if (shape !== shapeOf(view.brand)) {
        shape = shapeOf(view.brand);
        draw(view.brand);
      }
      for (const control of controls) {
        control.show(view);
      }
    },
  };
}
