// What the primary navigation works out from its entries and their sizes.
import type { PrimaryNavigationGroup, PrimaryNavigationItem } from './primary-navigation.types';

export const isGroup = (item: PrimaryNavigationItem): item is PrimaryNavigationGroup => 'children' in item;

/** Whether the entry is the current page or holds it. */
export const holdsCurrent = (item: PrimaryNavigationItem): boolean =>
  isGroup(item) ? item.children.some((child) => child.current) : item.current === true;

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
