// Date helpers for the date components. A date is an ISO string, "2026-10-30". Calendar math runs on UTC day numbers,
// so a daylight saving change never moves a date. "Today" is the current date in the time zone that an element is given (its `time-zone`
// setting), or in the reader's own time zone.

import { values } from '../generated/values';
import { dateOrder, dateText, plainDigits } from './language/formats';
import type { DatePart } from './language/formats';
import { textOf } from './language/language';

export type DateParts = [year: number, month: number, day: number];

export interface DateLimits {
  min?: string;
  max?: string;
  isDateDisabled?: ((iso: string) => boolean) | null;
}

export interface CheckTextOptions extends DateLimits {
  // The language the text is typed in, and its messages written in.
  language: string;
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
  if (p === null) {
    throw new TypeError(`Not an ISO date: ${iso}`);
  }
  return p;
};

export const daysInMonth = (year: number, month: number): number => new Date(Date.UTC(year, month, 0)).getUTCDate();

// Whether the year, month (1 to 12), and day make a real date.
export const isReal = (year: number, month: number, day: number): boolean =>
  Number.isInteger(year) &&
  Number.isInteger(month) &&
  Number.isInteger(day) &&
  year >= 1000 &&
  year <= 9999 &&
  month >= 1 &&
  month <= 12 &&
  day >= 1 &&
  day <= daysInMonth(year, month);

export const isValidISO = (iso: string | null | undefined): boolean => {
  const p = parts(iso);
  return p !== null && isReal(...p);
};

const toUTC = (iso: string): Date => {
  const [y, m, d] = partsOf(iso);
  return new Date(Date.UTC(y, m - 1, d));
};
const fromUTC = (date: Date): string => toISO(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate());

export const addDays = (iso: string, days: number): string => {
  const d = toUTC(iso);
  d.setUTCDate(d.getUTCDate() + days);
  return fromUTC(d);
};

// Adds months and keeps the day of the month, or the last day when the target month is shorter.
export const addMonths = (iso: string, months: number): string => {
  const [y, m, d] = partsOf(iso);
  const index = y * 12 + (m - 1) + months;
  const year = Math.floor(index / 12);
  const month = (index % 12) + 1;
  return toISO(year, month, Math.min(d, daysInMonth(year, month)));
};

export const startOfMonth = (iso: string): string => {
  const [y, m] = partsOf(iso);
  return toISO(y, m, 1);
};
export const endOfMonth = (iso: string): string => {
  const [y, m] = partsOf(iso);
  return toISO(y, m, daysInMonth(y, m));
};
// The place of a day in its week, from 0, for a week that starts on firstDay (Sunday is 0).
export const weekday = (iso: string, firstDay = 0): number => (toUTC(iso).getUTCDay() - firstDay + 7) % 7;
export const startOfWeek = (iso: string, firstDay = 0): string => addDays(iso, -weekday(iso, firstDay));
export const endOfWeek = (iso: string, firstDay = 0): string => addDays(iso, 6 - weekday(iso, firstDay));
export const daysBetween = (a: string, b: string): number => Math.round((toUTC(b).getTime() - toUTC(a).getTime()) / 86400000);

// ISO dates compare as text.
export const compare = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

// The date at `now` in a time zone. With no zone, Intl uses the reader's own, as the browser gives it.
const dateIn = (timeZone: string | undefined, now: Date): string => {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' })
      .formatToParts(now)
      .map((x) => [x.type, x.value]),
  );
  return `${p.year}-${p.month}-${p.day}`;
};

// The current date in `timeZone`, an IANA name such as "Europe/Paris". With no name, or a name that is no time zone, it is the current
// date in the reader's own time zone. `now` is the instant, so a test can name one.
export const todayIn = (timeZone?: string | null, now: Date = new Date()): string => dateIn(knownZone(timeZone), now);

// The time zone of `timeZone` as Intl names it, or undefined for the reader's own when there is no name or Intl refuses it, which it
// does only for a name that is no time zone.
const knownZone = (timeZone?: string | null): string | undefined => {
  if (!timeZone) {
    return undefined;
  }
  try {
    return new Intl.DateTimeFormat('en-US', { timeZone }).resolvedOptions().timeZone;
  } catch {
    return undefined;
  }
};

// The date a date element counts from: its `today` setting when that is a date, else today in the time zone of its `time-zone` setting.
export const todayOf = (today: string | null | undefined, timeZone?: string | null): string =>
  today && isValidISO(today) ? today : todayIn(timeZone);

