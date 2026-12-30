// The boxes of the bars of a chart, the values that show at them, and what a note takes hold of.
import type { ChartNote } from '../../../shared/chart-notes';
import { boxesTouch, keepClear, keepInside, keepValuesClear, valueBox } from '../../../shared/chart-parts/chart-parts';
import type { Path } from '../../../shared/chart-parts/chart-parts.labels';
import type { Box } from '../../../shared/label-boxes';
import { valueText } from './chart.data';
import { GAP } from './chart.plot';
import type { BarPiece, BarPlot, BarValue, Drawing, Trace } from './chart.types';

// Up to this many bars all show their value. With more of them, the highest shows its own.
const FEW_BARS = 6;

/** The middle of the bar in a slot of category `i`, across the direction of the bars. */
export const middleOf = ({ band, mark }: Pick<BarPlot, 'band' | 'mark'>, slots: number, i: number, slot: number): number =>
  band.center(i) - (slots * mark + (slots - 1) * GAP) / 2 + slot * (mark + GAP) + mark / 2;

/** The box of a piece of a bar in category `i`. Two pieces that touch each give up half of the space between them. */
export function boxOfPiece(
  { horizontal, slots }: Pick<Drawing, 'horizontal' | 'slots'>,
  plot: Pick<BarPlot, 'along' | 'band' | 'mark'>,
  i: number,
  piece: BarPiece,
): Box {
  const middle = middleOf(plot, slots, i, piece.slot);
  const [across0, across1] = [middle - plot.mark / 2, middle + plot.mark / 2];
  const outward = horizontal ? 1 : -1;
  const start = plot.along(piece.from) + (piece.first ? 0 : (outward * GAP) / 2);
  const end = plot.along(piece.to) - (piece.last ? 0 : (outward * GAP) / 2);
  const [along0, along1] = [Math.min(start, end), Math.max(start, end)];
  return horizontal ? { x0: along0, y0: across0, x1: along1, y1: across1 } : { x0: across0, y0: along0, x1: across1, y1: along1 };
}

// Where the value of a bar goes: past its end.
function valueAt(drawing: Drawing, plot: BarPlot, group: number, piece: BarPiece): BarValue {
  const text = valueText(drawing, piece.to, true);
  const middle = middleOf(plot, drawing.slots, group, piece.slot);
  const end = plot.along(piece.to);
  const down = piece.to < 0;
  if (drawing.horizontal) {
    const [x, y] = [end + (down ? -8 : 8), middle + 5];
    return { group, slot: piece.slot, x, y, text, box: valueBox({ x, y, text, anchor: down ? 'end' : 'start' }) };
  }
  const [x, y] = [keepInside(middle, text, [plot.left, plot.right]), end + (down ? 14 : -6)];
  return { group, slot: piece.slot, x, y, text, box: valueBox({ x, y, text, anchor: 'middle' }) };
}

/** What the values of bars keep clear of: the lines over the bars, and the labels at their ends. */
export interface Over {
  paths: readonly Path[];
  taken: readonly Box[];
}

/**
 * The values that show at the ends of the bars. Lying bars have room for every value. Over upright bars a value shows when it touches no other bar, no line and no value
 * of a taller bar, and with many bars only the highest is wanted, unless `labels` asks for all.
 */
export function shownValues(drawing: Drawing, plot: BarPlot, { paths, taken }: Over): BarValue[] {
  if (drawing.labels === 'none') {
    return [];
  }
  const ends = drawing.groups.flatMap(({ pieces }, group) => pieces.filter(({ last }) => last).map((piece) => ({ group, piece })));
  const top = Math.max(...ends.map(({ piece }) => piece.to));
  const everyBar = drawing.horizontal || drawing.labels === 'all' || ends.length <= FEW_BARS;
  const wanted = ends.filter(({ piece }) => everyBar || piece.to === top);
  const placed = wanted.map(({ group, piece }) => ({ ...valueAt(drawing, plot, group, piece), priority: Math.abs(piece.to) }));
  if (drawing.horizontal) {
    return placed;
  }
  const bars = ends.map(({ group, piece }) => ({ group, slot: piece.slot, box: boxOfPiece(drawing, plot, group, { ...piece, from: 0 }) }));
  const free = placed.filter(
    (value) =>
      keepClear([value.box], { paths, taken })[0] &&
      bars.every(({ group, slot, box }) => (group === value.group && slot === value.slot) || !boxesTouch(box, value.box, 0)),
  );
  const kept = keepValuesClear(free);
  return free.filter((_, k) => kept[k]);
}

/** The text of a reference line: its name and its value. */
export const referenceText = (drawing: Pick<Drawing, 'fmt'>, { label, value }: { label: string; value: number }): string =>
  `${label}, ${valueText({ fmt: drawing.fmt, signed: false }, value, true)}`;

export type Hold = { group: number } & ({ piece: BarPiece } | { value: number });

const pointOf = (trace: Trace | undefined, group: number): Hold | null => {
  const value = trace?.highs[group];
  return typeof value === 'number' ? { group, value } : null;
};

/**
 * What a note takes hold of: the point or the bar of its series, or without a series the bar that reaches furthest, the top of the stack, or the first line. Null when
 * there is no value at its place.
 */
export function noteHold({ groups, traces }: Pick<Drawing, 'groups' | 'traces'>, note: ChartNote): Hold | null {
  const group = groups.findIndex(({ id }) => id === note.at);
  const line = traces.find(({ part }) => note.series !== undefined && part.key === note.series);
  if (line) {
    return pointOf(line, group);
  }
  const pieces = groups[group]?.pieces ?? [];
  const piece = pieces.find(({ key }) => key === note.series) ?? pieces.toSorted((a, b) => b.to - a.to)[0];
  return piece ? { group, piece } : pointOf(traces.findLast(({ part }) => part.stacked) ?? traces[0], group);
}
