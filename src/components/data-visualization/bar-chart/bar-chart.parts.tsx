// The drawing of a bar chart: the axis, the bars with their values, the reference lines and the notes, for bars that stand and bars that lie.
import { Fragment, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { GLYPH, barPath, colorClass, formatValue } from '../../../shared/chart.helpers';
import { FONT, categoryText, chartAnnotation, labelBoxes, referenceLine, verticalLabelAt } from '../../../shared/chart-parts/chart-parts';
import { nth } from '../../../shared/chart-parts/chart-parts.labels';
import { holdOfBar } from '../../../shared/chart-notes';
import type { Box } from '../../../shared/label-boxes';
import type { TooltipAnchor } from '../../../shared/place-tooltip';
import { REFERENCE_ROW, boxOfPiece, middleOf, noteHold, referenceText, shownValues } from './bar-chart.helpers';
import type { BarDrawing, BarGroup, BarPiece, BarPlot, BarValue } from './bar-chart.types';

const LABEL_PADDING = 6;

function tick({ horizontal }: BarDrawing, plot: BarPlot, value: number): VNode {
  const at = plot.along(value);
  const line = Math.round(at) + 0.5;
  const [x1, x2, y1, y2] = horizontal ? [line, line, plot.top, plot.base] : [plot.left, plot.w, line, line];
  return (
    <Fragment>
      <line class={value === 0 ? 'cf-chart-axis__baseline' : 'cf-chart-axis__grid'} x1={x1} x2={x2} y1={y1} y2={y2}></line>
      {horizontal ? (
        <text class="cf-chart-axis__tick" x={at} y={plot.nameY} text-anchor="middle">
          {plot.fmtTick(value)}
        </text>
      ) : (
        <text class="cf-chart-axis__tick" x={plot.left - 8} y={at} dy="0.32em" text-anchor="end">
          {plot.fmtTick(value)}
        </text>
      )}
    </Fragment>
  );
}

// The name of a category at the left of its lying bars, in lines that sit around their middle.
const lyingName = (plot: BarPlot, i: number, active: boolean): VNode => {
  const lines = plot.names.lines[i] ?? [];
  const x = nth(plot.names.xs, i);
  return (
    <text
      class={`cf-chart-axis__category ${active ? 'cf-chart-axis__category--active' : ''}`}
      x={x}
      y={plot.band.center(i)}
      text-anchor="end"
      pointer-events="none"
    >
      {lines.map((line, n) => (
        <tspan x={x} dy={n ? '1.2em' : lines.length > 1 ? '-0.28em' : '0.32em'}>
          {line}
        </tspan>
      ))}
    </text>
  );
};

const nameOf = ({ horizontal }: BarDrawing, plot: BarPlot, i: number, active: boolean): VNode | null =>
  horizontal
    ? lyingName(plot, i, active)
    : categoryText({ lines: plot.names.lines[i] ?? null, x: nth(plot.names.xs, i), y: plot.nameY, active, turned: plot.names.turned });

// The value of a piece, inside it, when a stack lies and the piece is long enough.
function pieceLabel({ stacked, horizontal, labels, fmt }: BarDrawing, piece: BarPiece, box: Box): VNode | null {
  const text = formatValue(piece.value, { ...fmt, compact: true });
  const fits = box.x1 - box.x0 >= text.length * FONT * GLYPH * 1.05 + 2 * LABEL_PADDING;
  return stacked && horizontal && labels !== 'none' && fits ? (
    <text
      class={`cf-bar-chart__label cf-bar-chart__label--${colorClass(piece.color)}`}
      x={(box.x0 + box.x1) / 2}
      y={(box.y0 + box.y1) / 2}
      dy="0.32em"
      text-anchor="middle"
      pointer-events="none"
    >
      {text}
    </text>
  ) : null;
}

function bar(drawing: BarDrawing, plot: BarPlot, i: number, piece: BarPiece, active: boolean): VNode {
  const box = boxOfPiece(drawing, plot, i, piece);
  const shape = { horizontal: drawing.horizontal, down: piece.to < 0, radius: piece.last ? 4 : 0 };
  return (
    <Fragment>
      <path
        class={`cf-bar-chart__bar cf-bar-chart__bar--${colorClass(piece.color)} ${active ? 'cf-bar-chart__bar--active' : ''}`}
        d={barPath(box.x0, box.y0, box.x1 - box.x0, box.y1 - box.y0, shape)}
        pointer-events="none"
      ></path>
      {pieceLabel(drawing, piece, box)}
    </Fragment>
  );
}

const valueLabel = ({ horizontal }: BarDrawing, { x, y, text, box }: BarValue): VNode => (
  <text
    class={`cf-chart-axis__value ${horizontal ? '' : 'cf-bar-chart__value'}`}
    x={x}
    y={y}
    text-anchor={horizontal ? (box.x0 < x ? 'end' : 'start') : 'middle'}
    pointer-events="none"
  >
    {text}
  </text>
);

interface GroupRequest {
  drawing: BarDrawing;
  plot: BarPlot;
  group: BarGroup;
  i: number;
  active: boolean;
  onEnter: () => void;
}

// One category: the area that a pointer finds, its bars, and its name.
function category({ drawing, plot, group, i, active, onEnter }: GroupRequest): VNode {
  const { band, top, base, w } = plot;
  const area = drawing.horizontal
    ? { x: 0, y: band.start(i), width: w, height: band.band }
    : { x: band.start(i), y: top - 4, width: band.band, height: base - top + 8 };
  return (
    <Fragment>
      <rect class={`cf-chart-axis__hit ${active ? 'cf-chart-axis__hit--active' : ''}`} {...area} rx="4" onPointerEnter={onEnter}></rect>
      {group.pieces.map((piece) => bar(drawing, plot, i, piece, active))}
      {nameOf(drawing, plot, i, active)}
    </Fragment>
  );
}

// The reference lines, and the boxes that the notes keep clear of. Each vertical line has its label in a row of its own above the plot, and stops short of the labels
// of the rows below it.
function references(drawing: BarDrawing, plot: BarPlot, marks: readonly Box[]): { lines: VNode[]; boxes: Box[] } {
  if (!drawing.horizontal) {
    const all = drawing.references.map((one) => ({
      at: plot.along(one.value),
      from: plot.left,
      to: plot.w,
      text: referenceText(drawing, one),
      variant: one.variant,
    }));
    return {
      lines: all.map(({ text, ...line }) => referenceLine({ ...line, axis: 'y', label: text, taken: marks })),
      boxes: labelBoxes({ references: all, marks }),
    };
  }
  const labels: Box[] = [];
  const lines = drawing.references.map((one, row) => {
    const line = {
      at: plot.along(one.value),
      from: plot.top - row * REFERENCE_ROW,
      to: plot.base,
      label: referenceText(drawing, one),
      variant: one.variant,
      bounds: [0, plot.w] as const,
      taken: [...marks, ...labels],
    };
    labels.push(verticalLabelAt(line).box);
    return referenceLine({ ...line, axis: 'x' });
  });
  return { lines, boxes: labels };
}

function notes(drawing: BarDrawing, plot: BarPlot, { taken, labels }: { taken: readonly Box[]; labels: readonly Box[] }): VNode {
  const { horizontal, slots, annotations } = drawing;
  const drawn = annotations.map((note) => {
    const hold = noteHold(drawing, note);
    if (!hold) {
      return null;
    }
    const along = holdOfBar(plot.along(hold.piece.from), plot.along(hold.piece.to));
    const across = middleOf(plot, slots, hold.group, hold.piece.slot);
    const [x, y] = horizontal ? [along, across] : [across, along];
    return chartAnnotation({ x, y, text: note.text, bounds: [plot.left, 0, plot.w, plot.base], taken, labels });
  });
  return <g pointer-events="none">{drawn}</g>;
}

// Where the tooltip of a category points: past the end of its longest bar, clear of the value there.
function anchorOf(drawing: BarDrawing, plot: BarPlot, i: number, values: readonly BarValue[]): TooltipAnchor {
  const boxes = (drawing.groups[i]?.pieces ?? []).map((piece) => boxOfPiece(drawing, plot, i, piece));
  if (drawing.horizontal) {
    return { x: Math.max(plot.along(0), ...boxes.map(({ x1 }) => x1)), y: plot.band.start(i), below: plot.band.center(i) + plot.mark / 2 };
  }
  const tops = [plot.along(0), ...boxes.map(({ y0 }) => y0), ...values.map(({ box }) => box.y0)];
  return { x: plot.band.center(i), y: Math.min(...tops) };
}

/** Draws the chart. `active` is the category that is read, or -1, and `onEnter` is called with the category under the pointer. */
export function barDrawing(
  drawing: BarDrawing,
  plot: BarPlot,
  { active, onEnter }: { active: number; onEnter: (i: number) => void },
): { drawn: VNode; anchor: TooltipAnchor | null } {
  const { groups, horizontal } = drawing;
  const values = shownValues(drawing, plot);
  const bars = groups.flatMap(({ pieces }, i) => pieces.map((piece) => boxOfPiece(drawing, plot, i, piece)));
  const labels = values.map(({ box }) => box);
  // A line across lying bars runs over them and stops only at a value. The label of a line across upright bars keeps clear of the bars too.
  const lines = references(drawing, plot, horizontal ? labels : [...bars, ...labels]);
  const drawn = (
    <Fragment>
      {plot.ticks.map((value) => tick(drawing, plot, value))}
      {groups.map((group, i) =>
        category({
          drawing,
          plot,
          group,
          i,
          active: i === active,
          onEnter: () => {
            onEnter(i);
          },
        }),
      )}
      {lines.lines}
      {values.map((value) => valueLabel(drawing, value))}
      {notes(drawing, plot, { taken: [...bars, ...labels, ...lines.boxes], labels })}
    </Fragment>
  );
  return {
    drawn,
    anchor:
      active >= 0
        ? anchorOf(
            drawing,
            plot,
            active,
            values.filter((value) => value.group === active),
          )
        : null,
  };
}
