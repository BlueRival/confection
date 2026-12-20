// The rules of the heatmap for the sequential scale of the info color. A config gives the info role to a color family of its own, and the class of a
// cell names that family (`<prefix>-heatmap__cell--<family>-<step>`), so these rules are made for each config. The rules of the two scales that
// every config has, blue and red, are in the stylesheet of the heatmap.
import type { LibraryValues } from '../../boundaries/library-values.ts';

const STEPS = 9;

/** The name of the stylesheet among the generated files. */
export const INFO_SCALE_SHEET = 'heatmap-info-scale.css';
/** The id of the item that the rules belong to. */
export const INFO_SCALE_ITEM = 'heatmap';

/** The nine rules, in the elements layer. */
export function infoScaleSheet(values: LibraryValues, prefix: string): string {
  const name = values.scales.info;
  const rules = Array.from(
    { length: STEPS },
    (_, index) => `  .${prefix}-heatmap__cell--${name}-${index + 1} { fill: var(--${prefix}-color-dataviz-sequential-${name}-${index + 1}); }`,
  );
  return [`@layer ${prefix}.elements {`, ...rules, '}', ''].join('\n');
}
