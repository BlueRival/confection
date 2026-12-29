import { describe, expect, it } from 'vitest';
import { parseConfig } from '../../config/parse-config.ts';
import type { Config } from '../../config/schema.ts';
import { STOCK_FOLDER } from '../../pipeline/stock-folder.ts';
import { parseTokenRoles } from '../../pipeline/token-roles.ts';
import { brandFile } from './color-brand.tokens.ts';
import { buildRamps, rampsFile } from './color-ramps.tokens.ts';
import { tokenTreeSchema } from '../../boundaries/token-tree.ts';
import type { Registry } from './registry.ts';
import { buildSemanticColor } from './color.tokens.ts';
import { normalizeConfig } from './config.ts';
import { makePalette } from './palette.ts';
import { flatten } from './tokens.ts';
import { registryOf } from './stock-registry.ts';
import type { JsonValue } from '../../pipeline/schemas.ts';

const registry = registryOf(STOCK_FOLDER);
const roles = parseTokenRoles(registry.text('token-roles.json'));
const FAMILIES = [
  { name: 'blue', anchor: '#2557D6' },
  { name: 'red', anchor: '#B9473E' },
  { name: 'purple', anchor: '#984FA6' },
  { name: 'green', anchor: '#05893E' },
  { name: 'yellow', anchor: '#E6C13B' },
  { name: 'pink', anchor: '#D2557F' },
  { name: 'cyan', anchor: '#007E9A' },
  { name: 'slate' },
];
const NEUTRAL = { name: 'slate', hueFrom: 'blue', tint: 'low' } as const;
const make = (brand: readonly { name: string; hex: string }[], extra: Record<string, JsonValue> = {}, top: Record<string, JsonValue> = {}): Config =>
  parseConfig({
    ...top,
    color: { brand, families: FAMILIES, neutral: NEUTRAL, ...extra },
  });
const build = (config: Config, stock: Registry = registry) => {
  const cfg = normalizeConfig(config, { templatePrefix: 'tp' }, registry);
  const rampsObj = rampsFile(cfg, buildRamps(cfg), registry);
  const palette = makePalette(cfg, {
    rampsObj,
    brandObj: brandFile(cfg, registry),
    chartObj: registry.tokens('tokens/primitive/color-chart.tokens.json'),
  });
  return buildSemanticColor(cfg, palette, { stock, roles });
};

type Result = ReturnType<typeof build>;
const NAVY = { name: 'blue', hex: '#0A2A66' };
const MID = { name: 'blue', hex: '#7A7A7A' };
/** The values of the tokens at these paths, in one theme of a result. */
const valuesOf = (result: Result, mode: 'light' | 'dark', paths: readonly string[]) => {
  const tokens = flatten(tokenTreeSchema.parse(result[mode]));
  return Object.fromEntries(paths.map((path) => [path, tokens.get(path)?.$value]));
};
const descriptionOf = (result: Result, mode: 'light' | 'dark', path: string) => flatten(tokenTreeSchema.parse(result[mode])).get(path)?.$description;

const BRAND_PATHS = ['color.text.brand', 'color.border.brand', 'color.background.brand'];
const YELLOW = (hex: string) => ({ name: 'yellow', hex });
const PINK = (hex: string) => ({ name: 'pink', hex });
const WARNING_PATHS = ['color.action.warning.background', 'color.status.warning.solid'];

