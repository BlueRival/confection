import type { Config } from '../../config/schema.ts';
import type { Registry } from './registry.mjs';

/**
 * The explicit form of the color section that is made from key colors (seeds), with what was derived in the report and the stops of the band. A seed logo is
 * read through `readReference`, from the file that the section or `logoReference` names.
 */
export function deriveExplicit(
  colorSection: Config['color'],
  context: { readonly logoReference?: string | undefined; readonly readReference?: ((reference: string) => Buffer) | undefined },
  registry: Registry,
): { readonly color: Config['color']; readonly report: string[]; readonly bandStops: string[] };

/**
 * The explicit color section with a color for every family: a family with no anchor and no brand color of its name gets both, made as the derived form
 * makes a color for a role that no key color serves, with a line in the report for each. A family with an anchor and no brand color stays as it is. A section that needs none is given back as it is.
 */
export function fillFamilies<Section extends Pick<Config['color'], 'brand' | 'families'> | undefined>(colorSection: Section, registry: Registry): { readonly color: Section; readonly report: string[] };
