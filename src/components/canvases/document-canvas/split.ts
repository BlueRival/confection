// Which sheet each block of a document stands on. Numbers alone, so that every rule of a page break can be tested without a browser.
import type { Pieces, SheetBreak } from '../../../shared/sheet-parts';

/** One block of the document: its height with its margins, and the rules about a page break beside it. */
export interface Block {
  readonly height: number;
  /** The block starts a new sheet. */
  readonly startsSheet: boolean;
  /** The next block starts a new sheet. */
  readonly endsSheet: boolean;
  /** The next block stays on the same sheet, as the text after a heading does. */
  readonly keepsNext: boolean;
  /** The pieces of a block that can go on on the next sheet. */
  readonly pieces?: Pieces | undefined;
}

/** The room for blocks on a sheet, and the space between two of them. */
export interface Room {
  readonly height: number;
  readonly gap: number;
}

/** Where a block stands: the sheet that it starts on, counted from 0, and the pieces that start a further sheet. */
export interface Place {
  readonly sheet: number;
  readonly breaks: readonly SheetBreak[];
}

/** One sheet. */
export interface Sheet {
  /** The height that is in use. It is more than the room where one piece is taller than a sheet. */
  used: number;
  /** The height at the top that a block from a sheet before this one takes, with the space after it. */
  above: number;
  /** A block of this sheet goes on on the next one. */
  goesOn: boolean;
}

export interface Layout {
  readonly places: readonly Place[];
  readonly sheets: readonly Sheet[];
}

// Half a pixel more than the room is a matter of rounding, and nobody sees it.
const ROUNDING = 0.5;

const emptySheet = (): Sheet => ({ used: 0, above: 0, goesOn: false });

/** The pieces of a block that has to go on on another sheet. A block that fits on one sheet stays whole. */
const piecesToSplit = ({ height, pieces }: Block, room: Room): Pieces | undefined => (height > room.height + ROUNDING ? pieces : undefined);

/** The height that a block needs on the sheet where it starts: all of it, or its start when it can go on. */
function heightAtStart(block: Block, room: Room): number {
  const pieces = piecesToSplit(block, room);
  return pieces ? pieces.lead + (pieces.list[0]?.height ?? 0) : block.height;
}

/** The height of a block with every block that has to stay with it. */
function heightWithNext(blocks: readonly Block[], start: number, room: Room): number {
  let total = 0;
  for (let index = start; index < blocks.length; index += 1) {
    const block = blocks[index];
    if (!block?.keepsNext || index + 1 === blocks.length) {
      return total + (block ? heightAtStart(block, room) : 0);
    }
    total += block.height + room.gap;
  }
  return total;
}

/** Puts the pieces on the last sheet and on as many more as they need. */
function placePieces({ lead, repeated, list }: Pieces, sheets: Sheet[], room: Room): SheetBreak[] {
  const breaks: SheetBreak[] = [];
  let sheet = sheets.at(-1) ?? emptySheet();
  sheet.used += lead;
  list.forEach(({ height, before }, piece) => {
    if (piece > 0 && sheet.used + before + height > room.height + ROUNDING) {
      breaks.push({ piece, rest: Math.max(0, room.height - sheet.used) });
      sheet.goesOn = true;
      sheet = { ...emptySheet(), used: repeated };
      sheets.push(sheet);
    } else {
      sheet.used += before;
    }
    sheet.used += height;
  });
  if (breaks.length > 0) {
    sheets.slice(-breaks.length).forEach((further) => {
      further.above = further.used;
    });
  }
  return breaks;
}

/** Leaves the space between two blocks. After a block from the sheet before, it is part of the height above. */
function leaveGap(sheet: Sheet, gap: number, isAfterSplit: boolean): void {
  if (sheet.used > 0) {
    sheet.above += isAfterSplit ? gap : 0;
    sheet.used += gap;
  }
}

/** The place of each block. A block that is taller than a sheet and has no pieces has a sheet of its own, which grows. */
export function layoutOf(blocks: readonly Block[], room: Room): Layout {
  const sheets: Sheet[] = [emptySheet()];
  let isAfterSplit = false;
  const places = blocks.map((block, index) => {
    const before = blocks[index - 1];
    const used = sheets.at(-1)?.used ?? 0;
    const asked = block.startsSheet || before?.endsSheet === true;
    const full = before?.keepsNext !== true && used + room.gap + heightWithNext(blocks, index, room) > room.height + ROUNDING;
    if (before !== undefined && (asked || full)) {
      sheets.push(emptySheet());
    }
    const sheet = sheets.at(-1) ?? emptySheet();
    leaveGap(sheet, room.gap, isAfterSplit);
    const place = sheets.length - 1;
    const pieces = piecesToSplit(block, room);
    const breaks = pieces ? placePieces(pieces, sheets, room) : [];
    sheet.used += pieces ? 0 : block.height;
    isAfterSplit = breaks.length > 0;
    return { sheet: place, breaks };
  });
  return { places, sheets };
}
