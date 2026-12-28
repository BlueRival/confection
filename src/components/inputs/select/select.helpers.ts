// Functions on the entries of a select.
import type { SelectEntry, SelectItem, SelectOption } from './select.types';

type FlatEntry = SelectOption & { group?: string; placeholder?: boolean };

// Every option in a list that may hold groups, as a flat list of { value, label, disabled, group, index }. The placeholder is the
// first entry, with an empty value. `index` is the place in this list, and the id of the option in the page is made from it.
export const entriesOf = (options: readonly SelectItem[] | null | undefined, placeholder = ''): SelectEntry[] => {
  const first: FlatEntry[] = placeholder ? [{ value: '', label: placeholder, placeholder: true }] : [];
  const rest: FlatEntry[] = (options ?? []).flatMap((entry) =>
    'options' in entry ? entry.options.map((o) => ({ ...o, group: entry.group })) : [entry],
  );
  return [...first, ...rest].map((entry, index) => ({ ...entry, index }));
};

// The index of the nearest enabled entry from `from` going toward `step` (1 or -1), or -1 when there is none. A loop, not a recursion.
export const nearestEnabled = (entries: readonly SelectEntry[], from: number, step: number): number => {
  for (let i = from; i >= 0 && i < entries.length; i += step) {
    if (!entries[i]?.disabled) {
      return i;
    }
  }
  return -1;
};

// The index of the entry that the typed text asks for, or -1. The search starts after `after` and wraps. Typing one letter again
// and again goes through the entries that start with it.
export const matchIndex = (entries: readonly SelectEntry[], typed: string, after: number): number => {
  const start = (after + 1) % Math.max(entries.length, 1);
  const ordered = [...entries.slice(start), ...entries.slice(0, start)].filter((e) => !e.disabled);
  const startsWith = (text: string): SelectEntry | undefined => ordered.find((e) => e.label.toLowerCase().startsWith(text));
  const first = startsWith(typed);
  if (first) {
    return first.index;
  }
  return [...typed].every((c) => c === typed[0]) ? (startsWith(typed[0] ?? '')?.index ?? -1) : -1;
};

// The style of a label: the font of its own option, or none, so that it has the font of the brand.
export const inFontOf = (entry: SelectOption | null): Record<string, string> | undefined => (entry?.font ? { fontFamily: entry.font } : undefined);
