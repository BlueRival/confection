// Dates and times written and read in the language of the page and in the formats of the brand and the page.
import { describe, expect, it } from 'vitest';
import { defineLanguage } from './define-language.ts';
import { dateFormat, dateOrder, dateText, firstDayOfWeek, monthNamed, timeText, usesHalfDays } from './formats.ts';
import { numberFormat } from './numbers.ts';
import { readerFor } from './reader.ts';

describe('a date in a language', () => {
  it('is written in the words and order of the language, and in English for a code that is no language', () => {
    expect(['en', 'es', 'ja', 'x-pirate'].map((language) => dateText(language, '2026-10-30', 'long'))).toEqual([
      'October 30, 2026',
      '30 de octubre de 2026',
      '2026年10月30日',
      'October 30, 2026',
    ]);
  });

  it('is the text itself when it is no ISO date, so a label such as "Sprint 4" or 7 is kept', () => {
    expect([dateText('en', 'Sprint 4', 'long'), dateText('en', null, 'long'), dateText('en', 7, 'long')]).toEqual(['Sprint 4', '', '7']);
  });

  it('is typed in the order of the language', () => {
    expect(['en', 'es', 'ja', 'hi'].map((language) => dateOrder(language).order.join(' '))).toEqual([
      'month day year',
      'day month year',
      'year month day',
      'day month year',
    ]);
  });
});

describe('a week', () => {
  it('starts on the day the language and region start it, counted from Sunday as 0', () => {
    expect(['en', 'en-GB', 'es', 'ar', 'not a code!'].map(firstDayOfWeek)).toEqual([0, 1, 1, 6, 0]);
  });
});

describe('a time of day', () => {
  it('is written with a.m. and p.m. where the clock of the language counts 12 hours, and in 24 hours elsewhere', () => {
    expect([timeText('en', '09:30'), timeText('en', '21:05'), timeText('es', '21:05'), timeText('ja', '09:30'), timeText('en', 'soon')]).toEqual([
      '9:30 a.m.',
      '9:05 p.m.',
      '21:05',
      '9:30',
      '',
    ]);
    expect([timeText('en', '21:00', 'hour'), timeText('es', '21:00', 'hour')]).toEqual(['9 p.m.', '21']);
    expect(['en', 'es', 'ja', 'hi', 'ar'].map(usesHalfDays)).toEqual([true, false, false, true, true]);
  });
});

// What one preset writes: a date in figures and in words, a time, a number, an amount of money, and the first day of its week.
const written = (language: string, formats: string): string[] => {
  const reader = readerFor(language, formats);
  const money = numberFormat(reader, { style: 'currency', currency: reader.formats.currency ?? 'USD' }).format(1234.5);
  return [
    dateText(reader, '2026-10-05', 'numeric'),
    dateText(reader, '2026-10-05', 'long'),
    timeText(reader, '14:30'),
    numberFormat(reader).format(1234567.5),
    money,
    String(firstDayOfWeek(reader)),
  ].map((text) => text.replace(/\s/g, ' '));
};

describe('a preset of formats', () => {
  it.each([
    ['us', ['10/05/2026', 'October 5, 2026', '2:30 PM', '1,234,567.5', '$1,234.50', '0']],
    ['canada-en', ['2026-10-05', 'October 5, 2026', '2:30 p.m.', '1,234,567.5', '$1,234.50', '0']],
    ['uk', ['05/10/2026', '5 October 2026', '14:30', '1,234,567.5', '\u00a31,234.50', '1']],
    ['europe', ['05/10/2026', '5 October 2026', '14:30', '1.234.567,5', '\u20ac1.234,50', '1']],
    ['iso', ['2026-10-05', '5 October 2026', '14:30', '1 234 567.5', 'US$1 234.50', '1']],
  ])('%s sets every format of a page in English', (preset, expected) => {
    expect(written('en', preset)).toEqual(expected);
  });

  it('canada-fr sets them for a page in French, whose words stay French', () => {
    expect(written('fr', 'canada-fr')).toEqual(['2026-10-05', '5 octobre 2026', '14 h 30', '1 234 567,5', '1 234,50 $', '0']);
  });

  it('goes over the region that the language of the page names', () => {
    expect(dateText(readerFor('en-GB', 'us'), '2026-10-05', 'long')).toBe('October 5, 2026');
  });
});

const long = (language: string, formats: string): string => dateText(readerFor(language, formats), '2026-10-05', 'long');

const date = (language: string, letters: string): string => dateText(readerFor(language, `date: ${letters}`), '2026-10-05', 'numeric');

const at = (language: string, time: string): string => timeText(readerFor(language, `time: ${time}`), '09:05');

describe('a single format', () => {
  it('goes over the preset before it, and leaves the rest of the preset', () => {
    expect(written('en', 'uk; time: am/pm; date: YYYY-MM-DD')).toEqual([
      '2026-10-05',
      '5 October 2026',
      '2:30 pm',
      '1,234,567.5',
      '\u00a31,234.50',
      '1',
    ]);
  });

  it('puts the day first in English words when the figures have it first, and the month first when they have that', () => {
    expect([
      long('en', 'date: DD/MM/YYYY'),
      long('en-GB', 'date: MM/DD/YYYY'),
      long('en', 'date: YYYY-MM-DD'),
      long('es', 'date: MM/DD/YYYY'),
    ]).toEqual(['5 October 2026', 'October 5, 2026', 'October 5, 2026', '5 de octubre de 2026']);
  });

  it('writes a date by its letters, in the names and the digits of the language', () => {
    expect([date('en', 'D MMM YYYY'), date('en', 'MMMM D, YYYY'), date('es', 'DD MMMM YYYY'), date('en', 'D.M.YYYY')]).toEqual([
      '5 Oct 2026',
      'October 5, 2026',
      '05 octubre 2026',
      '5.10.2026',
    ]);
    expect(date('ar-EG', 'DD/MM/YYYY')).toBe('\u0660\u0665/\u0661\u0660/\u0662\u0660\u0662\u0666');
    expect(dateOrder(readerFor('en', 'date: D MMM YYYY'))).toEqual({ order: ['day', 'month', 'year'], separator: ' ' });
  });

  it('writes each form of a.m. and p.m., and leaves the words of a language that has its own', () => {
    expect(['AM/PM', 'am/pm', 'a.m./p.m.', 'A.M./P.M.', '24h'].map((time) => at('en', time))).toEqual([
      '9:05 AM',
      '9:05 am',
      '9:05 a.m.',
      '9:05 A.M.',
      '09:05',
    ]);
    defineLanguage('ar', { am: '\u0635' });
    expect(at('ar', 'AM/PM')).toContain('\u0635');
    expect([usesHalfDays(readerFor('en', 'time: 24h')), usesHalfDays(readerFor('es', 'time: AM/PM'))]).toEqual([false, true]);
  });
});

describe('the name of a month', () => {
  it('is read long or short, with or without its point, and is none when it is no month', () => {
    expect([
      monthNamed('en', 'Oct'),
      monthNamed('en', 'october'),
      monthNamed('es', 'OCT.'),
      monthNamed('es', 'octubre'),
      monthNamed('en', 'soon'),
    ]).toEqual([10, 10, 10, 10, 0]);
    expect(dateFormat('en', 'monthShort').format(0)).toBe('Jan');
  });
});