describe('the brand text and the brand fill of the primary family', () => {
  it('fall back to ramp grades 60 and 70 and say so when the brand has no color of the primary family', () => {
    const result = build(make([{ name: 'other', hex: '#0A2A66' }]));
    expect(valuesOf(result, 'light', BRAND_PATHS)).toEqual({
      'color.text.brand': '{color.blue.60}',
      'color.border.brand': '{color.blue.60}',
      'color.background.brand': '{color.blue.70}',
    });
    expect(result.notes).toEqual([
      'The brand has no color named blue, so color.text.brand and color.border.brand use {color.blue.60}.',
      'The brand has no color named blue, so color.background.brand uses {color.blue.70}.',
      'The brand has no color named yellow, so warning fills use {color.yellow.20}.',
    ]);
  });

  it('use the brand color itself when it reaches 4.5:1 on the light surfaces and carries text in both themes', () => {
    const result = build(make([NAVY]));
    expect(valuesOf(result, 'light', BRAND_PATHS)).toEqual({
      'color.text.brand': '{color.brand.blue}',
      'color.border.brand': '{color.brand.blue}',
      'color.background.brand': '{color.brand.blue}',
    });
    expect(result.notes).toEqual(['The brand has no color named yellow, so warning fills use {color.yellow.20}.']);
  });

  it('fall back to ramp grades and report the ratios when the brand color is a mid gray', () => {
    const result = build(make([MID]));
    expect(valuesOf(result, 'light', BRAND_PATHS)).toEqual({
      'color.text.brand': '{color.blue.60}',
      'color.border.brand': '{color.blue.60}',
      'color.background.brand': '{color.blue.70}',
    });
    expect(result.notes).toEqual([
      'color.brand.blue has 3.80:1 against the light surfaces, below 4.5:1. color.text.brand and color.border.brand use {color.blue.60} instead.',
      'Neither white nor the dark neutral reaches 4.5:1 on color.brand.blue (best 4.29:1). color.background.brand uses {color.blue.70} instead.',
      'The brand has no color named yellow, so warning fills use {color.yellow.20}.',
      'color.brand.blue cannot fill a solid primary action: its text is not readable in every state, or the action does not show on the page. {color.blue.60} fills it instead.',
    ]);
  });
});

describe('the brand fill of the primary family on an ink surface', () => {
  it('fill the brand surface with ink, not the primary color, when the brand states an ink', () => {
    const result = build(make([NAVY, { name: 'ink', hex: '#101820' }]));
    expect(valuesOf(result, 'light', ['color.background.brand'])).toEqual({ 'color.background.brand': '{color.brand.ink}' });
    expect(valuesOf(result, 'dark', ['color.background.brand'])).toEqual({ 'color.background.brand': '{color.brand.ink}' });
  });
});

const tintOf = (hex: string) => {
  const result = build(make([{ name: 'blue', hex }]));
  return [...new Set((['light', 'dark'] as const).map((mode) => valuesOf(result, mode, ['color.state.on-brand'])['color.state.on-brand']))];
};

describe('the color that tints an item on the brand background', () => {
  it('is the color of the text when the text stays at 4.5:1 on a pressed item, so the tint shows on a brand that is nearly black', () => {
    expect(tintOf('#0A0A0A')).toEqual(['{color.white}']);
    expect(tintOf('#FFE600')).toEqual(['{color.black}']);
  });

  it('is the opposite of the text when a tint of the text color would take the text below 4.5:1', () => {
    expect(tintOf('#D7263D')).toEqual(['{color.black}']);
    expect(tintOf('#FF5A36')).toEqual(['{color.white}']);
  });
});

const inkSurface = (
  brand: readonly { name: string; hex: string; label?: string }[],
  extra: Record<string, JsonValue>,
  top: Record<string, JsonValue> = {},
) => descriptionOf(build(make(brand, extra, top)), 'light', 'color.background.brand');

describe('the ink label in the description of the brand surface', () => {
  it('is the label of the brand color named ink', () => {
    expect(inkSurface([NAVY, { name: 'ink', hex: '#101820', label: 'Deep Ink' }], {}, { name: 'Orbit' })).toBe(
      'Background of brand surfaces such as the header and the footer, which is Deep Ink in both themes.',
    );
  });

  it('is the brand name and ink when the brand color named ink has no label', () => {
    expect(inkSurface([NAVY, { name: 'ink', hex: '#101820' }], {}, { name: 'Orbit' })).toBe(
      'Background of brand surfaces such as the header and the footer, which is Orbit ink in both themes.',
    );
  });

  it('is brand ink when the brand has no name and the ink is set by color.ink', () => {
    expect(inkSurface([NAVY], { ink: '#101820' })).toBe(
      'Background of brand surfaces such as the header and the footer, which is brand ink in both themes.',
    );
  });
});

