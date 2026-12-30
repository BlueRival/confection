// Functions on the options of a combobox.
import type { ComboEntry, ComboOption } from './combobox.types';

// A list of options that may hold groups, as { group, options: [...] } entries or as options with a `group` property.
export const flatten = (options: readonly ComboEntry[] | null | undefined): ComboOption[] =>
  (options ?? []).flatMap((entry) => ('options' in entry ? entry.options.map((o) => ({ ...o, group: entry.group })) : [entry]));

/** Whether the option has every word of the typed text, in any order: in its label, its hint, or its words that are not shown. */
export const matches = (option: ComboOption, text: string): boolean => {
  const all = `${option.label} ${option.hint ?? ''} ${option.keywords ?? ''}`.toLowerCase();
  return text
    .toLowerCase()
    .split(/\s+/)
    .every((word) => all.includes(word));
};

// Keeps the order of the options and gathers each group under its first appearance.
export const gather = (options: readonly ComboOption[]): ComboOption[] => {
  const order = [...new Set(options.map((o) => o.group ?? ''))];
  return order.flatMap((group) => options.filter((o) => (o.group ?? '') === group));
};
