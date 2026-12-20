// The one stylesheet of the library for a page that uses the classes without the components: the layers, the tokens with the palette, the base, and
// the stylesheet of every item. What it is made of is decided here, without a file. The edge that reads the files is read-item-sheets.ts.

/** The stylesheet that a component sets on its own host element. It is not part of the classes. */
export const HOST_SHEET = '.host.css';

/** True for the stylesheet of an item: a css file outside the base folder that is not the host stylesheet of a component. */
export const isItemStylesheet = (file: string, baseDir: string): boolean =>
  file.endsWith('.css') && !file.endsWith(HOST_SHEET) && !file.startsWith(baseDir);

/** The parts of the stylesheet. `items` are the texts of the item stylesheets, in the order they are joined in. */
export interface SheetParts {
  readonly prefix: string;
  readonly tokens: string;
  readonly base: string;
  readonly items: readonly string[];
}

/** The text of the stylesheet: the cascade layers by name, then the tokens, the base, and every item. */
export const elementsSheet = ({ prefix, tokens, base, items }: SheetParts): string =>
  [`@layer ${prefix}.base, ${prefix}.elements;`, tokens, base, ...items].join('\n');
