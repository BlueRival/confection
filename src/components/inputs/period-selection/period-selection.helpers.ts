import {
  addDays, addMonths, compare, daysBetween, endOfMonth, fiscalYearOf, fiscalYearStart, formatLong, formatMonth,
  parseUS, startOfMonth,
} from '../../../shared/dates';
import type { AppliedPeriod, PeriodPreset, PeriodRange, RangeError } from './period-selection.types';

// The presets of components/period-selection, in order. The fiscal year start is set in the config.
export const PRESETS: PeriodPreset[] = [
  { value: 'last7', label: 'Last 7 days' },
  { value: 'last30', label: 'Last 30 days' },
  { value: 'month', label: 'This month' },
  { value: 'last-month', label: 'Last month' },
  { value: 'fiscal', label: 'This fiscal year' },
  { value: 'custom', label: 'Custom range' },
];

// The first and last date of a preset on the given day, and the words that name it. A period that is not a preset
// (`custom`) has no range of its own: the user types it.
const presetRanges = (today: string): { last30: PeriodRange } & Record<string, PeriodRange> => {
  const lastMonth = addMonths(today, -1);
  const fiscal = fiscalYearOf(today);
  return {
    last7: { start: addDays(today, -6), end: today, note: 'last 7 days' },
    last30: { start: addDays(today, -29), end: today, note: 'last 30 days' },
    month: { start: startOfMonth(today), end: today, note: 'this month' },
    'last-month': { start: startOfMonth(lastMonth), end: endOfMonth(lastMonth), note: 'last month' },
    fiscal: { start: fiscalYearStart(fiscal), end: today, note: `this fiscal year, fiscal year ${fiscal}` },
  };
};

export const resolvePeriod = (period: string, today: string): PeriodRange | null => presetRanges(today)[period] ?? null;

// The period a preset names on the given day. A name that is not a preset gives the default period.
export const appliedFor = (period: string, today: string): AppliedPeriod => {
  const ranges = presetRanges(today);
  const range = ranges[period];
  return range ? { ...range, preset: period } : { ...ranges.last30, preset: 'last30' };
};

// Content rule 1: full month names, and a whole calendar month is written as the month.
export const words = (start: string, end: string): string => (start === startOfMonth(start) && end === endOfMonth(start)
  ? formatMonth(start) : `${formatLong(start)} to ${formatLong(end)}`);

const problem = (id: 'from' | 'to', message: string): RangeError => ({ id, href: `#period-${id}`, message });

// Content rule messages, in order for each field. `start` and `end` are the typed dates as ISO dates, or empty.
export function checkRange(from: string, to: string, today: string): { errors: RangeError[]; start: string; end: string } {
  const errors: RangeError[] = [];
  const one = (text: string, id: 'from' | 'to', empty: string): string => {
    if (!String(text ?? '').trim()) { errors.push(problem(id, empty)); return ''; }
    const date = parseUS(text);
    if (!date) errors.push(problem(id, 'Enter a real date in the format MM/DD/YYYY, for example 07/01/2026'));
    return date;
  };
  const start = one(from, 'from', 'Enter a start date in the format MM/DD/YYYY, for example 07/01/2026');
  const end = one(to, 'to', 'Enter an end date in the format MM/DD/YYYY, for example 10/30/2026');
  const afterToday = `The end date cannot be after today, ${formatLong(today)}`;
  if (start && end) {
    if (compare(start, end) > 0) errors.push(problem('from', 'The start date must be on or before the end date'));
    else if (compare(end, today) > 0) errors.push(problem('to', afterToday));
    else if (daysBetween(start, end) + 1 > 366) errors.push(problem('to', 'The range cannot be longer than 366 days. Choose a shorter range.'));
  } else if (end && compare(end, today) > 0) {
    errors.push(problem('to', afterToday));
  }
  return { errors, start, end };
}
