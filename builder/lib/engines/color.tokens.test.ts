import { describe, expect, it } from 'vitest';
import { buildRamps } from './color-ramps.tokens.ts';
import type { Registry } from './registry.ts';
import { normalizeConfig } from './config.ts';
import type { JsonValue } from '../../pipeline/schemas.ts';
import { registry, FAMILIES, NEUTRAL, make, build, NAVY, valuesOf, descriptionOf } from '../../fixtures/semantic-colors.ts';

const YELLOW = (hex: string) => ({ name: 'yellow', hex });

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
