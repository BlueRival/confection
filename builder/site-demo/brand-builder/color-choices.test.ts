import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import type { Brand } from './brand-file.ts';
import { readBrand, valueAt } from './brand-file.ts';
import { choicesOf, purposesFor, removed, resized, sameChoices, withChoices, withPurpose } from './color-choices.ts';
import { changed, NEW_BRAND } from './color-source.ts';

const BRANDS = path.resolve(import.meta.dirname, '..', '..', '..', 'site', 'pages', 'overview', 'public', 'brands');
const NAVY = '#0B2545';
const GOLD = '#B8860B';
const RED = '#B3261E';
const brandWith = (color: Brand): Brand => ({ name: 'Harbor', color });
const TWO = brandWith({ seeds: { from: 'keys', keys: [{ hex: NAVY, name: 'navy' }, { hex: GOLD }] } });
const main = { purpose: 'main', hex: NAVY } as const;
const second = { purpose: 'second', hex: GOLD } as const;
const page = { purpose: 'page', hex: '#FFFFFF' } as const;
const SHOWN = { page: '#FAFAF7', text: '#1E1D17', brand: NAVY, primary: NAVY, accent: '' };

describe('the colors that a visitor gives', () => {
  it.each(fs.readdirSync(BRANDS))('are written back to %s as they were read', (file) => {
    const read = readBrand(fs.readFileSync(path.join(BRANDS, file), 'utf8'));
    const brand = 'brand' in read ? read.brand : {};
    const choices = choicesOf(brand);
    expect(choices.length).toBeGreaterThan(0);
    expect(sameChoices(choicesOf(withChoices(brand, choices)), choices)).toBe(true);
  });

  it('make the second brand color the color of the accent, and keep its name', () => {
    const [first = main, other = second] = choicesOf(TWO);
    expect([first.purpose, other.purpose]).toEqual(['main', 'other']);
    const brand = withChoices(TWO, [first, { ...other, purpose: 'second' }]);
    expect(valueAt(brand, 'color.roles')).toEqual({ accent: 'seed:2' });
    expect(valueAt(brand, 'color.seeds.keys')).toEqual([{ hex: NAVY, name: 'navy' }, { hex: GOLD }]);
  });

  it('take the other jobs of a brand color along when the colors move', () => {
    const brand = brandWith({
      seeds: { from: 'keys', keys: [{ hex: NAVY }, { hex: GOLD }, { hex: RED }] },
      roles: { error: 'seed:3', warning: 'seed:2' },
    });
    expect(valueAt(withChoices(brand, removed(choicesOf(brand), 1)), 'color.roles')).toEqual({ error: 'seed:2' });
  });

  it('do not point the accent at a gray, which has no color to make buttons from', () => {
    expect(valueAt(withChoices(NEW_BRAND, [main, { purpose: 'second', hex: '#666666' }]), 'color.roles')).toBeUndefined();
  });

  it('write a color for one place as an exact color, and take it away again', () => {
    const brand = withChoices(NEW_BRAND, [page, main]);
    expect(valueAt(brand, 'color.palette.light')).toEqual({ page: '#FFFFFF' });
    expect(valueAt(brand, 'color.seeds.keys')).toEqual([{ hex: NAVY }]);
    expect(valueAt(withChoices(brand, [main]), 'color.palette')).toBeUndefined();
  });

  it('drop the made second color once the brand has one of its own', () => {
    const made = changed(NEW_BRAND, 'color.harmony', 'triadic');
    expect(valueAt(withChoices(made, [main]), 'color.harmony')).toBe('triadic');
    expect(valueAt(withChoices(made, [main, second]), 'color.harmony')).toBeUndefined();
  });

  it('can be exact colors only', () => {
    const brand = withChoices(TWO, [{ purpose: 'button', hex: NAVY }, page]);
    expect(valueAt(brand, 'color.seeds')).toBeUndefined();
    expect(valueAt(brand, 'color.palette.light')).toEqual({ page: '#FFFFFF', primary: NAVY });
  });
});

describe('the purpose of a color', () => {
  it('goes to one color at a time: two colors swap', () => {
    expect(withPurpose([main, second], 1, 'main').map(({ purpose }) => purpose)).toEqual(['second', 'main']);
    expect(withPurpose([main, second, page], 2, 'other').map(({ purpose }) => purpose)).toEqual(['main', 'second', 'other']);
  });

  it('leaves a main brand color', () => {
    expect(withPurpose([main, second], 0, 'page').map(({ purpose }) => purpose)).toEqual(['page', 'main']);
    expect(purposesFor([main], 0)).toEqual(['main', 'button']);
    expect(purposesFor([main, page], 1)).toEqual(expect.arrayContaining(['main', 'second', 'text', 'other']));
  });
});

describe('the number of colors', () => {
  it('grows by a color for the next purpose, as it looks now', () => {
    const colors = resized([main], 4, SHOWN);
    expect(colors.map(({ purpose }) => purpose)).toEqual(['main', 'second', 'page', 'text']);
    expect(colors[1]?.hex).toMatch(/^#[0-9A-F]{6}$/u);
    expect(colors.slice(2).map(({ hex }) => hex)).toEqual([SHOWN.page, SHOWN.text]);
    expect(new Set(resized([main], 8, SHOWN).map(({ purpose }) => purpose)).size).toBe(8);
  });

  it('shrinks from the end, and keeps a color for the buttons', () => {
    expect(resized([main, second, page], 1, SHOWN)).toEqual([main]);
    expect(resized([page, main], 1, SHOWN)).toEqual([main]);
    expect(removed([main], 0)).toEqual([main]);
  });
});