// A date in the language of the page, or '' when it is not an ISO date. In English: "10/30/2026" in figures, as it is typed.
export const formatNumeric = (iso: string | null | undefined, language: string): string => (parts(iso) ? dateText(language, iso, 'numeric') : '');
// "October 30, 2026"
export const formatLong = (iso: string | null | undefined, language: string): string => (parts(iso) ? dateText(language, iso, 'long') : '');
// "Friday, October 30, 2026"
export const formatFull = (iso: string | null | undefined, language: string): string => (parts(iso) ? dateText(language, iso, 'full') : '');
// "October 2026"
export const formatMonth = (iso: string | null | undefined, language: string): string => (parts(iso) ? dateText(language, iso, 'month') : '');

/** A period in words: "October 1, 2026 to October 30, 2026" in English, and a whole calendar month as the month, "September 2026". */
export const periodWords = (start: string, end: string, language: string): string =>
  start === startOfMonth(start) && end === endOfMonth(start)
    ? formatMonth(start, language)
    : textOf(language, 'fromTo', { from: formatLong(start, language), to: formatLong(end, language) });

const LETTERS = { year: 'yearLetters', month: 'monthLetters', day: 'dayLetters' } as const;

// The format a date is typed in, written with the letters of the language: MM/DD/YYYY in English.
export const typedFormat = (language: string): string => {
  const { order, separator } = dateOrder(language);
  return order.map((part) => textOf(language, LETTERS[part])).join(separator);
};

// Reads a date typed in figures, in the order of the language: MM/DD/YYYY in English, DD/MM/YYYY in Spanish. Also reads one-digit months and
// days, the digits of the language, any marks between the figures, and an ISO date. Returns the ISO date, or '' when the text is not a real date.
export const parseTyped = (text: string | null | undefined, language: string): string => {
  const value = plainDigits(String(text ?? '').trim());
  if (isValidISO(value)) {
    return value;
  }
  const m = /^(\d{1,4})\D+(\d{1,4})\D+(\d{1,4})$/.exec(value);
  if (!m) {
    return '';
  }
  const found = new Map<DatePart, string>(dateOrder(language).order.map((part, i) => [part, m[i + 1] ?? '']));
  const [year, month, day] = [found.get('year') ?? '', Number(found.get('month')), Number(found.get('day'))];
  return year.length === 4 && isReal(Number(year), month, day) ? toISO(Number(year), month, day) : '';
};

// The date the messages show as an example of the format.
const EXAMPLE_DATE = '2026-07-01';

export interface CheckTextResult {
  value: string;
  problem: string;
}

// Checks typed text against the limits. Returns { value, problem }: the ISO date when the text is acceptable, and a
// message that states the problem and the fix when it is not. Empty text is neither: value '' and no problem.
export const checkText = (
  text: string | null | undefined,
  { min = '', max = '', isDateDisabled = null, language, example }: CheckTextOptions,
): CheckTextResult => {
  if (!String(text ?? '').trim()) {
    return { value: '', problem: '' };
  }
  const value = parseTyped(text, language);
  const problem = (key: 'dateNotReal' | 'dateTooEarly' | 'dateTooLate' | 'dateNotAvailable', date: string): CheckTextResult => ({
    value: '',
    problem: textOf(language, key, { format: typedFormat(language), example: example ?? formatNumeric(EXAMPLE_DATE, language), date }),
  });
  if (!value) {
    return problem('dateNotReal', '');
  }
  if (min && compare(value, min) < 0) {
    return problem('dateTooEarly', formatNumeric(min, language));
  }
  if (max && compare(value, max) > 0) {
    return problem('dateTooLate', formatNumeric(max, language));
  }
  if (isDateDisabled?.(value)) {
    return problem('dateNotAvailable', formatLong(value, language));
  }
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
export const fiscalYearOf = (iso: string): number => {
  const [y, m] = partsOf(iso);
  return m >= FISCAL_START_MONTH ? y + FISCAL_YEAR_OFFSET : y - 1 + FISCAL_YEAR_OFFSET;
};
export const fiscalYearStart = (fiscalYear: number): string => toISO(fiscalYear - FISCAL_YEAR_OFFSET, FISCAL_START_MONTH, 1);
export const fiscalYearEnd = (fiscalYear: number): string => addDays(toISO(fiscalYear - FISCAL_YEAR_OFFSET + 1, FISCAL_START_MONTH, 1), -1);

/** The sentence that says on which day the fiscal year starts, with the brand when the config names one. */
export const fiscalStartHint = (language: string): string => {
  const date = dateText(language, toISO(2026, FISCAL_START_MONTH, 1), 'monthDay');
  const brand = values.brand.adjective;
  return brand ? textOf(language, 'brandFiscalYearStarts', { brand, date }) : textOf(language, 'fiscalYearStarts', { date });
};

let nextId = 0;
export const uid = (prefix: string): string => `${prefix}-${++nextId}`;
