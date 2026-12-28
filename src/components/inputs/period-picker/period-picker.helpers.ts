// The presets of the period picker and the dates each one stands for.
import { addDays, addMonths, endOfMonth, fiscalYearEnd, fiscalYearOf, fiscalYearStart, startOfMonth } from '../../../shared/dates';
import type { TextKey } from '../../../shared/language/english';
import { textOf } from '../../../shared/language/language';
import type { Audience } from '../../../shared/language/reader';

export interface PeriodDates {
  start: string;
  end: string;
}

/** A preset of the period picker, or the dates that the user types. */
export type PeriodPickerPreset = 'last-7-days' | 'last-30-days' | 'this-month' | 'last-month' | 'this-fiscal-year' | 'last-fiscal-year' | 'custom';

export const DEFAULT_PRESET: PeriodPickerPreset = 'last-30-days';

// The presets of components/period-selection, in order. The fiscal year start is set in the config.
// Each has its name and the words in parentheses after the period it applies; the custom preset has no such words.
export const PRESETS: ReadonlyArray<{ id: PeriodPickerPreset; label: TextKey; note?: TextKey }> = [
  { id: 'last-7-days', label: 'last7Days', note: 'noteLast7Days' },
  { id: 'last-30-days', label: 'last30Days', note: 'noteLast30Days' },
  { id: 'this-month', label: 'thisMonth', note: 'noteThisMonth' },
  { id: 'last-month', label: 'lastMonth', note: 'noteLastMonth' },
  { id: 'this-fiscal-year', label: 'thisFiscalYear', note: 'noteThisFiscalYear' },
  { id: 'last-fiscal-year', label: 'lastFiscalYear', note: 'noteLastFiscalYear' },
  { id: 'custom', label: 'customRange' },
];

/** The preset with this name. A name that is no preset gives the standard one. */
export const presetNamed = (name: string | null): PeriodPickerPreset => PRESETS.find(({ id }) => id === name)?.id ?? DEFAULT_PRESET;

/** The first and last date of a preset on the given day. The custom preset, and a name that is no preset, have none. */
export const resolvePreset = (preset: string, today: string, reader: Audience): PeriodDates | undefined => {
  const fiscal = fiscalYearOf(today, reader);
  const lastMonth = addMonths(today, -1);
  const dates: Record<string, PeriodDates> = {
    'last-7-days': { start: addDays(today, -6), end: today },
    'last-30-days': { start: addDays(today, -29), end: today },
    'this-month': { start: startOfMonth(today), end: today },
    'last-month': { start: startOfMonth(lastMonth), end: endOfMonth(lastMonth) },
    'this-fiscal-year': { start: fiscalYearStart(fiscal, reader), end: today },
    'last-fiscal-year': { start: fiscalYearStart(fiscal - 1, reader), end: fiscalYearEnd(fiscal - 1, reader) },
  };
  return dates[preset];
};

/** The words in parentheses after the period, for the preset that applies. The custom preset has none. */
export const presetNote = (preset: string, fiscal: number, reader: Audience): string => {
  const note = PRESETS.find(({ id }) => id === preset)?.note;
  return note ? textOf(reader, note, { year: String(fiscal) }) : '';
};
