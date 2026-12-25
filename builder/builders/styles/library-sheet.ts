// The one stylesheet that an application loads: the faces of the fonts, the elements with the tokens in them, and the icons. What it is made of is
// decided here, without a file.

/** The name of the stylesheet in a built library. */
export const LIBRARY_SHEET = 'styles.css';

/** The texts of the parts. The addresses in them are read from the folder of the whole stylesheet. */
export interface LibrarySheetParts {
  readonly fonts: string;
  /** The stylesheet of the elements, which starts with every token. */
  readonly elements: string;
  readonly icons: string;
}

/** The text of the stylesheet. */
export const librarySheet = ({ fonts, elements, icons }: LibrarySheetParts): string =>
  [fonts, elements, icons].map((part) => `${part.trimEnd()}\n`).join('');
