// The drawing of a chart: the axis, the bars with their values, the lines and areas, the reference lines and the notes.
import { Fragment, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { GLYPH, barPath, formatValue } from '../../../shared/chart.helpers';
import {
  AXIS_GLYPH,
  FONT,
  categoryText,
  chartAnnotation,
  labelBox,
  labelBoxes,
  referenceLine,
  verticalLabelAt,
} from '../../../shared/chart-parts/chart-parts';
import { nth } from '../../../shared/chart-parts/chart-parts.labels';
import type { Path } from '../../../shared/chart-parts/chart-parts.labels';
import { holdOfBar } from '../../../shared/chart-notes';
import type { Box } from '../../../shared/label-boxes';
import type { TooltipAnchor } from '../../../shared/place-tooltip';
import { markOf } from './chart.data';
import { boxOfPiece, middleOf, noteHold, referenceText, shownValues } from './chart.helpers';
import type { Hold } from './chart.helpers';
import { REFERENCE_ROW } from './chart.plot';
import { activeDots, endBoxes, endMarks, fills, lines, pathsOf } from './chart.traces';
import type { BarPiece, BarPlot, BarValue, Drawing, LinePlot, Plot } from './chart.types';

const LABEL_PADDING = 6;

function tick({ horizontal }: Drawing, plot: Plot, value: number): VNode {
  const at = plot.along(value);
  const line = Math.round(at) + 0.5;
  const [x1, x2, y1, y2] = horizontal ? [line, line, plot.top, plot.base] : [plot.left, plot.right, line, line];
  return (
    <Fragment>
      <line class={value === 0 ? 'cf-chart-axis__baseline' : 'cf-chart-axis__grid'} x1={x1} x2={x2} y1={y1} y2={y2}></line>
      {horizontal ? (
        <text class="cf-chart-axis__tick" x={at} y={plot.base + 18} text-anchor="middle">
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
  const words = plot.names.lines[i] ?? [];
  const x = nth(plot.names.xs, i);
  return (
    <text
      class={`cf-chart-axis__category ${active ? 'cf-chart-axis__category--active' : ''}`}
      x={x}
      y={plot.band.center(i)}
      text-anchor="end"
      pointer-events="none"
    >
      {words.map((line, n) => (
        <tspan x={x} dy={n ? '1.2em' : words.length > 1 ? '-0.28em' : '0.32em'}>
          {line}
        </tspan>
      ))}
    </text>
  );
};

const nameOf = ({ horizontal }: Drawing, plot: BarPlot, i: number, active: boolean): VNode | null =>
  horizontal
    ? lyingName(plot, i, active)
    : categoryText({ lines: plot.names.lines[i] ?? null, x: nth(plot.names.xs, i), y: plot.nameY, active, turned: plot.names.turned });

// The value of a piece, inside it, when a stack lies and the piece is long enough.
function pieceLabel({ stacked, horizontal, labels, fmt }: Drawing, piece: BarPiece, box: Box): VNode | null {
  const text = formatValue(piece.value, { ...fmt, compact: true });
  const fits = box.x1 - box.x0 >= text.length * FONT * GLYPH * 1.05 + 2 * LABEL_PADDING;
  return stacked && horizontal && labels !== 'none' && fits ? (
    <text
      class={`cf-chart__label cf-chart--${markOf(piece.color)}`}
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

function bar(drawing: Drawing, plot: BarPlot, i: number, piece: BarPiece, active: boolean): VNode {
  const box = boxOfPiece(drawing, plot, i, piece);
  const muted = drawing.emphasizeLast && i < drawing.groups.length - 1;
  const shape = { horizontal: drawing.horizontal, down: piece.to < 0, radius: piece.last ? 4 : 0 };
  return (
    <Fragment>
      <path
        class={`cf-chart__bar cf-chart--${markOf(muted ? 'muted' : piece.color)} ${active ? 'cf-chart__bar--active' : ''}`}
        d={barPath(box.x0, box.y0, box.x1 - box.x0, box.y1 - box.y0, shape)}
        pointer-events="none"
      ></path>
      {pieceLabel(drawing, piece, box)}
    </Fragment>
  );
}

const valueLabel = ({ horizontal }: Drawing, { x, y, text, box }: BarValue): VNode => (
  <text
    class={`cf-chart-axis__value ${horizontal ? '' : 'cf-chart__value'}`}
    x={x}
    y={y}
    text-anchor={horizontal ? (box.x0 < x ? 'end' : 'start') : 'middle'}
    pointer-events="none"
  >
    {text}
  </text>
);

interface Reader {
  // The label that is read, or -1.
  active: number;
  // Reads a label.
  read: (i: number) => void;
}

// The area of each category that a pointer finds.
const hitAreas = (drawing: Drawing, { band, top, base, right }: BarPlot, { active, read }: Reader): VNode[] =>
  drawing.groups.map((_, i) => {
    const area = drawing.horizontal
      ? { x: 0, y: band.start(i), width: right, height: band.band }
      : { x: band.start(i), y: top - 4, width: band.band, height: base - top + 8 };
    return (
      <rect
        class={`cf-chart-axis__hit ${i === active ? 'cf-chart-axis__hit--active' : ''}`}
        {...area}
        rx="4"
        onPointerEnter={() => {
          read(i);
        }}
      ></rect>
    );
  });

// What the labels of a drawing keep clear of: the boxes of its marks and labels, and its lines.
interface Taken {
  marks: readonly Box[];
  paths: readonly Path[];
}

// The reference lines, and the boxes that the notes keep clear of. Each vertical line has its label in a row of its own above the plot, and stops short of the labels
// of the rows below it.
function references(drawing: Drawing, plot: Plot, { marks, paths }: Taken): { rules: VNode[]; boxes: Box[] } {
  if (!drawing.horizontal) {
    const all = drawing.references.map((one) => ({
      at: plot.along(one.value),
      from: plot.left,
      to: plot.right,
      text: referenceText(drawing, one),
      variant: one.variant,
    }));
    return {
      rules: all.map(({ text, ...line }) => referenceLine({ ...line, axis: 'y', label: text, avoid: paths, taken: marks })),
      boxes: labelBoxes({ references: all, marks, avoid: paths }),
    };
  }
  const labels: Box[] = [];
  const rules = drawing.references.map((one, row) => {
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
  return { rules, boxes: labels };
}

// The point of a bar that a note takes hold of.
function pointOnBar(drawing: Drawing, plot: BarPlot, group: number, piece: BarPiece): [number, number] {
  const along = holdOfBar(plot.along(piece.from), plot.along(piece.to));
  const across = middleOf(plot, drawing.slots, group, piece.slot);
  return drawing.horizontal ? [along, across] : [across, along];
}

interface NoteRequest extends Taken {
  labels: readonly Box[];
  pointAt: (hold: Hold) => [number, number];
}

function notes(drawing: Drawing, plot: Plot, { marks, paths, labels, pointAt }: NoteRequest): VNode {
  const avoid = paths.flatMap((path) => path.map(([x, y]) => [x, y, 2] as const));
  const drawn = drawing.annotations.map((note) => {
    const hold = noteHold(drawing, note);
    if (!hold) {
      return null;
    }
    const [x, y] = pointAt(hold);
    return chartAnnotation({ x, y, text: note.text, bounds: [plot.left, 0, plot.w, plot.base], avoid, taken: marks, labels });
  });
  return <g pointer-events="none">{drawn}</g>;
}

// Where the tooltip of a category points: past the end of its longest bar and above its lines, clear of the value there.
function anchorOf(drawing: Drawing, plot: BarPlot, i: number, values: readonly BarValue[]): TooltipAnchor {
  const boxes = (drawing.groups[i]?.pieces ?? []).map((piece) => boxOfPiece(drawing, plot, i, piece));
  if (drawing.horizontal) {
    return { x: Math.max(plot.along(0), ...boxes.map(({ x1 }) => x1)), y: plot.band.start(i), below: plot.band.center(i) + plot.mark / 2 };
  }
  const points = drawing.traces.flatMap(({ highs }) => (typeof highs[i] === 'number' ? [plot.along(highs[i])] : []));
  const tops = [plot.along(0), ...points, ...boxes.map(({ y0 }) => y0), ...values.filter(({ group }) => group === i).map(({ box }) => box.y0)];
  return { x: plot.band.center(i), y: Math.min(...tops) };
}

export interface Drawn {
  drawn: VNode;
  anchor: TooltipAnchor | null;
}

/** Draws a chart that has bars, with its lines and areas. */
export function barDrawing(drawing: Drawing, plot: BarPlot, reader: Reader): Drawn {
  const { groups, horizontal, traces } = drawing;
  const { active } = reader;
  const paths = pathsOf(traces, plot);
  const ends = endBoxes(plot.ends);
  const values = shownValues(drawing, plot, { paths, taken: ends });
  const bars = groups.flatMap(({ pieces }, i) => pieces.map((piece) => boxOfPiece(drawing, plot, i, piece)));
  const labels = [...values.map(({ box }) => box), ...ends];
  // A line across lying bars runs over them and stops only at a value. The label of a line across upright bars keeps clear of the bars too.
  const { rules, boxes } = references(drawing, plot, { marks: horizontal ? labels : [...bars, ...labels], paths });
  const pointAt = (hold: Hold): [number, number] =>
    'piece' in hold ? pointOnBar(drawing, plot, hold.group, hold.piece) : [nth(plot.xs, hold.group), plot.along(hold.value)];
  const drawn = (
    <Fragment>
      {plot.ticks.map((value) => tick(drawing, plot, value))}
      {hitAreas(drawing, plot, reader)}
      {fills(traces, plot)}
      {groups.map(({ pieces }, i) => pieces.map((piece) => bar(drawing, plot, i, piece, i === active)))}
      {groups.map((_, i) => nameOf(drawing, plot, i, i === active))}
      {rules}
      {lines(traces, plot)}
      {values.map((value) => valueLabel(drawing, value))}
      {endMarks(plot.ends)}
      {active < 0 ? null : activeDots(traces, plot, active)}
      {notes(drawing, plot, { marks: [...bars, ...labels, ...boxes], paths, labels, pointAt })}
    </Fragment>
  );
  return { drawn, anchor: active < 0 ? null : anchorOf(drawing, plot, active, values) };
}

// The boxes of the labels of the value axis.
const tickBoxes = ({ ticks, left, along, fmtTick }: Plot): Box[] =>
  ticks.map((value) => labelBox({ x: left - 8, y: along(value) + 0.32 * FONT, text: fmtTick(value), size: FONT, glyph: AXIS_GLYPH, anchor: 'end' }));

function crosshair({ xs, top, base }: Plot, i: number): VNode {
  const x = Math.round(nth(xs, i)) + 0.5;
  return <line class="cf-chart__crosshair" x1={x} x2={x} y1={top} y2={base}></line>;
}

/** Draws a chart of lines and areas alone. The pointer reads the label that is nearest to it. */
export function lineDrawing(drawing: Drawing, plot: LinePlot, { active, pick }: { active: number; pick: (event: PointerEvent) => void }): Drawn {
  const { traces } = drawing;
  const { left, right, top, base, xs } = plot;
  const paths = pathsOf(traces, plot);
  const labels = endBoxes(plot.ends);
  const { rules, boxes } = references(drawing, plot, { marks: [...tickBoxes(plot), ...labels], paths });
  const pointAt = (hold: Hold): [number, number] => [nth(xs, hold.group), plot.along('value' in hold ? hold.value : hold.piece.to)];
  const drawn = (
    <Fragment>
      {plot.ticks.map((value) => tick(drawing, plot, value))}
      {plot.dates.map(({ text, x, anchor }) => (
        <text class="cf-chart-axis__category" x={x} y={base + 20} text-anchor={anchor}>
          {text}
        </text>
      ))}
      {rules}
      {fills(traces, plot)}
      {active < 0 ? null : crosshair(plot, active)}
      {lines(traces, plot)}
      {endMarks(plot.ends)}
      {active < 0 ? null : activeDots(traces, plot, active)}
      {notes(drawing, plot, { marks: [...labels, ...boxes], paths, labels, pointAt })}
      <rect
        class="cf-chart-axis__hit"
        x={left}
        y={top}
        width={Math.max(0, right - left)}
        height={base - top}
        onPointerMove={pick}
        onPointerDown={pick}
      ></rect>
    </Fragment>
  );
  return { drawn, anchor: active < 0 ? null : { x: nth(xs, active), y: top } };
}
