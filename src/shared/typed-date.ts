// What a person means by a date they type. Every common way of writing one is read: figures with any mark or none between them, the name of a month in the
// language of the page or in English, a year of two digits, and the words today, tomorrow and yesterday. Where two readings are possible, as for 03/04/2026,
// the format of the page decides, and the field then shows the date in words.
import { dateFormat, dateOrder } from './language/formats';
import type { DatePart } from './language/formats';
import { plainDigits } from './language/numbers';
import { asReader, localesOf } from './language/reader';
import type { Audience } from './language/reader';

/** A date as its year, month and day, not yet checked against the calendar. */
type Read = readonly [year: number, month: number, day: number];

export interface TypedDateHints {
  /** The day that is today, as an ISO date. The words for days and a year of two digits count from it. */
  readonly today: string;
  /** Whether the day can be chosen. It settles the century of a year of two digits. */
  readonly fits: (iso: string) => boolean;
}

const DAY = 86_400_000;
const pad = (n: number, width = 2): string => String(n).padStart(width, '0');

// The ISO date of a year, month and day, or '' when the calendar has no such day.
function isoOf([year, month, day]: Read): string {
  const at = new Date(Date.UTC(year, month - 1, day));
  const isReal = year >= 1000 && year <= 9999 && at.getUTCMonth() === month - 1 && at.getUTCDate() === day;
  return isReal ? `${pad(year, 4)}-${pad(month)}-${pad(day)}` : '';
}

// Letters without their case, their accents and the points of a short form, so "Sept.", "sept" and "SEPT" are one, and "miercoles" is "miércoles".
const bare = (word: string): string =>
  word
    .normalize('NFD')
    .replace(/\p{Mn}/gu, '')
    .replaceAll('.', '')
    .toLowerCase();

// The words of a language that a date may hold.
interface DateWords {
  readonly months: readonly (readonly string[])[];
  readonly weekdays: ReadonlySet<string>;
  /** What stands between the parts, such as "de" in Spanish. */
  readonly between: ReadonlySet<string>;
  /** The words for a day near today, with how many days away it is. */
  readonly near: ReadonlyMap<string, number>;
}

const wordsIn = (text: string): string[] => bare(text).match(/[\p{L}\p{M}]+/gu) ?? [];
const known = new Map<string, DateWords>();

function dateWords(audience: Audience): DateWords {
  const reader = asReader(audience);
  let found = known.get(reader.key);
  if (found === undefined) {
    const days = Array.from({ length: 7 }, (_, i) => Date.UTC(2026, 0, 4 + i));
    const months = Array.from({ length: 12 }, (_, i) => Date.UTC(2026, i, 1));
    const partOf = (style: 'short' | 'monthDay' | 'month' | 'monthShort' | 'weekdayShort' | 'weekdayLong', type: string, time: number): string =>
      bare(
        dateFormat(reader, style)
          .formatToParts(time)
          .find((part) => part.type === type)?.value ?? '',
      );
    const relative = new Intl.RelativeTimeFormat(localesOf(reader), { numeric: 'auto' });
    found = {
      months: months.map((time) => (['short', 'monthDay', 'month', 'monthShort'] as const).map((style) => partOf(style, 'month', time))),
      weekdays: new Set(days.flatMap((time) => [partOf('weekdayShort', 'weekday', time), partOf('weekdayLong', 'weekday', time)])),
      between: new Set(
        dateFormat(reader, 'full')
          .formatToParts(0)
          .flatMap((part) => (part.type === 'literal' ? wordsIn(part.value) : [])),
      ),
      near: new Map([-1, 0, 1].map((away) => [bare(relative.format(away, 'day')), away])),
    };
    known.set(reader.key, found);
  }
  return found;
}

// English words are read on every page: people paste dates from everywhere.
const wordsFor = (audience: Audience): readonly DateWords[] => [dateWords(audience), dateWords('en')];
const FILLERS: ReadonlySet<string> = new Set(['of', 'the', 'st', 'nd', 'rd', 'th', 'er']);

/** The month, 1 to 12, that a word names: the whole name, its short form, or a start of the name with at least 3 letters that no other month has. 0 for none. */
function monthOf(audience: Audience, word: string): number {
  for (const { months } of wordsFor(audience)) {
    const whole = months.findIndex((names) => names.includes(word));
    if (whole >= 0) {
      return whole + 1;
    }
    const begun = months.flatMap((names, i) => (word.length >= 3 && names.some((name) => name.startsWith(word)) ? [i + 1] : []));
    if (begun.length === 1) {
      return begun[0] ?? 0;
    }
  }
  return 0;
}

const isPassedOver = (audience: Audience, word: string): boolean =>
  FILLERS.has(word) || wordsFor(audience).some(({ weekdays, between }) => weekdays.has(word) || between.has(word));

