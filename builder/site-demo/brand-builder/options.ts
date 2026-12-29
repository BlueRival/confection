// The options of the lists in the brand builder, for the settings whose values are named by the brand itself or by the stock: fonts, brand colors and
// color families.
import { z } from 'zod';
import { textAt } from './brand-file.ts';
import type { Brand } from './brand-file.ts';
import { familyNames, sourceOf } from './color-source.ts';
import type { Choice, Field } from './field-types.ts';
import type { NamedColor } from './preview-of.ts';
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
  /** The colors that each harmony leads to, one for each way around the color wheel, or a single one when both lead to the same. */
  readonly ways: Readonly<Record<string, readonly NamedColor[]>>;
}

// A role can point at any brand color but the first, which is the primary color.
const colorChoices = (colors: readonly string[]): readonly Choice[] =>
  colors.map((hex, index) => ({ value: `seed:${index + 1}`, label: `Brand color ${index + 1}, ${hex}` })).slice(1);

const nameChoices = (names: readonly string[]): readonly Choice[] => names.map((name) => ({ value: name, label: name }));

/** The choices of a setting, those with a heading in a group under it. */
function choiceGroups(choices: readonly Choice[]): readonly (Choice | ChoiceGroup)[] {
  return [...Map.groupBy(choices, ({ under }) => under)].flatMap<Choice | ChoiceGroup>(([group, options]) =>
    group === undefined ? options : [{ group, options }],
  );
}

/** Harmonies with the color each gives: "Opposite color: gold". */
function harmonyChoices(choices: readonly Choice[], ways: Named['ways']): readonly Choice[] {
  return choices.map(({ label, ...choice }) => {
    const names = [...new Set(ways[choice.value]?.map(({ name }) => name))].join(' or ');
    return { ...choice, label: names === '' ? label : `${label}: ${names}` };
  });
}

/** The two ways around the color wheel, by the color that each leads to. */
function sideChoices([clockwise, counterclockwise]: readonly NamedColor[] = []): readonly Choice[] {
  return Object.entries({ clockwise, counterclockwise }).flatMap(([value, color]) =>
    color === undefined ? [] : [{ value, label: `Toward ${color.name}, ${color.hex}` }],
  );
}

function namedBy(field: Field, { brand, colors, fonts, ways }: Named): readonly (Choice | ChoiceGroup)[] {
  switch (field.kind) {
    case 'font':
      return fontGroups(fonts);
    case 'plain-font':
      return fontGroups(fonts.filter(({ mono }) => mono));
    case 'family':
      return nameChoices(familyNames(brand));
    case 'role':
      return sourceOf(brand) === 'families' ? nameChoices(familyNames(brand)) : colorChoices(colors);
    case 'side':
      return sideChoices(ways[textAt(brand, 'color.harmony')]);
    case 'harmony':
      return choiceGroups(harmonyChoices(field.choices ?? [], ways));
    default:
      return choiceGroups(field.choices ?? []);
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
