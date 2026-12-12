import { describe, expect, it } from 'vitest';
import { appliedFor, checkRange, words } from './period-selection.helpers.ts';

const TODAY = '2026-03-31';

describe('period selection', () => {
  it.each([
    { period: 'last7', start: '2026-03-25', end: TODAY }, { period: 'last30', start: '2026-03-02', end: TODAY },
    { period: 'month', start: '2026-03-01', end: TODAY }, { period: 'last-month', start: '2026-02-01', end: '2026-02-28' },
  ])('gives $period the dates $start to $end', ({ period, start, end }) => {
    expect(appliedFor(period, TODAY)).toMatchObject({ start, end, preset: period });
  });

  it('gives the last 30 days for a period it does not know', () => {
    expect(appliedFor('decade', TODAY)).toEqual(appliedFor('last30', TODAY));
  });

  it('writes a whole calendar month as the month', () => {
    expect([words('2026-02-01', '2026-02-28'), words('2026-02-01', '2026-02-27')]).toEqual(['February 2026', 'February 1, 2026 to February 27, 2026']);
  });

  it.each([
    { from: '', to: ' ', problems: ['from: Enter a start date', 'to: Enter an end date'] },
    { from: '02/30/2026', to: '03/01/2026', problems: ['from: Enter a real date'] },
    { from: '03/02/2026', to: '03/01/2026', problems: ['from: The start date must be on or before'] },
    { from: '03/02/2026', to: '04/01/2026', problems: ['to: The end date cannot be after today, March 31, 2026'] },
    { from: '', to: '04/01/2026', problems: ['from: Enter a start date', 'to: The end date cannot be after today'] },
    { from: '03/30/2025', to: '03/31/2026', problems: ['to: The range cannot be longer than 366 days'] },
    { from: '03/31/2025', to: '03/31/2026', problems: [] },
  ])('finds in "$from" to "$to" the problems $problems', ({ from, to, problems }) => {
    const found = checkRange(from, to, TODAY).errors.map((error) => `${error.id}: ${error.message}`);
    expect(found).toEqual(problems.map((start) => expect.stringContaining(start)));
  });
});
