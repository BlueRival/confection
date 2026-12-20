import { describe, expect, it } from 'vitest';
import { hexToRgb } from './color.ts';

describe('hexToRgb', () => {
  it('reads a 6-digit hex in either case, and refuses any other text', () => {
    expect(hexToRgb('#0a52Ff')).toEqual([10, 82, 255]);
    expect(() => hexToRgb('#abc')).toThrow('Not a 6-digit hex color: #abc');
  });
});
