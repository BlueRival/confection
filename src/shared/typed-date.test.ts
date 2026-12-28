// What typed dates mean, one line for each way of writing one. Today is October 14, 2026 in every line.
import { describe, expect, it } from 'vitest';
import { readerFor } from './language/reader.ts';
import { readTypedDate } from './typed-date.ts';

const read = (typed: string, language = 'en', formats = '', fits = (_iso: string): boolean => true): string =>
  readTypedDate(typed, readerFor(language, formats), { today: '2026-10-14', fits });

describe('a date typed on a page in English, which has the month first', () => {
  it.each([
    // Figures with marks between them.
    ['10/30/2026', '2026-10-30'],
    ['10-30-2026', '2026-10-30'],
    ['10.30.2026', '2026-10-30'],
    ['10 30 2026', '2026-10-30'],
    [' 7/4/2026 ', '2026-07-04'],
    ['10 / 30 / 2026', '2026-10-30'],
    ['2026-10-30', '2026-10-30'],
    ['2026/10/30', '2026-10-30'],
    ['2026-7-4', '2026-07-04'],
    // Two meanings: the format of the page decides.
    ['03/04/2026', '2026-03-04'],
    // One meaning, in the order of another country.
    ['30/10/2026', '2026-10-30'],
    ['30.10.2026', '2026-10-30'],
    // A year of two digits.
    ['10-30-26', '2026-10-30'],
    ['4/27/84', '1984-04-27'],
    ['1/1/45', '2045-01-01'],
    ['1/1/46', '1946-01-01'],
    // Figures alone, as a phone types them.
    ['20261030', '2026-10-30'],
    ['10302026', '2026-10-30'],
    ['04271984', '1984-04-27'],
    ['103026', '2026-10-30'],
    // The name of a month.
    ['Oct 30 2026', '2026-10-30'],
    ['Oct. 30, 2026', '2026-10-30'],
    ['October 30, 2026', '2026-10-30'],
    ['30 October 2026', '2026-10-30'],
    ['30-Oct-2026', '2026-10-30'],
    ['30oct2026', '2026-10-30'],
    ['30 OCT 26', '2026-10-30'],
    ['Oct 30 26', '2026-10-30'],
    ['2026 October 30', '2026-10-30'],
    ['Sept 9 2026', '2026-09-09'],
    ['the 30th of October 2026', '2026-10-30'],
    ['May 1st, 2027', '2027-05-01'],
    ['Friday, October 30, 2026', '2026-10-30'],
    ['Fri 10/30/2026', '2026-10-30'],
    // Words for days near today.
    ['today', '2026-10-14'],
    ['Tomorrow', '2026-10-15'],
    ['yesterday', '2026-10-13'],
    // A leap day.
    ['Feb 29 2028', '2028-02-29'],
  ])('"%s" is %s', (typed, expected) => {
    expect(read(typed)).toBe(expected);
  });

  it.each([
    ['', 'nothing'],
    ['soon', 'a word that is no date'],
    ['02/30/2026', 'a day that February does not have'],
    ['Feb 29 2026', 'a leap day in a year without one'],
    ['13/45/2026', 'neither order has such a day'],
    ['10/30', 'no year'],
    ['October 2026', 'no day'],
    ['Oct 30', 'no year after a name'],
    ['10/2026/30', 'the year in the middle'],
    ['10/30/226', 'a year of three digits'],
    ['1030', 'too few figures'],
    ['Oct Nov 2026', 'two months'],
    ['Ju 4 2026', 'a start that two months have'],
    ['-10/30/2026', 'a sign in front'],
    ['10/30/2026 at 5', 'more than a date'],
    ['10/30/2026?', 'a mark that no date has'],
    ['Oktember 30 2026', 'a name that is no month'],
  ])('"%s" is no date: %s', (typed) => {
    expect(read(typed)).toBe('');
  });
});

describe('a date typed elsewhere', () => {
  it.each([
    ['03/04/2026', 'en', 'uk', '2026-04-03'],
    ['10/30/2026', 'en', 'uk', '2026-10-30'],
    ['030426', 'en', 'uk', '2026-04-03'],
    ['27041984', 'en', 'uk', '1984-04-27'],
    ['26-10-30', 'en', 'iso', '2026-10-30'],
    ['26 Oct 30', 'en', 'iso', '2026-10-30'],
    ['05/10/2026', 'en', 'canada-en', '2026-05-10'],
    ['30 de octubre de 2026', 'es', '', '2026-10-30'],
    ['viernes, 30 de octubre de 2026', 'es', '', '2026-10-30'],
    ['miercoles 14 oct. 2026', 'es', '', '2026-10-14'],
    ['mar 13 oct 2026', 'es', '', '2026-10-13'],
    ['13 mar 2026', 'es', '', '2026-03-13'],
    ['mar 13/10/2026', 'es', '', '2026-10-13'],
    ['October 30 2026', 'es', '', '2026-10-30'],
    ['hoy', 'es', '', '2026-10-14'],
    ['ma\u00f1ana', 'es', '', '2026-10-15'],
    ['1er octobre 2026', 'fr', '', '2026-10-01'],
    ['30. Oktober 2026', 'de', '', '2026-10-30'],
    ['2026\u5e7410\u670830\u65e5', 'zh', '', '2026-10-30'],
    ['\u4eca\u5929', 'zh', '', '2026-10-14'],
    ['\u0663\u0660/\u0661\u0660/\u0662\u0660\u0662\u0666', 'ar', '', '2026-10-30'],
    ['30 \u0905\u0915\u094d\u091f\u0942\u092c\u0930 2026', 'hi', '', '2026-10-30'],
  ])('"%s" in %s with the formats "%s" is %s', (typed, language, formats, expected) => {
    expect(read(typed, language, formats)).toBe(expected);
  });
});

const past = (iso: string): boolean => iso <= '2026-10-14';

describe('a year of two digits', () => {
  it('is in the century whose day can be chosen', () => {
    expect([read('10/30/30', 'en', '', past), read('10/30/30')]).toEqual(['1930-10-30', '2030-10-30']);
  });

  it('stays in the likely century when no day can be chosen, so the field can say why', () => {
    expect(read('10/30/30', 'en', '', () => false)).toBe('2030-10-30');
  });
});