describe('the warning fill', () => {
  it('is the brand color of the warning family when text reaches 4.5:1 on it and on its hover and pressed grades', () => {
    const result = build(make([NAVY, YELLOW('#F2C94C')]));
    expect(valuesOf(result, 'light', WARNING_PATHS)).toEqual({
      'color.action.warning.background': '{color.brand.yellow}',
      'color.status.warning.solid': '{color.brand.yellow}',
    });
    expect(result.notes).toEqual([]);
  });

  it('is ramp grade 20 and says so when text cannot reach 4.5:1 on the brand color or its states', () => {
    const result = build(make([NAVY, YELLOW('#8A7A00')]));
    expect(valuesOf(result, 'light', WARNING_PATHS)).toEqual({
      'color.action.warning.background': '{color.yellow.20}',
      'color.status.warning.solid': '{color.yellow.20}',
    });
    expect(result.notes).toEqual([
      'Text on color.brand.yellow and its hover and pressed grades reaches only 3.92:1, below 4.5:1. Warning fills use {color.yellow.20} instead.',
    ]);
  });
});

const accent = (brand: readonly { name: string; hex: string }[]) => valuesOf(build(make(brand)), 'light', ['color.action.accent.background']);

describe('the accent fill', () => {
  it('is the brand color of the accent family when one text color reaches 4.5:1 on it and on its states', () => {
    expect(accent([NAVY, PINK('#9E1F55')])).toEqual({ 'color.action.accent.background': '{color.brand.pink}' });
  });

  it('is ramp grade 60 when no text color reaches 4.5:1 on the brand color of the accent family', () => {
    expect(accent([NAVY, PINK('#7A7A7A')])).toEqual({ 'color.action.accent.background': '{color.pink.60}' });
  });

  it('does not exist when the brand has no color of the accent family', () => {
    expect(accent([NAVY])).toEqual({ 'color.action.accent.background': undefined });
  });
});

const primary = (brand: readonly { name: string; hex: string }[], action: 'solid' | 'gradient') =>
  build(make(brand, { blend: action === 'gradient' ? 'gradient' : 'none' }));

