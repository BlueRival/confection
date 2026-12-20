import { describe, expect, it } from 'vitest';
import { CATEGORIES } from '../../config/categories.ts';
import { parseConfig } from '../../config/parse-config.ts';
import type { Config } from '../../config/schema.ts';
import { RESERVED_TOKEN_NAMES } from '../../config/names.ts';
import { STOCK_FOLDER } from '../../pipeline/stock-folder.ts';
import { iconSetOf } from '../../config/icon-styles.ts';
import { normalizeConfig } from './config.ts';
import { iconSetsOf } from './icon-sets.ts';
import { registryOf } from './registry.ts';

const registry = registryOf(STOCK_FOLDER);
const sets = iconSetsOf(registry);
const context = { templatePrefix: 'tp' };
type Color = Config['color'];
type Family = NonNullable<Color['families']>[number];
type Role = Config['type']['text'];
type Band = NonNullable<Config['signature']>['band'];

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
const SIGNATURE = { band: { style: 'gradient', stops: ['#112233', 'brand:blue'] } } as const;

const base: Config = parseConfig({ color: { brand: BRAND, families: FAMILIES, neutral: NEUTRAL }, signature: SIGNATURE });

const withColor = (patch: Partial<Color>): Config => ({ ...base, color: { ...base.color, ...patch } });
const withBand = (band: Band): Config => ({ ...base, signature: { band } });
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
          { name: 'blue', hex: '#2557d6', label: 'Blue', role: 'Primary' },
          { name: 'ink', hex: '#101820' },
        ],
        official: [{ name: 'gold', hex: '#aa8800', description: 'A record.' }],
      }),
      name: 'Acme',
      theme: { default: 'dark' },
    });
    expect(result.brand).toEqual([
      { name: 'blue', hex: '#2557D6', label: 'Blue', role: 'Primary' },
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
      'color.roles.brandSurface is not set. The builder used "primary".',
      'color.roles.darkCanvas is not set. The builder used "neutral".',
      'color.roles.primaryAction is not set. The builder used "solid".',
      'type.text.family is not set. The builder took Atkinson Hyperlegible Next, the first tested family in sans-humanist.',
      'type.display.family is not set. The builder took Atkinson Hyperlegible Next, the first tested family in sans-humanist.',
      'type.mono.family is not set. The builder took Fira Code, the first tested family in mono.',
      'shape.corners is not set. The builder used 4.',
      'shape.lines is not set. The builder used "regular".',
      'shape.containers is not set. The builder used "same".',
      'shape.badges is not set. The builder used "pill".',
      'shape.elevation is not set. The builder used "soft".',
      'shape.shadowColor is not set. The builder used "neutral".',
    ]);
    expect(result.shape).toEqual({ corners: 4, lines: 'regular', containers: 'same', badges: 'pill', elevation: 'soft', shadowColor: 'neutral' });
    expect(result.compat).toEqual({ fontSizeOrder: 'ascending' });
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

