// The keys that every menu shares: where an arrow, Home and End go, and what a typed letter finds.
import { TYPEAHEAD_MS, typeahead } from '../typeahead';

export type MoveTarget = 'first' | 'last' | 'next' | 'previous';

/** The index that a move leads to, in a list that goes on from its last item to its first. `current` is -1 when no item has the focus. */
export const movedIndex = (target: MoveTarget, current: number, count: number): number =>
  ({ first: 0, last: count - 1, next: (current + 1) % count, previous: (current - 1 + count) % count })[target];

/** Whether a key types a letter, and is not a shortcut of the browser or the page. */
export const typesLetter = (event: KeyboardEvent): boolean =>
  event.key.length === 1 && event.key !== ' ' && !event.ctrlKey && !event.metaKey && !event.altKey;

/** Finds the item that a typed letter leads to. It remembers the letters typed in the last half second. */
export function menuTyping(): (items: readonly HTMLElement[], current: number, key: string) => HTMLElement | undefined {
  let remembered = '';
  let timer: number | undefined;
  return (items, current, key) => {
    clearTimeout(timer);
    const { typed, index } = typeahead({ labels: items.map((item) => item.textContent ?? ''), current, key, typed: remembered });
    remembered = typed;
    timer = window.setTimeout(() => {
      remembered = '';
    }, TYPEAHEAD_MS);
    return items[index];
  };
}
