// Numbers written and read in the language of the page and in the formats of the brand and the page.
import { describe, expect, it } from 'vitest';
import { numberFormat, plainDigits, readNumber } from './numbers.ts';
import { readerFor } from './reader.ts';

describe('digits', () => {
  it('of any numbering system, and the direction marks around them, read as the digits 0 to 9', () => {
    expect([plainDigits('\u200f\u0663\u0660/\u0661\u0660'), plainDigits('\u0969\u0966'), plainDigits('\uff13\uff10'), plainDigits('30/10')]).toEqual([
      '30/10',
      '30',
      '30',
      '30/10',
    ]);
  });

  it('are grouped as the language groups them', () => {
    expect(['en', 'es', 'hi'].map((language) => numberFormat(language).format(1234567))).toEqual(['1,234,567', '1.234.567', '12,34,567']);
  });
});

describe('a number typed in a language', () => {
  it('is read with the decimal mark and the group mark of the language', () => {
    expect(['12.5', '1,250', '1,250.75', '-3', '.5'].map((text) => readNumber('en', text))).toEqual([12.5, 1250, 1250.75, -3, 0.5]);
    expect(['12,5', '1.250', '1.250,75', '1250,75'].map((text) => readNumber('es', text))).toEqual([12.5, 1250, 1250.75, 1250.75]);
  });

  it('takes a point as the decimal mark where it is not the group mark, and any space as a space that groups', () => {
    expect(['12.5', '12,5', '1 250,5', '1\u202f250'].map((text) => readNumber('fr', text))).toEqual([12.5, 12.5, 1250.5, 1250]);
  });

  it('is read in the digits and marks of the language', () => {
    expect(readNumber('ar-EG', '\u0661\u066c\u0662\u0665\u0660\u066b\u0665')).toBe(1250.5);
  });

  it('is not a number when the marks are in the wrong places', () => {
    expect(['12,5', '1,25,0', '1.2.3', '12a', '', '-', ',', '1,2'].map((text) => readNumber('en', text))).toEqual(Array(8).fill(Number.NaN));
    expect(['1.25', '12,5,0'].map((text) => readNumber('es', text))).toEqual([Number.NaN, Number.NaN]);
  });
});

const both = (formats: string, text: string): [string, number] => {
  const reader = readerFor('en', formats);
  return [numberFormat(reader).format(1234567.5).replace(/\s/g, ' '), readNumber(reader, text)];
};

describe('the marks that the formats set', () => {
  it('are written and read', () => {
    expect(both('decimal: ,; thousands: .', '1.250,75')).toEqual(['1.234.567,5', 1250.75]);
    expect(both('thousands: space', '1 250.75')).toEqual(['1 234 567.5', 1250.75]);
    expect(both('thousands: none', '1250.75')).toEqual(['1234567.5', 1250.75]);
    expect(both("thousands: '", "1'250.75")).toEqual(["1'234'567.5", 1250.75]);
  });

  it('are never the same: the mark between thousands gives way to the decimal mark', () => {
    expect(both('decimal: ,', '1.250,75')).toEqual(['1.234.567,5', 1250.75]);
    expect(numberFormat(readerFor('es', 'decimal: .')).format(1234567.5)).toBe('1,234,567.5');
  });
});
