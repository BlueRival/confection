import { describe, expect, it } from 'vitest';
import { BuilderError } from '../pipeline/builder-error.ts';
import { hexToRgb } from './color.ts';

describe('hexToRgb', () => {
  it('reads a 6-digit hex in either case, and refuses any other text with a fault of the build', () => {
    expect(hexToRgb('#0a52Ff')).toEqual([10, 82, 255]);
    expect(() => hexToRgb('red')).toThrow(new BuilderError('Not a 6-digit hex color: red'));
  });
});
