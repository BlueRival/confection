// Calendar math, the current date in a time zone, and the reading of typed dates.
import { describe, expect, it } from 'vitest';
import {
  addDays,
  addMonths,
  checkText,
  daysBetween,
  endOfWeek,
  fiscalStartHint,
  fiscalYearEnd,
  fiscalYearOf,
  fiscalYearStart,
  formatFull,
  formatLong,
  formatMonth,
  formatNumeric,
  isValidISO,
  parseTyped,
  periodWords,
  startOfWeek,
  todayIn,
  todayOf,
  typedFormat,
  weekday,
} from './dates.ts';
import { defineLanguage } from './language/define-language.ts';
import { readerFor } from './language/reader.ts';

const read =
  (language: string) =>
  (text: string | null): string =>
    parseTyped(text, language);

describe('calendar math', () => {
  it('crosses the end of a month, a year, and February in a leap year, and keeps the last day of a shorter month', () => {
    expect([addDays('2026-12-31', 1), addDays('2028-02-28', 1), addDays('2027-02-28', 1), addDays('2026-03-01', -1)]).toEqual([
      '2027-01-01',
      '2028-02-29',
      '2027-03-01',
      '2026-02-28',
    ]);
    expect([addMonths('2026-01-31', 1), addMonths('2028-01-31', 1), addMonths('2026-12-15', 1), addMonths('2026-01-15', -1)]).toEqual([
      '2026-02-28',
      '2028-02-29',
      '2027-01-15',
      '2025-12-15',
    ]);
  });

  it('counts each day once across a daylight saving change, and starts the week on Sunday', () => {
    expect([daysBetween('2026-03-07', '2026-03-09'), daysBetween('2026-11-02', '2026-10-31')]).toEqual([2, -2]);
    expect([startOfWeek('2026-10-30'), startOfWeek('2026-11-01')]).toEqual(['2026-10-25', '2026-11-01']);
    expect([startOfWeek('2026-11-01', 1), endOfWeek('2026-10-30', 1), weekday('2026-11-01', 1), startOfWeek('2026-10-30', 6)]).toEqual([
      '2026-10-26',
      '2026-11-01',
      6,
      '2026-10-24',
    ]);
  });

  it('refuses text that is not an ISO date', () => {
    expect(() => addDays('10/30/2026', 1)).toThrow(new TypeError('Not an ISO date: 10/30/2026'));
    expect(['2026-02-29', '2028-02-29', '2026-13-01', '', null].map(isValidISO)).toEqual([false, true, false, false, false]);
  });
});

describe('the current date', () => {
  it('is the date in the named time zone, which can be a day ahead or behind, and in the zone of the reader for a name that is no time zone', () => {
    const now = new Date('2026-10-31T02:00:00Z');
    expect([todayIn('America/Denver', now), todayIn('UTC', now), todayIn('Asia/Tokyo', new Date('2026-10-31T16:00:00Z'))]).toEqual([
      '2026-10-30',
      '2026-10-31',
      '2026-11-01',
    ]);
    expect(todayIn('Not/AZone', now)).toBe(todayIn(null, now));
  });

  it('is the date the page gives when that is a real date', () => {
    expect(todayOf('2026-10-30')).toBe('2026-10-30');
    expect(todayOf('2026-02-30', 'UTC')).toBe(todayIn('UTC'));
  });
});

