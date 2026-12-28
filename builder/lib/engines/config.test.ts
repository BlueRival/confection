import { describe, expect, it } from 'vitest';
import { CATEGORIES } from '../../config/categories.ts';
import { parseConfig } from '../../config/parse-config.ts';
import type { Config } from '../../config/schema.ts';
import { RESERVED_TOKEN_NAMES } from '../../config/names.ts';
import { STOCK_FOLDER } from '../../pipeline/stock-folder.ts';
import { iconSetOf } from '../../config/icon-styles.ts';
import { normalizeConfig } from './config.ts';
import { iconSetsOf } from './icon-sets.ts';
import { registryOf } from './stock-registry.ts';

const registry = registryOf(STOCK_FOLDER);
const sets = iconSetsOf(registry);
const context = { templatePrefix: 'tp' };
type Color = Config['color'];
type Family = NonNullable<Color['families']>[number];
type Role = Config['type']['body'];

const FAMILIES: readonly Family[] = [
  { name: 'blue' },
  { name: 'red', anchor: '#B9473E' },
  { name: 'purple', anchor: '#984FA6' },
  { name: 'green', anchor: '#05893E' },
  { name: 'yellow', anchor: '#E6C13B' },
  { name: 'pink', anchor: '#D2557F' },
  { name: 'cyan', anchor: '#007E9A' },
  { name: 'slate' },
];
const BRAND = [{ name: 'blue', hex: '#2557d6' }];
const NEUTRAL = { name: 'slate', hueFrom: 'blue', tint: 'low' } as const;

const base: Config = parseConfig({ color: { brand: BRAND, families: FAMILIES, neutral: NEUTRAL } });

const withColor = (patch: Partial<Color>): Config => ({ ...base, color: { ...base.color, ...patch } });
const withType = (patch: Partial<Config['type']>): Config => ({ ...base, type: { ...base.type, ...patch } });
const withRoles = (roles: NonNullable<Color['roles']>): Config => withColor({ roles });
const run = (config: Config) => normalizeConfig(config, context, registry);
const failure = (config: Config): string => {
  try {
    run(config);
  } catch (error) {
    return error instanceof Error ? error.message : 'not an error';
  }
  return 'no error';
};
const roleOf = (category: Role['category']): Role => ({ category });

describe('normalizeConfig of a full explicit config', () => {
  it('normalizes every section, upper cases hex colors, and keeps the words the config gives', () => {
    const result = run({
      ...withColor({
        brand: [
          { name: 'blue', hex: '#2557d6', label: 'Blue' },
          { name: 'ink', hex: '#101820' },
        ],
        official: [{ name: 'gold', hex: '#aa8800', description: 'A record.' }],
      }),
      name: 'Acme',
      theme: { default: 'dark' },
    });
    expect(result.brand).toEqual([
      { name: 'blue', hex: '#2557D6', label: 'Blue' },
      { name: 'ink', hex: '#101820' },
    ]);
    expect(result.official).toEqual([{ name: 'gold', hex: '#AA8800', description: 'A record.' }]);
    expect(result.families.map((family) => [family.tpl, family.name, family.anchor, family.brandHex])).toEqual([
      ['blue', 'blue', undefined, '#2557D6'],
      ['red', 'red', '#B9473E', undefined],
      ['purple', 'purple', '#984FA6', undefined],
      ['green', 'green', '#05893E', undefined],
      ['yellow', 'yellow', '#E6C13B', undefined],
      ['pink', 'pink', '#D2557F', undefined],
      ['cyan', 'cyan', '#007E9A', undefined],
      ['slate', 'slate', undefined, undefined],
    ]);
    expect([result.brandName, result.theme, result.templatePrefix, result.prefix]).toEqual(['Acme', { default: 'dark' }, 'tp', 'cf']);
  });

  it('keeps every default and says each one in a note, in the order the sections are read', () => {
    const result = run(base);
    expect(result.notes).toEqual([
      'type.body.family is not set. The builder took Atkinson Hyperlegible Next, the first tested family in sans-humanist.',
      'type.headings.family is not set. The builder took Atkinson Hyperlegible Next, the first tested family in sans-humanist.',
      'type.plain.family is not set. The builder took Fira Code, the first tested family in mono.',
      'shape.corners is not set. The builder used 4.',
      'shape.lines is not set. The builder used "regular".',
      'shape.elevation is not set. The builder used "soft".',
    ]);
    expect(result.shape).toEqual({ corners: 4, lines: 'regular', elevation: 'soft' });
  });
});

