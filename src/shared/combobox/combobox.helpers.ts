// Functions on the options of a combobox.
import type { ComboEntry, ComboOption } from './combobox.types';

// A list of options that may hold groups, as { group, options: [...] } entries or as options with a `group` property.
export const flatten = (options: readonly ComboEntry[] | null | undefined): ComboOption[] => (options ?? []).flatMap((entry) => (
  'options' in entry ? entry.options.map((o) => ({ ...o, group: entry.group })) : [entry]
));

// Keeps the order of the options and gathers each group under its first appearance.
export const gather = (options: readonly ComboOption[]): ComboOption[] => {
  const order = [...new Set(options.map((o) => o.group ?? ''))];
  return order.flatMap((group) => options.filter((o) => (o.group ?? '') === group));
};