describe('the primary action', () => {
  const FILL = ['color.action.primary.background', 'color.action.primary.background-hover', 'color.action.primary.background-pressed'];
  const fillOf = (hex: string, mode: 'light' | 'dark') => Object.values(valuesOf(primary([{ name: 'blue', hex }], 'solid'), mode, FILL));

  it('is the brand color itself for a solid action, with no end color', () => {
    expect(valuesOf(primary([NAVY], 'solid'), 'light', ['color.action.primary.background', 'color.action.primary.background-end'])).toEqual({
      'color.action.primary.background': '{color.brand.blue}',
      'color.action.primary.background-end': undefined,
    });
  });

  it.each([
    {
      name: 'is the brand color with two lighter states when the brand is nearly black',
      hex: '#0A0A0A',
      mode: 'light',
      fill: ['{color.brand.blue}', '{color.blue.80}', '{color.blue.70}'],
    },
    {
      name: 'is the brand color with dark text when the brand is yellow',
      hex: '#FFE600',
      mode: 'light',
      fill: ['{color.brand.blue}', '{color.blue.20}', '{color.blue.30}'],
    },
    {
      name: 'is ramp grade 60 when no text can be read on the brand color',
      hex: '#7A7A7A',
      mode: 'light',
      fill: ['{color.blue.60}', '{color.blue.70}', '{color.blue.80}'],
    },
    {
      name: 'is ramp grade 60 when the brand color does not show on the white page',
      hex: '#FAFAFA',
      mode: 'light',
      fill: ['{color.blue.60}', '{color.blue.70}', '{color.blue.80}'],
    },
    {
      name: 'is the brand color in the dark theme too when it shows there',
      hex: '#FFE600',
      mode: 'dark',
      fill: ['{color.brand.blue}', '{color.blue.20}', '{color.blue.30}'],
    },
    {
      name: 'is ramp grade 30 in the dark theme when the brand color is too dark for it',
      hex: '#0A2A66',
      mode: 'dark',
      fill: ['{color.blue.30}', '{color.blue.20}', '{color.blue.40}'],
    },
  ] as const)('$name', ({ hex, mode, fill }) => {
    expect(fillOf(hex, mode)).toEqual(fill);
  });

  it('gives links, secondary actions, focus and checked controls the brand color where it can be read, and grade 60 where not', () => {
    const paths = ['color.text.link', 'color.action.secondary.text', 'color.border.focus', 'color.control.selected', 'color.state.selected-border'];
    const valueFor = (hex: string) => new Set(Object.values(valuesOf(primary([{ name: 'blue', hex }], 'solid'), 'light', paths)));
    expect(valueFor('#0A2A66')).toEqual(new Set(['{color.brand.blue}']));
    expect(valueFor('#FFE600')).toEqual(new Set(['{color.blue.60}']));
  });

  it('keeps the brand color on a checked control where it is strong enough for a shape and too weak for a link', () => {
    const paths = ['color.text.link', 'color.border.focus', 'color.control.selected', 'color.control.selected-hover'];
    expect(valuesOf(primary([{ name: 'blue', hex: '#D7263D' }], 'solid'), 'light', paths)).toEqual({
      'color.text.link': '{color.blue.60}',
      'color.border.focus': '{color.brand.blue}',
      'color.control.selected': '{color.brand.blue}',
      'color.control.selected-hover': '{color.blue.60}',
    });
  });

  it('has an end color too for a gradient action', () => {
    expect(valuesOf(primary([NAVY], 'gradient'), 'light', ['color.action.primary.background-end'])).toEqual({
      'color.action.primary.background-end': '{color.pink.60}',
    });
  });
});

/** The hex of each of these tokens, or its alias when it is one. */
const hexesOf = (result: Result, mode: 'light' | 'dark', paths: readonly string[]) =>
  Object.values(valuesOf(result, mode, paths)).map((value) => (typeof value === 'object' && 'hex' in value ? value.hex : value));

describe('the exact colors that a brand states', () => {
  const light = { page: '#FEF7FF', surface: '#FFFBFE', outline: '#79747E', primary: '#6750A4', onPrimary: '#FFFFFF', brand: '#F3EDF7' };
  const result = build(make([NAVY], { palette: { light } }));

  it('are the colors of every token that has their role', () => {
    expect(hexesOf(result, 'light', ['color.background.canvas', 'color.control.background', 'color.control.border'])).toEqual([
      light.page,
      light.surface,
      light.outline,
    ]);
    expect(hexesOf(result, 'light', ['color.action.primary.background', 'color.control.selected', 'color.text.link'])).toEqual(
      Array.from({ length: 3 }, () => light.primary),
    );
  });

  it('leave the other theme and the colors with another meaning as they are', () => {
    const without = build(make([NAVY]));
    expect(result.dark).toEqual(without.dark);
    const paths = ['color.status.success.solid', 'color.text.link-visited', 'color.dataviz.categorical.1'];
    expect(valuesOf(result, 'light', paths)).toEqual(valuesOf(without, 'light', paths));
  });

  it('decide the text and the tint on a brand surface', () => {
    expect(valuesOf(result, 'light', ['color.text.on-brand', 'color.state.on-brand'])).toEqual({
      'color.text.on-brand': '{color.slate.90}',
      'color.state.on-brand': '{color.black}',
    });
  });
});

