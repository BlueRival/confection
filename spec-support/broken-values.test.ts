import { expect, it } from 'vitest';
import { brokenIn } from './broken-values.ts';

it('finds every kind of broken value, with the text around it', () => {
  expect(brokenIn('Total: NaN')).toEqual(['Total: NaN']);
  expect(brokenIn(`${'a'.repeat(40)} undefined ${'b'.repeat(40)}`)).toEqual([`${'a'.repeat(29)} undefined ${'b'.repeat(9)}`]);
  expect(brokenIn('[object Object] of Infinity on Invalid Date')).toHaveLength(3);
});

it('finds nothing in a text that only holds the letters', () => {
  expect(brokenIn('NaNo, Infinityx, undefinedness')).toEqual([]);
});
