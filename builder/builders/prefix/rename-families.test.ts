import { describe, expect, it } from 'vitest';
import { hasRenames, renameFamilies, renamesOf } from './rename-families.ts';

const RENAMES = { blue: 'teal', red: 'blue' };

describe('renameFamilies', () => {
  it.each([
    ['a color token with dots', 'color.blue.60', 'color.teal.60'],
    ['a color token with dashes', '--cf-color-blue-60', '--cf-color-teal-60'],
    ['a family and a grade as a word', 'blue-5', 'teal-5'],
    ['the brand anchor of a family', 'color-brand-blue', 'color-brand-teal'],
    ['a scale of one family', 'sequential-blue-3', 'sequential-teal-3'],
    ['a scale between two families', 'diverging-red-blue', 'diverging-blue-teal'],
    ['two names that swap, in one pass', 'color-red-50 color-blue-50', 'color-blue-50 color-teal-50'],
  ])('renames %s', (_what, from, to) => {
    expect(renameFamilies(from, RENAMES)).toBe(to);
  });

  it.each([
    ['a sentence', 'The blue button'],
    ['a grade that does not exist', 'color-blue-55'],
    ['a family inside a longer name', 'sky-blue-60x'],
  ])('leaves %s as it is', (_what, text) => {
    expect(renameFamilies(text, RENAMES)).toBe(text);
  });

  it('gives the text back when no family has another name', () => {
    expect(renameFamilies('color-blue-60', { blue: 'blue' })).toBe('color-blue-60');
  });
});

describe('hasRenames', () => {
  it.each([
    [{}, false],
    [{ blue: 'blue' }, false],
    [RENAMES, true],
  ])('%o: %s', (renames, expected) => {
    expect(hasRenames(renames)).toBe(expected);
  });
});

describe('renamesOf', () => {
  it('reads the families of the engine data', () => {
    expect(renamesOf({ families: RENAMES, other: 1 })).toEqual(RENAMES);
  });

  it('refuses data with no families', () => {
    expect(() => renamesOf({})).toThrow();
  });
});
