// The sequential scale of the info color under a name that is the same for every config, so a stylesheet can use it without knowing which color family
// the config gave the info role.
import type { LibraryValues } from '../../boundaries/library-values.ts';

const STEPS = 9;

/** The rule that sets `--<prefix>-color-dataviz-sequential-info-1` to `-9`. */
export function infoScaleRule(values: LibraryValues, prefix: string): string {
  const base = `--${prefix}-color-dataviz-sequential`;
  const lines = Array.from({ length: STEPS }, (_, index) => `${base}-info-${index + 1}:var(${base}-${values.scales.info}-${index + 1})`);
  return `:root{${lines.join(';')}}`;
}