describe('the text on a stated fill, for a brand whose own main button has less contrast than text needs', () => {
  const TEXTS = ['color.action.destructive.text', 'color.status.error.on-solid', 'color.status.success.on-solid'];
  const textsOf = (light: Record<string, string>) => hexesOf(build(make([NAVY], { palette: { light } })), 'light', TEXTS);

  it('is white on its bright red, as on its bright blue, and dark where white would reach less', () => {
    const texts = textsOf({ primary: '#0088FF', onPrimary: '#FFFFFF', error: '#FF383C', success: '#34C759' });
    expect(texts.slice(0, 2)).toEqual(['{color.white}', '{color.white}']);
    expect(texts[2]).not.toBe('{color.white}');
  });

  it('is the most readable one for a brand whose main button text can be read', () => {
    expect(textsOf({ primary: '#1976D2', onPrimary: '#FFFFFF', error: '#FF383C' })[1]).not.toBe('{color.white}');
  });
});

/** The border of a card for a choice of lines and a light palette. */
const borderOf = (lines: string, light: Record<string, string>) =>
  valuesOf(build(make([NAVY], { palette: { light } }, { shape: { lines } })), 'light', ['color.border.container'])['color.border.container'];

describe('the border of a card', () => {
  it('has the color of the card when fine lines meet cards that stand out from the page', () => {
    expect(borderOf('fine', { page: '#F2F2F7', surface: '#FFFFFF' })).toBe('{color.background.surface}');
    expect(borderOf('fine', { page: '#F2F2F7' })).toBe('{color.background.surface}');
  });

  it('is a line when the cards have the color of the page, or when the lines are thicker', () => {
    expect(borderOf('fine', { page: '#fef7ff', surface: '#FEF7FF' })).toBe('{color.border.subtle}');
    expect(borderOf('regular', { page: '#F2F2F7', surface: '#FFFFFF' })).toBe('{color.border.subtle}');
  });
});

describe('the switch that is off', () => {
  const PATHS = ['color.control.track', 'color.control.thumb'];
  const trackOf = (lines: string) => Object.values(valuesOf(build(make([NAVY], {}, { shape: { lines } })), 'light', PATHS));

  it('has a filled track and a light thumb with fine lines, and an outline with thicker ones', () => {
    expect(trackOf('fine')).toEqual(['{color.control.border}', '{color.white}']);
    expect(trackOf('regular')).toEqual(['{color.control.background}', '{color.control.border}']);
    expect(trackOf('strong')).toEqual(trackOf('regular'));
  });
});

describe('fixed values of the role table', () => {
  const light = build(make([NAVY]));
  const withInk = build(make([NAVY, { name: 'ink', hex: '#101820' }]));

  it('makes the scrim from the shadow color and the alpha of the scrim token, and black with that alpha in the dark theme', () => {
    expect(valuesOf(light, 'light', ['color.background.overlay'])).toEqual({
      'color.background.overlay': { alpha: 0.6, colorSpace: 'srgb', components: [0.10196, 0.11373, 0.12941], hex: '#1A1D21' },
    });
    expect(valuesOf(light, 'dark', ['color.background.overlay'])).toEqual({
      'color.background.overlay': { alpha: 0.6, colorSpace: 'srgb', components: [0, 0, 0], hex: '#000000' },
    });
  });

  it('gives the dark canvas the ink when the brand states one, and neutral grade 95 otherwise', () => {
    expect(valuesOf(withInk, 'dark', ['color.background.canvas'])).toEqual({ 'color.background.canvas': '{color.brand.ink}' });
    expect(valuesOf(light, 'dark', ['color.background.canvas'])).toEqual({ 'color.background.canvas': '{color.slate.95}' });
  });

  it('takes a chart color of the template by its name in the table', () => {
    expect(valuesOf(light, 'light', ['color.dataviz.categorical.1', 'color.dataviz.categorical.8'])).toEqual({
      'color.dataviz.categorical.1': '{color.chart.light.blue}',
      'color.dataviz.categorical.8': '{color.chart.light.green}',
    });
    expect(valuesOf(light, 'dark', ['color.dataviz.categorical.1'])).toEqual({ 'color.dataviz.categorical.1': '{color.chart.dark.blue}' });
  });
});

