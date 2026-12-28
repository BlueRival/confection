import { describe, expect, it } from 'vitest';
import { markOf } from './section-mark';

describe('the number of a section', () => {
  it('counts in letters, and after Z with two', () => {
    expect([1, 26, 27, 52, 53, 703].map((count) => markOf(count, 'letters'))).toEqual(['A', 'Z', 'AA', 'AZ', 'BA', 'AAA']);
  });

  it('counts in roman numerals', () => {
    expect([1, 4, 9, 14, 40, 1994].map((count) => markOf(count, 'roman'))).toEqual(['I', 'IV', 'IX', 'XIV', 'XL', 'MCMXCIV']);
  });

  it('writes digits, also for a number that the other styles do not have', () => {
    expect([markOf(12, 'numbers'), markOf(0, 'letters'), markOf(-1, 'roman')]).toEqual(['12', '0', '-1']);
  });
});
