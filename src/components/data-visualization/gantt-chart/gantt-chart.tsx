// Implements components/gantt-chart/spec.md, spec version 0.1.0. Renders the css-elements chart axis, tooltip, data
// table, legend, reference line, and gantt chart classes inside its shadow root.
import { ChartEmpty } from '../../../shared/chart-parts/chart-parts.empty';
import { Component, Element, Fragment, Prop, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfChart } from '../../../shared/chart';
import { formatValue } from '../../../shared/chart.helpers';
import type { ChartPoint, ChartReading } from '../../../shared/chart.helpers';
import { referenceLine, time, todayString, DAY } from '../../../shared/chart-parts/chart-parts';
import { dateFormat } from '../../../shared/language/formats';
import {
  HEADER,
  barHeightOf,
  barYOf,
  describeTask,
  endOf,
  headerBoxes,
  layoutFor,
  nameBoxes,
  phaseList,
  phaseOf,
  rowList,
  timelineOf,
} from './gantt-chart.helpers';
import { dependency, groupRow, headerCells, headerLabels, legendOf, taskRow } from './gantt-chart.parts';
import { lanesAnchor, lanesLayout, lanesOrder, lanesPick, lanesPlot, lanesReading, lanesRows } from './gantt-chart.lanes.view';
import type { LanesSource } from './gantt-chart.lanes.view';
import { statusKey } from './gantt-chart.lanes.parts';
import type {
  GanttFrame,
  GanttLayout,
  GanttPeriod,
  GanttPhase,
  GanttPhaseSlot,
  GanttRow,
  GanttRowKind,
  GanttTask,
  GanttPointFocus,
} from './gantt-chart.types';
import { textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';

/**
 * A chart that shows tasks as horizontal bars on a date axis, grouped by phase, with today marked. `tasks` is
 * [{ id, label, phase, start, end, progress, dependsOn, milestone }], with dates as `YYYY-MM-DD`; a milestone has only a
 * start. `phases` is [{ key, label, slot }], and each phase takes the categorical color of its position or its `slot`.
 * A wide container shows a task list column beside the bars; a narrow one shows each task name above its bar.
 *
 * With `layout="lanes"` it is a roadmap: each phase that has a `key` is a lane, the columns are quarters or months (`period`), and a task
 * is a bar with its name inside, from the period of its start to the period of its end. Bars that do not overlap share a row of their
 * lane. Each bar shows the `status` of its task (`planned`, `in-progress` or `done`) as a shape, the bar style, and a word.
 *
 * @fires cf-point-focus - When a task becomes the active reading, by pointer or keyboard. detail: { index, ...task }.
 * @part figure - The figure that holds the legend, the plot, the summary, and the data table.
 * @part legend - The legend of the phases.
 * @part plot - The focusable plot area.
 * @part tooltip - The tooltip.
 * @part table - The data table below, which opens and closes.
 * @part reference-line - The line that marks today.
 */
@Component({
  tag: 'cf-gantt-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../data-display/legend/legend.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../../../shared/chart-data-table.css',
    '../reference-line/reference-line.css',
    'gantt-chart.css',
    'gantt-chart.lanes.css',
    '../../../shared/skeleton-shape.css',
    '../../../shared/chart-empty.css',
    'gantt-chart.host.css',
  ],
  shadow: true,
})
export class CfGanttChart extends CfChart {
  @Element() host!: HTMLElement;

  /** The tasks to show, as a list. */
  @Prop() tasks: GanttTask[] = [];
  /** The groups of tasks, each with a key, a label, and a categorical color. */
  @Prop() phases: GanttPhase[] = [];
  /** The date that Today marks, as YYYY-MM-DD. The default is the current date. */
  @Prop() today = '';
  /** Draws the connectors between a task and the tasks it depends on. */
  @Prop() dependencies = true;
  /** How the tasks are laid out: `rows` gives each task a row on a date axis, and `lanes` puts the tasks of a phase in one lane, on columns of periods. */
  @Prop({ reflect: true }) layout: 'rows' | 'lanes' = 'rows';
  /** The columns of the lanes layout: quarters or months. */
  @Prop() period: GanttPeriod = 'quarter';
  /** A date in the first period that the lanes layout shows, as YYYY-MM-DD. The default is the earliest start. */
  @Prop() from = '';
  /** A date in the last period that the lanes layout shows, as YYYY-MM-DD. The default is the latest end. */
  @Prop() to = '';
  /** The heading shown when there is nothing to show. Without it, the text `noTasks` of the language of the page: "No tasks in this plan" in English. */
  @Prop() emptyHeading?: string;
  /** The text shown when there is nothing to show. */
  @Prop() emptyText = '';

