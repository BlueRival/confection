// The colors of a brand as a visitor gives them: a few colors, each with what it is for. The brand file holds them at three places: the list of brand
// colors, the roles that point at them, and the exact colors of the light mode.
import type { JsonValue } from '../../pipeline/schemas.ts';
import { SEED_ROLES } from '../../config/color.ts';
import { describeColor, harmonyColor, MIN_ACHROMATIC } from '../../lib/engines/harmony.ts';
import type { Brand } from './brand-file.ts';
import { countAt, textAt, withValues } from './brand-file.ts';
import { FIRST_COLOR, settled, sourceOf, withoutSource } from './color-source.ts';

/** What a color can be for, in the order in which a visitor most often has them. `setting` is the exact color of the light mode that it sets. */
export const PURPOSES = [
  { value: 'main', label: 'Main brand color', about: 'The color people know you by. Main buttons and links use it, or a shade of it.' },
  { value: 'second', label: 'Second brand color', about: 'For accent buttons, color fades and stripes.' },
  { value: 'page', label: 'Page background', about: 'Behind everything else. Usually white or very light.', setting: 'page' },
  { value: 'text', label: 'Text', about: 'For headings and paragraphs. Usually black or very dark.', setting: 'text' },
  { value: 'header', label: 'Page header and footer', about: 'Fills the bars at the top and bottom of an application.', setting: 'brand' },
  { value: 'button', label: 'Main buttons', about: 'Only if your main buttons are not in your main brand color.', setting: 'primary' },
  {
    value: 'button-2',
    label: 'Accent buttons',
    about: 'A second kind of button. Only if it is not in your second brand color.',
    setting: 'accent',
  },
  {
    value: 'other',
    label: 'Another brand color',
    about: 'confection uses it where it fits, such as gold for warnings. If nothing fits, the color stays unused.',
  },
] as const satisfies readonly { readonly value: string; readonly label: string; readonly about: string; readonly setting?: string }[];
export type Purpose = (typeof PURPOSES)[number]['value'];

/** The most colors that a visitor can give here. */
export const MOST_COLORS = PURPOSES.length;

export interface ColorChoice {
  readonly purpose: Purpose;
  readonly hex: string;
  /** The name of a brand color in code, when the brand file gives one. */
  readonly name?: string;
  /** The jobs that the brand file gives a brand color beside its purpose, such as `error`. */
  readonly roles?: readonly string[];
}

const BRAND_COLORS: ReadonlySet<Purpose> = new Set(['main', 'second', 'other']);
const isBrandColor = ({ purpose }: ColorChoice): boolean => BRAND_COLORS.has(purpose);
const settingOf = (purpose: Purpose): string | undefined => {
  const found = PURPOSES.find(({ value }) => value === purpose);
  return found !== undefined && 'setting' in found ? found.setting : undefined;
};
const EXACT = PURPOSES.flatMap(({ value }) => {
  const setting = settingOf(value);
  return setting === undefined ? [] : [{ purpose: value, path: `color.palette.light.${setting}` }];
});

function brandColorAt(brand: Brand, index: number): ColorChoice {
  const roles = SEED_ROLES.filter((role) => textAt(brand, `color.roles.${role}`) === `seed:${index + 1}`);
  const name = textAt(brand, `color.seeds.keys.${index}.name`);
  const others = roles.filter((role) => role !== 'accent');
  return {
    purpose: index === 0 ? 'main' : roles.includes('accent') ? 'second' : 'other',
    hex: textAt(brand, `color.seeds.keys.${index}.hex`),
    ...(name === '' ? {} : { name }),
    ...(others.length === 0 ? {} : { roles: others }),
  };
}

/** The colors that a brand file gives, with what each is for. */
export function choicesOf(brand: Brand): readonly ColorChoice[] {
  const keys = Array.from({ length: countAt(brand, 'color.seeds.keys') }, (_, index) => brandColorAt(brand, index));
  return [...keys, ...EXACT.map(({ purpose, path }) => ({ purpose, hex: textAt(brand, path) })).filter(({ hex }) => hex !== '')];
}

/** Whether a color is seen as a gray. A button in the second color needs a real one. */
export const isGray = (hex: string): boolean => /^#[0-9a-f]{6}$/iu.test(hex) && describeColor(hex).c < MIN_ACHROMATIC;

const seedOf = (index: number): string | undefined => (index === -1 ? undefined : `seed:${index + 1}`);

function rolesOf(brand: Brand, keys: readonly ColorChoice[]): Readonly<Record<string, JsonValue | undefined>> {
  return Object.fromEntries(
    SEED_ROLES.map((role) => {
      const index = keys.findIndex((one) => (role === 'accent' ? one.purpose === 'second' && !isGray(one.hex) : one.roles?.includes(role)));
      const held = textAt(brand, `color.roles.${role}`);
      return [`color.roles.${role}`, seedOf(index) ?? (held === '' || held.startsWith('seed:') ? undefined : held)];
    }),
  );
}

