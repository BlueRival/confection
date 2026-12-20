import { expect, it } from 'vitest';
import { describe as kindOf } from './values.ts';

it.each([
  [null, 'an empty value'],
  [[1], 'a list'],
  [{ a: 1 }, 'a map'],
  [() => 1, 'a value of another kind'],
])('names the kind of %s in the words of a message', (value, words) => {
  expect(kindOf(value)).toBe(words);
});
