// Which items are in which list, and which of them move.
import type { TransferItem } from './transfer-list.types';

export type Side = 'available' | 'chosen';

export interface Lists {
  readonly available: readonly TransferItem[];
  readonly chosen: readonly TransferItem[];
}

/** Splits the items into two lists. The items to choose from keep their own order, and the chosen ones are in the order they were added. */
export function listsOf(items: readonly TransferItem[], value: readonly string[]): Lists {
  return {
    available: items.filter((item) => !value.includes(item.value)),
    chosen: value.flatMap((chosen) => items.filter((item) => item.value === chosen)),
  };
}

/** The values of the items in one list that the user has checked. */
export function checkedIn(list: readonly TransferItem[], checked: readonly string[]): readonly string[] {
  return list.filter((item) => !item.disabled && checked.includes(item.value)).map((item) => item.value);
}
