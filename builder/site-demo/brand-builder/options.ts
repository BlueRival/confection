// The options of the lists in the brand builder, for the settings whose values are named by the brand itself or by the stock: fonts, brand colors and
// color families.
import { z } from 'zod';
import { textAt } from './brand-file.ts';
import type { Brand } from './brand-file.ts';
import { familyNames, sourceOf } from './color-source.ts';
import type { Choice, Field } from './fields.ts';
import { cssStack } from '../../lib/engines/fonts.ts';

/** Options under a heading. */
export interface ChoiceGroup {
  readonly group: string;
  readonly options: readonly Choice[];
}

export interface FontChoice {
  readonly family: string;
  /** The kind of the font in one or two words, such as "Slab serif". */
  readonly kind: string;
  readonly mono: boolean;
  /** The font as CSS names it, which draws its name in the list. */
  readonly css: string;
}

const fontsSchema = z.object({
  families: z.record(z.string(), z.object({ category: z.string(), system: z.boolean().default(false), fallback: z.array(z.string()) })),
  categoryWords: z.record(z.string(), z.string()),
});

/** The fonts of the stock, by the text of its file fonts.json. */
export function fontsOf(text: string): readonly FontChoice[] {
  const { families, categoryWords } = fontsSchema.parse(JSON.parse(text));
  return Object.entries(families)
    .map(([family, { category, system, fallback }]) => ({
      family,
      kind: categoryWords[category] ?? category,
      mono: category === 'mono',
      css: cssStack(system ? fallback : [family, ...fallback]),
    }))
    .toSorted((a, b) => a.family.localeCompare(b.family, 'en'));
}

function fontGroups(fonts: readonly FontChoice[]): readonly ChoiceGroup[] {
  return [...Map.groupBy(fonts, ({ kind }) => kind)]
    .toSorted(([a], [b]) => a.localeCompare(b, 'en'))
    .map(([group, members]) => ({ group, options: members.map(({ family, css }) => ({ value: family, label: family, font: css })) }));
}

/** What an option list is made from: the brand file, its colors in their order, the families on show, and the fonts. */
export interface Named {
  readonly brand: Brand;
  readonly colors: readonly string[];
  readonly fonts: readonly FontChoice[];
}

// A role can point at any brand color but the first, which is the primary color.
const colorChoices = (colors: readonly string[]): readonly Choice[] =>
  colors.map((hex, index) => ({ value: `seed:${index + 1}`, label: `Brand color ${index + 1}, ${hex}` })).slice(1);

const nameChoices = (names: readonly string[]): readonly Choice[] => names.map((name) => ({ value: name, label: name }));

function namedBy(field: Field, { brand, colors, fonts }: Named): readonly (Choice | ChoiceGroup)[] {
  switch (field.kind) {
    case 'font':
      return fontGroups(fonts);
    case 'plain-font':
      return fontGroups(fonts.filter(({ mono }) => mono));
    case 'family':
      return nameChoices(familyNames(brand));
    case 'role':
      return sourceOf(brand) === 'families' ? nameChoices(familyNames(brand)) : colorChoices(colors);
    default:
      return field.choices ?? [];
  }
}

/** The value of the option for a setting that is left out. */
export const UNSET = 'unset';

/** The options of a list: first what holds without the setting, then its values. A value of the brand file that is none of them is an option too. */
export function optionsOf(field: Field, path: string, named: Named): readonly (Choice | ChoiceGroup)[] {
  const options = namedBy(field, named);
  const value = textAt(named.brand, path);
  const known = options.flatMap((option) => ('group' in option ? option.options : [option])).some((option) => option.value === value);
  return [{ value: UNSET, label: field.unset ?? 'Not set' }, ...options, ...(value === '' || known ? [] : [{ value, label: value }])];
}