// The years that the figures of a year mean, the likely one first: 2026 for 2026, and for 26 the one from 80 years ago to 19 years ahead, and then the
// same year of the other century.
function yearsOf(figures: string, today: string): readonly number[] {
  if (figures.length === 4) {
    return [Number(figures)];
  }
  if (figures.length !== 2) {
    return [];
  }
  const now = Number(today.slice(0, 4));
  const year = Math.floor(now / 100) * 100 + Number(figures);
  const likely = year > now + 19 ? year - 100 : year <= now - 81 ? year + 100 : year;
  return [likely, likely > now ? likely - 100 : likely + 100];
}

// The first reading that is a real day and can be chosen, and else the first that is a real day, so the field can say why it cannot be chosen.
function best(readings: readonly Read[], { fits }: TypedDateHints): string {
  const days = readings.map(isoOf).filter((iso) => iso !== '');
  return days.find(fits) ?? days[0] ?? '';
}

// The year, the month and the day of three figures in the order of the page. A figure of 4 digits is the year wherever the page has it. A day and a month
// that make no real date in the order of the page are read the other way round: 30/10/2026 has one meaning everywhere.
function fromFigures(figures: readonly string[], order: readonly DatePart[], hints: TypedDateHints): string {
  const yearAt = figures.findIndex((figure) => figure.length === 4);
  if (yearAt === 1 || figures.filter((figure) => figure.length > 2).length > 1) {
    return '';
  }
  const place = yearAt < 0 ? order.indexOf('year') : yearAt;
  const [first = '', second = ''] = figures.filter((_, i) => i !== place);
  const years = yearsOf(figures[place] ?? '', hints.today);
  const isDayFirst = place !== 0 && order.indexOf('day') < order.indexOf('month');
  const [month, day] = isDayFirst ? [Number(second), Number(first)] : [Number(first), Number(second)];
  const readings = years.map((year): Read => [year, month, day]);
  // A year at the start is always followed by the month.
  return (
    best(readings, hints) ||
    (place === 0
      ? ''
      : best(
          years.map((year): Read => [year, day, month]),
          hints,
        ))
  );
}

// Figures with nothing between them, as a phone types them: 20261030, 10302026 and 103026.
function fromRun(run: string, order: readonly DatePart[], hints: TypedDateHints): string {
  if (run.length === 8 && /^(?:19|20)/.test(run)) {
    const iso = isoOf([Number(run.slice(0, 4)), Number(run.slice(4, 6)), Number(run.slice(6))]);
    if (iso !== '') {
      return iso;
    }
  }
  if (run.length !== 6 && run.length !== 8) {
    return '';
  }
  let at = 0;
  const figures = order.map((part) => {
    const from = at;
    at += part === 'year' ? run.length - 4 : 2;
    return run.slice(from, at);
  });
  return fromFigures(figures, order, hints);
}

// The name of a month with a day and a year on either side of it.
function fromWords(month: number, figures: readonly string[], order: readonly DatePart[], hints: TypedDateHints): string {
  const isYearFirst = order.indexOf('year') < order.indexOf('day');
  const [a = '', b = ''] = figures;
  const [day, year] = a.length === 4 || (isYearFirst && b.length !== 4) ? [b, a] : [a, b];
  const read = (dayFigures: string, yearFigures: string): string =>
    best(
      yearsOf(yearFigures, hints.today).map((one): Read => [one, month, Number(dayFigures)]),
      hints,
    );
  return read(day, year) || (day.length === 2 && year.length === 2 ? read(year, day) : '');
}

const nearDay = (audience: Audience, text: string, today: string): string => {
  const away = wordsFor(audience)
    .map(({ near }) => near.get(bare(text)))
    .find((one) => one !== undefined);
  return away === undefined ? '' : new Date(Date.parse(`${today}T00:00:00Z`) + away * DAY).toISOString().slice(0, 10);
};

/** The ISO date that a typed text means to a reader, or '' when it is no real date. */
export function readTypedDate(typed: string, audience: Audience, hints: TypedDateHints): string {
  const text = plainDigits(typed).trim();
  const near = nearDay(audience, text, hints.today);
  if (near !== '') {
    return near;
  }
  const { order } = dateOrder(audience);
  if (/^\d+$/.test(text)) {
    return fromRun(text, order, hints);
  }
  // A minus sign in front, or any mark that a date does not have, makes the text no date.
  if (!/^[\p{L}\p{M}\d][\p{L}\p{M}\d\s.,/\-'\u2019\u00ba\u00aa]*$/u.test(text)) {
    return '';
  }
  const figures = text.match(/\d+/g) ?? [];
  const words = wordsIn(text.replace(/[\u00ba\u00aa]/g, ' '));
  const months = words.filter((word) => monthOf(audience, word) > 0);
  if (words.some((word) => !months.includes(word) && !isPassedOver(audience, word))) {
    return '';
  }
  // A weekday can have the same short form as a month, as "mar" in Spanish. It is the weekday beside three figures, and beside another month.
  if (figures.length === 3) {
    return months.every((word) => isPassedOver(audience, word)) ? fromFigures(figures, order, hints) : '';
  }
  const month = months.length === 1 ? months[0] : months.find((word) => !isPassedOver(audience, word));
  return month === undefined || figures.length !== 2 ? '' : fromWords(monthOf(audience, month), figures, order, hints);
}
