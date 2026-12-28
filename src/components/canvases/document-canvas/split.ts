// Which sheet each block of a document stands on. Numbers alone, so that every rule of a page break can be tested without a browser.

/** One block of the document: its height with its margins, and the rules about a page break beside it. */
export interface Block {
  readonly height: number;
  /** The block starts a new sheet. */
  readonly startsSheet: boolean;
  /** The next block starts a new sheet. */
  readonly endsSheet: boolean;
  /** The next block stays on the same sheet, as the text after a heading does. */
  readonly keepsNext: boolean;
}

/** The room for blocks on a sheet, and the space between two of them. */
export interface Room {
  readonly height: number;
  readonly gap: number;
}

// Half a pixel more than the room is a matter of rounding, and nobody sees it.
const ROUNDING = 0.5;

/** The height of a block with every block that has to stay with it. */
function heightWithNext(blocks: readonly Block[], start: number, gap: number): number {
  let total = blocks[start]?.height ?? 0;
  for (let index = start; blocks[index]?.keepsNext === true && index + 1 < blocks.length; index += 1) {
    total += gap + (blocks[index + 1]?.height ?? 0);
  }
  return total;
}

/** The number of the sheet of each block, counted from 0. A block never splits: one that is taller than a sheet has a sheet of its own, which grows. */
export function sheetsOf(blocks: readonly Block[], { height, gap }: Room): number[] {
  let sheet = 0;
  let used = 0;
  return blocks.map((block, index) => {
    const before = blocks[index - 1];
    const asked = block.startsSheet || before?.endsSheet === true;
    const full = before?.keepsNext !== true && used + gap + heightWithNext(blocks, index, gap) > height + ROUNDING;
    if (before !== undefined && (asked || full)) {
      sheet += 1;
      used = 0;
    }
    used += (used === 0 ? 0 : gap) + block.height;
    return sheet;
  });
}
