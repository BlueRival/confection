// How a day relates to the chosen date or the range.
import { compare } from '../../../shared/dates';

export interface DayState {
  readonly selected: boolean;
  readonly first?: boolean;
  readonly last?: boolean;
  readonly inside?: boolean;
  readonly preview?: boolean;
}

interface Chosen {
  readonly range: boolean;
  readonly value: string;
  readonly start: string;
  readonly end: string;
}

/** The state of a date. While a person picks the end of a range, the date they point at shows how far it would go. */
export function dayStateOf(date: string, { range, value, start, end }: Chosen, pointed: string): DayState {
  if (!range) {
    return { selected: date === value };
  }
  const preview = start && !end ? pointed : '';
  const last = end || (preview && compare(preview, start) > 0 ? preview : '');
  return {
    selected: date === start || date === end,
    first: Boolean(start) && date === start && Boolean(last) && last !== start,
    last: Boolean(last) && date === last && date !== start,
    inside: Boolean(start && last) && compare(date, start) > 0 && compare(date, last) < 0,
    preview: !end && Boolean(last),
  };
}
