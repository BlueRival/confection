import { describe, expect, it } from 'vitest';
import { written } from './printable.ts';

describe('written', () => {
  it('writes a text, a number and true or false as they are, and nothing as an empty text', () => {
    expect(['Paid', 0, false, null, undefined].map(written)).toEqual(['Paid', '0', 'false', '', '']);
  });

  it('writes a list and an object as JSON, never as [object Object]', () => {
    expect([['a', 1], { by: 'Kim' }].map(written)).toEqual(['["a",1]', '{"by":"Kim"}']);
  });
});
