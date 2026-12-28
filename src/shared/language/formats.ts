// Dates and times as a reader writes them, by the Intl formats of the browser and the formats that the page or the brand file sets. A date is an ISO string,
// "2026-10-30", read as a UTC day, so the reader's time zone never moves it. A language the browser has no formats for is written in English.
import { textOf } from './language';
import { DIRECTION_MARKS, numberFormat } from './numbers';
import { asReader, localesOf } from './reader';
import type { Audience, Reader } from './reader';
import type { Printable } from '../printable';

export type DateStyle =
  | 'numeric'
  | 'long'
  | 'full'
  | 'month'
  | 'short'
  | 'shortFull'
  | 'monthShort'
  | 'year'
  | 'monthYearShort'
  | 'weekdayShort'
  | 'weekdayLong'
  | 'monthDay';

// What each style writes, shown in English.
const STYLES: Readonly<Record<DateStyle, Intl.DateTimeFormatOptions>> = {
  numeric: { year: 'numeric', month: '2-digit', day: '2-digit' }, // 10/30/2026
  long: { year: 'numeric', month: 'long', day: 'numeric' }, // October 30, 2026
  full: { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }, // Friday, October 30, 2026
  month: { year: 'numeric', month: 'long' }, // October 2026
  short: { month: 'short', day: 'numeric' }, // Oct 30
  shortFull: { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' }, // Fri, Oct 30, 2026
  monthShort: { month: 'short' }, // Oct
  year: { year: 'numeric' }, // 2026
  monthYearShort: { month: 'short', year: 'numeric' }, // Oct 2026
  weekdayShort: { weekday: 'short' }, // Fri
  weekdayLong: { weekday: 'long' }, // Friday
  monthDay: { month: 'long', day: 'numeric' }, // October 30
};

// Making a format is slow and a chart writes hundreds of labels, so each format is made once per reader and style, and reused. A format
// holds no state between calls, so reusing one cannot change a text. Entries are never changed or removed.
const dateFormats = new Map<string, Intl.DateTimeFormat>();

// The engines differ in the space they put before a.m. and p.m. (a narrow no-break space or a plain one). It is always a plain space here, so
// every engine writes the same text.
const NARROW_SPACE = / /g;

// The languages a date in words is written in. English is the one language whose order in words differs by region: a reader who puts the day first in figures
// has it first in words too.
function wordLocales(reader: Reader): string[] {
  const [code = 'en', ...others] = localesOf(reader);
  const { date } = reader.formats;
  if (date === undefined || date.startsWith('Y') || new Intl.Locale(code).language !== 'en') {
    return [code, ...others];
  }
  const dayFirst = new Intl.DateTimeFormat(code, STYLES.monthDay).formatToParts(0)[0]?.type === 'day';
  return dayFirst === date.startsWith('D') ? [code, ...others] : [date.startsWith('D') ? 'en-001' : 'en-US', ...others];
}

/** The date format of a reader and a style, in UTC. */
export function dateFormat(audience: Audience, style: DateStyle): Intl.DateTimeFormat {
  const reader = asReader(audience);
  const key = `${reader.key}|${style}`;
  let format = dateFormats.get(key);
  if (format === undefined) {
    format = new Intl.DateTimeFormat(wordLocales(reader), { ...STYLES[style], timeZone: 'UTC' });
    dateFormats.set(key, format);
  }
  return format;
}

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

// The parts of a date that a brand or a page writes in letters: `D MMM YYYY`.
const LETTERS = /Y+|M+|D+/g;

// A date in figures in the letters of the formats: 2026-10-30 for `YYYY-MM-DD`, 30 Oct 2026 for `D MMM YYYY`.
function inLetters(reader: Reader, letters: string, time: number): string {
  const day = new Date(time);
  const figures = { Y: day.getUTCFullYear(), M: day.getUTCMonth() + 1, D: day.getUTCDate() };
  return letters.replace(LETTERS, (part) => {
    if (part.startsWith('MMM')) {
      return monthName(reader, time, part === 'MMM' ? 'short' : 'long');
    }
    const figure = part.startsWith('Y') ? figures.Y : part.startsWith('M') ? figures.M : figures.D;
    return numberFormat(reader, { minimumIntegerDigits: part.length, useGrouping: false }).format(figure);
  });
}

// The name of the month as it stands beside a day: in some languages it differs from the name alone.
const monthName = (reader: Reader, time: number, width: 'short' | 'long'): string =>
  dateFormat(reader, width === 'short' ? 'short' : 'monthDay')
    .formatToParts(time)
    .find((p) => p.type === 'month')?.value ?? '';

/** The month, 1 to 12, whose name a reader typed, long or short and with or without a point, or 0 when it is none. */
export function monthNamed(audience: Audience, name: string): number {
  const reader = asReader(audience);
  const plain = (text: string): string => text.toLocaleLowerCase(standardOf(reader)).replaceAll('.', '');
  const months = Array.from({ length: 12 }, (_, i) => Date.UTC(2026, i, 1));
  return (
    months.findIndex((time) => [monthName(reader, time, 'short'), monthName(reader, time, 'long')].some((one) => plain(one) === plain(name))) + 1
  );
}

const standardOf = (reader: Reader): string => localesOf(reader)[0] ?? 'en';

/** A date in a style, or the text itself when it is not an ISO date: "2026-10-30" is "October 30, 2026" in English. */
export function dateText(audience: Audience, date: Printable, style: DateStyle): string {
  const m = ISO_DATE.exec(String(date ?? ''));
  if (!m) {
    return String(date ?? '');
  }
  const reader = asReader(audience);
  const time = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  if (style === 'numeric' && reader.formats.date !== undefined) {
    return inLetters(reader, reader.formats.date, time);
  }
  return dateFormat(reader, style).format(time).replace(NARROW_SPACE, ' ');
}

export type DatePart = 'year' | 'month' | 'day';

export interface DateOrder {
  readonly order: readonly DatePart[];
  readonly separator: string;
}

const PART: Readonly<Record<string, DatePart>> = { Y: 'year', M: 'month', D: 'day' };

/** The order of year, month and day in a date written in figures, and the mark between them: month, day, year and "/" in English. */
export function dateOrder(audience: Audience): DateOrder {
  const letters = asReader(audience).formats.date;
  if (letters !== undefined) {
    const order = [...letters.matchAll(LETTERS)].map(([part]) => PART[part.charAt(0)] ?? 'day');
    return { order, separator: /[^YMD]+/.exec(letters)?.[0] ?? '/' };
  }
  const found = dateFormat(audience, 'numeric').formatToParts(0);
  const order = found.map((p) => p.type).filter((t): t is DatePart => t === 'year' || t === 'month' || t === 'day');
  const literal = found.find((p) => p.type === 'literal')?.value.replace(DIRECTION_MARKS, '') ?? '/';
  return { order, separator: literal || '/' };
}

/** Whether the clock of a reader counts 12 hours and writes a.m. and p.m. */
export const usesHalfDays = (audience: Audience): boolean => {
  const reader = asReader(audience);
  if (reader.formats.time !== undefined) {
    return reader.formats.time !== '24h';
  }
  const cycle = new Intl.DateTimeFormat(localesOf(reader), { hour: 'numeric' }).resolvedOptions().hourCycle;
  return cycle === 'h11' || cycle === 'h12';
};

const CLOCK: Readonly<Record<'time' | 'hour', Intl.DateTimeFormatOptions>> = {
  time: { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }, // 9:30 a.m.
  hour: { hour: 'numeric', timeZone: 'UTC' }, // 9 a.m.
};

function clockFormat(reader: Reader, style: 'time' | 'hour'): Intl.DateTimeFormat {
  const key = `${reader.key}|${style}`;
  let format = dateFormats.get(key);
  if (format === undefined) {
    const { time } = reader.formats;
    const cycle: Intl.DateTimeFormatOptions = time === undefined ? {} : { hourCycle: time === '24h' ? 'h23' : 'h12' };
    format = new Intl.DateTimeFormat(localesOf(reader), { ...CLOCK[style], ...cycle });
    dateFormats.set(key, format);
  }
  return format;
}

/** A time of day, "09:30", as the reader writes it: "9:30 a.m." in English, or with `hour` only the hour, "9 a.m.". The words for a.m. and p.m.
 * come from the language's table. */
export function timeText(audience: Audience, value: string | null | undefined, style: 'time' | 'hour' = 'time'): string {
  const m = /^(\d{2}):(\d{2})$/.exec(value ?? '');
  if (!m) {
    return '';
  }
  const hour = Number(m[1]);
  const half = textOf(audience, hour < 12 ? 'am' : 'pm');
  return clockFormat(asReader(audience), style)
    .formatToParts(Date.UTC(1970, 0, 1, hour, Number(m[2])))
    .map((p) => (p.type === 'dayPeriod' ? half : p.value))
    .join('')
    .replace(NARROW_SPACE, ' ');
}

// Intl.Locale.prototype.getWeekInfo is in every engine the library runs in, but not yet in the TypeScript library files.
interface WeekInfo {
  readonly firstDay: number;
}
type LocaleWithWeek = Intl.Locale & { getWeekInfo?: () => WeekInfo };

const WEEK_START = { sunday: 0, monday: 1, saturday: 6 } as const;

/** The day a week starts on for a reader, counted from Sunday as 0: 1, Monday, in Spanish. */
export function firstDayOfWeek(audience: Audience): number {
  const reader = asReader(audience);
  if (reader.formats.weekStart !== undefined) {
    return WEEK_START[reader.formats.weekStart];
  }
  const locale = new Intl.Locale(standardOf(reader)) as LocaleWithWeek;
  return (locale.getWeekInfo?.().firstDay ?? 7) % 7;
}
