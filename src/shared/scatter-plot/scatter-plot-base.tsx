// What the scatter plot and the bubble chart share. It is in a file of its own because Stencil reads the settings of a base class only
// through an import. Renders the css-elements chart axis, tooltip, data table, legend, reference line, chart annotation, and scatter plot
// classes inside the shadow root.
import { Fragment, Prop, h, Event, getElement } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfChart } from '../chart';
import { formatValue, linearScale, niceTicks, tickFormat } from '../chart.helpers';
import type { ChartPoint, ChartReading, FormatOptions } from '../chart.helpers';
import { applyDefaults } from '../defaults';
import { AXIS_GLYPH, chartAnnotation, labelBox, referenceLabelAt, referenceLine, tickColumn } from '../chart-parts/chart-parts';
import type { Box } from '../chart-parts/chart-parts.labels';
import { MARK_REACH, groupFor, groupListOf, itemsOf, legendItemsOf, nearestMark } from './scatter-plot.helpers';
import { groupLegend, scatterMark } from './scatter-plot.parts';
import type { MarkAt, ScatterFrame, ScatterGroup, ScatterGroupInput, ScatterItem, ScatterNote, ScatterReference } from './scatter-plot.types';
import type { NumberFormat } from '../setting-types';
import { textOf } from '../language/language';
import type { TextKey } from '../language/english';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = {
  groups: [] as ScatterGroupInput[],
  references: [] as ScatterReference[],
  annotations: [] as ScatterNote[],
  hidden: [] as string[],
};