describe('normalizeConfig prefix', () => {
  it('takes the prefix of the context first, then the one of the config, and checks it', () => {
    expect(normalizeConfig(base, { prefix: 'ctx', templatePrefix: 'tp' }, registry).prefix).toBe('ctx');
    expect(run({ ...base, prefix: 'cfg' }).prefix).toBe('cfg');
    expect(failure({ ...base, prefix: 'abcde' })).toBe('prefix: expected 2 to 4 lower case letters, got "abcde"');
  });
});

describe('normalizeConfig color lists', () => {
  it.each([
    ['a missing brand list', withColor({ brand: undefined }), 'config.color.brand: expected at least one brand color'],
    ['an empty brand list', withColor({ brand: [] }), 'config.color.brand: expected at least one brand color'],
    ['an upper case brand name', withColor({ brand: [{ name: 'Blue', hex: '#2557D6' }] }), 'config.color.brand[0].name: expected a lower case name'],
    [
      'a brand name that starts with a digit',
      withColor({ brand: [{ name: '1blue', hex: '#2557D6' }] }),
      'config.color.brand[0].name: expected a lower case name',
    ],
    [
      'a reserved brand name',
      withColor({ brand: [{ name: 'spectrum', hex: '#2557D6' }] }),
      'config.color.brand[0].name: spectrum is a reserved token group name',
    ],
    ['a repeated brand name', withColor({ brand: [...BRAND, ...BRAND] }), 'config.color.brand[1].name: duplicate name blue'],
    [
      'a short brand hex',
      withColor({ brand: [{ name: 'blue', hex: '#25D' }] }),
      'config.color.brand[0].hex: expected a 6-digit hex color such as #0052D8, got "#25D"',
    ],
    [
      'a bad official hex',
      withColor({ official: [{ name: 'gold', hex: 'gold' }] }),
      'config.color.official[0].hex: expected a 6-digit hex color such as #0052D8, got "gold"',
    ],
  ])('stops on %s with the path of the value', (_what, config, message) => {
    expect(failure(config)).toBe(message);
  });
});

describe('normalizeConfig families', () => {
  const replaceFirst = (patch: Family, at = 1): Config => withColor({ families: FAMILIES.map((family, i) => (i === at ? patch : family)) });
  it.each([
    ['no list', withColor({ families: undefined }), 'config.color.families: expected a list of 8 families, got undefined'],
    ['seven families', withColor({ families: FAMILIES.slice(0, 7) }), 'config.color.families: expected a list of 8 families, got 7'],
    [
      'an upper case name',
      replaceFirst({ name: 'Red', anchor: '#B9473E' }),
      'config.color.families[1].name: expected a lower case name of letters and digits',
    ],
    [
      'a name that starts with a digit',
      replaceFirst({ name: '1red', anchor: '#B9473E' }),
      'config.color.families[1].name: expected a lower case name of letters and digits',
    ],
    [
      'a reserved name',
      replaceFirst({ name: RESERVED_TOKEN_NAMES[0], anchor: '#B9473E' }),
      `config.color.families[1].name: ${RESERVED_TOKEN_NAMES[0]} is a reserved token name`,
    ],
    ['a repeated name', replaceFirst({ name: 'blue', anchor: '#B9473E' }), 'config.color.families[1].name: duplicate family blue'],
    [
      'a bad anchor',
      replaceFirst({ name: 'red', anchor: 'red' }),
      'config.color.families[1].anchor: expected a 6-digit hex color such as #0052D8, got "red"',
    ],
    [
      'a family with no anchor and no brand color',
      replaceFirst({ name: 'red' }),
      'config.color.families: family red has no anchor and no brand color of that name',
    ],
  ])('stops on %s', (_what, config, message) => {
    expect(failure(config)).toBe(message);
  });

  it('lets the last family, the neutral, have no anchor and no brand color', () => {
    expect(run(base).families[7]).toEqual({ tpl: 'slate', name: 'slate' });
  });
});