describe('the text color on a fill', () => {
  const result = build(make([NAVY]));
  const paths = ['color.text.on-brand', 'color.status.neutral.on-solid', 'color.severity.on-low'];

  it('is white on a dark fill and the dark neutral of the theme on a light fill, grade 90 in the light theme', () => {
    expect(valuesOf(result, 'light', paths)).toEqual({
      'color.text.on-brand': '{color.white}',
      'color.status.neutral.on-solid': '{color.white}',
      'color.severity.on-low': '{color.slate.90}',
    });
  });

  it('is the dark neutral grade 95 on a light fill in the dark theme', () => {
    expect(valuesOf(result, 'dark', paths)).toEqual({
      'color.text.on-brand': '{color.white}',
      'color.status.neutral.on-solid': '{color.slate.95}',
      'color.severity.on-low': '{color.white}',
    });
  });

  it('is white or black on a chart series color, which a table entry names as its dark color', () => {
    expect(valuesOf(result, 'light', ['color.dataviz.on-categorical.1', 'color.dataviz.on-categorical.4'])).toEqual({
      'color.dataviz.on-categorical.1': '{color.white}',
      'color.dataviz.on-categorical.4': '{color.black}',
    });
  });

  it('is judged on the lowest contrast over every fill of the entry', () => {
    expect(valuesOf(result, 'light', ['color.action.warning.text', 'color.control.on-selected'])).toEqual({
      'color.action.warning.text': '{color.slate.90}',
      'color.control.on-selected': '{color.white}',
    });
  });
});

describe('groups of the role table', () => {
  const result = build(make([NAVY]));
  const sequential = ['color.dataviz.sequential.blue.1', 'color.dataviz.sequential.blue.9'];

  it('makes a sequential scale per role, lightest to darkest in the light theme and the reverse in the dark theme', () => {
    expect(valuesOf(result, 'light', sequential)).toEqual({
      'color.dataviz.sequential.blue.1': '{color.blue.5}',
      'color.dataviz.sequential.blue.9': '{color.blue.80}',
    });
    expect(valuesOf(result, 'dark', sequential)).toEqual({
      'color.dataviz.sequential.blue.1': '{color.blue.80}',
      'color.dataviz.sequential.blue.9': '{color.blue.5}',
    });
    expect(descriptionOf(result, 'light', 'color.dataviz.sequential.blue.1')).toBe('Step 1 of 9 in the blue sequential scale, lightest to darkest.');
    expect(descriptionOf(result, 'dark', 'color.dataviz.sequential.blue.1')).toBe('Step 1 of 9 in the blue sequential scale, darkest to lightest.');
  });

  it('makes a diverging scale between two families', () => {
    expect(valuesOf(result, 'light', ['color.dataviz.diverging.red-blue.1', 'color.dataviz.diverging.red-blue.5'])).toEqual({
      'color.dataviz.diverging.red-blue.1': '{color.red.70}',
      'color.dataviz.diverging.red-blue.5': '{color.slate.10}',
    });
    expect(descriptionOf(result, 'light', 'color.dataviz.diverging.red-blue.1')).toBe(
      'Step 1 of 9 in the red to blue diverging scale, with the neutral midpoint at step 5.',
    );
  });

  it('describes a categorical color and its label by number and name', () => {
    expect(descriptionOf(result, 'light', 'color.dataviz.categorical.2')).toBe('Chart series color 2 (orange), at 3:1 or more against the canvas.');
    expect(descriptionOf(result, 'light', 'color.dataviz.on-categorical.2')).toBe(
      'Label text inside a fill of chart series color 2 (orange), at 4.5:1 or more.',
    );
  });
});

