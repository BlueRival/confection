// A brand gives as many of its colors as it has: one key color, a whole palette, or anything between. Each builds a whole library of colors that can be read.
import { describe, expect, it } from 'vitest';
import { parseConfig } from '../../config/parse-config.ts';
import type { JsonValue } from '../../pipeline/schemas.ts';
import { STOCK_FOLDER } from '../../pipeline/stock-folder.ts';
import { parseTokenRoles } from '../../pipeline/token-roles.ts';
import { contrast } from './color.ts';
import { checkContrast, generateTokens } from './index.ts';
import { registryOf } from './stock-registry.ts';
import { loadMode, resolveColor } from './tokens.ts';

const registry = registryOf(STOCK_FOLDER);
const tokenRoles = parseTokenRoles(registry.text('token-roles.json'));
const build = (color: Record<string, JsonValue>) => {
  const { files } = generateTokens(parseConfig({ color }), { templatePrefix: 'cf', prefix: 'cf', registry, tokenRoles });
  const maps = { light: loadMode(files, 'light'), dark: loadMode(files, 'dark') };
  return {
    hex: (mode: 'light' | 'dark', path: string): string => resolveColor(`color.${path}`, maps[mode]).hex.toUpperCase(),
    failures: checkContrast(files, tokenRoles),
  };
};

const seeds = { from: 'keys', keys: [{ hex: '#1F6F54' }] };
const CREAM = { page: '#FBF6EA', surface: '#FFFDF7', text: '#33291A', primary: '#8A3B1C' };
const WHOLE = {
  page: '#F6F7F9',
  surface: '#FFFFFF',
  raised: '#FFFFFF',
  quiet: '#EEF1F4',
  brand: '#10243E',
  text: '#16202C',
  mutedText: '#4C5968',
  line: '#D5DBE2',
  outline: '#6F7C8A',
  primary: '#0B5CAD',
  onPrimary: '#FFFFFF',
  selected: '#DCEBFA',
  accent: '#7A3E9D',
  success: '#1B7F4B',
  warning: '#F2B705',
  error: '#B3261E',
  info: '#0A7285',
};

const BRANDS: readonly (readonly [string, Record<string, JsonValue>])[] = [
  ['one key color', { seeds }],
  ['a main color and nothing else', { palette: { light: { primary: '#8A3B1C' } } }],
  ['a page color and nothing else', { palette: { light: { page: '#FBF6EA' } } }],
  ['a text color and nothing else', { palette: { light: { text: '#33291A' } } }],
  ['four colors', { palette: { light: CREAM } }],
  ['a key color and an exact dark page', { seeds, palette: { dark: { page: '#0B1020' } } }],
  ['colors of the dark theme alone', { palette: { dark: { page: '#0B1020', primary: '#8FB8FF' } } }],
  [
    'a main color with a second color that is nearly gray',
    { palette: { light: { primary: '#6750A4', accent: '#625B71' }, dark: { accent: '#CCC2DC' } } },
  ],
  ['a black main color and no other', { palette: { light: { primary: '#000000', page: '#FFFFFF' } } }],
  ['a second color that is also the color of information', { palette: { light: { primary: '#7A3E9D', accent: '#0A7285', info: '#0A7285' } } }],
  ['a red main color that is also the color of errors', { palette: { light: { primary: '#B3261E', error: '#B3261E' } } }],
  ['a whole palette of the light theme', { palette: { light: WHOLE } }],
];

describe.each(BRANDS)('a brand that gives %s', (_, color) => {
  it('has every color of both themes, and each can be read where it is used', () => {
    expect(build(color).failures).toEqual([]);
  });
});

/** Has more red than blue. */
const isWarm = (color: string): boolean => Number.parseInt(color.slice(1, 3), 16) > Number.parseInt(color.slice(5, 7), 16);

describe('what a brand does not state', () => {
  it('follows from the text and the page that it states, so a warm brand has warm lines', () => {
    const { hex } = build({ palette: { light: CREAM } });
    expect(['border.subtle', 'border.strong', 'text.secondary', 'background.surface-subtle'].map((path) => isWarm(hex('light', path)))).toEqual(
      Array.from({ length: 4 }, () => true),
    );
    expect(['background.surface', 'text.secondary', 'border.subtle'].map((path) => isWarm(hex('dark', path)))).toEqual([true, true, true]);
  });

  it('keeps a whole palette as it is, status colors included', () => {
    const { hex } = build({ palette: { light: WHOLE } });
    const exact = {
      'background.canvas': WHOLE.page,
      'text.secondary': WHOLE.mutedText,
      'action.primary.background': WHOLE.primary,
      'action.accent.background': WHOLE.accent,
      'status.success.solid': WHOLE.success,
      'status.warning.solid': WHOLE.warning,
      'status.error.solid': WHOLE.error,
      'status.info.solid': WHOLE.info,
    };
    expect(Object.fromEntries(Object.keys(exact).map((path) => [path, hex('light', path)]))).toEqual(exact);
  });

  it('has a main color in the dark theme that shows on the dark page', () => {
    const { hex } = build({ palette: { light: CREAM } });
    expect(contrast(hex('dark', 'action.primary.background'), hex('dark', 'background.canvas'))).toBeGreaterThan(3);
  });
});