describe('normalizeConfig neutral', () => {
  it('keeps a hue from a hex, upper cased, in place of a hue from a family', () => {
    const result = run(withColor({ neutral: { name: 'slate', hueHex: '#8899aa', tint: 'medium' } }));
    expect(result.neutral).toEqual({ name: 'slate', hueHex: '#8899AA', tint: 'medium' });
  });

  it.each([
    ['no neutral', withColor({ neutral: undefined }), 'config.color.neutral: expected a mapping with name, hueFrom, and tint'],
    [
      'a name that is not the last family',
      withColor({ neutral: { ...NEUTRAL, name: 'cyan' } }),
      'config.color.neutral.name: must be the last family, slate. Got "cyan"',
    ],
    [
      'no hue source',
      withColor({ neutral: { name: 'slate', tint: 'low' } }),
      'config.color.neutral.hueFrom: expected one of the families: blue, red, purple, green, yellow, pink, cyan, slate',
    ],
    [
      'a hue from an unknown family',
      withColor({ neutral: { ...NEUTRAL, hueFrom: 'teal' } }),
      'config.color.neutral.hueFrom: expected one of the families: blue, red, purple, green, yellow, pink, cyan, slate',
    ],
    ['no tint', withColor({ neutral: { name: 'slate', hueFrom: 'blue' } }), 'config.color.neutral.tint: expected "none", "low", or "medium"'],
    [
      'a bad hue hex',
      withColor({ neutral: { name: 'slate', hueHex: 'x', tint: 'none' } }),
      'config.color.neutral.hueHex: expected a 6-digit hex color such as #0052D8, got "x"',
    ],
  ])('stops on %s', (_what, config, message) => {
    expect(failure(config)).toBe(message);
  });
});

const FAMILY_OF_ROLE = {
  primary: 'blue',
  error: 'red',
  visited: 'purple',
  success: 'green',
  warning: 'yellow',
  accent: 'pink',
  info: 'cyan',
  neutral: 'slate',
};

describe('normalizeConfig roles', () => {
  it('takes the family each role names', () => {
    const { primary, error, success } = run(withRoles({ primary: 'cyan', error: 'pink' })).roles;
    expect([primary, error, success]).toEqual(['cyan', 'pink', 'green']);
  });

  it('gives a brand with one color no ink, a solid main action and no accent action', () => {
    expect(run(base).roles).toEqual({
      ...FAMILY_OF_ROLE,
      dark: 'none',
      primaryAction: 'solid',
      accentAction: 'none',
      track: 'outlined',
      cards: 'outlined',
      edge: 'bar',
    });
  });

  it.each([
    ['the ink of the config', withColor({ ink: '#101820' })],
    ['a brand color named ink', withColor({ brand: [...BRAND, { name: 'ink', hex: '#101820' }] })],
  ])('uses %s for the dark surfaces', (_what, config) => {
    expect(run(config).roles.dark).toBe('ink');
  });

  it('fills the main action with a gradient when the colors of the brand blend', () => {
    expect((['none', 'gradient', 'stripes'] as const).map((blend) => run(withColor({ blend })).roles.primaryAction)).toEqual([
      'solid',
      'gradient',
      'solid',
    ]);
  });

  it('has an accent action when the brand states an accent color, and none when the builder made it', () => {
    const config = withColor({ brand: [...BRAND, { name: 'pink', hex: '#9E1F55' }] });
    const made = normalizeConfig(config, { ...context, stated: ['blue'] }, registry);
    expect([run(config).roles.accentAction, made.roles.accentAction]).toEqual(['solid', 'none']);
  });

  it.each([
    [
      'a role family that does not exist',
      withRoles({ warning: 'teal' }),
      'config.color.roles.warning: expected one of the families: blue, red, purple, green, yellow, pink, cyan, slate',
    ],
  ])('stops on %s', (_what, config, message) => {
    expect(failure(config)).toBe(message);
  });
});

