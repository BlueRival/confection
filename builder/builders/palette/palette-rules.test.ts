import { expect, it } from 'vitest';
import { PALETTE_CHOICES_FILE, parsePaletteChoices } from '../../boundaries/palette-choices.ts';
import { registryOf } from '../../lib/engines/stock-registry.ts';
import { STOCK_FOLDER } from '../../pipeline/stock-folder.ts';
import { buildPalette } from './build-palette.ts';
import { choosePalette, pickInk } from './palette-rules.ts';

const choicesText = registryOf(STOCK_FOLDER).text(PALETTE_CHOICES_FILE);
const choices = parsePaletteChoices(choicesText);

const family = (name: string) => ({ name });

it('stops when no ink can be read on a background', () => {
  const context = { hexOf: () => '#808080', neutral: 'slate', choices };
  expect(() => pickInk('#777777', 4.5, 'light', context)).toThrow('No ink reaches 4.5:1 on #777777');
});

it('stops at token data that lacks a color of the palette, and names the color', () => {
  const fam = {
    error: family('red'),
    primary: family('blue'),
    visited: family('purple'),
    success: family('green'),
    warning: family('yellow'),
    accent: family('pink'),
    info: family('cyan'),
    neutral: family('slate'),
  };
  const data = { fam, hex: {}, families: {}, hexLight: {}, hexDark: {}, theme: { default: 'light' } };
  expect(() => buildPalette(data, { prefix: 'zz', choicesText })).toThrow(/^The palette needs the color color\.\S+, and the tokens do not have it$/);
});

// The ramp of a family passes through the color of the family, and the two are rounded on their own: they differ by a unit in one brand and by none
// in another. Before, the names were compared digit for digit, so the same name was offered by one brand and left out by the next.
const COLORS: Readonly<Record<string, string>> = { 'color.yellow.20': '#E7C23D', 'color.yellow.80': '#363112', 'color.slate.90': '#101010' };
const reservedAt = (solid: string) => ({
  hexOf: (_mode: string, path: string) => (path === 'color.status.warning.solid' ? solid : (COLORS[path] ?? '#FFFFFF')),
  neutral: 'slate',
  choices: { ...choices, steps: [20, 80], reserved: ['color.status.warning.solid'] },
});
const leftOut = (solid: string): readonly string[] => choosePalette(['yellow'], reservedAt(solid)).excluded.map(({ name }) => name);

it.each([
  ['the same code', '#E7C23D'],
  ['a code one unit away', '#E6C13C'],
  ['a code two units away', '#E5C03B'],
])('leaves out a name whose background is a reserved color with %s', (_, solid) => {
  expect(leftOut(solid)).toEqual(['yellow-20', 'yellow-80']);
});

it('offers a name whose background is three units from a reserved color: a person can tell them apart side by side', () => {
  expect(leftOut('#E4C23D')).toEqual([]);
});
