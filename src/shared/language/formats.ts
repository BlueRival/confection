// Dates, times and numbers in the language of the page, written by the Intl formats of the browser. A date is an ISO string, "2026-10-30",
// read as a UTC day, so the reader's time zone never moves it. A language the browser has no formats for is written in English.
import { textOf } from './language';
import type { Printable } from '../printable';

const ENGLISH = 'en';

// The languages a format is made for: the one asked for, then English for a language the browser has no formats for. A code that is no
// language code at all gets English.
const localesOf = (language: string): string[] => {
  try {
    return [...Intl.getCanonicalLocales(language), ENGLISH];
  } catch {
    return [ENGLISH];
  }
};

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

// Making a format is slow and a chart writes hundreds of labels, so each format is made once per language and options, and reused. A format
// holds no state between calls, so reusing one cannot change a text. Entries are never changed or removed.
const dateFormats = new Map<string, Intl.DateTimeFormat>();
const numberFormats = new Map<string, Intl.NumberFormat>();

// The engines differ in the space they put before a.m. and p.m. (a narrow no-break space or a plain one). It is always a plain space here, so
// every engine writes the same text.
const NARROW_SPACE = / /g;

/** The date format of a language and style, in UTC. */
export function dateFormat(language: string, style: DateStyle): Intl.DateTimeFormat {
  const key = `${language}|${style}`;
  let format = dateFormats.get(key);
  if (format === undefined) {
    format = new Intl.DateTimeFormat(localesOf(language), { ...STYLES[style], timeZone: 'UTC' });
    dateFormats.set(key, format);
  }
  return format;
}

/** The number format of a language and options. */
export function numberFormat(language: string, options: Intl.NumberFormatOptions = {}): Intl.NumberFormat {
  const key = `${language}|${JSON.stringify(options)}`;
  let format = numberFormats.get(key);
  if (format === undefined) {
    format = new Intl.NumberFormat(localesOf(language), options);
    numberFormats.set(key, format);
  }
  return format;
}

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** A date in a style, or the text itself when it is not an ISO date: "2026-10-30" is "October 30, 2026" in English. */
export function dateText(language: string, date: Printable, style: DateStyle): string {
  const m = ISO_DATE.exec(String(date ?? ''));
  if (!m) {
    return String(date ?? '');
  }
  return dateFormat(language, style)
    .format(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])))
    .replace(NARROW_SPACE, ' ');
}

export type DatePart = 'year' | 'month' | 'day';

export interface DateOrder {
  readonly order: readonly DatePart[];
  readonly separator: string;
}

// The marks that set the direction of text. They sit between the parts of a date in some languages and are never typed.
const DIRECTION_MARKS = /[؜‎‏]/g;

/** The order of year, month and day in a date written in figures, and the mark between them: month, day, year and "/" in English. */
export function dateOrder(language: string): DateOrder {
  const found = dateFormat(language, 'numeric').formatToParts(0);
  const order = found.map((p) => p.type).filter((t): t is DatePart => t === 'year' || t === 'month' || t === 'day');
  const literal = found.find((p) => p.type === 'literal')?.value.replace(DIRECTION_MARKS, '') ?? '/';
  return { order, separator: literal || '/' };
}

// The value of every decimal digit the browser can write, in any numbering system: "\u0663" (Arabic three) is "3". Made once, on first use.
let digitValues: Map<string, string> | undefined;

function allDigits(): Map<string, string> {
  if (digitValues) {
    return digitValues;
  }
  const found = new Map<string, string>();
  for (const system of Intl.supportedValuesOf('numberingSystem')) {
    const written = [...new Intl.NumberFormat(`en-u-nu-${system}`, { useGrouping: false }).format(9876543210)];
    if (written.length === 10) {
      written.forEach((digit, i) => found.set(digit, String(9 - i)));
    }
  }
  digitValues = found;
  return found;
}

/** Text with the digits of any numbering system written as 0 to 9 and the direction marks taken out, so it can be read as a number or a
 * date. A reader may type the digits of their language even where the browser writes 0 to 9 for it, so every system is read. */