describe('normalizeConfig ink', () => {
  it.each([
    ['none when the brand has none and the config gives none', base, null],
    [
      'the brand color named ink',
      withColor({ brand: [...BRAND, { name: 'ink', hex: '#0a0b0c' }], ink: '#ffffff' }),
      { hex: '#0A0B0C', inBrand: true },
    ],
    ['a hex of the config, upper cased', withColor({ ink: '#0a0b0c' }), { hex: '#0A0B0C', inBrand: false }],
    [
      'a mapping of the config with its description',
      withColor({ ink: { hex: '#0a0b0c', description: 'Near black.' } }),
      { hex: '#0A0B0C', inBrand: false, description: 'Near black.' },
    ],
  ])('gives %s', (_what, config, ink) => {
    expect(run(config).ink).toEqual(ink);
  });

  it('stops on an ink that is not a hex', () => {
    expect(failure(withColor({ ink: 'black' }))).toBe('config.color.ink: expected a 6-digit hex color such as #0052D8, got "black"');
  });
});

describe('normalizeConfig ramp and chart', () => {
  it('passes the chosen ramp on', () => {
    expect(run(withColor({ ramp: { chroma: 'vivid', hueDrift: 'natural' } })).ramp).toEqual({ chroma: 'vivid', hueDrift: 'natural' });
  });

  it.each([
    [
      'the derived form',
      withColor({ fit: 'snap' }),
      'config.color.fit: the derived form must be turned into the explicit form first (deriveExplicit)',
    ],
  ])('stops on %s', (_what, config, message) => {
    expect(failure(config)).toBe(message);
  });
});

describe('normalizeConfig band', () => {
  const colors = [...BRAND, ...['one', 'two', 'three', 'four', 'five', 'six'].map((name) => ({ name, hex: '#aabbcc' }))];

  it('has the colors that the brand states, and no color that the builder made', () => {
    const config = withColor({ brand: colors.slice(0, 3), blend: 'stripes' });
    expect(normalizeConfig(config, { ...context, stated: ['blue', 'two'] }, registry).band).toEqual({
      style: 'stripes',
      stops: [
        { hex: '#2557D6', name: 'blue' },
        { hex: '#AABBCC', name: 'two' },
      ],
    });
  });

  it('has six colors at most', () => {
    expect(run(withColor({ brand: colors, blend: 'gradient' })).band.stops).toHaveLength(6);
  });

  it('has none when the colors do not blend', () => {
    expect(run(withColor({ brand: colors })).band).toEqual({ style: 'none', stops: [] });
  });
});