describe('the band tokens', () => {
  const paths = ['color.signature.band.1', 'color.signature.band.2', 'color.signature.band.3'];
  const colors = [NAVY, { name: 'one', hex: '#445566' }, { name: 'two', hex: '#778899' }];
  const band = (count: number) => build(make(colors.slice(0, count), { blend: 'gradient' }));

  it('are the colors that the brand states, in their order', () => {
    expect(valuesOf(band(3), 'light', paths)).toEqual({
      'color.signature.band.1': '{color.brand.blue}',
      'color.signature.band.2': '{color.brand.one}',
      'color.signature.band.3': '{color.brand.two}',
    });
  });

  it.each([
    [3, 'Stop 1 of 3 in the brand band, which runs blue, one, and two.'],
    [2, 'Stop 1 of 2 in the brand band, which runs blue and one.'],
  ])('name the %i colors in the description', (count, text) => {
    expect(descriptionOf(band(count), 'light', 'color.signature.band.1')).toBe(text);
  });

  it('do not exist when the colors do not blend', () => {
    expect(valuesOf(build(make(colors)), 'light', paths.slice(0, 1))).toEqual({ 'color.signature.band.1': undefined });
  });
});

type Json = ReturnType<Registry['json']>;
/** The stock with another role table, as a template author could write one. */
const stockWith = (tokens: Json[]): Registry => ({
  ...registry,
  json: (file) => (file === 'semantic-roles.json' ? { tokens } : registry.json(file)),
});
const failureOf = (tokens: Json[], brand: readonly { name: string; hex: string }[] = [NAVY]): string => {
  try {
    build(make(brand), stockWith(tokens));
  } catch (error) {
    return error instanceof Error ? error.message : 'not an error';
  }
  return 'no error';
};
const entry = (path: string, light: Json, desc: Json = 'A token.', dark: Json = light) => ({ path, light, dark, desc });

describe('a role table that does not fit the config', () => {
  it('refuses a role letter that no family has', () => {
    expect(failureOf([{ group: 'sequential', roles: ['z'], light: [5], dark: [5], desc: 'd', descDark: 'd' }])).toBe(
      'Unknown role in the semantic role table: z',
    );
  });

  it('refuses a value that is no word of the table and no value decided', () => {
    expect(failureOf([entry('color.a', 'nope')])).toBe('Unknown value in the semantic role table: nope');
  });

  it('refuses a variant with no value for the option that the config has', () => {
    expect(failureOf([entry('color.a', { variant: 'roles.dark', ink: 'white' })])).toBe(
      'The semantic role table has no value for roles.dark as the config has it',
    );
  });

  it('refuses a text color on a fill that the table does not have', () => {
    expect(failureOf([entry('color.fill', 'white'), entry('color.text', { on: ['color.fill', 'color.nowhere'] })])).toContain(
      'color.text is a text color on color.nowhere, which is no token of the table',
    );
  });

  it.each([
    ['sequential', { group: 'sequential', roles: ['p'], light: [5, 10], dark: [5], desc: 'd', descDark: 'd' }],
    ['diverging', { group: 'diverging', from: 'p', to: 'e', light: ['p.5', 'p.10'], dark: ['p.5'], desc: 'd' }],
  ])('refuses a %s scale whose dark theme has fewer steps than its light theme', (_group, table) => {
    expect(failureOf([table])).toContain('light and dark need the same number of steps');
  });

  it('refuses a description variant with no text for the option that the config has', () => {
    expect(failureOf([entry('color.a', 'white', { variant: 'roles.dark', ink: 'text' })])).toBe(
      'The semantic role table has no description of color.a for the config',
    );
  });
});

