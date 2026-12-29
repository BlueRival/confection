import { describe, expect, it } from 'vitest';
import { PALETTE_COLORS } from '../../config/names.ts';
import { valueAt } from './brand-file.ts';
import type { Brand } from './brand-file.ts';
import { clashesOf, MADE_LABELS, madeColors, madeWith } from './made-colors.ts';

const palette = {
  page: '#FFFFFF',
  surface: '#FFFFFF',
  raised: '#FFFFFF',
  quiet: '#F1F3F5',
  brand: '#0B2545',
  text: '#1A1D22',
  mutedText: '#555B66',
  line: '#D5D9E0',
  outline: '#6B7280',
  primary: '#2557D6',
  onPrimary: '#FFFFFF',
  selected: '#E3ECFF',
  accent: '#B45309',
  success: '#157F3B',
  warning: '#A16207',
  error: '#C8102E',
  info: '#1D4ED8',
};
const stated = (brand: Brand, mode = 'light') => valueAt(brand, `color.palette.${mode}`);
// A visitor who started with a brand file that states no color of the pages, where nothing else is said.
const fresh = (brand: Brand) => ({ brand, began: {} });
const one = (brand: Brand, name: string, colors = palette) => madeColors(fresh(brand), 'light', colors).find((color) => color.name === name);

const withMade = madeWith(() => palette, {});
// The palette of light pages, with every color stated, and set by the visitor.
const ALL = { mode: 'light', stated: new Set<string>(PALETTE_COLORS), yours: new Set<string>(PALETTE_COLORS) } as const;
/** The warning about one color of a brand file that the visitor has not changed. */
const clashOn = (brand: Brand, colors: Readonly<Record<string, string>>, name: string, mode: 'light' | 'dark' = 'light') =>
  madeColors({ brand, began: brand }, mode, colors).find((color) => color.name === name)?.clash;

describe('the colors that confection makes', () => {
  it('are listed with a name for each, in the order of the brand file', () => {
    const colors = madeColors(fresh({}), 'light', palette);
    expect(colors.map(({ name }) => name)).toEqual([...PALETTE_COLORS]);
    expect(colors.map(({ label }) => label)).toEqual(Object.values(MADE_LABELS));
    expect(new Set(colors.map(({ label }) => label)).size).toBe(PALETTE_COLORS.length);
    expect(colors.every(({ changed, clash }) => !changed && clash === undefined)).toBe(true);
  });

  it('are empty until there is a preview', () => {
    expect(madeColors(fresh({}), 'dark', {}).map(({ hex }) => hex)).toEqual(PALETTE_COLORS.map(() => ''));
  });

  it('are marked when the visitor set them, in that mode only', () => {
    const brand = withMade({}, { mode: 'light', name: 'page' }, '#FFFDF5');
    expect(stated(brand)).toEqual({ page: '#FFFDF5' });
    expect(one(brand, 'page')?.changed).toBe(true);
    expect(one(brand, 'text')?.changed).toBe(false);
    expect(madeColors(fresh(brand), 'dark', palette).some(({ changed }) => changed)).toBe(false);
  });

  it('are made by confection again when the visitor says so', () => {
    const brand = withMade({ shape: { corners: 4 } }, { mode: 'dark', name: 'text' }, '#FFFFFF');
    expect(withMade(brand, { mode: 'dark', name: 'text' }, undefined)).toEqual({ shape: { corners: 4 } });
  });

  it('state the main buttons with the text on them, and let both go together', () => {
    const brand = withMade({}, { mode: 'light', name: 'onPrimary' }, '#000000');
    expect(stated(brand)).toEqual({ primary: '#2557D6', onPrimary: '#000000' });
    expect(withMade(brand, { mode: 'light', name: 'onPrimary' }, undefined)).toEqual({});
    expect(withMade(brand, { mode: 'light', name: 'primary' }, undefined)).toEqual({});
  });

  it('keep the color of the main buttons that the visitor set, when the text on them is made again', () => {
    const own = withMade({}, { mode: 'light', name: 'primary' }, '#AA0000');
    const both = withMade(own, { mode: 'light', name: 'onPrimary' }, '#FFFFFF');
    expect(stated(both)).toEqual({ primary: '#AA0000', onPrimary: '#FFFFFF' });
    expect(stated(withMade(both, { mode: 'light', name: 'onPrimary' }, undefined))).toEqual({ primary: '#AA0000' });
  });
});