describe('normalizeConfig type', () => {
  it('reads each role from its family, keeps what the registry says of it, and picks the icon set of the body category', () => {
    const result = run(
      withType({ headings: { family: 'Cardo' }, body: { family: 'Inter', category: 'sans-grotesque' }, plain: { family: 'Fira Code' } }),
    );
    expect([result.type.display.family, result.type.display.category, result.type.text.family, result.type.mono.family]).toEqual([
      'Cardo',
      'serif-oldstyle',
      'Inter',
      'Fira Code',
    ]);
    expect(result.type.display.fallback).toEqual(result.type.registry.families['Cardo']?.fallback);
    expect(result.type.iconStyle).toBe(iconSetOf('sans-grotesque', sets));
    expect(run(withType({ body: { family: 'Cardo' } })).type.iconStyle).toBe(iconSetOf('serif-oldstyle', sets));
    expect(result.notes.filter((note) => note.startsWith('type.'))).toEqual([]);
  });

  it('takes an icon set the config names when the stock has it, in place of the one of the body category', () => {
    const named = sets.names.find((name) => name !== iconSetOf('sans-humanist', sets));
    expect(named).not.toBe(undefined);
    expect(run(withType({ iconStyle: named })).type.iconStyle).toBe(named);
  });

  it.each(CATEGORIES)('finds a tested family for headings in the category %s', (category) => {
    const { display } = run(withType({ headings: roleOf(category) })).type;
    expect([display.category, display.tested]).toEqual([category, true]);
  });

  it('stops on a category that has no tested family in the stock', () => {
    const untested = {
      ...registry,
      json: (file: string) => JSON.parse(JSON.stringify(registry.json(file)).replaceAll('"tested":true', '"tested":false')),
    };
    expect(() =>
      normalizeConfig(withType({ headings: roleOf('serif-slab'), body: { family: 'Inter' }, plain: { family: 'Fira Code' } }), context, untested),
    ).toThrow('config.type.headings: no tested family has the category "serif-slab"');
  });

  it('lets a mono family set the headings', () => {
    expect(run(withType({ headings: { family: 'Fira Code' } })).type.display.category).toBe('mono');
  });

  it.each([
    [
      'a family that is not in the registry',
      withType({ body: { family: 'Nowhere' } }),
      'config.type.body.family: "Nowhere" is not in the font registry. Families: Cardo, Inter, Fira Code, Aleo, Atkinson Hyperlegible Next, Atkinson Hyperlegible Mono, Manrope, Work Sans, Source Serif 4, JetBrains Mono, Montserrat, Poppins, DM Sans, Jost, Bodoni Moda, Archivo Narrow, Courier Prime, Roboto, Open Sans, System UI, System Mono',
    ],
    [
      'a category that is not the one of the family',
      withType({ headings: { family: 'Inter', category: 'mono' } }),
      'config.type.headings.category: Inter is sans-grotesque, not mono',
    ],
    [
      'a plain role with a family that is not mono',
      withType({ plain: { family: 'Inter' } }),
      'config.type.plain: the plain role needs a mono family. Inter is sans-grotesque',
    ],
    [
      'a body role with a mono family',
      withType({ body: { family: 'Fira Code' } }),
      'config.type.body: Fira Code is a mono family and cannot serve the body role',
    ],
    [
      'an icon set that the stock does not have',
      withType({ iconStyle: 'nowhere' }),
      `config.type.iconStyle: expected one of ${sets.names.join(', ')}, got "nowhere"`,
    ],
  ])('stops on %s', (_what, config, message) => {
    expect(failure(config)).toBe(message);
  });

  it('stops on a family of the stock that lists no weights', () => {
    const fonts = registry.json('fonts.json') as { families: Record<string, object> };
    const stock = {
      ...registry,
      json: (file: string) =>
        file === 'fonts.json'
          ? { ...fonts, families: { ...fonts.families, Inter: { ...fonts.families['Inter'], weights: [] } } }
          : registry.json(file),
    };
    expect(() => normalizeConfig(base, context, stock)).toThrow('families.Inter.weights');
  });
});

describe('normalizeConfig shape', () => {
  it('keeps the shape the config gives, and notes nothing for it', () => {
    const shape = { corners: 0, lines: 'strong', elevation: 'layered' } as const;
    const result = run({ ...base, shape });
    expect(result.shape).toEqual(shape);
    expect(result.notes.filter((note) => note.startsWith('shape.'))).toEqual([]);
  });
});
