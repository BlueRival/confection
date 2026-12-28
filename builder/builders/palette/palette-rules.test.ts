import { expect, it } from 'vitest';
import { PALETTE_CHOICES_FILE, parsePaletteChoices } from '../../boundaries/palette-choices.ts';
import { registryOf } from '../../lib/engines/stock-registry.ts';
import { STOCK_FOLDER } from '../../pipeline/stock-folder.ts';
import { buildPalette } from './build-palette.ts';
import { pickInk } from './palette-rules.ts';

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
