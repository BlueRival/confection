// Date helpers for the date components. A date is an ISO string, "2026-10-30". Calendar math runs on UTC day numbers,
// so a daylight saving change never moves a date. "Today" is the current date in the time zone that an element is given (its `time-zone`
// setting), or in the reader's own time zone.

import { values } from '../generated/values';
export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export type DateParts = [year: number, month: number, day: number];

export interface DateLimits {
  min?: string;
  max?: string;
  isDateDisabled?: ((iso: string) => boolean) | null;
}

export interface CheckTextOptions extends DateLimits {
  example?: string;
}

const pad = (n: number, width = 2): string => String(n).padStart(width, '0');

export const toISO = (year: number, month: number, day: number): string => `${pad(year, 4)}-${pad(month)}-${pad(day)}`;

// [year, month, day] of an ISO date, or null when the text is not an ISO date.
export const parts = (iso: string | null | undefined): DateParts | null => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso ?? '');
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null;
};

// The parts of a date that must be an ISO date. Text that is not one throws, as it always did.
const partsOf = (iso: string): DateParts => {
  const p = parts(iso);
  if (p === null) throw new TypeError(`Not an ISO date: ${iso}`);
  return p;
};

export const daysInMonth = (year: number, month: number): number => new Date(Date.UTC(year, month, 0)).getUTCDate();

// Whether the year, month (1 to 12), and day make a real date.
export const isReal = (year: number, month: number, day: number): boolean =>
  Number.isInteger(year) && Number.isInteger(month) && Number.isInteger(day)
  && year >= 1000 && year <= 9999 && month >= 1 && month <= 12 && day >= 1 && day <= daysInMonth(year, month);

export const isValidISO = (iso: string | null | undefined): boolean => {
  const p = parts(iso);
  return p !== null && isReal(...p);
};

const toUTC = (iso: string): Date => { const [y, m, d] = partsOf(iso); return new Date(Date.UTC(y, m - 1, d)); };
const fromUTC = (date: Date): string => toISO(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate());

export const addDays = (iso: string, days: number): string => { const d = toUTC(iso); d.setUTCDate(d.getUTCDate() + days); return fromUTC(d); };

// Adds months and keeps the day of the month, or the last day when the target month is shorter.
export const addMonths = (iso: string, months: number): string => {
  const [y, m, d] = partsOf(iso);
  const index = y * 12 + (m - 1) + months;
  const year = Math.floor(index / 12);
  const month = (index % 12) + 1;
  return toISO(year, month, Math.min(d, daysInMonth(year, month)));
};

export const startOfMonth = (iso: string): string => { const [y, m] = partsOf(iso); return toISO(y, m, 1); };
export const endOfMonth = (iso: string): string => { const [y, m] = partsOf(iso); return toISO(y, m, daysInMonth(y, m)); };
export const weekday = (iso: string): number => toUTC(iso).getUTCDay();
export const startOfWeek = (iso: string): string => addDays(iso, -weekday(iso));
export const endOfWeek = (iso: string): string => addDays(iso, 6 - weekday(iso));
export const daysBetween = (a: string, b: string): number => Math.round((toUTC(b).getTime() - toUTC(a).getTime()) / 86400000);

// ISO dates compare as text.
export const compare = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

