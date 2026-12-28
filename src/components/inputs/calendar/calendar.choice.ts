// The choice of a month and a year that the title of a month opens: which there are, which can be chosen, and where the keys go.
import { compare, endOfMonth, parts, startOfMonth, toISO } from '../../../shared/dates';

/** How far the years reach before and after today when nothing limits them: far enough for a birth date, and for the end of a long contract. */
const [YEARS_BACK, YEARS_ON] = [120, 50];
/** How many years a page key moves. */
const DECADE = 10;

export interface Limits {
  readonly min: string;
  readonly max: string;
}

const yearOf = (date: string): number => parts(date)?.[0] ?? 0;

/** The years that can be chosen, the earliest first. The year on view is always one of them. */
export const yearsFor = (shown: string, today: string, { min, max }: Limits): number[] => {
  const first = Math.min(yearOf(shown), min ? yearOf(min) : yearOf(today) - YEARS_BACK);
  const last = Math.max(yearOf(shown), max ? yearOf(max) : yearOf(today) + YEARS_ON);
  return Array.from({ length: last - first + 1 }, (_, index) => first + index);
};

/** The first days of the twelve months of a year. */
export const monthsOf = (year: number): string[] => Array.from({ length: 12 }, (_, index) => toISO(year, index + 1, 1));

/** Whether a month has no day between the limits. */
export const isOutside = (first: string, { min, max }: Limits): boolean =>
  (min !== '' && compare(endOfMonth(first), min) < 0) || (max !== '' && compare(first, max) > 0);

/** The month nearest to this one that has a day between the limits. */
export const insideLimits = (first: string, limits: Limits): string => {
  if (!isOutside(first, limits)) {
    return first;
  }
  return startOfMonth(limits.min && compare(first, limits.min) < 0 ? limits.min : limits.max);
};

/** The place in a list that a key goes to from another place, or undefined for a key that does not move. */
export const placeAfter = (key: string, from: number, count: number, columns: number): number | undefined => {
  const steps: Readonly<Record<string, number>> = {
    ArrowUp: -columns,
    ArrowDown: columns,
    ArrowLeft: -1,
    ArrowRight: 1,
    PageUp: -DECADE,
    PageDown: DECADE,
    Home: -count,
    End: count,
  };
  const step = Object.hasOwn(steps, key) ? steps[key] : undefined;
  if (step === undefined) {
    return undefined;
  }
  const isAcross = Math.abs(step) === columns && columns > 1;
  const to = from + step;
  return isAcross && (to < 0 || to >= count) ? from : Math.min(count - 1, Math.max(0, to));
};
