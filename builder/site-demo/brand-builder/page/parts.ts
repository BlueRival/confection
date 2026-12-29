// The parts of the form: a control for a setting, and a group of controls for each item of a list.
import type { JsonValue } from '../../../pipeline/schemas.ts';
import { countAt, valueAt } from '../brand-file.ts';
import type { Brand } from '../brand-file.ts';
import { isList } from '../field-types.ts';
import type { Field, FieldList } from '../field-types.ts';
import { controlOf } from './control.ts';
import type { Change, Control } from './control.ts';
import { make } from './dom.ts';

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

/** Elements with the controls that keep them up to date. */
export interface Drawn {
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

/** The controls of a setting or of a list of settings. */
export function partOf(part: Field | FieldList, brand: Brand, change: Change): Drawn {
  if (isList(part)) {
    return listOf(part, brand, change);
  }
  const control = controlOf(part, part.path, change);
  return { elements: [control.element], controls: [control] };
}
