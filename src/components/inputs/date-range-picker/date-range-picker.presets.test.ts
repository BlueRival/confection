// The dates of each ready range, on the days where a month or a year turns over.
import { describe, expect, it } from 'vitest';
import { defineLanguage } from '../../../shared/language/define-language.ts';
import { readerFor } from '../../../shared/language/reader.ts';
import { spanish } from '../../../shared/language/spanish.ts';
import { isAllowed, presetDates, presetNote, presetsIn } from './date-range-picker.presets.ts';

const calendarYear = readerFor('en', '');
const fromJuly = readerFor('en', 'fiscalYearStart: July');
const datesOf = (preset: string, today: string, reader = calendarYear): string => {
  const dates = presetDates(preset, today, reader);
  return dates ? `${dates.start} ${dates.end}` : 'none';
};

describe('a ready range', () => {
  it.each([
    // The first and the last day of a year.
    ['last-7-days', '2027-01-01', '2026-12-26 2027-01-01'],
    ['last-7-days', '2026-12-31', '2026-12-25 2026-12-31'],
    ['last-30-days', '2027-01-01', '2026-12-03 2027-01-01'],
    ['last-30-days', '2026-12-31', '2026-12-02 2026-12-31'],
    ['this-month', '2027-01-01', '2027-01-01 2027-01-01'],
    ['this-month', '2026-12-31', '2026-12-01 2026-12-31'],
    ['last-month', '2027-01-01', '2026-12-01 2026-12-31'],
    ['last-month', '2026-12-31', '2026-11-01 2026-11-30'],
    ['this-fiscal-year', '2027-01-01', '2027-01-01 2027-01-01'],
    ['this-fiscal-year', '2026-12-31', '2026-01-01 2026-12-31'],
    ['last-fiscal-year', '2027-01-01', '2026-01-01 2026-12-31'],
    ['last-fiscal-year', '2026-12-31', '2025-01-01 2025-12-31'],
    // The first and the last day of a month, with a leap day between them.
    ['last-7-days', '2028-03-01', '2028-02-24 2028-03-01'],
    ['last-7-days', '2028-03-31', '2028-03-25 2028-03-31'],
    ['last-30-days', '2028-03-01', '2028-02-01 2028-03-01'],
    ['last-30-days', '2028-03-31', '2028-03-02 2028-03-31'],
    ['this-month', '2028-03-01', '2028-03-01 2028-03-01'],
    ['this-month', '2028-03-31', '2028-03-01 2028-03-31'],
    ['last-month', '2028-03-01', '2028-02-01 2028-02-29'],
    ['last-month', '2028-03-31', '2028-02-01 2028-02-29'],
    ['this-fiscal-year', '2028-03-01', '2028-01-01 2028-03-01'],
    ['this-fiscal-year', '2028-03-31', '2028-01-01 2028-03-31'],
    ['last-fiscal-year', '2028-03-01', '2027-01-01 2027-12-31'],
    ['last-fiscal-year', '2028-03-31', '2027-01-01 2027-12-31'],
  ])('%s on %s is %s', (preset, today, expected) => {
    expect(datesOf(preset, today)).toBe(expected);
  });

  it.each([
    ['this-fiscal-year', '2026-07-01', '2026-07-01 2026-07-01'],
    ['this-fiscal-year', '2026-06-30', '2025-07-01 2026-06-30'],
    ['last-fiscal-year', '2026-07-01', '2025-07-01 2026-06-30'],
    ['last-fiscal-year', '2026-06-30', '2024-07-01 2025-06-30'],
  ])('%s on %s is %s in a fiscal year that starts in July', (preset, today, expected) => {
    expect(datesOf(preset, today, fromJuly)).toBe(expected);
  });

  it('has no dates and no words when the name is no preset', () => {
    expect([datesOf('someday', '2026-10-30'), datesOf('', '2026-10-30'), presetNote('', '2026-10-30', calendarYear)]).toEqual(['none', 'none', '']);
  });

  it('names the fiscal year it is in, which is the year the fiscal year ends', () => {
    expect([presetNote('this-fiscal-year', '2026-10-30', fromJuly), presetNote('last-fiscal-year', '2026-06-30', fromJuly)]).toEqual([
      'this fiscal year, fiscal year 2027',
      'last fiscal year, fiscal year 2026',
    ]);
  });
});

it('lists the presets of a text in its order and language, each once, and passes over other words', () => {
  defineLanguage('es', spanish);
  expect(presetsIn('last-month, someday last-7-days last-month', readerFor('es', ''))).toEqual([
    { id: 'last-month', label: 'Mes anterior' },
    { id: 'last-7-days', label: spanish.last7Days },
  ]);
  expect(presetsIn('', calendarYear)).toEqual([]);
});

it('allows a range whose ends can be chosen and that is not too long', () => {
  const week = { start: '2026-10-24', end: '2026-10-30' };
  expect([
    isAllowed(week, {}, 0),
    isAllowed(week, { min: '2026-10-24', max: '2026-10-30' }, 7),
    isAllowed(week, {}, 6),
    isAllowed(week, { min: '2026-10-25' }, 0),
    isAllowed(week, { max: '2026-10-29' }, 0),
    isAllowed(week, { isDateDisabled: (iso) => iso === '2026-10-30' }, 0),
  ]).toEqual([true, true, false, false, false, false]);
});
