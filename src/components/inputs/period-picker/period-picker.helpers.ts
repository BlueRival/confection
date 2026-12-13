// The presets of the period picker and the dates each one stands for.
import { addDays, addMonths, endOfMonth, fiscalYearEnd, fiscalYearOf, fiscalYearStart, startOfMonth } from '../../../shared/dates';

export interface PeriodDates {
  start: string;
  end: string;
}

/** A preset of the period picker, or the dates that the user types. */
export type PeriodPickerPreset = 'last-7-days' | 'last-30-days' | 'this-month' | 'last-month' | 'this-fiscal-year' | 'last-fiscal-year' | 'custom';

export const DEFAULT_PRESET: PeriodPickerPreset = 'last-30-days';

// The presets of components/period-selection, in order. The fiscal year start is set in the config.
export const PRESETS: ReadonlyArray<{ id: PeriodPickerPreset; label: string }> = [
  { id: 'last-7-days', label: 'Last 7 days' },
  { id: 'last-30-days', label: 'Last 30 days' },
  { id: 'this-month', label: 'This month' },
  { id: 'last-month', label: 'Last month' },
  { id: 'this-fiscal-year', label: 'This fiscal year' },
  { id: 'last-fiscal-year', label: 'Last fiscal year' },
  { id: 'custom', label: 'Custom range' },
];

/** The preset with this name. A name that is no preset gives the standard one. */
export const presetNamed = (name: string | null): PeriodPickerPreset => PRESETS.find(({ id }) => id === name)?.id ?? DEFAULT_PRESET;

/** The first and last date of a preset on the given day. The custom preset, and a name that is no preset, have none. */
export const resolvePreset = (preset: string, today: string): PeriodDates | undefined => {
  const fiscal = fiscalYearOf(today);
  const lastMonth = addMonths(today, -1);
  const dates: Record<string, PeriodDates> = {
    'last-7-days': { start: addDays(today, -6), end: today },
    'last-30-days': { start: addDays(today, -29), end: today },
    'this-month': { start: startOfMonth(today), end: today },
    'last-month': { start: startOfMonth(lastMonth), end: endOfMonth(lastMonth) },
    'this-fiscal-year': { start: fiscalYearStart(fiscal), end: today },
    'last-fiscal-year': { start: fiscalYearStart(fiscal - 1), end: fiscalYearEnd(fiscal - 1) },
  };
  return dates[preset];
};

/** The words in parentheses after the period, for the preset that applies. The custom preset has none. */
export const presetNote = (preset: string, fiscal: number): string => {
  const notes: Record<string, string> = {
    'last-7-days': 'last 7 days',
    'last-30-days': 'last 30 days',
    'this-month': 'this month',
    'last-month': 'last month',
    'this-fiscal-year': `this fiscal year, fiscal year ${fiscal}`,
    'last-fiscal-year': `last fiscal year, fiscal year ${fiscal}`,
  };
  return notes[preset] ?? '';
};