describe('a typed date', () => {
  it('is read with one-digit parts, with "-" or "." between them, and as an ISO date, and is empty when it is not a real date', () => {
    expect(['10/30/2026', '7/4/2026', ' 7-4-2026 ', '7.4.2026', '2026-10-30'].map(read('en'))).toEqual([
      '2026-10-30',
      '2026-07-04',
      '2026-07-04',
      '2026-07-04',
      '2026-10-30',
    ]);
    expect(['02/30/2026', '13/01/2026', 'tomorrow', '10/30/26', '', null].map(read('en'))).toEqual(['', '', '', '', '', '']);
  });

  it('is read in the order of the language, and in its own digits', () => {
    expect([
      read('es')('30/10/2026'),
      read('es')('10/30/2026'),
      read('ja')('2026/10/30'),
      read('ar')('\u0663\u0660/\u0661\u0660/\u0662\u0660\u0662\u0666'),
    ]).toEqual(['2026-10-30', '', '2026-10-30', '2026-10-30']);
  });

  it('gets the message for its own problem, accepts both limits themselves, and has no problem when it is empty', () => {
    const limits = { min: '2026-10-05', max: '2026-10-30', isDateDisabled: (iso: string) => iso === '2026-10-12', reader: 'en' };
    const problem = (text: string): string => checkText(text, limits).problem;
    expect(problem('10/04/2026')).toBe('Enter a date on or after 10/05/2026');
    expect(problem('10/31/2026')).toBe('Enter a date on or before 10/30/2026');
    expect(problem('10/12/2026')).toBe('October 12, 2026 is not available. Enter a different date.');
    expect(problem('soon')).toBe('Enter a real date in the format MM/DD/YYYY, for example 07/01/2026');
    expect([checkText('10/05/2026', limits), checkText('10/30/2026', limits), checkText(' ', limits)]).toEqual([
      { value: '2026-10-05', problem: '' },
      { value: '2026-10-30', problem: '' },
      { value: '', problem: '' },
    ]);
  });

  it('states its problem in the format of the language', () => {
    expect(checkText('soon', { reader: 'es' }).problem).toContain('DD/MM/YYYY');
  });

  it('is written in figures, in words, and as its month, and as nothing when it is no date', () => {
    const write = [formatNumeric, formatLong, formatMonth];
    expect(write.map((format) => format('2026-10-30', 'en'))).toEqual(['10/30/2026', 'October 30, 2026', 'October 2026']);
    expect(write.flatMap((format) => [format('soon', 'en'), format(null, 'en')])).toEqual(['', '', '', '', '', '']);
  });

  it('is written in words with its weekday, and as nothing when it is no date', () => {
    expect([formatFull('2026-10-30', 'en'), formatFull('soon', 'en'), formatFull(null, 'en')]).toEqual(['Friday, October 30, 2026', '', '']);
  });
});

describe('a period', () => {
  it('writes a whole calendar month as the month, and any other period from its first to its last day', () => {
    expect([periodWords('2026-02-01', '2026-02-28', 'en'), periodWords('2026-02-01', '2026-02-27', 'en')]).toEqual([
      'February 2026',
      'February 1, 2026 to February 27, 2026',
    ]);
  });
});

const typed = (language: string, date: string, texts: readonly string[]): string[] =>
  texts.map((text) => parseTyped(text, readerFor(language, `date: ${date}`)));

describe('a date in the format of the brand or the page', () => {
  it('is read in the order of the format, whatever the language', () => {
    expect(typed('en', 'DD/MM/YYYY', ['05/10/2026', '5.10.2026', '2026-10-05', '10/30/2026'])).toEqual([
      '2026-10-05',
      '2026-10-05',
      '2026-10-05',
      '',
    ]);
    expect(typed('en', 'YYYY-MM-DD', ['2026/10/5', '05/10/2026'])).toEqual(['2026-10-05', '']);
  });

  it('is read with the name of a month, wherever it stands', () => {
    expect(typed('en', 'D MMM YYYY', ['5 Oct 2026', '5 october 2026', 'Oct. 5, 2026', '5 Okt 2026', '31 Feb 2026', 'next week'])).toEqual([
      '2026-10-05',
      '2026-10-05',
      '2026-10-05',
      '',
      '',
      '',
    ]);
    expect(parseTyped('5 octubre 2026', 'es')).toBe('2026-10-05');
  });

  it('is what the hint and the message of a field show, with the letter of the language for the year', () => {
    defineLanguage('it', { yearLetters: 'AAAA' });
    expect([typedFormat('it'), typedFormat(readerFor('it', 'date: D MMM YYYY')), typedFormat(readerFor('en', 'uk'))]).toEqual([
      'DD/MM/AAAA',
      'D MMM AAAA',
      'DD/MM/YYYY',
    ]);
    expect(checkText('soon', { reader: readerFor('en', 'date: D MMM YYYY') }).problem).toContain('1 Jul 2026');
  });
});

describe('the fiscal year', () => {
  it('is the calendar year when nothing sets it, and else is named for the year it ends in', () => {
    const july = readerFor('en', 'fiscalYearStart: July');
    expect([fiscalYearOf('2026-06-30', 'en'), fiscalYearOf('2026-06-30', july), fiscalYearOf('2026-07-01', july)]).toEqual([2026, 2026, 2027]);
    expect([fiscalYearStart(2027, july), fiscalYearEnd(2027, july), fiscalYearEnd(2026, 'en')]).toEqual(['2026-07-01', '2027-06-30', '2026-12-31']);
    expect(fiscalStartHint(readerFor('en', 'uk; fiscalYearStart: April'))).toContain('1 April');
  });
});
