import { describe, expect, it } from 'vitest';
import { textAt, valueAt } from './brand-file.ts';
import type { Brand } from './brand-file.ts';
import { NEW_BRAND } from './new-brand.ts';
import { canList, MOST_COLORS, withColor, withColorAt, withColorMoved, withColors, withNextColor, withoutColor, yourColors } from './your-colors.ts';

const three: Brand = {
  color: {
    seeds: { from: 'keys', keys: [{ hex: '#111111' }, { hex: '#222222', name: 'sea' }, { hex: '#333333' }] },
    roles: { success: 'seed:2', error: 'seed:3', accent: 'sea', info: 'blue' },
  },
};
const listed: Brand = { color: { brand: [{ hex: '#AA0000', name: 'red' }], families: [] } };
const colorsOf = (brand: Brand) => yourColors(brand).colors;
const full = Array.from({ length: MOST_COLORS }).reduce<Brand>((brand) => withNextColor(brand), { color: { seeds: { from: 'keys', keys: [] } } });

describe('the colors of a visitor', () => {
  it('are the key colors of the brand file, the main one first', () => {
    expect(yourColors(NEW_BRAND)).toEqual({ way: 'keys', colors: ['#2557D6'] });
    expect(colorsOf(three)).toEqual(['#111111', '#222222', '#333333']);
  });

  it.each([
    [listed, 'listed', ['#AA0000'], false],
    [{ color: { seeds: { from: 'logo', logo: './logo.svg' } } }, 'logo', [], true],
    [{ color: { palette: { light: { page: '#FFFFFF' } } } }, 'none', [], true],
    [{}, 'none', [], true],
  ])('are read from a brand file that gives its colors another way: %j', (brand, way, colors, lists) => {
    expect(yourColors(brand)).toEqual({ way, colors });
    expect(canList(brand)).toBe(lists);
  });

  it('get one more, which differs from those that are there', () => {
    const more = withNextColor(withNextColor(NEW_BRAND));
    expect(new Set(colorsOf(more)).size).toBe(3);
    expect(colorsOf(withColor(three, '#444444'))).toEqual(['#111111', '#222222', '#333333', '#444444']);
  });

  it('are never more than a brand file holds', () => {
    expect(colorsOf(full)).toHaveLength(MOST_COLORS);
    expect(new Set(colorsOf(full)).size).toBe(MOST_COLORS);
    expect(withNextColor(full)).toBe(full);
  });

  it('start a list in a brand file that had none, and replace the logo of one', () => {
    expect(valueAt(withColor({ shape: { corners: 4 } }, '#444444'), 'color.seeds')).toEqual({ from: 'keys', keys: [{ hex: '#444444' }] });
    expect(valueAt(withColor({ color: { seeds: { from: 'logo', logo: './a.svg' } } }, '#444444'), 'color.seeds')).toEqual({
      from: 'keys',
      keys: [{ hex: '#444444' }],
    });
  });

  it('change one by one, also in a brand file that lists its families', () => {
    expect(colorsOf(withColorAt(three, 1, '#ABCDEF'))).toEqual(['#111111', '#ABCDEF', '#333333']);
    expect(textAt(withColorAt(three, 1, '#ABCDEF'), 'color.seeds.keys.1.name')).toBe('sea');
    expect(colorsOf(withColorAt(listed, 0, '#00AA00'))).toEqual(['#00AA00']);
    expect(withColorAt(three, 7, '#ABCDEF')).toBe(three);
  });

  it('lose one, and the roles that pointed at the others follow them', () => {
    const fewer = withoutColor(three, 1);
    expect(colorsOf(fewer)).toEqual(['#111111', '#333333']);
    expect(valueAt(fewer, 'color.roles')).toEqual({ error: 'seed:2', info: 'blue' });
    expect(valueAt(withoutColor(three, 2), 'color.roles')).toEqual({ success: 'seed:2', accent: 'sea', info: 'blue' });
  });

  it('keep the last one, and ignore a color that is not there', () => {
    expect(withoutColor(NEW_BRAND, 0)).toBe(NEW_BRAND);
    expect(withoutColor(three, 3)).toBe(three);
  });

  it('get a new main color, which moves to the front with its name and without its roles, which the build takes for no main color', () => {
    const turned = withColorMoved(three, 2, 0);
    expect(colorsOf(turned)).toEqual(['#333333', '#111111', '#222222']);
    expect(textAt(turned, 'color.seeds.keys.2.name')).toBe('sea');
    expect(valueAt(turned, 'color.roles')).toEqual({ success: 'seed:3', accent: 'sea', info: 'blue' });
    expect(valueAt(withColorMoved(three, 1, 0), 'color.roles')).toEqual({ error: 'seed:3', info: 'blue' });
  });

  it('move to any place of the order, down as well as up, and the roles follow', () => {
    const down = withColorMoved(three, 0, 2);
    expect(colorsOf(down)).toEqual(['#222222', '#333333', '#111111']);
    expect(valueAt(down, 'color.roles')).toEqual({ error: 'seed:2', info: 'blue' });
    expect(colorsOf(withColorMoved(three, 0, 1))).toEqual(['#222222', '#111111', '#333333']);
    expect(colorsOf(withColorMoved(three, 2, 1))).toEqual(['#111111', '#333333', '#222222']);
    expect(valueAt(withColorMoved(three, 2, 1), 'color.roles')).toEqual({ success: 'seed:3', error: 'seed:2', accent: 'sea', info: 'blue' });
  });

  it.each([
    [0, 0],
    [3, 0],
    [0, 3],
    [-1, 1],
    [1, 1.5],
  ])('stay as they are when a move from %d to %d is no move or names a place that is not there', (from, to) => {
    expect(withColorMoved(three, from, to)).toBe(three);
  });

  it('are replaced by those of a logo, in capital letters and no more than a file holds', () => {
    const fromLogo = withColors(three, ['#0b5fa5', '#f2a33a']);
    expect(yourColors(fromLogo)).toEqual({ way: 'keys', colors: ['#0B5FA5', '#F2A33A'] });
    expect(valueAt(fromLogo, 'color.roles')).toBeUndefined();
    expect(yourColors(withColors(listed, ['#0b5fa5']))).toEqual({ way: 'keys', colors: ['#0B5FA5'] });
    expect(
      colorsOf(
        withColors(
          three,
          Array.from({ length: 12 }, (_, index) => `#0000${index + 10}`),
        ),
      ),
    ).toHaveLength(MOST_COLORS);
    expect(withColors(three, [])).toBe(three);
  });
});
