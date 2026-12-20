// The groups of a menu, and what a choice changes in its items.
import type { DropdownMenuEntry, DropdownMenuItem, MenuChoice } from './dropdown-menu.types';

/** The items from one heading or line to the next. `start` is the place of its first item in the menu. */
export interface MenuSection<Item extends DropdownMenuEntry> {
  readonly heading: string | undefined;
  readonly start: number;
  readonly items: readonly Item[];
}

export const menuSections = <Item extends DropdownMenuEntry>(items: readonly Item[]): MenuSection<Item>[] => {
  const starts = items.flatMap((item, index) => (index === 0 || item.heading || item.divider ? [index] : []));
  return starts.map((start, place) => ({ heading: items[start]?.heading, start, items: items.slice(start, starts[place + 1]) }));
};

// A radio that is chosen stays checked. A checkbox changes.
const checkedAfter = (item: DropdownMenuEntry): boolean => item.type === 'radio' || !item.checked;

/** What the menu tells the page when a person chooses the item. */
export const choiceOf = (item: DropdownMenuEntry): MenuChoice => {
  const value = item.value ?? item.label;
  return item.type ? { value, checked: checkedAfter(item) } : { value };
};

// A radio that is chosen clears the other radios of its group.
const listAfter = <Item extends DropdownMenuEntry>(items: readonly Item[], chosen: DropdownMenuEntry): Item[] => {
  const group = menuSections(items).find((section) => section.items.some((item) => item === chosen))?.items ?? [];
  return items.map((item) => {
    if (item === chosen) {
      return item.type ? { ...item, checked: checkedAfter(item) } : item;
    }
    return chosen.type === 'radio' && item.type === 'radio' && group.includes(item) ? { ...item, checked: false } : item;
  });
};

/** The items after a person chose one of them, or one in a submenu. */
export const itemsAfter = (items: readonly DropdownMenuItem[], chosen: DropdownMenuEntry): DropdownMenuItem[] =>
  listAfter(items, chosen).map((item) => (item.items ? { ...item, items: listAfter(item.items, chosen) } : item));