  /** When a task becomes the active reading, by pointer or keyboard. detail: { index, ...task }. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<GanttPointFocus>;

  protected override kind: TextKey = 'ganttChart';

  private readonly onPick = (event: PointerEvent): void => this.pick(event);

  private get taskList(): GanttTask[] {
    return this.tasks ?? [];
  }
  private get phaseSlots(): GanttPhaseSlot[] {
    return phaseList(this.phases ?? []);
  }
  private get inLanes(): boolean {
    return this.layout === 'lanes';
  }
  private get lanes(): LanesSource {
    const { host, reader, period, from, to, today } = this;
    return { host, reader, tasks: this.taskList, phases: this.phases ?? [], period, from, to, today };
  }
  private get hasData(): boolean {
    return this.inLanes ? lanesOrder(this.lanes).length > 0 : this.taskList.length > 0;
  }
  private get rowKinds(): GanttRowKind[] {
    return rowList(this.taskList, this.phases ?? []);
  }
  private get ordered(): GanttTask[] {
    if (this.inLanes) {
      return lanesOrder(this.lanes).map((item) => item.task);
    }
    return this.rowKinds.flatMap((r) => (r.type === 'task' ? [r.task] : []));
  }
  private phaseFor(task: GanttTask): GanttPhaseSlot {
    return phaseOf(this.phaseSlots, task);
  }
  private nameOf(id: string): string {
    return this.taskList.find((t) => t.id === id)?.label ?? id;
  }
  private rowsLayout(w: number): GanttLayout {
    return layoutFor(this.rowKinds, w, { grouped: (this.phases ?? []).length > 0, reader: this.reader });
  }

  override get height(): number {
    if (!this.hasData) {
      return 0;
    }
    return this.inLanes ? lanesLayout(this.lanes, this.width).bottom + 4 : this.rowsLayout(this.width).end + 8;
  }

  protected override get points(): ChartPoint[] {
    return this.ordered.map((t) => ({ label: t.label, value: null }));
  }
  protected override get tableColumns(): string[] {
    if (this.inLanes) {
      return (['task', 'phase', 'start', 'end', 'status'] as const).map((key) => textOf(this.host, key));
    }
    return (['task', 'phase', 'start', 'end', 'complete', 'dependsOn'] as const).map((key) => textOf(this.host, key));
  }
  protected override get tableRows(): string[][] {
    if (this.inLanes) {
      return lanesRows(this.lanes);
    }
    return this.ordered.map((t) => [
      t.label,
      this.phaseFor(t).label || textOf(this.host, 'none'),
      dateFormat(this.reader, 'long').format(time(t.start)),
      t.milestone ? textOf(this.host, 'milestone') : dateFormat(this.reader, 'long').format(time(endOf(t))),
      t.milestone || t.progress === null || t.progress === undefined ? textOf(this.host, 'none') : formatValue(t.progress, { format: 'percent' }),
      (t.dependsOn ?? []).map((id) => this.nameOf(id)).join(', ') || textOf(this.host, 'none'),
    ]);
  }

  protected override reading(i: number = this.active): ChartReading | null {
    if (this.inLanes) {
      const item = lanesOrder(this.lanes)[i];
      return item ? lanesReading(this.lanes, item) : null;
    }
    const t = this.ordered[i];
    if (!t) {
      return null;
    }
    const phase = this.phaseFor(t).label;
    return { value: describeTask(t, (id) => this.nameOf(id), this.reader), label: phase ? `${t.label}, ${phase}` : t.label };
  }

  override componentDidRender(): void {
    super.componentDidRender();
    if (this.activeChanged() && this.active >= 0) {
      this.cfPointFocus.emit({ index: this.active, ...this.ordered[this.active] });
    }
  }

  private pick(event: PointerEvent): void {
    const svgEl = this.host.shadowRoot?.querySelector('.cf-chart-axis__svg');
    if (!svgEl) {
      return;
    }
    const box = svgEl.getBoundingClientRect();
    const next = this.picked(event.clientX - box.left, event.clientY - box.top);
    if (next !== this.active) {
      this.active = next;
    }
  }

  // The index of the task at a point of the drawing, or -1: the row of the point, or in lanes the bar nearest to it.
  private picked(x: number, y: number): number {
    if (this.inLanes) {
      return lanesPick(lanesLayout(this.lanes, this.width), x, y);
    }
    const hit = this.rowsLayout(this.width).rows.find((row) => y >= row.top && y < row.top + row.height);
    return hit && hit.index >= 0 ? hit.index : -1;
  }

  protected override renderLegend(): VNode | null {
    if (this.inLanes) {
      return this.hasData ? statusKey(this.host) : null;
    }
    const phases = (this.phases ?? []).length > 1 ? this.phaseSlots : [];
    return legendOf(
      phases,
      this.taskList.some((t) => t.milestone),
      this.host,
    );
  }

  override renderLoaded(): VNode {
    if (!this.hasData) {
      return <ChartEmpty size={this.size} heading={this.emptyHeading ?? textOf(this.host, 'noTasks')} text={this.emptyText} icon="calendar" />;
    }
    return super.renderLoaded();
  }

  // What the parts of the drawing share, for a chart `w` px wide.
  private frameOf(w: number): GanttFrame {
    const { compact, x0, x1, rows, end } = this.rowsLayout(w);
    const line = timelineOf(this.taskList, x0, x1);
    const geo: Record<string, GanttRow> = {};
    for (const g of rows) {
      if (g.r.type === 'task') {
        geo[g.r.task.id] = g;
      }
    }
    return {
      w,
      reader: this.reader,
      compact,
      x0,
      x1,
      line,
      geo,
      bottom: end + 4,
      barY: barYOf(compact),
      barH: barHeightOf(compact),
      activeIndex: this.active,
      boxes: nameBoxes(rows, w, compact),
    };
  }

  private placeAnchor(f: GanttFrame): void {
    const active = this.active >= 0 ? this.ordered[this.active] : null;
    const g = active ? f.geo[active.id] : undefined;
    if (!active || !g) {
      return;
    }
    const endX = active.milestone ? f.line.x(time(active.start)) : f.line.x(time(endOf(active)) + DAY);
    this.anchor = { x: Math.min(endX, f.x1 - 20), y: g.top };
  }

  private renderToday(f: GanttFrame): VNode | null {
    const todayTime = time(this.today || todayString());
    if (!(todayTime >= f.line.first && todayTime < f.line.last)) {
      return null;
    }
    return referenceLine({
      axis: 'x',
      at: f.line.x(todayTime + DAY / 2),
      from: 24,
      to: f.bottom,
      label: textOf(this.host, 'today'),
      variant: 'today',
      bounds: [0, f.w],
      taken: [...f.boxes, ...headerBoxes(f.line, this.reader)],
    });
  }

  private renderRow(g: GanttRow, f: GanttFrame): VNode {
    return g.r.type === 'group' ? groupRow(g, f, g.r.tasks, g.r.phase.slot) : taskRow(g, f, g.r.task, g.r.phase.slot);
  }

  private renderDependencies(f: GanttFrame): VNode[] {
    return this.taskList.flatMap((task) =>
      (task.dependsOn ?? []).flatMap((id) => {
        const pred = this.taskList.find((t) => t.id === id);
        const node = pred ? dependency(task, pred, f) : null;
        return node ? [node] : [];
      }),
    );
  }

  // The bands behind the phase rows, and the band of the row that is being read.
  private renderBands(f: GanttFrame, rows: readonly GanttRow[]): VNode[] {
    const bands = rows
      .filter((g) => g.r.type === 'group')
      .map((g) => <rect class="cf-gantt-chart__group-band" x="0" y={g.top} width={f.w} height={g.height - 2} rx="4"></rect>);
    const active = this.active >= 0 ? this.ordered[this.active] : null;
    const row = active ? f.geo[active.id] : undefined;
    return row ? [...bands, <rect class="cf-gantt-chart__row-active" x="0" y={row.top} width={f.w} height={row.height} rx="4"></rect>] : bands;
  }

  // The area that takes the pointer, under every mark.
  private renderHit(w: number, bottom: number): VNode {
    return (
      <rect
        class="cf-chart-axis__hit"
        x="0"
        y={HEADER}
        width={w}
        height={bottom - HEADER}
        onPointerMove={this.onPick}
        onPointerDown={this.onPick}
      ></rect>
    );
  }

  private renderLanes(w: number): VNode {
    const l = lanesLayout(this.lanes, w);
    this.anchor = lanesAnchor(l, this.active) ?? this.anchor;
    return (
      <Fragment>
        {this.renderHit(w, l.bottom)}
        {lanesPlot(this.lanes, l, this.active)}
      </Fragment>
    );
  }

  protected override renderPlot(w: number): VNode {
    if (this.inLanes) {
      return this.renderLanes(w);
    }
    const f = this.frameOf(w);
    const rows = this.rowsLayout(w).rows;
    this.placeAnchor(f);
    return (
      <Fragment>
        {this.renderHit(w, f.bottom)}
        {this.renderBands(f, rows)}
        {headerCells(f, HEADER)}
        <line class="cf-chart-axis__baseline" x1={f.x0} x2={f.x1} y1={HEADER - 2 + 0.5} y2={HEADER - 2 + 0.5}></line>
        {this.renderToday(f)}
        {headerLabels(f)}
        {rows.map((g) => this.renderRow(g, f))}
        {this.dependencies ? this.renderDependencies(f) : null}
      </Fragment>
    );
  }
}
