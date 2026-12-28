// The ready choices of the range picker and the dates each one stands for on a given day.
import {
  addDays,
  addMonths,
  blocked,
  compare,
  daysBetween,
  endOfMonth,
  fiscalYearEnd,
  fiscalYearOf,
  fiscalYearStart,
  startOfMonth,
} from '../../../shared/dates';
import type { DateLimits } from '../../../shared/dates';
import type { TextKey } from '../../../shared/language/english';
import { textOf } from '../../../shared/language/language';
import type { Audience } from '../../../shared/language/reader';

/** A ready choice of the date range picker. */
export type DateRangePreset = 'last-7-days' | 'last-30-days' | 'this-month' | 'last-month' | 'this-fiscal-year' | 'last-fiscal-year';

export interface RangeDates {
  readonly start: string;
  readonly end: string;
}

interface Preset {
  readonly id: DateRangePreset;
  readonly label: TextKey;
  /** What stands in parentheses after the dates in words. */
  readonly note: TextKey;
  readonly dates: (today: string, reader: Audience) => RangeDates;
}

const PRESETS: readonly Preset[] = [
  { id: 'last-7-days', label: 'last7Days', note: 'noteLast7Days', dates: (today) => ({ start: addDays(today, -6), end: today }) },
  { id: 'last-30-days', label: 'last30Days', note: 'noteLast30Days', dates: (today) => ({ start: addDays(today, -29), end: today }) },
  { id: 'this-month', label: 'thisMonth', note: 'noteThisMonth', dates: (today) => ({ start: startOfMonth(today), end: today }) },
  {
    id: 'last-month',
    label: 'lastMonth',
    note: 'noteLastMonth',
    dates: (today) => {
      const month = addMonths(startOfMonth(today), -1);
      return { start: month, end: endOfMonth(month) };
    },
  },
  {
    id: 'this-fiscal-year',
    label: 'thisFiscalYear',
    note: 'noteThisFiscalYear',
    dates: (today, reader) => ({ start: fiscalYearStart(fiscalYearOf(today, reader), reader), end: today }),
  },
  {
    id: 'last-fiscal-year',
    label: 'lastFiscalYear',
    note: 'noteLastFiscalYear',
    dates: (today, reader) => {
      const year = fiscalYearOf(today, reader) - 1;
      return { start: fiscalYearStart(year, reader), end: fiscalYearEnd(year, reader) };
    },
  },
];

const named = (name: string): Preset | undefined => PRESETS.find(({ id }) => id === name);

/** The first and the last date of a preset on the given day. A name that is no preset has none. */
export const presetDates = (name: string, today: string, reader: Audience): RangeDates | undefined => named(name)?.dates(today, reader);

/** The presets that a text such as "last-7-days this-month" names, in its order. Names that are no preset are passed over. */
export const presetsIn = (names: string, reader: Audience): ReadonlyArray<{ id: DateRangePreset; label: string }> =>
  [...new Set(names.split(/[\s,]+/))].flatMap((name) => {
    const preset = named(name);
    return preset ? [{ id: preset.id, label: textOf(reader, preset.label) }] : [];
  });

/** The words after the dates of a preset, such as "this fiscal year, fiscal year 2026", or '' for dates that are no preset. */
export function presetNote(name: string, end: string, reader: Audience): string {
  const preset = named(name);
  return preset ? textOf(reader, preset.note, { year: String(fiscalYearOf(end, reader)) }) : '';
}

/** Whether the picker takes these dates: both can be chosen, and they are not more days than it allows. 0 days means no limit. */
export const isAllowed = ({ start, end }: RangeDates, limits: DateLimits, maxDays: number): boolean =>
  !blocked(start, limits) && !blocked(end, limits) && compare(start, end) <= 0 && (!maxDays || daysBetween(start, end) < maxDays);
