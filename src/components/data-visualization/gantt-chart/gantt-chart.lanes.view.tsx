// The lanes layout of the gantt chart: what the component reads, writes in its table, and draws when `layout` is `lanes`.
import { Fragment, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import type { ChartReading } from '../../../shared/chart.helpers';
import { referenceLine } from '../../../shared/chart-parts/chart-parts';
import { dateFormat } from '../../../shared/language/formats';
import { textOf } from '../../../shared/language/language';
import type { Audience } from '../../../shared/language/reader';
import { HEADER, PER, laneItems, layoutOf, orderedOf, periodStart, rangeOf, statusOf, textBoxes, todayX, yearOfPeriod } from './gantt-chart.lanes';
import { barOf, laneHead, periodGrid, periodLabels, statusWords } from './gantt-chart.lanes.parts';
import type { Lane, LaneItem, LaneLayout, LanePeriods } from './gantt-chart.lanes.types';
import type { GanttPeriod, GanttPhase, GanttTask } from './gantt-chart.types';

// The distance in px within which a bar is picked by the pointer.
const REACH = 24;

/** What the lanes layout takes from the chart. */
export interface LanesSource {
  readonly host: HTMLElement;
  readonly reader: Audience;
  readonly tasks: readonly GanttTask[];
  readonly phases: readonly GanttPhase[];
  readonly period: GanttPeriod;
  readonly from: string;
  readonly to: string;
  readonly today: string;
}

// The lanes: the phases that have a key.
const lanesOf = (phases: readonly GanttPhase[]): Lane[] => phases.flatMap(({ key, label }) => (key ? [{ key, label }] : []));

// The periods of a source: quarters are Q1 to Q4, and months have their short name in the language of the reader.
function periodsOf({ period, reader }: LanesSource): LanePeriods {
  const per = PER[period] ?? PER.quarter;
  const short = (p: number): string => (per === PER.month ? dateFormat(reader, 'monthShort').format(periodStart(p, per)) : `Q${(p % per) + 1}`);
  return { per, short };
}

// The bars of a source in reading order: by lane, then by start.
export function lanesOrder(source: LanesSource): LaneItem[] {
  const lanes = lanesOf(source.phases);
  return orderedOf(lanes, laneItems(lanes, source.tasks, periodsOf(source).per));
}

// The drawing of a source, `w` px wide.
export function lanesLayout(source: LanesSource, w: number): LaneLayout {
  const lanes = lanesOf(source.phases);
  const periods = periodsOf(source);
  const items = laneItems(lanes, source.tasks, periods.per);
  return layoutOf(lanes, items, { range: rangeOf(items, source, periods.per), w, words: statusWords(source.host), periods });
}

// A period in full, such as Q4 2026 or Oct 2026.
const periodName = (source: LanesSource, p: number): string => {
  const { per, short } = periodsOf(source);
  return `${short(p)} ${yearOfPeriod(p, per)}`;
};

const laneName = (source: LanesSource, item: LaneItem): string => source.phases.find((phase) => phase.key === item.lane)?.label ?? item.lane;

// The rows of the data table: the task, its lane, its first and last period, and its status.
export const lanesRows = (source: LanesSource): string[][] =>
  lanesOrder(source).map((item) => [
    item.task.label,
    laneName(source, item),
    periodName(source, item.from),
    periodName(source, item.to),
    statusWords(source.host)[statusOf(item.task)],
  ]);

// What is read of one bar: its name and lane, then its status and its periods.
export function lanesReading(source: LanesSource, item: LaneItem): ChartReading {
  const [from, to] = [periodName(source, item.from), periodName(source, item.to)];
  const span = item.from === item.to ? from : textOf(source.host, 'fromTo', { from, to });
  return { value: `${statusWords(source.host)[statusOf(item.task)]}, ${span}`, label: `${item.task.label}, ${laneName(source, item)}` };
}

// The index of the bar nearest a point of the drawing, within 24 px of it, or -1.
export function lanesPick(layout: LaneLayout, x: number, y: number): number {
  let best = -1;
  let bestD = REACH;
  for (const b of layout.bars) {
    const d = Math.hypot(Math.max(b.boxX - x, 0, x - (b.boxX + b.bw)), Math.max(b.by - y, 0, y - (b.by + b.bh)));
    if (d < bestD) {
      best = b.i;
      bestD = d;
    }
  }
  return best;
}

// Where the tooltip of the bar being read points, or null when no bar is read.
export function lanesAnchor(l: LaneLayout, active: number): { x: number; y: number } | null {
  const bar = l.bars.find((one) => one.i === active);
  return bar ? { x: Math.min(bar.boxX + bar.bw / 2, l.x1 - 30), y: bar.by } : null;
}

function todayLine(source: LanesSource, l: LaneLayout): VNode | null {
  const at = todayX(source.today, l);
  if (at === null) {
    return null;
  }
  return referenceLine({
    axis: 'x',
    at,
    from: 24,
    to: l.bottom,
    label: textOf(source.host, 'today'),
    variant: 'today',
    bounds: [0, l.w],
    taken: textBoxes(l),
  });
}

// The marks of the drawing: the lanes, the grid and the names of the periods, the Today line, and the bars.
export function lanesPlot(source: LanesSource, l: LaneLayout, active: number): VNode {
  return (
    <Fragment>
      {l.blocks.map((b) => laneHead(b, l.compact, l.w))}
      {periodGrid(l)}
      <line class="cf-chart-axis__baseline" x1={l.x0} x2={l.x1} y1={HEADER - 2 + 0.5} y2={HEADER - 2 + 0.5}></line>
      {todayLine(source, l)}
      {periodLabels(l)}
      {l.bars.map((bar) => barOf(bar, l, bar.i === active))}
    </Fragment>
  );
}
