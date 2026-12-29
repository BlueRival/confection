import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { STOCK_FOLDER } from '../../pipeline/stock-folder.ts';
import { NEW_BRAND } from './color-source.ts';
import type { Brand } from './brand-file.ts';
import type { Field, FieldKind } from './field-types.ts';
import { fontsOf, optionsOf, UNSET } from './options.ts';

const fonts = fontsOf(fs.readFileSync(path.join(STOCK_FOLDER, 'fonts.json'), 'utf8'));
const WAYS = {
  triadic: [
    { name: 'purple', hex: '#5E5A9A' },
    { name: 'teal', hex: '#006F7A' },
  ],
  complementary: [{ name: 'gold', hex: '#805F00' }],
};
const field = (kind: FieldKind): Field => ({ path: 'color.roles.accent', kind, label: 'Accent', unset: 'Chosen by hue' });
const values = (kind: FieldKind, brand: Brand, at = 'color.roles.accent') =>
  optionsOf(field(kind), at, { brand, colors: ['#111111', '#222222', '#333333'], fonts, ways: WAYS }).flatMap((option) =>
    'group' in option ? [option.group, ...option.options.map(({ value }) => value)] : [option.value],
  );
const FAMILIES: Brand = { color: { families: [{ name: 'sea' }, { name: 'sand' }] } };

describe('the options of a list', () => {
  it('start with what holds when the setting is left out', () => {
    expect(optionsOf(field('role'), 'color.roles.accent', { brand: NEW_BRAND, colors: [], fonts, ways: {} })).toEqual([
      { value: UNSET, label: 'Chosen by hue' },
    ]);
  });

  it('are the brand colors after the first one, or the families that the brand names', () => {
    expect(values('role', NEW_BRAND)).toEqual([UNSET, 'seed:2', 'seed:3']);
    expect(values('role', FAMILIES)).toEqual([UNSET, 'sea', 'sand']);
    expect(values('family', FAMILIES)).toEqual([UNSET, 'sea', 'sand']);
  });

  it('are the fonts of the stock by their kind, and only those of one width for code', () => {
    expect(values('font', NEW_BRAND)).toEqual(expect.arrayContaining(['Slab serif', 'Aleo', 'Sans serif', 'Inter', 'Monospace', 'Fira Code']));
    expect(values('plain-font', NEW_BRAND).slice(0, 2)).toEqual([UNSET, 'Monospace']);
    expect(values('plain-font', NEW_BRAND)).not.toContain('Inter');
  });

  it('name each font in its own letters, and a font of the system in those of the system', () => {
    const css = (family: string) => fonts.find((font) => font.family === family)?.css;
    expect(css('Aleo')).toMatch(/^"Aleo", .*serif$/u);
    expect(css('System UI')).toMatch(/^system-ui, /u);
    const [, group] = optionsOf(field('font'), 'color.roles.accent', { brand: NEW_BRAND, colors: [], fonts, ways: {} });
    expect(group !== undefined && 'group' in group ? group.options.every(({ font }) => font !== undefined) : false).toBe(true);
  });

  it('are the two colors that the ways around the color wheel lead to', () => {
    const options = optionsOf(field('side'), 'color.harmonySide', { brand: { color: { harmony: 'triadic' } }, colors: [], fonts, ways: WAYS });
    expect(options.slice(1)).toEqual([
      { value: 'clockwise', label: 'Toward purple, #5E5A9A' },
      { value: 'counterclockwise', label: 'Toward teal, #006F7A' },
    ]);
  });

  it('say which colors a harmony leads to', () => {
    const choices = ['triadic', 'complementary', 'monochromatic'].map((value) => ({ value, label: 'Wheel' }));
    const options = optionsOf({ ...field('harmony'), choices }, 'color.harmony', { brand: NEW_BRAND, colors: [], fonts, ways: WAYS });
    expect(options.slice(1).map((option) => 'label' in option && option.label)).toEqual(['Wheel: purple or teal', 'Wheel: gold', 'Wheel']);
  });

  it('stand under a heading when the choices have one', () => {
    const calm = { value: 'near', label: 'Near', under: 'Calm' };
    const options = optionsOf({ ...field('choice'), choices: [calm, { value: 'far', label: 'Far' }] }, 'x', {
      brand: {},
      colors: [],
      fonts,
      ways: {},
    });
    expect(options.slice(1)).toEqual([
      { group: 'Calm', options: [calm] },
      { value: 'far', label: 'Far' },
    ]);
  });

  it('keep a value of the brand file that is none of them', () => {
    expect(values('role', { color: { roles: { accent: 'coral' } } })).toEqual([UNSET, 'seed:2', 'seed:3', 'coral']);
  });
});
