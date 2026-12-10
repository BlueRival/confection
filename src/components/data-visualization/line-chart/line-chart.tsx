// Implements components/line-chart/spec.md, spec version 0.1.0. Renders the css-elements chart axis, tooltip, data
// table, legend, and line chart classes inside its shadow root.
import { Component, Element, Fragment, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { BxChart } from '../../../shared/chart';
import { formatValue } from '../../../shared/chart.helpers';
import type { ChartPoint, ChartReading, ChartRow } from '../../../shared/chart.helpers';
import { applyDefaults } from '../../../shared/defaults';
import { referenceLine, chartAnnotation, spreadLabels, valueRow, endLabel, labelBox, dateAxisLabels, AXIS_GLYPH, FONT as LABEL_FONT, tickColumn, LONG, SHORT, time } from '../reference-line/chart-parts';
import { nth } from '../reference-line/chart-parts.labels';
import type { Path } from '../reference-line/chart-parts.labels';
import type { ChartReference } from '../reference-line/reference-line.types';
import { valueAxis, lastValuesOf, endRoom, clampedScale, pathsOf, pathFor } from './line-chart.helpers';
import type { LastValue } from './line-chart.helpers';
import type { LineSeries, LineAnnotation } from './line-chart.types';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { series: [] as LineSeries[] };

// What renderPlot measures once and the parts of the drawing share.
interface Plot {
  w: number;
  left: number;
  right: number;
  top: number;
  base: number;
  bottom: number;
  ts: number[];
  x: (t: number) => number;
  xs: number[];
  y: (v: number) => number;
  ticks: number[];
  fmtTick: (v: number) => string;
  labelOf: (v: number) => string;
  refs: ChartReference[];
  last: (LastValue | null)[];
  paths: Path[][];
}

/**
 * A chart that shows one or more series over time as lines. `series` is [{ key, label }]. `data` is
 * [{ date: '2026-10-01', values: { [key]: number } }], in date order. A series takes the categorical color of its
 * position in `series`, or of its `slot` (1 to 8) when it has one, so a series keeps its color when others are removed.
 * `references` is [{ value, label, variant }] and draws a reference line for each; `reference` is one of them. `annotations`
 * is [{ date, series, text }] and labels the point of a series at a date. `min` and `max` fix the ends of the value axis, so several charts can share one scale.
 *
 * @fires bx-point-focus - When a date becomes the active reading, by pointer or keyboard. detail: { index, date, values }.
 * @part figure - The figure that holds the legend, the plot, the summary, and the data table.
 * @part legend - The legend of 2 or more series.
 * @part plot - The focusable plot area.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'bx-line-chart',
  styleUrls: [
    '../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', '../../data-display/table/table.css', '../../data-display/legend/legend.css',
    '../chart-axis/chart-axis.css', '../chart-tooltip/chart-tooltip.css', '../chart-data-table/chart-data-table.css',
    '../reference-line/reference-line.css', '../chart-annotation/chart-annotation.css', 'line-chart.css',
    '../../media/skeleton-shape/skeleton-shape.css', '../../feedback/skeleton-loader/skeleton-loader.css', 'line-chart.host.css',
  ],
  shadow: true,
})
export class BxLineChart extends BxChart {
  @Element() host!: HTMLElement;

  /** The series to draw, each with its name and values. */
  @Prop({ mutable: true }) series: LineSeries[] = [];
  /** Fills the area under the line. */
  @Prop() area = false;
  /** One reference line, with a value and a label, such as a budget limit. */
  @Prop() reference: ChartReference | null = null;
  /** Reference lines to draw across the chart, each with a value and a label. */
  @Prop() references: ChartReference[] = [];
  /** Notes to place on the chart, each at a data point. */
  @Prop() annotations: LineAnnotation[] = [];
  /** The lowest value of the value axis. */
  @Prop() min?: number;
  /** The highest value of the value axis. */
  @Prop() max?: number;
  /** Leaves out the legend. */
  @Prop() hideLegend = false;
  /** The name of the date column in the table of the data. */
  @Prop() dateLabel = 'Date';

  protected override kind = 'Line chart';

  override componentWillRender(): void {
    applyDefaults<BxLineChart>(this, DEFAULTS);
    super.componentWillRender();
  }

  private get dates(): ChartRow[] { return this.data ?? []; }
  private slotOf(s: LineSeries, i: number): number { return Math.min(8, Math.max(1, s.slot ?? i + 1)); }

  // One reading per date. The value text lists every series at that date, so the live announcement reads them all.
  protected override get points(): ChartPoint[] { return this.dates.map((d) => ({ label: LONG.format(time(d.date)), value: null, date: d.date })); }
  protected override get tableColumns(): string[] { return [this.dateLabel, ...this.series.map((s) => s.label)]; }
  protected override get tableRows(): string[][] {
    return this.dates.map((d) => [LONG.format(time(d.date)), ...this.series.map((s) => formatValue(d.values?.[s.key] ?? null, this.fmt))]);
  }

  protected override reading(i: number = this.active): ChartReading | null {
    const d = this.dates[i];
    if (!d) return null;
    const text = this.series.map((s) => `${s.label} ${formatValue(d.values?.[s.key] ?? null, this.fmt)}`).join(', ');
    return { value: text, label: LONG.format(time(d.date)) };
  }

  override componentDidRender(): void {
    // The tooltip sits beside the crosshair at the top of the plot, so it never covers the lines being read.
    const root = this.host.shadowRoot;
    const tip = root?.querySelector<HTMLElement>('.bx-chart-tooltip');
    if (tip && this.anchor) {
      const plot = root?.querySelector('[part="plot"]');
      const total = plot?.clientWidth ?? this.width;
      const gap = 14;
      const right = this.anchor.x + gap + tip.offsetWidth <= total;
      const x = right ? this.anchor.x + gap : Math.max(0, this.anchor.x - gap - tip.offsetWidth);
      tip.style.setProperty('inset-inline-start', `${x}px`);
      tip.style.setProperty('inset-block-start', `${this.anchor.y}px`);
    }
    if (this.activeChanged() && this.active >= 0) {
      const d = this.dates[this.active];
      this.host.dispatchEvent(new CustomEvent('bx-point-focus', { bubbles: true, composed: true, detail: { index: this.active, date: d?.date, values: d?.values } }));
    }
  }

  // The nearest date to a pointer position becomes the active reading.
  private pick(event: PointerEvent, xs: readonly number[]): void {
    const svgEl = this.host.shadowRoot?.querySelector('.bx-chart-axis__svg');
    if (!svgEl || !xs.length) return;
    const x = event.clientX - svgEl.getBoundingClientRect().left;
    let best = 0;
    xs.forEach((px, i) => { if (Math.abs(px - x) < Math.abs(nth(xs, best) - x)) best = i; });
    if (best !== this.active) this.active = best;
  }

  protected override renderLegend(): VNode | null {
    if (this.series.length < 2 || this.hideLegend) return null;
    return (
      <ul class="bx-legend" part="legend" role="list" aria-label="Series">
        {this.series.map((s, i) => (
          <li class="bx-legend__item">
            <span class={`bx-legend__swatch bx-legend__swatch--line bx-legend__swatch--${this.slotOf(s, i)}`} aria-hidden="true"></span>
            <span class="bx-legend__label">{s.label}</span>
          </li>
        ))}
      </ul>
    );
  }

  protected override get figureClass(): string { return 'bx-chart-axis bx-line-chart'; }
  protected override get readUnit(): string { return 'date'; }

  protected override renderTooltip(): VNode | null {
    const d = this.dates[this.active];
    if (!d) return null;
    return (
      <div class="bx-chart-tooltip" part="tooltip" aria-hidden="true">
        <span class="bx-chart-tooltip__label">{LONG.format(time(d.date))}</span>
        {this.series.map((s, i) => (
          <div class="bx-line-chart__tooltip-row">
            <span class={`bx-chart-tooltip__key bx-line-chart__key--s${this.slotOf(s, i)}`}></span>
            <span class="bx-chart-tooltip__value">{formatValue(d.values?.[s.key] ?? null, this.fmt)}</span>
            <span class="bx-chart-tooltip__label">{s.label}</span>
          </div>
        ))}
      </div>
    );
  }

  // Measures the drawing: the ends of the axis, the room at its sides, and the pixel of every date and value. Null when there is nothing to draw.
  private measure(w: number, plotH: number): Plot | null {
    const dates = this.dates;
    if (!dates.length || !this.series.length) return null;
    const ts = dates.map((d) => time(d.date));
    const all = dates.flatMap((d) => this.series.map((s) => d.values?.[s.key])).filter((v): v is number => typeof v === 'number');
    const refs = [...(this.reference ? [this.reference] : []), ...(this.references ?? [])];
    all.push(...refs.map((r) => r.value));
    if (!all.length) return null;
    const { ticks, axisLo, axisHi, fmtTick } = valueAxis(all, { min: this.min, max: this.max, area: this.area, height: plotH, fmt: this.fmt });
    const left = tickColumn(ticks, fmtTick);
    const labelOf = (v: number): string => formatValue(v, { ...this.fmt, compact: Math.abs(v) >= 10000 });
    const last = lastValuesOf(dates, this.series);
    const right = endRoom(last, labelOf);
    const top = 16;
    const bottom = 32;
    const y = clampedScale(axisLo, axisHi, [plotH - bottom, top]);
    const xMin = nth(ts, 0);
    const xMax = nth(ts, -1);
    const x = (t: number): number => left + 8 + ((t - xMin) / (xMax - xMin || 1)) * (w - right - left - 8);
    const xs = ts.map(x);
    return { w, left, right, top, base: y(axisLo), bottom, ts, x, xs, y, ticks, fmtTick, labelOf, refs, last, paths: this.series.map((s) => pathsOf(dates, s.key, xs, y)) };
  }

  private renderTicks(p: Plot): VNode[] {
    return p.ticks.map((t) => (
      <Fragment>
        <line class={t === 0 ? 'bx-chart-axis__baseline' : 'bx-chart-axis__grid'} x1={p.left} x2={p.w - p.right + 8} y1={Math.round(p.y(t)) + 0.5} y2={Math.round(p.y(t)) + 0.5}></line>
        <text class="bx-chart-axis__tick" x={p.left - 8} y={p.y(t)} dy="0.32em" text-anchor="end">{p.fmtTick(t)}</text>
      </Fragment>
    ));
  }

  // The date labels: an ordered axis keeps its first and last label, and leaves out the ones between that would touch them.
  private renderDateLabels(p: Plot, plotH: number): VNode[] {
    const y = plotH - p.bottom + 20;
    const labels = dateAxisLabels({ ts: p.ts, room: p.w - p.right - p.left, x: p.x, text: (t) => SHORT.format(t), start: p.left, y, size: LABEL_FONT });
    return labels.map(({ text, x: lx, anchor }) => <text class="bx-chart-axis__category" x={lx} y={y} text-anchor={anchor}>{text}</text>);
  }

  private renderReferences(p: Plot): VNode[] {
    // The tick labels of the value axis, for the labels that keep clear of them.
    const taken = p.ticks.map((t) => labelBox({ x: p.left - 8, y: p.y(t) + 0.32 * LABEL_FONT, text: p.fmtTick(t), size: LABEL_FONT, glyph: AXIS_GLYPH, anchor: 'end' }));
    return p.refs.map((r) => referenceLine({ axis: 'y', at: p.y(r.value), from: p.left, to: p.w - p.right + 8, label: `${r.label}, ${p.labelOf(r.value)}`, variant: r.variant, avoid: p.paths.flat(), taken }));
  }

  private renderArea(p: Plot): VNode | null {
    const first = this.series[0];
    if (!(this.area && this.series.length === 1 && first)) return null;
    const d = `${pathFor(p.paths[0] ?? [])}L${nth(p.xs, -1).toFixed(1)},${p.base}L${nth(p.xs, 0).toFixed(1)},${p.base}Z`;
    return <path class={`bx-line-chart__area bx-line-chart__area--s${this.slotOf(first, 0)}`} d={d}></path>;
  }

  // The end of each line: a ring, a dot, and a label. Lines that end close together get their labels moved apart, each joined to its line's end by a leader.
  private renderEnds(p: Plot): VNode[] {
    const ends = this.series.flatMap((s, i) => { const l = p.last[i]; return l ? [{ s, i, l, ly: p.y(l.v) }] : []; });
    const labelYs = spreadLabels(ends.map((e) => e.ly), { gap: valueRow, lo: p.top, hi: p.base });
    return [
      ...ends.map(({ l, ly }) => <circle class="bx-line-chart__ring" cx={nth(p.xs, l.i)} cy={ly} r="6"></circle>),
      ...ends.map(({ s, i, l, ly }) => <circle class={`bx-line-chart__dot bx-line-chart__dot--s${this.slotOf(s, i)}`} cx={nth(p.xs, l.i)} cy={ly} r="4"></circle>),
      ...ends.flatMap(({ l, ly }, n) => endLabel({ x: nth(p.xs, l.i), y: ly, labelY: nth(labelYs, n), text: p.labelOf(l.v) })),
    ];
  }

  // The dots on the active date.
  private renderActive(p: Plot, row: ChartRow): VNode[] {
    const cx = nth(p.xs, this.active);
    return this.series.flatMap((s, i) => {
      const v = row.values?.[s.key];
      return typeof v === 'number' ? [
        <circle class="bx-line-chart__ring" cx={cx} cy={p.y(v)} r="6"></circle>,
        <circle class={`bx-line-chart__dot bx-line-chart__dot--s${this.slotOf(s, i)}`} cx={cx} cy={p.y(v)} r="4"></circle>,
      ] : [];
    });
  }

  private renderAnnotation(a: LineAnnotation, p: Plot): VNode | null {
    const i = this.dates.findIndex((row) => row.date === a.date);
    const key = a.series ?? this.series[0]?.key ?? '';
    const v = i < 0 ? undefined : this.dates[i]?.values?.[key];
    return typeof v === 'number' ? chartAnnotation({ x: nth(p.xs, i), y: p.y(v), text: a.text, bounds: [p.left, 0, p.w, p.base] }) : null;
  }

  protected override renderPlot(w: number, plotH: number): VNode | null {
    const p = this.measure(w, plotH);
    if (!p) return null;
    const activeRow = this.active >= 0 ? this.dates[this.active] : undefined;
    if (activeRow) this.anchor = { x: nth(p.xs, this.active), y: p.top };
    const hit = Math.round(nth(p.xs, this.active)) + 0.5;
    return (
      <Fragment>
        {this.renderTicks(p)}
        {this.renderDateLabels(p, plotH)}
        {this.renderReferences(p)}
        {this.renderArea(p)}
        {activeRow ? <line class="bx-line-chart__crosshair" x1={hit} x2={hit} y1={p.top} y2={p.base}></line> : null}
        {this.series.map((s, i) => <path class={`bx-line-chart__line bx-line-chart__line--s${this.slotOf(s, i)}`} d={pathFor(p.paths[i] ?? [])}></path>)}
        {this.renderEnds(p)}
        {activeRow ? this.renderActive(p, activeRow) : null}
        <g pointer-events="none">{(this.annotations ?? []).map((a) => this.renderAnnotation(a, p))}</g>
        <rect class="bx-chart-axis__hit" x={p.left} y={p.top} width={Math.max(0, p.w - p.right - p.left + 8)} height={p.base - p.top}
          onPointerMove={(e: PointerEvent) => this.pick(e, p.xs)} onPointerDown={(e: PointerEvent) => this.pick(e, p.xs)}></rect>
      </Fragment>
    );
  }
}
