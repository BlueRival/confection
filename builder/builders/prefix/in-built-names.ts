// The stylesheet of a brand for a library that is already built. A brand names its color families after its own colors (its primary family may be
// `teal`), and the built library has the names of the config it was built with. So in the name of each custom property, each family of the brand
// takes the name that the built library has for the same job. The eight colors of a chart are no families: their names are the same in every library.
import { TEMPLATE_FAMILIES } from '../../lib/engines/config.ts';
import type { Renames } from './rename-families.ts';

/** The stylesheet `css` of a brand in the names of a built library. `brand` and `built` are the renames of the two (`renamesOf`). */
export function inBuiltNames(css: string, brand: Renames, built: Renames): string {
  const names = new Map(TEMPLATE_FAMILIES.map((family) => [brand[family] ?? family, built[family] ?? family]));
  return css.replace(/--(?![a-z]+-color-chart-)[a-z0-9-]+/g, (property) =>
    property
      .split('-')
      .map((word) => names.get(word) ?? word)
      .join('-'),
  );
}

// The names that a colon follows. The colon is not part of the pattern, so that the search takes no longer than the text is.
const propertiesOf = (css: string): ReadonlySet<string> =>
  new Set([...css.matchAll(/--[a-z0-9-]+/g)].filter(({ 0: name, index }) => css[index + name.length] === ':').map(([name]) => name));

/** The custom properties that the stylesheet of a built library sets and that of a brand does not. Each would keep the look of the built library. */
export function missingProperties(css: string, built: string): readonly string[] {
  const has = propertiesOf(css);
  return [...propertiesOf(built)].filter((property) => !has.has(property));
}
