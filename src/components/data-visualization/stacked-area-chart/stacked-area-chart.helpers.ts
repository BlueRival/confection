import { spreadLabels, valueRow } from '../../../shared/chart-parts/chart-parts';

// The distance between the baselines of the 2 lines of the name at the end of a band, in px.
export const NAME_LINE = 15.6;

/**
 * The y of the names at the ends of the bands, moved apart so that no two touch and none leaves [lo, hi]. `ys` are the middles of the first lines and `rows` the number
 * of lines of each name: a name of 2 lines takes a line more room below its first. spreadLabels keeps a row between two names, on y values with the extra room of the names
 * above taken out. Returns a new list in the order of the input.
 */
export function spreadNames(ys: readonly number[], rows: readonly number[], { lo, hi }: { lo: number; hi: number }): number[] {
  const at = (list: readonly number[], i: number): number => list.at(i) ?? Number.NaN;
  const order = ys.map((_, i) => i).toSorted((a, b) => at(ys, a) - at(ys, b));
  const above: number[] = [];
  let room = 0;
  order.forEach((i, k) => {
    above[k] = room;
    room += (at(rows, i) - 1) * NAME_LINE;
  });
  // A name wanted closer to the one above than its extra room allows is wanted at that one's place: the order of the names stays.
  const wanted: number[] = [];
  order.forEach((i, k) => {
    wanted[k] = Math.max(at(ys, i) - at(above, k), wanted[k - 1] ?? -Infinity);
  });
  const lastRows = at(rows, at(order, -1));
  const moved = spreadLabels(wanted, { gap: valueRow, lo, hi: hi - (lastRows - 1) * NAME_LINE - at(above, -1) });
  const out: number[] = [];
  order.forEach((i, k) => {
    out[i] = at(moved, k) + at(above, k);
  });
  return out;
}