export function plainDigits(text: string): string {
  const values = allDigits();
  return text.replace(DIRECTION_MARKS, '').replace(/\p{Nd}/gu, (d) => values.get(d) ?? d);
}

/** Whether the clock of a language counts 12 hours and writes a.m. and p.m. */
export const usesHalfDays = (language: string): boolean => {
  const cycle = new Intl.DateTimeFormat(localesOf(language), { hour: 'numeric' }).resolvedOptions().hourCycle;
  return cycle === 'h11' || cycle === 'h12';
};

const CLOCK: Readonly<Record<'time' | 'hour', Intl.DateTimeFormatOptions>> = {
  time: { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }, // 9:30 a.m.
  hour: { hour: 'numeric', timeZone: 'UTC' }, // 9 a.m.
};

/** A time of day, "09:30", as the language writes it: "9:30 a.m." in English, or with `hour` only the hour, "9 a.m.". The words for a.m. and p.m.
 * come from the language's table. */
export function timeText(language: string, value: string | null | undefined, style: 'time' | 'hour' = 'time'): string {
  const m = /^(\d{2}):(\d{2})$/.exec(value ?? '');
  if (!m) {
    return '';
  }
  const hour = Number(m[1]);
  const key = `${language}|${style}`;
  let format = dateFormats.get(key);
  if (format === undefined) {
    format = new Intl.DateTimeFormat(localesOf(language), CLOCK[style]);
    dateFormats.set(key, format);
  }
  const half = textOf(language, hour < 12 ? 'am' : 'pm');
  return format
    .formatToParts(Date.UTC(1970, 0, 1, hour, Number(m[2])))
    .map((p) => (p.type === 'dayPeriod' ? half : p.value))
    .join('')
    .replace(NARROW_SPACE, ' ');
}

// The marks a language writes in a number: the decimal mark, and the mark between groups of thousands.
interface NumberMarks {
  readonly decimal: string;
  readonly group: string;
}

const marksOf = (language: string): NumberMarks => {
  const parts = numberFormat(language).formatToParts(12345.6);
  return { decimal: parts.find((p) => p.type === 'decimal')?.value ?? '.', group: parts.find((p) => p.type === 'group')?.value ?? ',' };
};

const escaped = (mark: string): string => mark.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const SPACE = '[\\s\\u00a0\\u202f]';

// The pattern of a number typed in a language, and the patterns of its group mark and its decimal mark. A language that groups
// with a space takes any space; a point is read as the decimal mark where the language does not group with one.
function numberPattern({ decimal, group }: NumberMarks): { whole: RegExp; group: RegExp; decimal: RegExp } {
  const g = new RegExp(SPACE).test(group) ? SPACE : escaped(group);
  const d = decimal !== '.' && group !== '.' ? `(?:${escaped(decimal)}|\\.)` : escaped(decimal);
  return {
    whole: new RegExp(`^[-\\u2212]?(?:(?:\\d+|\\d{1,3}(?:${g}\\d{3})+)(?:${d}\\d*)?|${d}\\d+)$`),
    group: new RegExp(g, 'g'),
    decimal: new RegExp(d),
  };
}

/** The number a text typed in a language means, or NaN when it is not one: "1.250,75" is 1250.75 in Spanish. Digits of any numbering system
 * are read, and groups of thousands must hold three digits. */
export function readNumber(language: string, text: string): number {
  const plain = plainDigits(text).trim();
  const pattern = numberPattern(marksOf(language));
  if (!pattern.whole.test(plain)) {
    return Number.NaN;
  }
  return Number(plain.replace(pattern.group, '').replace(pattern.decimal, '.').replace('−', '-'));
}

// Intl.Locale.prototype.getWeekInfo is in every engine the library runs in, but not yet in the TypeScript library files.
interface WeekInfo {
  readonly firstDay: number;
}
type LocaleWithWeek = Intl.Locale & { getWeekInfo?: () => WeekInfo };

/** The day a week starts on in a language and region, counted from Sunday as 0: 1, Monday, in Spanish. */
export function firstDayOfWeek(language: string): number {
  const locale = new Intl.Locale(localesOf(language)[0] ?? ENGLISH) as LocaleWithWeek;
  return (locale.getWeekInfo?.().firstDay ?? 7) % 7;
}
