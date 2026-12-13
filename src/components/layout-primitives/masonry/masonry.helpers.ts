// Where each item of the columns goes.

/** The column an item goes in, counted from 0, and how far down it starts, in pixels. */
export interface ItemPlace {
  readonly column: number;
  readonly top: number;
}

/**
 * Puts each item, in order, in the column that is the shortest so far, and in the first of them when several are. An item therefore never starts above the one
 * before it, so the order a person sees is the order of the page.
 */
export function placeItems(heights: readonly number[], columns: number, gap: number): readonly ItemPlace[] {
  const ends = Array.from({ length: columns }, () => 0);
  return heights.map((height) => {
    const top = Math.min(...ends);
    const column = ends.indexOf(top);
    ends[column] = top + height + gap;
    return { column, top };
  });
}
