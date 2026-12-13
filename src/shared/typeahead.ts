// Typing in a menu: which item gets focus. One rule for every menu that moves focus by the letters a person types.

/** How long the typed letters are remembered, in milliseconds. A menu clears them with a timer of this length. */
export const TYPEAHEAD_MS = 500;

export interface TypeaheadState {
  labels: readonly string[];
  current: number;
  key: string;
  typed: string;
}

export interface TypeaheadResult {
  typed: string;
  index: number;
}

/**
 * The item that gets focus after a key. `labels` are the item labels in order, `current` is the index of the item that has focus (-1 for none),
 * `key` is the typed letter and `typed` the letters typed so far within TYPEAHEAD_MS. One letter typed again goes on to the next item that starts
 * with it. More letters narrow the search, which starts at the item that has focus, so focus stays when that item still matches.
 * Returns { typed, index }: the letters to remember, and the index of the item to focus (-1 when no item matches, so focus stays).
 */
export function typeahead({ labels, current, key, typed }: TypeaheadState): TypeaheadResult {
  const letters = typed + key.toLowerCase();
  const search = letters.length > 1 && [...letters].every((c) => c === letters.charAt(0)) ? letters.charAt(0) : letters;
  const from = Math.max(0, search.length > 1 ? current : current + 1);
  const index = [...labels.keys()].map((n) => (from + n) % labels.length)
    .find((n) => (labels[n] ?? '').trim().toLowerCase().startsWith(search));
  return { typed: letters, index: index ?? -1 };
}
