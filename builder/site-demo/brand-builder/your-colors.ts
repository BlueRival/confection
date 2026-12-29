// The colors that a visitor gives as their own: the key colors of a brand file. The builder adds one, changes one, removes one and moves one in the order.
// A brand file that lists its color families itself keeps its list: its colors can be changed here, and the list is edited in the file.
import type { JsonValue } from '../../pipeline/schemas.ts';
import { countAt, textAt, valueAt, withValue, withValues } from './brand-file.ts';
import type { Brand } from './brand-file.ts';

/** A brand file holds no more key colors than this. */
export const MOST_COLORS = 8;

const KEYS = 'color.seeds.keys';
const LISTED = 'color.brand';
/** A role of the brand file that points at a key color by its number: "seed:2". */
const POINTER = /^seed:(\d+)$/u;

/** How a brand file gives its colors: as key colors, as its own list of families, from a logo file, or not at all. */
export type Way = 'keys' | 'listed' | 'logo' | 'none';

export interface YourColors {
  readonly way: Way;
  /** The colors in their order, the main one first. */
  readonly colors: readonly string[];
}

function wayOf(brand: Brand): Way {
  if (valueAt(brand, LISTED) !== undefined || valueAt(brand, 'color.families') !== undefined) {
    return 'listed';
  }
  if (valueAt(brand, 'color.seeds') === undefined) {
    return 'none';
  }
  return textAt(brand, 'color.seeds.from') === 'logo' ? 'logo' : 'keys';
}

const hexesAt = (brand: Brand, path: string): readonly string[] =>
  Array.from({ length: countAt(brand, path) }, (_, index) => textAt(brand, `${path}.${index}.hex`));

/** The colors of the visitor in a brand file. */
export function yourColors(brand: Brand): YourColors {
  const way = wayOf(brand);
  const paths: Readonly<Record<Way, string | undefined>> = { keys: KEYS, listed: LISTED, logo: undefined, none: undefined };
  const path = paths[way];
  return { way, colors: path === undefined ? [] : hexesAt(brand, path) };
}

/** Whether the builder can add and remove colors: not in a brand file that lists its color families itself. */
export const canList = (brand: Brand): boolean => wayOf(brand) !== 'listed';

const itemsAt = (brand: Brand, path: string): readonly JsonValue[] => {
  const items = valueAt(brand, path);
  return Array.isArray(items) ? items : [];
};

const withKeys = (brand: Brand, keys: readonly JsonValue[]): Brand => withValue(brand, 'color.seeds', { from: 'keys', keys: [...keys] });

const nameOf = (key: JsonValue | undefined): string => textAt({ key: key ?? {} }, 'key.name');

/** The brand file with its key colors in a new order or without one of them. The roles that point at a key color follow it. */
function rearranged(brand: Brand, order: readonly number[]): Brand {
  const keys = itemsAt(brand, KEYS);
  const moved = withKeys(
    brand,
    order.map((from) => keys[from] ?? {}),
  );
  const roles = valueAt(brand, 'color.roles');
  if (typeof roles !== 'object' || roles === null || Array.isArray(roles)) {
    return moved;
  }
  // The build takes no role for the main color, so a role goes when its color is gone or becomes the main one.
  const kept = new Set(order.slice(1).map((from) => nameOf(keys[from])));
  const named = new Set(keys.map(nameOf));
  const moves = Object.entries(roles).map(([role, value]) => {
    const [, number] = POINTER.exec(typeof value === 'string' ? value : '') ?? [];
    const place = order.indexOf(Number(number) - 1);
    const name = typeof value === 'string' ? value : '';
    const lost = number === undefined ? named.has(name) && !kept.has(name) : place < 1;
    return [`color.roles.${role}`, lost ? undefined : number === undefined ? value : `seed:${place + 1}`] as const;
  });
  return withValues(moved, Object.fromEntries(moves));
}

/** The brand file with one more color of the visitor. */
export function withColor(brand: Brand, hex: string): Brand {
  const keys = wayOf(brand) === 'keys' ? itemsAt(brand, KEYS) : [];
  return keys.length >= MOST_COLORS ? brand : withKeys(brand, [...keys, { hex }]);
}

/** The brand file with one of the colors changed. */
export function withColorAt(brand: Brand, index: number, hex: string): Brand {
  const path = wayOf(brand) === 'listed' ? LISTED : KEYS;
  return index < countAt(brand, path) ? withValue(brand, `${path}.${index}.hex`, hex) : brand;
}

const numbers = (count: number): readonly number[] => Array.from({ length: count }, (_, index) => index);

/** The brand file without one of its key colors. The last one stays. */
export function withoutColor(brand: Brand, index: number): Brand {
  const count = countAt(brand, KEYS);
  return count < 2 || index >= count ? brand : rearranged(brand, numbers(count).toSpliced(index, 1));
}

/**
 * The brand file with one of its key colors at another place of the order. The order is the priority of the colors: the first is the main color
 * and the second the accent.
 */
export function withColorMoved(brand: Brand, from: number, to: number): Brand {
  const count = countAt(brand, KEYS);
  const isPlace = (index: number): boolean => Number.isInteger(index) && index >= 0 && index < count;
  if (from === to || !isPlace(from) || !isPlace(to)) {
    return brand;
  }
  return rearranged(brand, numbers(count).toSpliced(from, 1).toSpliced(to, 0, from));
}

/** The brand file with the colors of a logo as its key colors. Without a color, it keeps what it has. */
export function withColors(brand: Brand, hexes: readonly string[]): Brand {
  if (hexes.length === 0) {
    return brand;
  }
  const cleared = withValues(brand, { 'color.brand': undefined, 'color.families': undefined, 'color.roles': undefined });
  return withKeys(
    cleared,
    hexes.slice(0, MOST_COLORS).map((hex) => ({ hex: hex.toUpperCase() })),
  );
}

/** The colors that a new one starts with. They differ from each other, so the visitor sees that there is one more. */
const NEXT_COLORS = ['#F2A33A', '#1F9D8B', '#C2410C', '#7C3AED', '#0E7490', '#BE185D', '#4D7C0F', '#2557D6'];

/** The brand file with one more color of the visitor, which they then change to their own. */
export function withNextColor(brand: Brand): Brand {
  const held = new Set(yourColors(brand).colors.map((hex) => hex.toUpperCase()));
  return withColor(brand, NEXT_COLORS.find((hex) => !held.has(hex)) ?? '#F2A33A');
}