describe('normalizeConfig roles', () => {
  it('takes the family each role names, the options, the accent action, and the end of the gradient', () => {
    const result = run(
      withRoles({
        primary: 'cyan',
        error: 'pink',
        brandSurface: 'ink',
        darkCanvas: 'ink',
        primaryAction: 'bright',
        accentAction: 'solid',
        gradientEnd: 'green',
      }),
    );
    expect(result.roles).toEqual({
      primary: 'cyan',
      error: 'pink',
      visited: 'purple',
      success: 'green',
      warning: 'yellow',
      accent: 'pink',
      info: 'cyan',
      neutral: 'slate',
      brandSurface: 'ink',
      darkCanvas: 'ink',
      primaryAction: 'bright',
      accentAction: 'solid',
      gradientEnd: 'green',
    });
    expect(result.notes.filter((note) => note.startsWith('color.roles'))).toEqual([]);
  });

  it('gives the info family to the gradient end and turns the accent action off with no note when the config says neither', () => {
    expect(run(base).roles).toEqual({
      primary: 'blue',
      error: 'red',
      visited: 'purple',
      success: 'green',
      warning: 'yellow',
      accent: 'pink',
      info: 'cyan',
      neutral: 'slate',
      brandSurface: 'primary',
      darkCanvas: 'neutral',
      primaryAction: 'solid',
      accentAction: 'none',
      gradientEnd: 'cyan',
    });
  });

  it('keeps an accent action of none the config gives', () => {
    expect(run(withRoles({ accentAction: 'none' })).roles.accentAction).toBe('none');
  });

  it.each([
    [
      'a role family that does not exist',
      withRoles({ warning: 'teal' }),
      'config.color.roles.warning: expected one of the families: blue, red, purple, green, yellow, pink, cyan, slate',
    ],
    [
      'a gradient end that does not exist',
      withRoles({ gradientEnd: 'teal' }),
      'config.color.roles.gradientEnd: expected one of the families: blue, red, purple, green, yellow, pink, cyan, slate',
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
  it.each([
    ['a chroma other than bell', withColor({ ramp: { chroma: 'vivid', hueDrift: 'none' } }), 'config.color.ramp.chroma: only "bell" is built so far'],
    [
      'a hue drift other than none',
      withColor({ ramp: { chroma: 'bell', hueDrift: 'natural' } }),
      'config.color.ramp.hueDrift: only "none" is built so far',
    ],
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
  it('turns each kind of stop into a hex, with the brand color it points to', () => {
    const result = run(
      withBand({
        name: 'edge',
        style: 'stripes',
        description: 'Two bars.',
        note: 'Keep.',
        stops: ['brand:blue', '#aabbcc', { hex: '#ddeeff', name: 'pale' }],
      }),
    );
    expect(result.band).toEqual({
      name: 'edge',
      style: 'stripes',
      description: 'Two bars.',
      note: 'Keep.',
      stops: [{ ref: 'blue', hex: '#2557D6', name: 'blue' }, { hex: '#AABBCC' }, { hex: '#DDEEFF', name: 'pale' }],
    });
  });

  it('names a band that has no name, and drops the stops of a band of none', () => {
    expect(run(withBand({ style: 'none', stops: ['#aabbcc'] })).band).toEqual({ name: 'brand band', style: 'none', stops: [] });
    expect(run(withBand({ name: 'plain', style: 'none' })).band.name).toBe('plain');
    expect(run(withBand({ style: 'gradient', stops: ['#aabbcc'] })).band.name).toBe('brand band');
  });

  it.each<[string, Band, string]>([
    ['no band', undefined, 'config.signature.band: expected a mapping with style and stops'],
    ['no style', { stops: ['#aabbcc'] }, 'config.signature.band.style: expected "gradient", "stripes", or "none"'],
    ['no stops', { style: 'gradient' }, 'config.signature.band.stops: expected 1 to 6 stops'],
    ['no stop in the list', { style: 'gradient', stops: [] }, 'config.signature.band.stops: expected 1 to 6 stops'],
    ['seven stops', { style: 'gradient', stops: Array.from({ length: 7 }, () => '#aabbcc') }, 'config.signature.band.stops: expected 1 to 6 stops'],
    [
      'a stop of a brand color that does not exist',
      { style: 'gradient', stops: ['brand:teal'] },
      'config.signature.band.stops[0]: brand:teal does not name a color in color.brand',
    ],
    [
      'a stop that is not a hex',
      { style: 'gradient', stops: ['#aabbcc', 'blue'] },
      'config.signature.band.stops[1]: expected a 6-digit hex color such as #0052D8, got "blue"',
    ],
    [
      'a stop mapping with a bad hex',
      { style: 'gradient', stops: [{ hex: 'z' }] },
      'config.signature.band.stops[0].hex: expected a 6-digit hex color such as #0052D8, got "z"',
    ],
  ])('stops on %s', (_what, band, message) => {
    expect(failure(withBand(band))).toBe(message);
  });
});

describe('normalizeConfig type', () => {
  it('reads each role from its family, keeps what the registry says of it, and picks the icon set of the text category', () => {
    const result = run(
      withType({ display: { family: 'Cardo' }, text: { family: 'Inter', category: 'sans-grotesque' }, mono: { family: 'Fira Code' } }),
    );
    expect([result.type.display.family, result.type.display.category, result.type.text.family, result.type.mono.family]).toEqual([
      'Cardo',
      'serif-oldstyle',
      'Inter',
      'Fira Code',
    ]);
    expect(result.type.display.fallback).toEqual(result.type.registry.families['Cardo']?.fallback);
    expect(result.type.iconStyle).toBe(iconSetOf('sans-grotesque', sets));
    expect(run(withType({ text: { family: 'Cardo' } })).type.iconStyle).toBe(iconSetOf('serif-oldstyle', sets));
    expect(result.notes.filter((note) => note.startsWith('type.'))).toEqual([]);
  });

  it('takes an icon set the config names when the stock has it, in place of the one of the text category', () => {
    const named = sets.names.find((name) => name !== iconSetOf('sans-humanist', sets));
    expect(named).not.toBe(undefined);
    expect(run(withType({ iconStyle: named })).type.iconStyle).toBe(named);
  });

  it.each(CATEGORIES)('finds a tested family for headings in the category %s', (category) => {
    const { display } = run(withType({ display: roleOf(category) })).type;
    expect([display.category, display.tested]).toEqual([category, true]);
  });

  it('stops on a category that has no tested family in the stock', () => {
    const untested = {
      ...registry,
      json: (file: string) => JSON.parse(JSON.stringify(registry.json(file)).replaceAll('"tested":true', '"tested":false')),
    };
    expect(() =>
      normalizeConfig(withType({ display: roleOf('serif-slab'), text: { family: 'Inter' }, mono: { family: 'Fira Code' } }), context, untested),
    ).toThrow('config.type.display: no tested family has the category "serif-slab"');
  });

  it('lets a mono family set the headings', () => {
    expect(run(withType({ display: { family: 'Fira Code' } })).type.display.category).toBe('mono');
  });

  it.each([
    [
      'a family that is not in the registry',
      withType({ text: { family: 'Nowhere' } }),
      'config.type.text.family: "Nowhere" is not in the font registry. Families: Cardo, Inter, Fira Code, Aleo, Atkinson Hyperlegible Next, Atkinson Hyperlegible Mono, Manrope, Work Sans, Source Serif 4, JetBrains Mono, Montserrat, Poppins, DM Sans, Jost, Bodoni Moda, Archivo Narrow, Courier Prime, System UI, System Mono',
    ],
    [
      'a category that is not the one of the family',
      withType({ display: { family: 'Inter', category: 'mono' } }),
      'config.type.display.category: Inter is sans-grotesque, not mono',
    ],
    [
      'a mono role with a family that is not mono',
      withType({ mono: { family: 'Inter' } }),
      'config.type.mono: the mono role needs a mono family. Inter is sans-grotesque',
    ],
    [
      'a text role with a mono family',
      withType({ text: { family: 'Fira Code' } }),
      'config.type.text: Fira Code is a mono family and cannot serve the text role',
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

  it('stops on the removed size scale order', () => {
    // A key the type no longer has, as an old config file holds it.
    const removed = { sizeScaleOrder: 'trailing' };
    const type: Config['type'] = { ...base.type, ...removed };
    expect(failure({ ...base, type })).toBe('config.type.sizeScaleOrder: moved to compat.fontSizeOrder');
  });
});

describe('normalizeConfig compat and shape', () => {
  it('reads the font size order and the shape the config gives, and notes nothing for them', () => {
    const shape = { corners: 0, lines: 'strong', containers: 'rounder', badges: 'same', elevation: 'layered', shadowColor: 'ink' } as const;
    const result = run({ ...base, compat: { fontSizeOrder: 'trailing' }, shape });
    expect(result.compat).toEqual({ fontSizeOrder: 'trailing' });
    expect(result.shape).toEqual(shape);
    expect(result.notes.filter((note) => note.startsWith('shape.'))).toEqual([]);
  });

  it('uses the default font size order for a compat section with no order', () => {
    expect(run({ ...base, compat: {} }).compat).toEqual({ fontSizeOrder: 'ascending' });
  });
});
