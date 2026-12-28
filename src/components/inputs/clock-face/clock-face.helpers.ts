// The times of a clock face, as minutes since midnight. Nothing here draws.
import { timeText, usesHalfDays } from '../../../shared/language/formats';
import { formatTime, pad, toMinutes } from '../../../shared/times';
import type { ClockOption, TimeLimits } from './clock-face.types';
import type { Audience } from '../../../shared/language/reader';

export const HALF_DAY = 720;
const FIVE_MINUTE_STEPS = [5, 10, 15, 30];

export const textOf = (time: number): string => `${pad(Math.floor(time / 60))}:${pad(time % 60)}`;

/** The minutes since midnight of hh:mm, or null when the text is not a time of day. */
export const readTime = (text: string | null | undefined): number | null =>
  /^([01]\d|2[0-3]):[0-5]\d$/.test(text ?? '') ? toMinutes(text ?? '') : null;

const bounds = ({ min, max }: TimeLimits): [first: number, last: number] => [readTime(min) ?? 0, readTime(max) ?? 2 * HALF_DAY - 1];

/** The minutes on the minute dial. A step that does not land on the twelve places of a clock becomes 5. */
export const minutesOf = (step: number): number[] => {
  const real = FIVE_MINUTE_STEPS.includes(Number(step)) ? Number(step) : 5;
  return Array.from({ length: 60 / real }, (_, i) => i * real);
};

const isInside = (time: number, limits: TimeLimits): boolean => {
  const [first, last] = bounds(limits);
  return time >= first && time <= last;
};

/** The times the dials can give from `from`, over `length` minutes. */
export const timesIn = (from: number, length: number, limits: TimeLimits): number[] =>
  Array.from({ length: length / 60 }, (_, hour) => minutesOf(limits.step).map((minute) => from + hour * 60 + minute))
    .flat()
    .filter((time) => isInside(time, limits));

/** The wanted time when it can be chosen, else the nearest time in the stretch that can. Null when there is none. */
export const nearest = (wanted: number, from: number, length: number, limits: TimeLimits): number | null => {
  if (isInside(wanted, limits)) {
    return wanted;
  }
  const times = timesIn(from, length, limits);
  return times.length > 0 ? times.reduce((best, time) => (Math.abs(time - wanted) < Math.abs(best - wanted) ? time : best)) : null;
};

interface DialContext {
  readonly limits: TimeLimits;
  readonly reader: Audience;
}

// One hour of the dial. `value` is the hour in 24 hours.
const hourOption = (value: number, text: string, chosen: number | null, { limits, reader }: DialContext): ClockOption => ({
  value,
  text,
  name: timeText(reader, textOf(value * 60), 'hour'),
  turn: (value % 12) * 30,
  inner: false,
  selected: value === chosen,
  blocked: timesIn(value * 60, 60, limits).length === 0,
});

/** The hours of the dial. In a language that writes a.m. and p.m., the twelve hours of the morning or the afternoon, from 12 at the top. In
 * a language that counts 24 hours, all of them: 0 to 11 on the outer ring and 12 to 23 on the inner ring, each from the top. */
export const hourOptions = (late: boolean, chosen: number | null, context: DialContext): ClockOption[] => {
  if (!usesHalfDays(context.reader)) {
    return Array.from({ length: 24 }, (_, value) => ({ ...hourOption(value, String(value), chosen, context), inner: value >= 12 }));
  }
  return Array.from({ length: 12 }, (_, i) => hourOption(i + (late ? 12 : 0), String(i || 12), chosen, context));
};

/** The minutes of one hour. `chosen` is the whole time, which need not be one of them. */
export const minuteOptions = (hour: number, chosen: number | null, { limits, reader }: { limits: TimeLimits; reader: Audience }): ClockOption[] =>
  minutesOf(limits.step).map((value) => {
    const time = hour * 60 + value;
    return {
      value,
      text: pad(value),
      name: formatTime(textOf(time), reader),
      turn: value * 6,
      inner: false,
      selected: time === chosen,
      blocked: !isInside(time, limits),
    };
  });