describe('a role table that lacks tokens that the builder reads', () => {
  it('refuses a table that lacks a warning action state when the brand has a warning color', () => {
    expect(failureOf([entry('color.action.warning.background', 'white')], [NAVY, YELLOW('#F2C94C')])).toBe(
      'The semantic role table has no token color.action.warning.background-hover',
    );
  });

  it('refuses a warning action state that is a text color chosen by contrast', () => {
    const states = ['background-hover', 'background-pressed'];
    const table = [
      entry('color.a', 'white'),
      entry('color.action.warning.background', 'white'),
      ...states.map((name) => entry(`color.action.warning.${name}`, { on: ['color.a'] })),
    ];
    expect(failureOf(table, [NAVY, YELLOW('#F2C94C')])).toBe(
      'The semantic role table gives color.action.warning.background-hover no color of its own',
    );
  });
});

describe('a role table that the config can still fill', () => {
  it('lets a variant stand for a text color chosen by contrast on a fill of the table', () => {
    const text = { variant: 'roles.dark', none: { on: ['color.fill'] } };
    const result = build(make([NAVY]), stockWith([entry('color.fill', 'white'), entry('color.text', text)]));
    expect(valuesOf(result, 'light', ['color.text'])).toEqual({ 'color.text': '{color.slate.90}' });
  });
});

describe('a role table with a variant that names no option', () => {
  it('refuses a variant that names no option of the roles with a dot', () => {
    expect(failureOf([entry('color.a', { variant: 'dark', ink: 'white' })])).toBe(
      'The semantic role table has no value for dark as the config has it',
    );
  });

  it('refuses a description variant that names no option of the roles with a dot', () => {
    expect(failureOf([entry('color.a', 'white', { variant: 'dark', ink: 'text' })])).toBe(
      'The semantic role table has no description of color.a for the config',
    );
  });

  it('leaves a placeholder of a description that has no value as written', () => {
    const result = build(make([NAVY]), stockWith([entry('color.a', 'white', 'Value of {unknown} and {inkLabel}.')]));
    expect(descriptionOf(result, 'light', 'color.a')).toBe('Value of {unknown} and brand ink.');
  });

  it('chooses the text color on a translucent fill by the hex of that fill', () => {
    const result = build(make([NAVY]), stockWith([entry('color.fill', '$scrim'), entry('color.text', { on: ['color.fill'] })]));
    expect(valuesOf(result, 'light', ['color.text'])).toEqual({ 'color.text': '{color.white}' });
  });

  it.each([
    ['background-hover', 'background-pressed'],
    ['background-pressed', 'background-hover'],
  ])('looks at the %s state of a warning action as well as the %s state', (weak, strong) => {
    const table = [
      entry('color.action.warning.background', '$warningBrand'),
      entry(`color.action.warning.${weak}`, 'n.50'),
      entry(`color.action.warning.${strong}`, 'white'),
    ];
    const result = build(make([NAVY, YELLOW('#F2C94C')]), stockWith(table));
    expect(valuesOf(result, 'light', ['color.action.warning.background'])).toEqual({ 'color.action.warning.background': '{color.yellow.20}' });
    expect(result.notes).toEqual([
      'Text on color.brand.yellow and its hover and pressed grades reaches only 3.70:1, below 4.5:1. Warning fills use {color.yellow.20} instead.',
    ]);
  });
});

const ramps = (extra: Record<string, JsonValue>) =>
  buildRamps(normalizeConfig(make([{ name: 'other', hex: '#2557D6' }], extra), { templatePrefix: 'tp' }, registry));

describe('the ramps of the families', () => {
  it('are refused for a family that has neither an anchor nor a brand color of its name', () => {
    const families = FAMILIES.map((f) => (f.name === 'green' ? { name: 'green' } : f));
    expect(() => ramps({ families })).toThrow('config.color.families: family green has no anchor and no brand color of that name');
  });

  it('are refused when the neutral family takes its hue from itself', () => {
    expect(() => ramps({ neutral: { ...NEUTRAL, hueFrom: 'slate' } })).toThrow(
      'config.color.neutral.hueFrom: the neutral family cannot take its hue from itself',
    );
  });
});
