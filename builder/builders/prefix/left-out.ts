// The items that a config is built without. A built library holds only what its config has: an item that is left out has no element, no
// stylesheet, and no rule in the stylesheet of the classes. Decided here, without a file.
import path from 'node:path';

/** What decides the items: the brand of the config. */
export interface LeftOutSource {
  readonly officialSite: boolean;
}

// The folder of each item that a config may be built without, under the components folder, with the test that keeps it.
const OPTIONAL: readonly { readonly folder: string; readonly kept: (source: LeftOutSource) => boolean }[] = [
  { folder: path.join('brand-identity', 'official-banner'), kept: (source) => source.officialSite },
];

/** The test for a file of an item that the config is built without. `componentsDir` is the components folder of the source. */
export function leftOutOf(source: LeftOutSource, componentsDir: string): (file: string) => boolean {
  const folders = OPTIONAL.filter((one) => !one.kept(source)).map((one) => path.join(componentsDir, one.folder) + path.sep);
  return (file) => folders.some((folder) => file.startsWith(folder));
}

/** True when the config is built without at least one item. */
export const leavesOut = (source: LeftOutSource): boolean => OPTIONAL.some((one) => !one.kept(source));
