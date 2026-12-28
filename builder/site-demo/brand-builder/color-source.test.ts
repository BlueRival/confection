import { describe, expect, it } from 'vitest';
import type { Brand } from './brand-file.ts';
import { valueAt } from './brand-file.ts';
import { changed, NEW_BRAND } from './color-source.ts';

const FAMILIES: Brand = {
  color: {
    brand: [{ name: 'sea', hex: '#0B2545' }],
    families: [{ name: 'sea' }, { name: 'sand', anchor: '#B8860B' }, { name: 'stone' }],
    neutral: { name: 'stone', hueFrom: 'sea', tint: 'low' },
    roles: { accent: 'sand' },
  },
};

describe('a changed setting', () => {
  it('gives the new name of a color family to every setting that names the family', () => {
    const renamed = changed(FAMILIES, 'color.families.0.name', 'ocean');
    expect(valueAt(renamed, 'color.brand.0.name')).toBe('ocean');
    expect(valueAt(renamed, 'color.neutral.hueFrom')).toBe('ocean');
    expect(valueAt(renamed, 'color.roles.accent')).toBe('sand');
    expect(valueAt(changed(FAMILIES, 'color.families.1.name', 'dune'), 'color.roles.accent')).toBe('dune');
    expect(valueAt(changed(FAMILIES, 'color.families.2.name', 'slate'), 'color.neutral.name')).toBe('slate');
  });

  it('leaves the other settings and the brand file it was given alone', () => {
    const before = JSON.stringify(NEW_BRAND);
    expect(changed(NEW_BRAND, 'shape.corners', 9)).toEqual({ ...NEW_BRAND, shape: { corners: 9, lines: 'regular', elevation: 'soft' } });
    expect(JSON.stringify(NEW_BRAND)).toBe(before);
  });
});
