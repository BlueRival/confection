import { describe, expect, it } from 'vitest';
import { countAt, fileNameOf, readBrand, textAt, textOf, valueAt, without, withValue, withValues } from './brand-file.ts';
import type { Brand } from './brand-file.ts';

const brand: Brand = {
  schema: 1,
  color: { seeds: { from: 'keys', keys: [{ hex: '#112233' }, { hex: '#445566', name: 'sea' }] } },
  shape: { corners: 4 },
};

describe('a brand file', () => {
  it('is read by the path of a setting', () => {
    expect([valueAt(brand, 'shape.corners'), textAt(brand, 'color.seeds.keys.1.name'), countAt(brand, 'color.seeds.keys')]).toEqual([4, 'sea', 2]);
    expect([valueAt(brand, 'shape.lines'), textAt(brand, 'color.seeds'), valueAt(brand, 'constructor'), countAt(brand, 'shape')]).toEqual([
      undefined,
      '',
      undefined,
      0,
    ]);
  });

  it('changes in one place, and stays as it was itself', () => {
    const next = withValue(brand, 'color.seeds.keys.0.hex', '#ABCDEF');
    expect(textAt(next, 'color.seeds.keys.0.hex')).toBe('#ABCDEF');
    expect(textAt(brand, 'color.seeds.keys.0.hex')).toBe('#112233');
    expect(withValue(next, 'color.seeds.keys.0.hex', '#112233')).toEqual(brand);
  });

  it('gets a new setting in the order of the documentation', () => {
    const named = withValues(brand, { name: 'Sea', 'type.body.family': 'Inter', 'shape.lines': 'fine', 'color.fit': 'snap' });
    expect(Object.keys(named)).toEqual(['schema', 'name', 'color', 'type', 'shape']);
    const stated = withValues(brand, { 'color.palette.dark.page': '#000000', 'color.palette.light.page': '#FFFFFF', 'color.roles.accent': 'seed:2' });
    expect(Object.keys(valueAt(stated, 'color') as object)).toEqual(['seeds', 'roles', 'palette']);
    expect(Object.keys(valueAt(stated, 'color.palette') as object)).toEqual(['light', 'dark']);
    expect(Object.keys(valueAt(withValue(brand, 'color.seeds.keys.0.name', 'x'), 'color.seeds.keys.0') as object)).toEqual(['hex', 'name']);
  });

  it('loses a map that has nothing left in it, and keeps the item of a list', () => {
    expect(withValue(brand, 'shape.corners', undefined)).toEqual({ schema: 1, color: brand['color'] });
    expect(valueAt(withValue(brand, 'color.seeds.keys.0.hex', undefined), 'color.seeds.keys')).toEqual([{}, { hex: '#445566', name: 'sea' }]);
    expect(withValue({ shape: { corners: 4 } }, 'shape.corners', undefined)).toEqual({});
    expect(withValue(brand, 'type.body.family', undefined)).toEqual(brand);
  });

  it('loses a setting, and a list loses the item', () => {
    expect(valueAt(without(brand, 'color.seeds.keys.0'), 'color.seeds.keys')).toEqual([{ hex: '#445566', name: 'sea' }]);
    expect(without(brand, 'shape.corners')).toEqual({ schema: 1, color: brand['color'] });
    expect(without(brand, 'shape.lines')).toEqual(brand);
    expect(without(brand, 'color.seeds.keys.5')).toEqual(brand);
  });

  it('is read from a file as it is written', () => {
    expect(readBrand(textOf(brand))).toEqual({ brand });
    expect(readBrand('{"color":{"ink":"#101010"}}')).toEqual({ brand: { color: { ink: '#101010' } } });
    expect(readBrand('[1]')).toHaveProperty('problem', expect.stringContaining('not a brand file'));
    expect(readBrand('color: red')).toHaveProperty('problem', expect.stringContaining('not JSON'));
  });

  it('is saved under the name of the brand', () => {
    expect([fileNameOf({ name: 'Blue River & Co.' }), fileNameOf({}), fileNameOf({ name: '???' })]).toEqual([
      'blue-river-co.json',
      'brand.json',
      'brand.json',
    ]);
  });
});