// The date at `now` in a time zone. With no zone, Intl uses the reader's own, as the browser gives it.
const dateIn = (timeZone: string | undefined, now: Date): string => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' })
    .formatToParts(now).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}`;
};

// The current date in `timeZone`, an IANA name such as "Europe/Paris". With no name, or a name that is no time zone, it is the current
// date in the reader's own time zone. `now` is the instant, so a test can name one.
export const todayIn = (timeZone?: string | null, now: Date = new Date()): string => {
  try {
    return dateIn(timeZone || undefined, now);
  } catch (error) {
    if (error instanceof RangeError) return dateIn(undefined, now);
    throw error;
  }
};

// The date a date element counts from: its `today` setting when that is a date, else today in the time zone of its `time-zone` setting.
export const todayOf = (today: string | null | undefined, timeZone?: string | null): string => (today && isValidISO(today) ? today : todayIn(timeZone));

// "10/30/2026"
export const formatUS = (iso: string | null | undefined): string => { const p = parts(iso); return p ? `${pad(p[1])}/${pad(p[2])}/${pad(p[0], 4)}` : ''; };
// "October 30, 2026"
export const formatLong = (iso: string | null | undefined): string => { const p = parts(iso); return p ? `${MONTHS[p[1] - 1]} ${p[2]}, ${p[0]}` : ''; };
// "Friday, October 30, 2026"
export const formatFull = (iso: string | null | undefined): string => (parts(iso) && iso ? `${WEEKDAYS[weekday(iso)]}, ${formatLong(iso)}` : '');
// "October 2026"
export const formatMonth = (iso: string | null | undefined): string => { const p = parts(iso); return p ? `${MONTHS[p[1] - 1]} ${p[0]}` : ''; };

// Reads MM/DD/YYYY. Also reads one-digit months and days, "-" or "." as separators, and an ISO date.
// Returns the ISO date, or '' when the text is not a real date.
export const parseUS = (text: string | null | undefined): string => {
  const value = String(text ?? '').trim();
  if (isValidISO(value)) return value;
  const m = /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/.exec(value);
  if (!m) return '';
  const [month, day, year] = [Number(m[1]), Number(m[2]), Number(m[3])];
  return isReal(year, month, day) ? toISO(year, month, day) : '';
};

const FORMAT_EXAMPLE = '07/01/2026';

export interface CheckTextResult {
  value: string;
  problem: string;
}

// Checks typed text against the limits. Returns { value, problem }: the ISO date when the text is acceptable, and a
// message that states the problem and the fix when it is not. Empty text is neither: value '' and no problem.
export const checkText = (text: string | null | undefined, { min = '', max = '', isDateDisabled = null, example = FORMAT_EXAMPLE }: CheckTextOptions = {}): CheckTextResult => {
  if (!String(text ?? '').trim()) return { value: '', problem: '' };
  const value = parseUS(text);
  if (!value) return { value: '', problem: `Enter a real date in the format MM/DD/YYYY, for example ${example}` };
  if (min && compare(value, min) < 0) return { value: '', problem: `Enter a date on or after ${formatUS(min)}` };
  if (max && compare(value, max) > 0) return { value: '', problem: `Enter a date on or before ${formatUS(max)}` };
  if (isDateDisabled?.(value)) return { value: '', problem: `${formatLong(value)} is not available. Enter a different date.` };
  return { value, problem: '' };
};

// True when the date cannot be chosen.
export const blocked = (iso: string, { min = '', max = '', isDateDisabled = null }: DateLimits = {}): boolean =>
  Boolean((min && compare(iso, min) < 0) || (max && compare(iso, max) > 0) || isDateDisabled?.(iso));

// The fiscal year starts on the first day of month FISCAL_START_MONTH (1 to 12). A year that starts in January equals the calendar
// year. Any other fiscal year is named for the year it ends: with a July start, July 2026 is fiscal year 2027.
const FISCAL_START_MONTH = values.fiscal.startMonthNumber;
// 1 when the fiscal year runs past December 31, so its name is one more than the year it starts in.
const FISCAL_YEAR_OFFSET = FISCAL_START_MONTH > 1 ? 1 : 0;
export const fiscalYearOf = (iso: string): number => { const [y, m] = partsOf(iso); return m >= FISCAL_START_MONTH ? y + FISCAL_YEAR_OFFSET : y - 1 + FISCAL_YEAR_OFFSET; };
export const fiscalYearStart = (fiscalYear: number): string => toISO(fiscalYear - FISCAL_YEAR_OFFSET, FISCAL_START_MONTH, 1);
export const fiscalYearEnd = (fiscalYear: number): string => addDays(toISO(fiscalYear - FISCAL_YEAR_OFFSET + 1, FISCAL_START_MONTH, 1), -1);

let nextId = 0;
export const uid = (prefix: string): string => `${prefix}-${++nextId}`;
