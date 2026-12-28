// The colors of a brand as a list: each once, with every use.
import { describe, expect, it } from 'vitest';
import { colorList } from './color-list.ts';

const FACTS = {
  families: [
    { name: 'sea', hex: '#006688' },
    { name: 'violet', hex: '#7030C0' },
  ],
  stated: ['#C8102E', '#006688', '#111122'],
  palette: { page: '#FFFFFF', surface: '#FFFFFF', primary: '#006688', accent: '', selected: '#ABCDEF', visited: '#5528A0' },
  scales: { white: '#FFFFFF', blue: { 5: '#EEF8FF', 60: '#006688' }, pink: { 70: '#5528A0' }, brand: { sea: '#006688' }, chart: { light: {} } },
  renamed: { blue: 'sea', pink: 'violet' },
};
const { main, used: rest, others } = colorList(FACTS);
const used = [...main, ...rest];
const usesOf = (hex: string): readonly string[] => used.find((one) => one.hex === hex)?.uses ?? [];

describe('the list of colors', () => {
  it('has the uses of a color in one entry', () => {
    expect(used[0]).toEqual({ name: 'Sea', hex: '#006688', uses: ['Primary brand color', 'Main button'] });
    expect(usesOf('#FFFFFF')).toEqual(['Page', 'Surface']);
  });

  it('ranks the colors that the brand file states, with the primary one first', () => {
    expect(usesOf('#C8102E')).toEqual(['Secondary brand color']);
    expect(usesOf('#111122')).toEqual(['Brand color 3']);
  });

  it('names a shade by its family and number, and a color outside the families by a number', () => {
    expect(used.find(({ hex }) => hex === '#5528A0')?.name).toBe('Violet 70');
    expect(used.filter(({ name }) => name.startsWith('Custom')).map(({ name }) => name)).toEqual([
      'Custom color 1',
      'Custom color 2',
      'Custom color 3',
    ]);
  });

  it('starts with the brand colors and the colors that cover the most, six at most', () => {
    expect(main.map(({ uses }) => uses[0])).toEqual(['Primary brand color', 'Secondary brand color', 'Brand color 3', 'Page']);
    expect(rest.map(({ uses }) => uses[0])).toEqual(['Selection background', 'Visited links']);
    const many = colorList({ ...FACTS, stated: ['#010101', '#020202', '#030303', '#040404', '#050505', '#060606', '#070707'] });
    expect(many.main.map(({ hex }) => hex)).toEqual(['#006688', '#010101', '#020202', '#030303', '#040404', '#050505']);
  });

  it('puts the colors without a use after them', () => {
    expect(others).toEqual([
      { name: 'Violet', hex: '#7030C0', uses: [] },
      { name: 'Sea 5', hex: '#EEF8FF', uses: [] },
    ]);
  });
});