/** The brand file with these colors in place of those it gives. */
export function withChoices(brand: Brand, choices: readonly ColorChoice[]): Brand {
  const colors = choices.filter(isBrandColor);
  const keys = [...colors.filter(({ purpose }) => purpose === 'main'), ...colors.filter(({ purpose }) => purpose !== 'main')];
  const exact = Object.fromEntries(EXACT.map(({ purpose, path }) => [path, choices.find((one) => one.purpose === purpose)?.hex]));
  if (keys.length === 0) {
    return settled(withValues(withoutSource(brand), exact));
  }
  const list = keys.map(({ hex, name }) => (name === undefined ? { hex } : { hex, name }));
  // A brand with a second color of its own needs none that is made up.
  const made = keys.length > 1 ? { 'color.harmony': undefined, 'color.harmonySide': undefined } : {};
  return settled(withValues(brand, { ...exact, 'color.seeds': { from: 'keys', keys: list }, ...rolesOf(brand, keys), ...made }));
}

/** Whether two lists hold the same colors for the same purposes, in whatever order. */
export function sameChoices(one: readonly ColorChoice[], other: readonly ColorChoice[]): boolean {
  const textOf = (choices: readonly ColorChoice[]): string =>
    choices
      .map(({ purpose, hex, name = '', roles = [] }) => [purpose, hex, name, ...roles].join(' '))
      .toSorted((a, b) => a.localeCompare(b, 'en'))
      .join('\n');
  return textOf(one) === textOf(other);
}

/** The colors with a main one among them, when any of them is a brand color. */
function withMain(choices: readonly ColorChoice[]): readonly ColorChoice[] {
  const first = choices.findIndex(isBrandColor);
  const color = choices[first];
  return color === undefined || choices.some(({ purpose }) => purpose === 'main') ? choices : choices.with(first, { ...color, purpose: 'main' });
}

/** The colors with another purpose for one of them. A color that has the purpose already takes the one that comes free. */
export function withPurpose(choices: readonly ColorChoice[], index: number, purpose: Purpose): readonly ColorChoice[] {
  const before = choices[index]?.purpose ?? 'other';
  const swapped = choices.map((one, place) => {
    if (place === index) {
      return { ...one, purpose };
    }
    return purpose !== 'other' && one.purpose === purpose ? { ...one, purpose: before } : one;
  });
  return withMain(swapped);
}

/** The purposes that a color can take. The colors must keep one that buttons can use. */
export const purposesFor = (choices: readonly ColorChoice[], index: number): readonly Purpose[] =>
  PURPOSES.map(({ value }) => value).filter((purpose) => {
    const next = withPurpose(choices, index, purpose);
    return next[index]?.purpose === purpose && next.some((one) => one.purpose === 'main' || one.purpose === 'button');
  });

const without = (choices: readonly ColorChoice[], index: number): readonly ColorChoice[] => withMain(choices.toSpliced(index, 1));

/** The colors without one of them. The last color that buttons can use stays. */
export function removed(choices: readonly ColorChoice[], index: number): readonly ColorChoice[] {
  const next = without(choices, index);
  return next.some(({ purpose }) => purpose === 'main' || purpose === 'button') ? next : choices;
}

/** A color for the next purpose that no color has yet: the one on show now, so that a new row changes little until its color is changed. */
function nextChoice(choices: readonly ColorChoice[], shown: Readonly<Record<string, string>>): ColorChoice {
  const purpose = PURPOSES.map(({ value }) => value).find((value) => !choices.some((one) => one.purpose === value)) ?? 'other';
  const main = choices.find((one) => one.purpose === 'main')?.hex || shown['primary'] || FIRST_COLOR;
  if (purpose === 'main') {
    return { purpose, hex: main };
  }
  const made = harmonyColor(main, purpose === 'other' ? 'triadic' : 'complementary');
  return { purpose, hex: shown[settingOf(purpose) ?? ''] || made };
}

/** As many colors as asked for: the first ones, and suggestions for the rest. */
export function resized(choices: readonly ColorChoice[], count: number, shown: Readonly<Record<string, string>>): readonly ColorChoice[] {
  let next = choices;
  while (next.length < count) {
    next = [...next, nextChoice(next, shown)];
  }
  while (next.length > count) {
    const shorter = removed(next, next.length - 1);
    next = shorter === next ? removed(next, 0) : shorter;
  }
  return next;
}

/** Whether the colors of a brand file can be given this way. */
export const hasChoices = (brand: Brand): boolean => sourceOf(brand) === 'keys' || sourceOf(brand) === 'exact';
