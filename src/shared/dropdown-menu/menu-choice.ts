// The groups of a menu, and what a choice changes in its items.
import type { Entry, EntryChoice } from '../entry.types';

/** The items from one heading or line to the next. `start` is the place of its first item in the menu. */
export interface MenuSection<Item extends Entry> {
  readonly heading: string | undefined;
  readonly start: number;
  readonly items: readonly Item[];
}

export const menuSections = <Item extends Entry>(items: readonly Item[]): MenuSection<Item>[] => {
  const starts = items.flatMap((item, index) => (index === 0 || item.heading || item.divider ? [index] : []));
  return starts.map((start, place) => ({ heading: items[start]?.heading, start, items: items.slice(start, starts[place + 1]) }));
};

// A radio that is chosen stays checked. A checkbox changes.
const checkedAfter = (item: Entry): boolean => item.type === 'radio' || !item.checked;

/** What the menu tells the page when a person chooses the item. */
export const choiceOf = (item: Entry): EntryChoice => {
  const value = item.value ?? item.label;
  return item.type ? { value, checked: checkedAfter(item) } : { value };
};

// A radio that is chosen clears the other radios of its group.
const listAfter = <Item extends Entry>(items: readonly Item[], chosen: Entry): Item[] => {
  const group = menuSections(items).find((section) => section.items.some((item) => item === chosen))?.items ?? [];
  return items.map((item) => {
    if (item === chosen) {
      return item.type ? { ...item, checked: checkedAfter(item) } : item;
    }
    return chosen.type === 'radio' && item.type === 'radio' && group.includes(item) ? { ...item, checked: false } : item;
  });
};

/** The items after a person chose one of them, or one in a submenu. */
export const itemsAfter = (items: readonly Entry[], chosen: Entry): Entry[] =>
  listAfter(items, chosen).map((item) => (item.children ? { ...item, children: listAfter(item.children, chosen) } : item));