describe('a color that the visitor set', () => {
  it.each([
    [
      'text',
      '#C9CED6',
      'Main text (#C9CED6) is hard to read on the page background, cards and fields, menus and dialogs, shaded areas and selected items.',
    ],
    ['page', '#30343B', 'Main text and hints and captions are hard to read on the page background you set (#30343B).'],
    ['onPrimary', '#9DB7F5', 'Text on main buttons (#9DB7F5) is hard to read on the main buttons.'],
    [
      'primary',
      '#9DB7F5',
      'Text on main buttons is hard to read on the main buttons you set (#9DB7F5). Main buttons (#9DB7F5) are hard to see on the page background.',
    ],
    ['outline', '#E5E7EB', 'Field borders (#E5E7EB) are hard to see on the page background and cards and fields.'],
    ['error', '#FFD6D6', 'Error messages (#FFD6D6) are hard to see on the page background.'],
  ])('says why %s as %s may not work with the others', (name, hex, clash) => {
    const brand = withMade({}, { mode: 'light', name }, hex);
    expect(one(brand, name, { ...palette, [name]: hex })?.clash).toContain(clash);
  });

  it('says nothing when it works, and nothing about a color that confection made', () => {
    const fine = withMade({}, { mode: 'light', name: 'text' }, '#000000');
    expect(one(fine, 'text', { ...palette, text: '#000000' })?.clash).toBeUndefined();
    const pale = { ...palette, text: '#C9CED6' };
    expect(one({}, 'text', pale)?.clash).toBeUndefined();
    expect(one(withMade({}, { mode: 'light', name: 'text' }, '#C9CED6'), 'page', pale)?.clash).toBeUndefined();
  });

  it('names every pair that fails, for both colors of the pair, in one sentence for each kind of pair', () => {
    const clashes = clashesOf({ ...palette, text: '#C9CED6' }, ALL);
    expect(clashes.get('text')).toHaveLength(1);
    expect(clashes.get('page')).toEqual(['Main text is hard to read on the page background you set (#FFFFFF).']);
    expect(clashesOf({ ...palette, page: '#30343B' }, ALL).get('page')).toHaveLength(2);
    expect([...clashes.keys()].toSorted((a, b) => a.localeCompare(b, 'en'))).toEqual(['page', 'quiet', 'raised', 'selected', 'surface', 'text']);
    expect(clashesOf(palette, ALL).size).toBe(0);
  });

  it('is not checked against a color that is missing or is no color code', () => {
    expect(clashesOf({ text: '#FFFFFF' }, ALL).size).toBe(0);
    expect(clashesOf({ text: 'white', page: '#FFFFFF' }, ALL).size).toBe(0);
  });
});

describe('a color of the brand file that the visitor started with', () => {
  // A theme that states the colors of its pages, one of them hard to read on: its dark page background.
  const theme: Brand = { color: { palette: { light: { page: '#30343B', surface: '#ffffff', warning: '#A16207' } } } };
  const shown = { ...palette, page: '#30343B' };
  const colorsOf = (brand: Brand) => madeColors({ brand, began: theme }, 'light', shown);
  const named = (brand: Brand, name: string) => colorsOf(brand).find((color) => color.name === name);
  const fromTheme = madeWith(() => shown, theme);

  it('is not marked as changed, in whatever letters its code is written', () => {
    expect(colorsOf(theme).some(({ changed }) => changed)).toBe(false);
    expect(named({ color: { palette: { light: { surface: '#FFFFFF' } } } }, 'surface')?.changed).toBe(false);
  });

  it('is named when it is hard to read on, in words that do not say that the visitor set it', () => {
    expect(named(theme, 'page')?.clash).toContain('Main text and hints and captions are hard to read on the page background (#30343B).');
    expect(colorsOf(theme).some(({ clash }) => clash?.includes('you set') === true)).toBe(false);
  });

  it('is marked once the visitor changes it, and the others are not', () => {
    const own = fromTheme(theme, { mode: 'light', name: 'page' }, '#2A2D33');
    expect(
      colorsOf(own)
        .filter(({ changed }) => changed)
        .map(({ name }) => name),
    ).toEqual(['page']);
    const clash = madeColors({ brand: own, began: theme }, 'light', { ...shown, page: '#2A2D33' }).find(({ name }) => name === 'page')?.clash;
    expect(clash).toContain('Main text and hints and captions are hard to read on the page background you set (#2A2D33).');
  });

  it('comes back when the visitor restores it', () => {
    const own = fromTheme(theme, { mode: 'light', name: 'page' }, '#2A2D33');
    expect(fromTheme(own, { mode: 'light', name: 'page' }, undefined)).toEqual(theme);
  });

  it('is not there for a color that the file did not state: restoring that one lets confection make it again', () => {
    const own = fromTheme(theme, { mode: 'light', name: 'line' }, '#AABBCC');
    expect(named(own, 'line')?.changed).toBe(true);
    expect(fromTheme(own, { mode: 'light', name: 'line' }, undefined)).toEqual(theme);
  });

  it('keeps the color of the main buttons that came with the text on them, when that text is restored', () => {
    const both: Brand = { color: { palette: { light: { primary: '#AA0000', onPrimary: '#FFFFFF' } } } };
    const from = madeWith(() => palette, both);
    const own = from(both, { mode: 'light', name: 'onPrimary' }, '#FFEEEE');
    expect(from(own, { mode: 'light', name: 'onPrimary' }, undefined)).toEqual(both);
  });
});

