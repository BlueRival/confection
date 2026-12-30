// The times of a status strip: reading them, cutting a period into blocks, and writing them. Every time is in UTC.
import type { Printable } from '../../../shared/printable';
import type { StripStep } from '../../../shared/setting-types';
import { dateFormat, firstDayOfWeek, timeText } from '../../../shared/language/formats';
import type { Reader } from '../../../shared/language/reader';
import type { Span, StripView } from './status-strip.types';

export const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
export const DAY = 24 * HOUR;

// From the longest step to the shortest, with its usual length.
const LENGTHS: Readonly<Record<StripStep, number>> = { year: 365 * DAY, month: 30 * DAY, week: 7 * DAY, day: DAY, hour: HOUR, minute: MINUTE };
export const STEPS = ['year', 'month', 'week', 'day', 'hour', 'minute'] as const;

// What a block opens into. A month opens into days, because weeks do not start where a month starts.
const INSIDE: Readonly<Partial<Record<StripStep, StripStep>>> = { year: 'month', month: 'day', week: 'day', day: 'hour', hour: 'minute' };

// More blocks than this in one view are too many to read, and slow: the step becomes longer until they are fewer.
const MOST_BLOCKS = 1500;

const TIME = /^(\d{4}-\d{2}-\d{2})(?:[T ](\d{2}:\d{2})(?::\d{2}(?:\.\d+)?)?(Z|[+-]\d{2}:\d{2})?)?$/;

/** The moment of a text such as `2026-09-08` or `2026-09-08T02:10Z`, to the minute, or NaN. A day without a time is its first moment, or as an end its last. */
export function momentOf(text: Printable, side: 'start' | 'end'): number {
  const [, day, clock, zone = 'Z'] = TIME.exec(String(text ?? '')) ?? [];
  if (day === undefined) {
    return Number.NaN;
  }
  return clock === undefined ? Date.parse(`${day}T00:00Z`) + (side === 'end' ? DAY : 0) : Date.parse(`${day}T${clock}${zone}`);
}

export const isShorter = (a: StripStep, b: StripStep): boolean => LENGTHS[a] < LENGTHS[b];

/** The step of the blocks inside a block, or none when it is already as fine as the reader may go. */
export function insideOf(step: StripStep, finest: StripStep): StripStep | undefined {
  const next = INSIDE[step];
  return next === undefined || isShorter(next, finest) ? undefined : next;
}

/** The step that is asked for, or the next longer one that gives a number of blocks that can be read. */
export function readableStep(step: StripStep, { from, to }: Span): StripStep {
  const asked = STEPS.indexOf(step);
  return STEPS.slice(0, asked + 1).findLast((one) => (to - from) / LENGTHS[one] <= MOST_BLOCKS) ?? 'year';
}

// The first moment of the step that a moment is in.
function startOf(at: number, step: StripStep, weekStart: number): number {
  const day = new Date(at);
  if (step === 'year') {
    return Date.UTC(day.getUTCFullYear(), 0, 1);
  }
  if (step === 'month') {
    return Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), 1);
  }
  if (step === 'week') {
    return Math.floor(at / DAY) * DAY - ((day.getUTCDay() - weekStart + 7) % 7) * DAY;
  }
  return Math.floor(at / LENGTHS[step]) * LENGTHS[step];
}

// The first moment of the next step.
function nextOf(at: number, step: StripStep): number {
  const day = new Date(at);
  if (step === 'year') {
    return Date.UTC(day.getUTCFullYear() + 1, 0, 1);
  }
  return step === 'month' ? Date.UTC(day.getUTCFullYear(), day.getUTCMonth() + 1, 1) : at + LENGTHS[step];
}

/** The blocks of a view, in order. The first and the last are cut where the period starts and ends. */
export function spansOf({ from, to, step }: StripView, reader: Reader): Span[] {
  const spans: Span[] = [];
  let at = startOf(from, step, firstDayOfWeek(reader));
  while (at < to) {
    const next = nextOf(at, step);
    spans.push({ from: Math.max(at, from), to: Math.min(next, to) });
    at = next;
  }
  return spans;
}

/** A moment as the data writes it: `2026-09-08`, or `2026-09-08T02:10Z` when it is not the start of a day or the step is shorter than a day. */
export function writtenMoment(at: number, step: StripStep = 'day'): string {
  const text = new Date(at).toISOString();
  return at % DAY === 0 && !isShorter(step, 'day') ? text.slice(0, 10) : `${text.slice(0, 16)}Z`;
}

const clockOf = (reader: Reader, at: number): string => timeText(reader, new Date(at).toISOString().slice(11, 16));

/** A moment for the reader: the day, and the time when there is one. */
export const momentText = (reader: Reader, at: number, timed = at % DAY !== 0): string => {
  const day = dateFormat(reader, 'long').format(at);
  return timed ? `${day}, ${clockOf(reader, at)} UTC` : day;
};

/** The end of a span for the reader. The end of a day is that day, not the first moment of the next one. */
export const endText = (reader: Reader, at: number): string => (at % DAY === 0 ? momentText(reader, at - DAY) : momentText(reader, at));

/** The two ends of a span for the reader: both times when it is inside one day, and otherwise both days. The same text twice is one day. */
export function endsOf(reader: Reader, { from, to }: Span, namesDay: boolean): readonly [string, string] {
  const whole = from % DAY === 0 && to % DAY === 0;
  if (!whole && Math.floor(from / DAY) === Math.floor((to - 1) / DAY)) {
    const start = clockOf(reader, from);
    return [namesDay ? `${dateFormat(reader, 'long').format(from)}, ${start}` : start, `${clockOf(reader, to)} UTC`];
  }
  return whole ? [momentText(reader, from), endText(reader, to)] : [momentText(reader, from, true), momentText(reader, to, true)];
}

/** The name of a block beside the strip, which has little room. */
export function shortName(reader: Reader, at: number, { step, from, to }: StripView): string {
  if (isShorter(step, 'day')) {
    return to - from > DAY ? `${dateFormat(reader, 'short').format(at)}, ${clockOf(reader, at)}` : clockOf(reader, at);
  }
  return dateFormat(reader, step === 'year' ? 'year' : step === 'month' ? 'monthYearShort' : 'short').format(at);
}
