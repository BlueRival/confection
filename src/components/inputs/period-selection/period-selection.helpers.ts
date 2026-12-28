import {
  addDays,
  addMonths,
  compare,
  daysBetween,
  endOfMonth,
  fiscalYearOf,
  fiscalYearStart,
  formatLong,
  formatNumeric,
  parseTyped,
  startOfMonth,
  typedFormat,
} from '../../../shared/dates';
import type { TextKey } from '../../../shared/language/english';
import { textOf } from '../../../shared/language/language';
import type { AppliedPeriod, PeriodPreset, PeriodRange, RangeError } from './period-selection.types';
import type { Audience } from '../../../shared/language/reader';

// The presets of components/period-selection, in order. The fiscal year start is set in the config.
const PRESET_NAMES: ReadonlyArray<{ value: string; label: TextKey }> = [
  { value: 'last7', label: 'last7Days' },
  { value: 'last30', label: 'last30Days' },
  { value: 'month', label: 'thisMonth' },
  { value: 'last-month', label: 'lastMonth' },
  { value: 'fiscal', label: 'thisFiscalYear' },
  { value: 'custom', label: 'customRange' },
];

/** The presets, named in the given language. */
export const presetsIn = (reader: Audience): PeriodPreset[] => PRESET_NAMES.map(({ value, label }) => ({ value, label: textOf(reader, label) }));

// The first and last date of a preset on the given day, and the words that name it. A period that is not a preset
// (`custom`) has no range of its own: the user types it.
const presetRanges = (today: string, reader: Audience): { last30: PeriodRange } & Record<string, PeriodRange> => {
  const lastMonth = addMonths(today, -1);
  const fiscal = fiscalYearOf(today, reader);
  const note = (key: TextKey): string => textOf(reader, key, { year: String(fiscal) });
  return {
    last7: { start: addDays(today, -6), end: today, note: note('noteLast7Days') },
    last30: { start: addDays(today, -29), end: today, note: note('noteLast30Days') },
    month: { start: startOfMonth(today), end: today, note: note('noteThisMonth') },
    'last-month': { start: startOfMonth(lastMonth), end: endOfMonth(lastMonth), note: note('noteLastMonth') },
    fiscal: { start: fiscalYearStart(fiscal, reader), end: today, note: note('noteThisFiscalYear') },
  };
};

// The period a preset names on the given day. A name that is not a preset gives the default period.
export const appliedFor = (period: string, today: string, reader: Audience): AppliedPeriod => {
  const ranges = presetRanges(today, reader);
  const range = ranges[period];
  return range ? { ...range, preset: period } : { ...ranges.last30, preset: 'last30' };
};

const problem = (id: 'from' | 'to', message: string): RangeError => ({ id, href: `#period-${id}`, message });

// The dates the hints and messages of the two fields give as examples.
export const EXAMPLES = { from: '2026-07-01', to: '2026-10-30' } as const;

// Content rule messages, in order for each field. `start` and `end` are the typed dates as ISO dates, or empty.
export function checkRange(
  { from, to }: { from: string; to: string },
  today: string,
  reader: Audience,
): { errors: RangeError[]; start: string; end: string } {
  const errors: RangeError[] = [];
  const format = typedFormat(reader);
  const one = (text: string, id: 'from' | 'to', empty: TextKey): string => {
    const example = formatNumeric(EXAMPLES[id], reader);
    if (!String(text ?? '').trim()) {
      errors.push(problem(id, textOf(reader, empty, { format, example })));
      return '';
    }
    const date = parseTyped(text, reader);
    if (!date) {
      errors.push(problem(id, textOf(reader, 'dateNotReal', { format, example })));
    }
    return date;
  };
  const start = one(from, 'from', 'enterStartDateFormat');
  const end = one(to, 'to', 'enterEndDateFormat');
  const afterToday = textOf(reader, 'endAfterToday', { date: formatLong(today, reader) });
  if (start && end) {
    if (compare(start, end) > 0) {
      errors.push(problem('from', textOf(reader, 'startAfterEnd')));
    } else if (compare(end, today) > 0) {
      errors.push(problem('to', afterToday));
    } else if (daysBetween(start, end) + 1 > 366) {
      errors.push(problem('to', textOf(reader, 'rangeTooLong', { days: 366 })));
    }
  } else if (end && compare(end, today) > 0) {
    errors.push(problem('to', afterToday));
  }
  return { errors, start, end };
}
