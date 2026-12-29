// Where the colors of a brand file come from, and how the brand builder goes from one way to another: the new way starts with the colors that the preview
// shows, so a change of the way changes the look as little as it can.
import type { Brand } from './brand-file.ts';
import { countAt, textAt, valueAt, withValue, withValues } from './brand-file.ts';
import type { JsonValue } from '../../pipeline/schemas.ts';
import { isList } from './field-types.ts';
import type { ColorSource } from './field-types.ts';
import { SECTIONS } from './fields.ts';
import type { NamedColor } from './preview-of.ts';

/** The colors on show: that of the main button, and the color families. */
export interface ShownColors {
  readonly primary: string;
  readonly families: readonly NamedColor[];
}

/** The color that a new brand file starts with, and that the builder uses for a brand that states none. */
export const FIRST_COLOR = '#2557D6';
const FONT_ROLES = { headings: 'sans-humanist', body: 'sans-humanist', plain: 'mono' };

/** The brand file of someone who starts with nothing. */
export const NEW_BRAND: Brand = {
  schema: 1,
  name: 'My brand',
  color: { seeds: { from: 'keys', keys: [{ hex: FIRST_COLOR }] } },
  type: {
    headings: { family: 'Atkinson Hyperlegible Next' },
    body: { family: 'Atkinson Hyperlegible Next' },
    plain: { family: 'Atkinson Hyperlegible Mono' },
  },
  shape: { corners: 4, lines: 'regular', elevation: 'soft' },
};

/** The way that a brand file gives its colors. */
export function sourceOf(brand: Brand): ColorSource {
  if (valueAt(brand, 'color.families') !== undefined || valueAt(brand, 'color.brand') !== undefined) {
    return 'families';
  }
  if (valueAt(brand, 'color.seeds') === undefined) {
    return 'exact';
  }
  return textAt(brand, 'color.seeds.from') === 'logo' ? 'logo' : 'keys';
}

/** The settings that belong to one way, or that name a color of it. */
const OWN = [
  'color.seeds',
  'color.brand',
  'color.families',
  'color.fit',
  'color.harmony',
  'color.harmonySide',
  'color.roles',
  'color.neutral.hue',
  'color.neutral.hueFrom',
  'color.neutral.name',
];

function settingsOf(source: ColorSource, { primary, families }: ShownColors): Parameters<typeof withValues>[1] {
  switch (source) {
    case 'keys':
      return { 'color.seeds': { from: 'keys', keys: [{ hex: primary }] } };
    case 'logo':
      return { 'color.seeds': { from: 'logo', logo: './logo.svg' } };
    case 'families':
      return {
        'color.brand': families.slice(0, 1).map(({ name, hex }) => ({ name, hex })),
        'color.families': families.map(({ name, hex }, index) => (index === 0 ? { name } : { name, anchor: hex })),
      };
    case 'exact':
      return { 'color.palette.light.primary': primary };
  }
}

/** The brand file without the settings that say where its colors come from. */
export const withoutSource = (brand: Brand): Brand => OWN.reduce((result, path) => withValue(result, path, undefined), brand);

/** The brand file with its colors given another way. */
export function withSource(brand: Brand, source: ColorSource, shown: ShownColors): Brand {
  const cleared = withoutSource(brand);
  // A brand file that states exact colors keeps them.
  const keeps = source === 'exact' && valueAt(cleared, 'color.palette.light') !== undefined;
  return keeps ? cleared : settled(withValues(cleared, settingsOf(source, shown)));
}

/** The names of the color families that a brand file lists. */
export const familyNames = (brand: Brand): readonly string[] =>
  Array.from({ length: countAt(brand, 'color.families') }, (_, index) => textAt(brand, `color.families.${index}.name`));

// With a list of families, the grays are its last family, and they take their hue from a color or from one of the families.
function withGrays(brand: Brand): Brand {
  const names = familyNames(brand);
  const hueFrom = textAt(brand, 'color.neutral.hueFrom');
  const hasHue = names.includes(hueFrom) || valueAt(brand, 'color.neutral.hueHex') !== undefined;
  return withValues(brand, {
    'color.neutral.name': names.at(-1),
    'color.neutral.hueFrom': hasHue ? valueAt(brand, 'color.neutral.hueFrom') : names[0],
    'color.neutral.tint': valueAt(brand, 'color.neutral.tint') ?? 'low',
  });
}

/** The brand file with what a setting needs beside it, and without what another one no longer uses: the colors come from somewhere, the grays of a list of families are its last one, and each of the
 * three fonts is named once one of them is. */
export function settled(brand: Brand): Brand {
  const colored = valueAt(brand, 'color') === undefined ? withValue(brand, 'color.seeds', { from: 'keys', keys: [{ hex: FIRST_COLOR }] }) : brand;
  // A side of the color wheel says which way a harmony turns, and says nothing without one.
  const turned = valueAt(colored, 'color.harmony') === undefined ? withValue(colored, 'color.harmonySide', undefined) : colored;
  const grayed = countAt(turned, 'color.families') > 0 ? withGrays(turned) : turned;
  if (valueAt(grayed, 'type') === undefined) {
    return grayed;
  }
  const missing = Object.entries(FONT_ROLES).filter(([role]) => valueAt(grayed, `type.${role}`) === undefined);
  return withValues(grayed, Object.fromEntries(missing.map(([role, category]) => [`type.${role}.category`, category])));
}

const FAMILY_NAME = /^color\.families\.\d+\.name$/u;
/** The settings that name a color family. */
const NAMING = /^color\.(?:roles|neutral|brand)(?:\.|$)/u;

/** The brand file with one setting changed. A new name of a color family goes to every setting that names the family. */
export function changed(brand: Brand, path: string, value: JsonValue | undefined): Brand {
  const before = textAt(brand, path);
  const next = withValue(brand, path, value);
  if (!FAMILY_NAME.test(path) || before === '' || value === undefined) {
    return settled(next);
  }
  const named = SECTIONS.flatMap(({ parts }) => parts).flatMap((part) =>
    isList(part)
      ? Array.from({ length: countAt(next, part.path) }, (_, index) => part.fields.map((field) => `${part.path}.${index}.${field.path}`)).flat()
      : [part.path],
  );
  const naming = [...named, 'color.brand.0.name', 'color.neutral.name'].filter((setting) => NAMING.test(setting) && textAt(next, setting) === before);
  return settled(withValues(next, Object.fromEntries(naming.map((setting) => [setting, value]))));
}
