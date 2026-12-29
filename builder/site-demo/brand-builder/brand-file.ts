// The brand file that the brand builder edits: a JSON map, read and changed by the path of a setting. Nothing here changes what it is given.
import { z } from 'zod';
import type { JsonValue } from '../../pipeline/schemas.ts';

export type Brand = { readonly [key: string]: JsonValue };

const brandSchema = z.record(z.string(), z.json());

const isMap = (value: JsonValue | undefined): value is Brand => typeof value === 'object' && value !== null && !Array.isArray(value);
const isList = (value: JsonValue | undefined): value is readonly JsonValue[] => Array.isArray(value);

const inside = (value: JsonValue | undefined, key: string): JsonValue | undefined => {
  if (isList(value)) {
    return value[Number(key)];
  }
  return isMap(value) && Object.hasOwn(value, key) ? value[key] : undefined;
};

/** The value of a setting, or undefined when the brand file does not have it. The number of an item stands in the path of a list: `color.seeds.keys.0.hex`. */
export const valueAt = (brand: Brand, path: string): JsonValue | undefined =>
  path.split('.').reduce<JsonValue | undefined>((value, key) => inside(value, key), brand);

/** The value of a setting as the text of a field. */
export function textAt(brand: Brand, path: string): string {
  const value = valueAt(brand, path);
  return typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean' ? String(value) : '';
}

/** The number of items of a list. */
export const countAt = (brand: Brand, path: string): number => {
  const value = valueAt(brand, path);
  return isList(value) ? value.length : 0;
};

// The settings that the builder writes, in the order of the documentation, which is the order that a new key takes in its map.
const ORDER = [
  'schema',
  'name',
  'prefix',
  'color.seeds.from',
  'color.seeds.keys',
  'color.roles',
  'color.palette.light',
  'color.palette.dark',
  'type.headings.category',
  'type.headings.family',
  'type.body.category',
  'type.body.family',
  'type.plain.category',
  'type.plain.family',
  'shape.corners',
  'shape.lines',
  'shape.elevation',
];

const placeOf = (parent: string, key: string): number => {
  const path = parent === '' ? key : `${parent}.${key}`;
  const place = ORDER.findIndex((one) => one === path || one.startsWith(`${path}.`) || one.startsWith(`${path}[]`));
  return place === -1 ? ORDER.length : place;
};

function withKey(map: Brand, parent: string, [key, value]: readonly [string, JsonValue]): Brand {
  if (Object.hasOwn(map, key)) {
    return { ...map, [key]: value };
  }
  const entries = Object.entries(map);
  const after = entries.findIndex(([other]) => placeOf(parent, other) > placeOf(parent, key));
  return Object.fromEntries(entries.toSpliced(after === -1 ? entries.length : after, 0, [key, value]));
}

const withoutKey = (map: Brand, key: string): Brand => Object.fromEntries(Object.entries(map).filter(([other]) => other !== key));

const isEmpty = (value: JsonValue): boolean => (isMap(value) ? Object.keys(value).length === 0 : isList(value) && value.length === 0);

/** One map or list with one of its values set, or removed. */
function changed(holder: JsonValue | undefined, [parent, key]: readonly [string, string], value: JsonValue | undefined): JsonValue {
  if (isList(holder)) {
    // An item stays in its list when its last value is removed.
    return holder.with(Number(key), value ?? {});
  }
  const map = isMap(holder) ? holder : {};
  return value === undefined ? withoutKey(map, key) : withKey(map, parent, [key, value]);
}

/** The brand file with a setting changed. With undefined the setting is removed, and so is a map or a list that has nothing left in it. */
export function withValue(brand: Brand, path: string, value: JsonValue | undefined): Brand {
  const keys = path.split('.');
  let next = value;
  for (let depth = keys.length - 1; depth >= 0; depth -= 1) {
    const parents = keys.slice(0, depth);
    const holder = depth === 0 ? brand : valueAt(brand, parents.join('.'));
    // The place of the map in the documented settings, where the items of a list have no numbers.
    const documented = parents.join('.').replaceAll(/\.\d+(?=\.|$)/gu, '[]');
    const result = changed(holder, [documented, keys[depth] ?? ''], next);
    next = depth > 0 && isEmpty(result) && !/^\d+$/u.test(keys[depth - 1] ?? '') ? undefined : result;
  }
  return brandSchema.parse(next ?? {});
}

/** The brand file without a setting. An item of a list leaves its list, and the items after it move up. */
export function without(brand: Brand, path: string): Brand {
  const keys = path.split('.');
  const parent = keys.slice(0, -1).join('.');
  const holder = valueAt(brand, parent);
  return isList(holder) ? withValue(brand, parent, holder.toSpliced(Number(keys.at(-1)), 1)) : withValue(brand, path, undefined);
}

/** The brand file with several settings changed, one after the other. */
export const withValues = (brand: Brand, values: Readonly<Record<string, JsonValue | undefined>>): Brand =>
  Object.entries(values).reduce((result, [path, value]) => withValue(result, path, value), brand);

/** The text of the file, as a person would write it. */
export const textOf = (brand: Brand): string => `${JSON.stringify(brand, null, 2)}\n`;

/** The brand that a file holds, or why the builder cannot read it. The settings themselves are checked with the preview. */
export function readBrand(text: string): { readonly brand: Brand } | { readonly problem: string } {
  try {
    const read = brandSchema.safeParse(JSON.parse(text));
    if (!read.success) {
      return { problem: 'The file is not a brand file. A brand file starts with { and holds settings such as "color".' };
    }
    return { brand: read.data };
  } catch {
    return { problem: 'The file is not JSON. Choose a brand file that ends in .json.' };
  }
}

/** The name of the exported file: the name of the brand in lower case letters, digits and hyphens. */
export const fileNameOf = (brand: Brand): string => {
  const words = textAt(brand, 'name')
    .toLowerCase()
    .match(/[a-z0-9]+/gu);
  return `${words?.join('-') ?? 'brand'}.json`;
};
