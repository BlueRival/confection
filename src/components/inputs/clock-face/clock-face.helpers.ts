// The times of a clock face, as minutes since midnight. Nothing here draws.
import { timeText } from '../../../shared/language/formats';
import { formatTime, pad, toMinutes } from '../../../shared/times';
import type { ClockOption, TimeLimits } from './clock-face.types';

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
    .flat().filter((time) => isInside(time, limits));

/** The wanted time when it can be chosen, else the nearest time in the stretch that can. Null when there is none. */
export const nearest = (wanted: number, from: number, length: number, limits: TimeLimits): number | null => {
  if (isInside(wanted, limits)) return wanted;
  const times = timesIn(from, length, limits);
  return times.length > 0 ? times.reduce((best, time) => (Math.abs(time - wanted) < Math.abs(best - wanted) ? time : best)) : null;
};

/** The twelve hours of the morning or the afternoon, from 12 at the top. `value` is the hour in 24 hours. */
export const hourOptions = (late: boolean, chosen: number | null, { limits, language }: { limits: TimeLimits; language: string }): ClockOption[] =>
  Array.from({ length: 12 }, (_, i) => {
    const value = i + (late ? 12 : 0);
    return {
      value,
      text: String(i || 12),
      name: timeText(language, textOf(value * 60), 'hour'),
      turn: i * 30,
      selected: value === chosen,
      blocked: timesIn(value * 60, 60, limits).length === 0,
    };
  });

/** The minutes of one hour. `chosen` is the whole time, which need not be one of them. */
export const minuteOptions = (hour: number, chosen: number | null, { limits, language }: { limits: TimeLimits; language: string }): ClockOption[] =>
  minutesOf(limits.step).map((value) => {
    const time = hour * 60 + value;
    return { value, text: pad(value), name: formatTime(textOf(time), language), turn: value * 6, selected: time === chosen, blocked: !isInside(time, limits) };
  });
