import { describe, expect, it } from 'vitest';
import { placeOf, problemsByPath } from './problem-text.ts';

describe('a problem of a brand file', () => {
  it('stands at its field, also when the setting is missing', () => {
    const problems = [
      { path: 'prefix', message: '"A" is not valid' },
      { path: 'color.seeds.keys.0', message: 'missing required key "hex" in color.seeds.keys.0' },
      { path: '', message: 'missing required key "type"' },
    ];
    expect([...problemsByPath(problems)]).toEqual([
      ['prefix', '"A" is not valid'],
      ['color.seeds.keys.0.hex', 'Fill in this setting.'],
      ['type', 'Fill in this setting.'],
    ]);
  });

  it('names its place in the words of the form', () => {
    expect(placeOf('color.seeds.keys.1.name')).toBe('Brand colors, Brand color 2, Name');
    expect(placeOf('shape.corners')).toBe('Corners, lines and shadows, Card corner radius (px)');
    expect(placeOf('color.unknown')).toBe('color.unknown');
  });
});