describe('a fill on the page: buttons and the four kinds of messages', () => {
  // The warning yellow that confection makes has a contrast of 1.7 with a white page. The dark text on it carries it: its shape only has to show.
  const made = { ...palette, warning: '#E6C13B' };
  const page: Brand = { color: { palette: { light: { page: '#FFFFFF' } } } };

  it('is held to the contrast that the build itself asks of a fill, so the warning yellow on a white page is not named', () => {
    expect(madeColors({ brand: page, began: page }, 'light', made).some(({ clash }) => clash !== undefined)).toBe(false);
    expect(clashesOf(made, { mode: 'light', stated: new Set(['page']), yours: new Set() }).size).toBe(0);
    const both: Brand = { color: { palette: { light: { page: '#FFFFFF', warning: '#E6C13B', success: '#34C759' } } } };
    expect(madeColors({ brand: both, began: both }, 'light', { ...made, success: '#34C759' }).some(({ clash }) => clash !== undefined)).toBe(false);
  });

  it('is named when its shape does not show on the page', () => {
    const pale: Brand = { color: { palette: { light: { page: '#FFFFFF', warning: '#FFF9E0' } } } };
    const colors = { ...palette, warning: '#FFF9E0' };
    expect(clashOn(pale, colors, 'warning')).toBe('Warning messages (#FFF9E0) are hard to see on the page background.');
    expect(clashOn(pale, colors, 'page')).toBe('Warning messages are hard to see on the page background (#FFFFFF).');
  });

  it('needs more contrast on dark pages, as the build gives it there', () => {
    const colors = { ...palette, page: '#121212', surface: '#121212', text: '#FFFFFF', mutedText: '#B8B8B8', outline: '#8F9099', accent: '#3A2F55' };
    const accent = { accent: '#3A2F55' };
    expect(clashOn({ color: { palette: { dark: accent } } }, colors, 'accent', 'dark')).toBe(
      'Accent buttons (#3A2F55) are hard to see on the page background.',
    );
    expect(clashOn({ color: { palette: { light: accent } } }, { ...palette, ...accent }, 'accent')).toBeUndefined();
  });

  it('needs the contrast of a shape when it is a stated color of main buttons or errors, which the focus ring and the border of a field take', () => {
    const colors = { ...palette, primary: '#F2A33A', onPrimary: '#1A1D22', error: '#FF9A9C' };
    const own: Brand = { color: { palette: { light: { page: '#FFFFFF', primary: '#F2A33A', onPrimary: '#1A1D22', error: '#FF9A9C' } } } };
    expect(clashOn(own, colors, 'primary')).toBe('Main buttons (#F2A33A) are hard to see on the page background.');
    expect(clashOn(own, colors, 'error')).toBe('Error messages (#FF9A9C) are hard to see on the page background.');
    // Made by confection, the same colors are fills only, and the page is not held to them.
    expect(madeColors({ brand: page, began: page }, 'light', colors).some(({ clash }) => clash !== undefined)).toBe(false);
  });

  it('leaves the page background answerable for the text and the field borders on it', () => {
    const dark: Brand = { color: { palette: { light: { page: '#30343B' } } } };
    expect(clashOn(dark, { ...made, page: '#30343B' }, 'page')).toBe(
      'Main text and hints and captions are hard to read on the page background (#30343B). Field borders are hard to see on the page background (#30343B).',
    );
  });
});
