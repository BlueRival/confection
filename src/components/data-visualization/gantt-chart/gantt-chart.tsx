// Implements components/gantt-chart/spec.md, spec version 0.1.0. Renders the css-elements chart axis, tooltip, data
// table, legend, reference line, and gantt chart classes inside its shadow root.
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
import type { GanttFrame, GanttLayout, GanttPhase, GanttPhaseSlot, GanttRow, GanttRowKind, GanttTask, GanttPointFocus } from './gantt-chart.types';
import { textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';

/**
 * A chart that shows tasks as horizontal bars on a date axis, grouped by phase, with today marked. `tasks` is
 * [{ id, label, phase, start, end, progress, dependsOn, milestone }], with dates as `YYYY-MM-DD`; a milestone has only a
 * start. `phases` is [{ key, label, slot }], and each phase takes the categorical color of its position or its `slot`.
 * A wide container shows a task list column beside the bars; a narrow one shows each task name above its bar.
 *
 * @fires cf-point-focus - When a task becomes the active reading, by pointer or keyboard. detail: { index, ...task }.
 * @part figure - The figure that holds the legend, the plot, the summary, and the data table.
 * @part legend - The legend of the phases.
 * @part plot - The focusable plot area.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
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
    '../chart-data-table/chart-data-table.css',
    '../reference-line/reference-line.css',
    'gantt-chart.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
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
  private get hasData(): boolean {
    return this.taskList.length > 0;
  }
  private get rowKinds(): GanttRowKind[] {
    return rowList(this.taskList, this.phases ?? []);
  }
  private get ordered(): GanttTask[] {
    return this.rowKinds.flatMap((r) => (r.type === 'task' ? [r.task] : []));
  }
  private phaseFor(task: GanttTask): GanttPhaseSlot {
    return phaseOf(this.phaseSlots, task);
  }
  private nameOf(id: string): string {
    return this.taskList.find((t) => t.id === id)?.label ?? id;
  }
  private layout(w: number): GanttLayout {
    return layoutFor(this.rowKinds, w, { grouped: (this.phases ?? []).length > 0, language: this.language });
  }

  override get height(): number {
    return this.hasData ? this.layout(this.width).end + 8 : 0;
  }

  protected override get points(): ChartPoint[] {
    return this.ordered.map((t) => ({ label: t.label, value: null }));
  }
  protected override get tableColumns(): string[] {
    return (['task', 'phase', 'start', 'end', 'complete', 'dependsOn'] as const).map((key) => textOf(this.host, key));
  }
  protected override get tableRows(): string[][] {
    return this.ordered.map((t) => [
      t.label,
      this.phaseFor(t).label || textOf(this.host, 'none'),
      dateFormat(this.language, 'long').format(time(t.start)),
      t.milestone ? textOf(this.host, 'milestone') : dateFormat(this.language, 'long').format(time(endOf(t))),
      t.milestone || t.progress === null || t.progress === undefined ? textOf(this.host, 'none') : formatValue(t.progress, { format: 'percent' }),
      (t.dependsOn ?? []).map((id) => this.nameOf(id)).join(', ') || textOf(this.host, 'none'),
    ]);
  }

  protected override reading(i: number = this.active): ChartReading | null {
    const t = this.ordered[i];
    if (!t) {
      return null;
    }
    const phase = this.phaseFor(t).label;
    return { value: describeTask(t, (id) => this.nameOf(id), this.language), label: phase ? `${t.label}, ${phase}` : t.label };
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
    const y = event.clientY - svgEl.getBoundingClientRect().top;
    const hit = this.layout(this.width).rows.find((row) => y >= row.top && y < row.top + row.height);
    const next = hit && hit.index >= 0 ? hit.index : -1;
    if (next !== this.active) {
      this.active = next;
    }
  }

  protected override renderLegend(): VNode | null {
    const phases = (this.phases ?? []).length > 1 ? this.phaseSlots : [];
    return legendOf(
      phases,
      this.taskList.some((t) => t.milestone),
      this.host,
    );
  }

  override renderLoaded(): VNode {
    if (!this.hasData) {
      return (
        <cf-chart-empty-state
          size={this.size}
          heading={this.emptyHeading ?? textOf(this.host, 'noTasks')}
          text={this.emptyText}
          icon="calendar"
        ></cf-chart-empty-state>
      );
    }
    return super.renderLoaded();
  }

  // What the parts of the drawing share, for a chart `w` px wide.
  private frameOf(w: number): GanttFrame {
    const { compact, x0, x1, rows, end } = this.layout(w);
    const line = timelineOf(this.taskList, x0, x1);
    const geo: Record<string, GanttRow> = {};
    for (const g of rows) {
      if (g.r.type === 'task') {
        geo[g.r.task.id] = g;
      }
    }
    return {
      w,
      language: this.language,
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
      taken: [...f.boxes, ...headerBoxes(f.line, this.language)],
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

  protected override renderPlot(w: number): VNode {
    const f = this.frameOf(w);
    const rows = this.layout(w).rows;
    this.placeAnchor(f);
    return (
      <Fragment>
        <rect
          class="cf-chart-axis__hit"
          x="0"
          y={HEADER}
          width={w}
          height={f.bottom - HEADER}
          onPointerMove={this.onPick}
          onPointerDown={this.onPick}
        ></rect>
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
