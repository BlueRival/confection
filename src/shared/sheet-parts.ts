// How a block goes on over several sheets of paper: the document canvas says before which piece a sheet ends, and the block leaves the space there. The
// block stays one element, so a screen reader reads one table and the page can still change it.

/** A piece that stays whole: a row of a table or an item of a list. */
export interface Piece {
  readonly height: number;
  /** The space between this piece and the one before it. A piece that starts a sheet has none. */
  readonly before: number;
}

/** What a block consists of, in the pixels that it is drawn with. */
export interface Pieces {
  /** What stands before the first piece, such as the caption and the header row. */
  readonly lead: number;
  /** What stands again before the first piece of each further sheet, such as the header row. */
  readonly repeated: number;
  readonly list: readonly Piece[];
}

/** A sheet ends before this piece. */
export interface SheetBreak {
  /** The number of the piece, counted from 0. */
  readonly piece: number;
  /** The height that stays empty at the end of the sheet, in pixels of paper. */
  readonly rest: number;
}

/** What a block does for the canvas around it. */
export interface Splitter {
  /** The pieces as if the block stood on one sheet. */
  pieces: () => Pieces;
  breakBefore: (breaks: readonly SheetBreak[]) => void;
}

/** The height that ends a sheet and starts the next. The canvas sets the properties, which have other values in print: there the paper itself ends. */
export const restHeight = (rest: number): string => `calc(${rest}px * var(--_on-screen, 1))`;

// On the element itself, so that the canvas and the table find each other when a page loads them from two builds of the library.
const SPLITTER = Symbol.for('design-system.sheet-parts');

/** Says that the element can go on on another sheet. */
export const setSplitter = (element: Element, splitter: Splitter): void => {
  Reflect.set(element, SPLITTER, splitter);
};

export const splitterOf = (element: Element): Splitter | undefined => Reflect.get(element, SPLITTER);
