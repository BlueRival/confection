import { describe, expect, it } from 'vitest';
import { present } from './present.ts';

describe('present', () => {
  it('gives back a value that is there, 0 and the empty string included', () => {
    expect([present(0), present(''), present(false)]).toEqual([0, '', false]);
  });

  it('fails on null and on undefined, and says which', () => {
    expect(() => present(null)).toThrow('A value the test needs is null.');
    expect(() => present(undefined)).toThrow('A value the test needs is undefined.');
  });
});
