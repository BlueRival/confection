// The icon sets of a registry: the file icon-sets.json of its stock, checked once for each registry, as a registry reads it once.
import { parseIconSets, type IconSets } from '../../config/icon-styles.ts';
import type { Registry } from './registry.mjs';

const checked = new WeakMap<Registry, IconSets>();

/** The icon sets of the stock that a registry reads. */
export function iconSetsOf(registry: Registry): IconSets {
  const known = checked.get(registry) ?? parseIconSets(registry.json('icon-sets.json'));
  checked.set(registry, known);
  return known;
}
