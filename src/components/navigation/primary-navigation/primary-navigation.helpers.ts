// What the primary navigation works out from its entries and their sizes.
import type { Entry } from '../../../shared/entry.types';

export const isGroup = (item: Entry): boolean => Boolean(item.children?.length);

/** Whether the entry is the current page or holds it. */
export const holdsCurrent = (item: Entry): boolean => item.current === true || Boolean(item.children?.some((child) => child.current));

/**
 * How many entries, from the first, fit in a row of the given width. When some do not fit, the row also holds the button for the rest. A button with no
 * width is not shown, as in the vertical list, and then every entry stays.
 */
export function entriesThatFit(row: number, entries: readonly number[], button: number): number {
  const total = entries.reduce((sum, width) => sum + width, 0);
  if (button === 0 || total <= row) {
    return entries.length;
  }
  let left = row - button;
  const firstOut = entries.findIndex((width) => {
    left -= width;
    return left < 0;
  });
  return Math.max(firstOut, 0);
}
