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
  const context = { hexOf: () => '#808080', neutral: 'slate', roles: {}, choices };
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

// Before, a name was left out when its background had the code of a reserved color. The ramp of a family passes near the color of the family, and the
// two are rounded on their own, so the same name was offered by one brand and left out by the next, and a page that used it had no color there. Now
// the design system names the steps that the family of a meaning keeps for itself, and the colors only check that list.
const COLORS: Readonly<Record<string, string>> = { 'color.yellow.20': '#E7C23D', 'color.yellow.80': '#363112', 'color.slate.90': '#101010' };
const contextAt = (solid: string, steps: readonly number[]) => ({
  hexOf: (_mode: string, path: string) => (path === 'color.status.warning.solid' ? solid : (COLORS[path] ?? '#FFFFFF')),
  neutral: 'slate',
  roles: { warning: 'yellow', accent: 'violet' },
  choices: { ...choices, steps: [20, 80], reserved: { warning: { steps, colors: ['color.status.warning.solid'] } } },
});

it.each([
  ['on the step', '#E7C23D'],
  ['one unit from the step', '#E6C13C'],
  ['far from every step', '#00AA00'],
])('leaves out the steps that the family of a meaning keeps, wherever the color of the meaning lies: %s', (_, solid) => {
  const palette = choosePalette(['yellow', 'violet'], contextAt(solid, [20, 80]));
  expect(palette.offered).toEqual(['violet-20', 'violet-80']);
  expect(palette.excluded.map(({ name }) => name)).toEqual(['yellow-20', 'yellow-80']);
});

it('offers every step of a family that has no meaning, also one that has the color of a meaning of another family', () => {
  const sameAsViolet = { ...contextAt('#FFFFFF', [20, 80]) };
  expect(choosePalette(['violet'], sameAsViolet).offered).toEqual(['violet-20', 'violet-80']);
});

it.each([
  ['the same code', '#E7C23D', ['yellow-20 light', 'yellow-80 dark']],
  ['a code two units away', '#E5C03B', ['yellow-20 light', 'yellow-80 dark']],
  ['a code three units away, which a person can tell apart side by side', '#E4C23D', []],
])('names an offered name that has the color of a meaning of its own family, so a test can keep the list of steps right: %s', (_, solid, clashes) => {
  expect(choosePalette(['yellow'], contextAt(solid, [])).clashes).toEqual(clashes);
});
