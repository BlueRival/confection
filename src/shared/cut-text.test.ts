import { describe, expect, it } from 'vitest';
import { cutTo, shortened } from './cut-text.ts';

// A mock of a box with a cursor.
const boxWith = (value: string, cursor: number) => ({
  value,
  selectionStart: cursor,
  setSelectionRange(start: number): void {
    this.selectionStart = start;
  },
});

describe('cutting a text to a length', () => {
  it('keeps a text that fits, and cuts the end off a longer one', () => {
    expect([shortened('abcde', 5), shortened('abcdef', 5)]).toEqual(['abcde', 'abcde']);
  });

  it('never cuts a character that takes two places in half', () => {
    expect([shortened('abc😀d', 4), shortened('abc😀d', 5)]).toEqual(['abc', 'abc😀']);
  });

  it('says how many characters are gone, and keeps the cursor', () => {
    const [middle, end] = [boxWith('abcdefgh', 2), boxWith('abcdefgh', 8)];
    expect([cutTo(middle, 5), middle.value, middle.selectionStart]).toEqual([3, 'abcde', 2]);
    expect([cutTo(end, 5), end.selectionStart]).toEqual([3, 5]);
    expect(cutTo(end, 5)).toBe(0);
  });

  it('cuts the text of a box without a cursor', () => {
    const box = { value: 'a@example.test', selectionStart: null };
    expect([cutTo(box, 9), box.value]).toEqual([5, 'a@example']);
  });
});
