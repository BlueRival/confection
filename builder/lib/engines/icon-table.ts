// The icon style table of a registry: the file icon-style.json of its stock, checked once for each registry, as a registry reads it once.
import { parseIconTable, type IconTable } from '../../config/icon-style.ts';
import type { Registry } from './registry.ts';

const checked = new WeakMap<Registry, IconTable>();

/** The icon style table of the stock that a registry reads. */
export function iconTableOf(registry: Registry): IconTable {
  const known = checked.get(registry) ?? parseIconTable(registry.json('icon-style.json'));
  checked.set(registry, known);
  return known;
}