export abstract class CfScatterPlotBase extends CfChart {
  /** The groups of marks, each with a key, a label, and a categorical color. At most 3 are drawn apart. */
  @Prop({ mutable: true }) groups: ScatterGroupInput[] = [];
  /** Reference lines to draw across the chart, each with a value and a label. */
  @Prop({ mutable: true }) references: ScatterReference[] = [];
  /** Notes to place on the chart, each at a data point. */
  @Prop({ mutable: true }) annotations: ScatterNote[] = [];
  /** The keys of the groups that are switched off. */
  @Prop({ mutable: true }) hidden: string[] = [];
  /** The name of the horizontal axis. Without it, the text `xAxis` of the language of the page: "X" in English. */
  @Prop() xLabel?: string;
  /** The name of the vertical axis. Without it, the text `yAxis` of the language of the page: "Y" in English. */
  @Prop() yLabel?: string;
  /** How a value of the horizontal axis is written. */
  @Prop() xFormat: NumberFormat = 'number';
  /** The unit written after a value of the horizontal axis. */
  @Prop() xUnit = '';
  /** The name of the column of point names in the table of the data. Without it, the text `name` of the language of the page: "Name" in English. */
  @Prop() nameLabel?: string;
  /** The name of the group column in the table of the data. Without it, the text `group` of the language of the page: "Group" in English. */
  @Prop() groupLabel?: string;
  /** Lets the reader show and hide groups through the legend. */
  @Prop() interactiveLegend = false;
  /** The heading shown when there is nothing to show. Without it, the text `noDataForPeriod` of the language of the page: "No data for this period" in English. */
  @Prop() emptyHeading?: string;
  /** The text shown when there is nothing to show. */
  @Prop() emptyText = '';
  /** When a mark becomes the active reading, by pointer or keyboard. detail: { index, ...item }, the data item with its index. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<Record<string, unknown>>;

  protected override kind: TextKey = 'scatterPlot';

  // The pixel place and radius of every mark of the last drawing, for the pointer.
  private marks: MarkAt[] = [];

  // The defaults come first: the base class reads `points`, which reads `hidden`, while a point is read.
  override componentWillRender(): void {
    applyDefaults<CfScatterPlotBase>(this, DEFAULTS);
    super.componentWillRender();
  }

  protected get xFmt(): FormatOptions {
    return { format: this.xFormat, unit: this.xUnit };
  }

  protected get groupList(): ScatterGroup[] {
    return groupListOf(this.groups ?? [], { all: this.groupLabel ?? textOf(getElement(this), 'group'), other: textOf(getElement(this), 'other') });
  }
  protected groupOf(p: ScatterItem): ScatterGroup {
    return groupFor(this.groupList, p.group);
  }

  protected get visible(): ScatterItem[] {
    return itemsOf(this.data ?? [])
      .filter((p) => !this.hidden.includes(this.groupOf(p).key))
      .toSorted((a, b) => a.x - b.x || a.y - b.y);
  }

  protected get hasData(): boolean {
    return (this.data ?? []).length > 0;
  }
  protected noteOf(p: ScatterItem): string {
    return (this.annotations ?? []).find((a) => a.id === p.id)?.text ?? '';
  }
  // Extra readings for a mark, as [label, text]; the text is empty for the header. The bubble chart adds its size here.
  protected extras(_p: ScatterItem | null): [string, string][] {
    return [];
  }

  protected override get points(): ChartPoint[] {
    return this.visible.map((p) => ({ label: p.label, value: p.y, series: this.groupOf(p).label }));
  }
  protected override get tableColumns(): string[] {
    const notes = (this.annotations ?? []).length > 0;
    return [
      this.nameLabel ?? textOf(getElement(this), 'name'),
      this.groupLabel ?? textOf(getElement(this), 'group'),
      this.xLabel ?? textOf(getElement(this), 'xAxis'),
      this.yLabel ?? textOf(getElement(this), 'yAxis'),
      ...this.extras(null).map(([l]) => l),
      ...(notes ? [textOf(getElement(this), 'note')] : []),
    ];
  }
  protected override get tableRows(): string[][] {
    const notes = (this.annotations ?? []).length > 0;
    return this.visible.map((p) => [
      p.label,
      this.groupOf(p).label,
      formatValue(p.x, this.xFmt),
      formatValue(p.y, this.fmt),
      ...this.extras(p).map(([, v]) => v),
      ...(notes ? [this.noteOf(p) || textOf(getElement(this), 'none')] : []),
    ]);
  }

  protected override reading(i: number = this.active): ChartReading | null {
    const p = this.visible[i];
    if (!p) {
      return null;
    }
    const parts = [
      `${this.xLabel ?? textOf(getElement(this), 'xAxis')} ${formatValue(p.x, this.xFmt)}`,
      `${this.yLabel ?? textOf(getElement(this), 'yAxis')} ${formatValue(p.y, this.fmt)}`,
      ...this.extras(p).map(([l, v]) => `${l} ${v}`),
    ];
    const note = this.noteOf(p);
    return { value: parts.join(', ') + (note ? `. ${note}` : ''), label: `${p.label}, ${this.groupOf(p).label}` };
  }

  override componentDidRender(): void {
    super.componentDidRender();
    if (this.activeChanged() && this.active >= 0) {
      this.cfPointFocus.emit({ index: this.active, ...this.visible[this.active]?.row });
    }
  }

  // The nearest mark within reach becomes the active reading.
  private pick(event: PointerEvent): void {
    const svgEl = this.host.shadowRoot?.querySelector('.cf-chart-axis__svg');
    if (!svgEl || !this.marks.length) {
      return;
    }
    const box = svgEl.getBoundingClientRect();
    const best = nearestMark(this.marks, event.clientX - box.left, event.clientY - box.top);
    if (best !== this.active) {
      this.active = best;
    }
  }

  private readonly onToggleGroup = (event: CustomEvent<{ hidden: string[] }>): void => {
    this.hidden = event.detail.hidden;
    this.active = -1;
  };

  // Replaced by the bubble chart to add the size key.
  protected renderSizeKey(): VNode | null {
    return null;
  }

  protected override renderLegend(): VNode | null {
    const key = this.renderSizeKey();
    const groups = this.groupList;
    if (groups.length < 2 && !key) {
      return null;
    }
    if (this.interactiveLegend && groups.length > 1) {
      // The list of hidden groups goes in by spread: the typing of a tag takes `hidden` as the boolean of every HTML element.
      const hiddenGroups: Record<string, string[]> = { hidden: this.hidden };
      return (
        <div class="cf-scatter-plot__legend" part="legend">
          <cf-interactive-legend
            label={`${this.groupLabel ?? textOf(getElement(this), 'group')}s`}
            items={legendItemsOf(groups)}
            {...hiddenGroups}
            onCf-series-toggle={this.onToggleGroup}
          ></cf-interactive-legend>
          {key}
        </div>
      );
    }
    return groupLegend(groups, `${this.groupLabel ?? textOf(getElement(this), 'group')}s`, key);
  }

  override renderLoaded(): VNode {
    if (!this.hasData) {
      return (
        <cf-chart-empty-state
          size={this.size}
          heading={this.emptyHeading ?? textOf(getElement(this), 'noDataForPeriod')}
          text={this.emptyText}
          icon="chart"
        ></cf-chart-empty-state>
      );
    }
    return super.renderLoaded();
  }

  protected override renderTooltip(): VNode | null {
    const p = this.visible[this.active];
    if (!p) {
      return null;
    }
    const g = this.groupOf(p);
    const note = this.noteOf(p);
    return (
      <div class="cf-chart-tooltip" part="tooltip" aria-hidden="true">
        <span class="cf-chart-tooltip__value">{p.label}</span>
        <span class="cf-chart-tooltip__label">{g.single ? '' : g.label}</span>
        <span class="cf-chart-tooltip__label">
          {this.xLabel ?? textOf(getElement(this), 'xAxis')}: {formatValue(p.x, this.xFmt)}
        </span>
        <span class="cf-chart-tooltip__label">
          {this.yLabel ?? textOf(getElement(this), 'yAxis')}: {formatValue(p.y, this.fmt)}
        </span>
        {this.extras(p).map(([l, v]) => (
          <span class="cf-chart-tooltip__label">
            {l}: {v}
          </span>
        ))}
        {note ? <span class="cf-chart-tooltip__label">{note}</span> : null}
      </div>
    );
  }

  // The radius of a mark in pixels. The bubble chart sizes it by value.
  protected radius(_p?: ScatterItem): number {
    return 5;
  }

  // One mark at (x, y).
  protected mark(p: ScatterItem, x: number, y: number): VNode {
    return scatterMark(this.groupOf(p), this.radius(p), x, y);
  }

  // The order marks are drawn in. The bubble chart draws the largest first.
  protected drawOrder(items: { p: ScatterItem; i: number }[]): { p: ScatterItem; i: number }[] {
    return items;
  }

  // Measures the drawing: the margins, the ticks of both axes, and the scales.
  private measure(w: number, plotH: number, pts: readonly ScatterItem[]): ScatterFrame {
    const refs = this.references ?? [];
    const xs = [...pts.map((p) => p.x), ...refs.filter((r) => r.axis === 'x').map((r) => r.value)];
    const ys = [...pts.map((p) => p.y), ...refs.filter((r) => r.axis !== 'x').map((r) => r.value)];
    const yTicks = niceTicks(Math.min(...ys), Math.max(...ys), Math.max(2, Math.round(plotH / 64)));
    const fmtY = tickFormat(yTicks, this.fmt);
    const left = tickColumn(yTicks, fmtY) + 2;
    const right = 20;
    const top = 36;
    const bottom = 56;
    const xTicks = niceTicks(Math.min(...xs), Math.max(...xs), Math.max(2, Math.floor((w - left - right) / 96)));
    const y = linearScale([yTicks[0] ?? 0, yTicks.at(-1) ?? 0], [plotH - bottom, top]);
    const x = linearScale([xTicks[0] ?? 0, xTicks.at(-1) ?? 0], [left + 12, w - right - 12]);
    return { w, plotH, left, right, top, base: plotH - bottom, x, y, xTicks, yTicks, fmtX: tickFormat(xTicks, this.xFmt), fmtY };
  }

  // The boxes of the tick labels, which the labels of a reference line and the notes keep clear of.
  private tickBoxes(f: ScatterFrame): Box[] {
    return [
      ...f.yTicks.map((t) => labelBox({ x: f.left - 8, y: f.y(t) + 0.32 * 13, text: f.fmtY(t), size: 13, glyph: AXIS_GLYPH, anchor: 'end' })),
      ...f.xTicks.map((t) => labelBox({ x: f.x(t), y: f.base + 18, text: f.fmtX(t), size: 13, glyph: AXIS_GLYPH, anchor: 'middle' })),
    ];
  }

  private renderAxes(f: ScatterFrame): VNode {
    return (
      <Fragment>
        <text class="cf-scatter-plot__axis-title" x="0" y="12">
          {this.yLabel ?? textOf(getElement(this), 'yAxis')}
          {this.unit ? ` (${this.unit})` : ''}
        </text>
        {f.yTicks.map((t) => (
          <Fragment>
            <line class="cf-chart-axis__grid" x1={f.left} x2={f.w - f.right} y1={Math.round(f.y(t)) + 0.5} y2={Math.round(f.y(t)) + 0.5}></line>
            <text class="cf-chart-axis__tick" x={f.left - 8} y={f.y(t)} dy="0.32em" text-anchor="end">
              {f.fmtY(t)}
            </text>
          </Fragment>
        ))}
        {f.xTicks.map((t) => (
          <Fragment>
            <line class="cf-chart-axis__grid" x1={Math.round(f.x(t)) + 0.5} x2={Math.round(f.x(t)) + 0.5} y1={f.top} y2={f.base}></line>
            <text class="cf-chart-axis__tick" x={f.x(t)} y={f.base + 18} text-anchor="middle">
              {f.fmtX(t)}
            </text>
          </Fragment>
        ))}
        <line class="cf-chart-axis__baseline" x1={f.left} x2={f.w - f.right} y1={Math.round(f.base) + 0.5} y2={Math.round(f.base) + 0.5}></line>
        <text class="cf-scatter-plot__axis-title" x={(f.left + f.w - f.right) / 2} y={f.plotH - 8} text-anchor="middle">
          {this.xLabel ?? textOf(getElement(this), 'xAxis')}
          {this.xUnit ? ` (${this.xUnit})` : ''}
        </text>
      </Fragment>
    );
  }

  private renderReference(r: ScatterReference, f: ScatterFrame, taken: readonly Box[]): VNode {
    return r.axis === 'x'
      ? referenceLine({
          axis: 'x',
          at: f.x(r.value),
          from: f.top,
          to: f.base,
          label: r.label,
          variant: r.variant ?? 'target',
          bounds: [f.left, f.w - f.right],
          taken,
        })
      : referenceLine({ axis: 'y', at: f.y(r.value), from: f.left, to: f.w - f.right, label: r.label, variant: r.variant ?? 'target', taken });
  }

  private renderNotes(
    pts: readonly ScatterItem[],
    f: ScatterFrame,
    tickBoxes: readonly Box[],
    refs: readonly ScatterReference[],
    taken: readonly Box[],
  ): VNode {
    // The box of the label of each horizontal reference line, where referenceLine puts it, so a callout keeps clear of it. The label of a vertical line is above the plot.
    const referenceBoxes = refs
      .filter((r) => r.axis !== 'x' && r.label)
      .map((r) => referenceLabelAt({ at: Math.round(f.y(r.value)) + 0.5, from: f.left, to: f.w - f.right, text: r.label, taken }).box);
    const notes = (this.annotations ?? []).map((a) => ({ a, i: pts.findIndex((p) => p.id === a.id) })).filter(({ i }) => i >= 0);
    return (
      <g class="cf-scatter-plot__annotations">
        {notes.map(({ a, i }) => {
          const p = pts[i];
          return p
            ? chartAnnotation({
                x: f.x(p.x),
                y: f.y(p.y),
                text: a.text,
                bounds: [f.left, f.top, f.w - f.right, f.base],
                ring: this.radius(p) + 5,
                avoid: this.marks.filter((_, other) => other !== i).map(([mx, my, r]): [number, number, number] => [mx, my, r + MARK_REACH]),
                taken: [...tickBoxes, ...referenceBoxes],
              })
            : null;
        })}
      </g>
    );
  }

  protected override renderPlot(w: number, plotH: number): VNode | null {
    const pts = this.visible;
    if (!pts.length) {
      return null;
    }
    const f = this.measure(w, plotH, pts);
    const refs = this.references ?? [];
    this.marks = pts.map((p): MarkAt => [f.x(p.x), f.y(p.y), this.radius(p)]);
    const active = this.active >= 0 ? pts[this.active] : undefined;
    if (active) {
      this.anchor = { x: f.x(active.x), y: f.y(active.y) - this.radius(active) - 6 };
    }
    const order = this.drawOrder(pts.map((p, i) => ({ p, i }))).filter(({ i }) => i !== this.active);
    // The labels of a reference line keep the label gap from every mark and every other label: the boxes of the marks and the tick labels.
    const tickBoxes = this.tickBoxes(f);
    const taken = [...this.marks.map(([mx, my, r]): Box => ({ x0: mx - r, y0: my - r, x1: mx + r, y1: my + r })), ...tickBoxes];
    return (
      <Fragment>
        {this.renderAxes(f)}
        <rect
          class="cf-chart-axis__hit"
          x={f.left - 8}
          y={f.top - 8}
          width={Math.max(0, f.w - f.right - f.left + 16)}
          height={f.base - f.top + 16}
          onPointerMove={(e: PointerEvent) => this.pick(e)}
          onPointerDown={(e: PointerEvent) => this.pick(e)}
        ></rect>
        {refs.map((r) => this.renderReference(r, f, taken))}
        {order.map(({ p }) => this.mark(p, f.x(p.x), f.y(p.y)))}
        {active ? (
          <Fragment>
            {this.mark(active, f.x(active.x), f.y(active.y))}
            <circle class="cf-scatter-plot__active" cx={f.x(active.x)} cy={f.y(active.y)} r={this.radius(active) + 5}></circle>
          </Fragment>
        ) : null}
        {this.renderNotes(pts, f, tickBoxes, refs, taken)}
      </Fragment>
    );
  }
}
