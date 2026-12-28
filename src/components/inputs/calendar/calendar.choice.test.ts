import { describe, expect, it } from 'vitest';
import { insideLimits, isOutside, monthsOf, placeAfter, yearsFor } from './calendar.choice.ts';

const NONE = { min: '', max: '' };
const LIMITS = { min: '2024-03-15', max: '2026-10-05' };

const amongMonths = (key: string, from: number): number | undefined => placeAfter(key, from, 12, 2);
const amongYears = (key: string, from: number): number | undefined => placeAfter(key, from, 30, 1);

describe('the choice of a month and a year', () => {
  it('has the years from 120 before today to 50 after it, or those between the limits', () => {
    const free = yearsFor('2026-10-01', '2026-10-14', NONE);
    expect([free[0], free.at(-1)]).toEqual([1906, 2076]);
    expect(yearsFor('2026-10-01', '2026-10-14', LIMITS)).toEqual([2024, 2025, 2026]);
  });

  it('always has the year on view', () => {
    expect(yearsFor('1800-01-01', '2026-10-14', NONE)[0]).toBe(1800);
    expect(yearsFor('2028-01-01', '2026-10-14', LIMITS).at(-1)).toBe(2028);
  });

  it('leaves out a month without a day between the limits, and keeps one that has a few', () => {
    expect(monthsOf(2024).filter((month) => isOutside(month, LIMITS))).toEqual(['2024-01-01', '2024-02-01']);
    expect(monthsOf(2026).filter((month) => isOutside(month, LIMITS))).toEqual(['2026-11-01', '2026-12-01']);
    expect(monthsOf(1900).filter((month) => isOutside(month, NONE))).toEqual([]);
  });

  it('goes to the nearest month between the limits', () => {
    expect(['2024-01-01', '2025-01-01', '2026-12-01'].map((month) => insideLimits(month, LIMITS))).toEqual([
      '2024-03-01',
      '2025-01-01',
      '2026-10-01',
    ]);
  });

  it('moves in two columns of months, and stays where there is no month above or below', () => {
    expect([amongMonths('ArrowDown', 3), amongMonths('ArrowUp', 3), amongMonths('ArrowLeft', 3), amongMonths('ArrowRight', 3)]).toEqual([5, 1, 2, 4]);
    expect([amongMonths('ArrowUp', 1), amongMonths('ArrowDown', 10), amongMonths('ArrowLeft', 0), amongMonths('ArrowRight', 11)]).toEqual([
      1, 10, 0, 11,
    ]);
    expect([amongMonths('Home', 7), amongMonths('End', 7), amongMonths('Enter', 7)]).toEqual([0, 11, undefined]);
  });

  it('moves in the list of years by one and by ten, up to its ends', () => {
    expect([amongYears('ArrowDown', 4), amongYears('PageDown', 4), amongYears('PageUp', 4), amongYears('PageDown', 25)]).toEqual([5, 14, 0, 29]);
  });
});
