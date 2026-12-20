import { describe, expect, it } from 'vitest';
import { BuilderError } from './builder-error.ts';
import { known } from './known.ts';

describe('known', () => {
  it('returns a value that is there, falsy values included', () => {
    expect(known(0, 'no number')).toBe(0);
    expect(known('', 'no text')).toBe('');
  });

  it('throws a BuilderError with the fault when the value is undefined', () => {
    expect(() => known(undefined, 'there is no family at position 8')).toThrow(new BuilderError('there is no family at position 8'));
  });
});
