// What the line chart and the charts built on it share. It is in a file of its own because Stencil reads the settings of a base class only
// through an import. Renders the chart axis, tooltip, data table, legend, and line chart classes inside the shadow root.
import { Fragment, Prop, h, Event, getElement } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfChart } from '../chart';
import { formatValue } from '../chart.helpers';
import type { ChartPoint, ChartReading, ChartRow } from '../chart.helpers';
import { applyDefaults } from '../defaults';
import {
  referenceLine,
  chartAnnotation,
  spreadLabels,
  valueRow,
  endLabel,
  labelBox,
  dateAxisLabels,
  AXIS_GLYPH,
  FONT as LABEL_FONT,
  tickColumn,
  time,
} from '../chart-parts/chart-parts';
import { dateFormat } from '../language/formats';
import { nth } from '../chart-parts/chart-parts.labels';
import type { Path } from '../chart-parts/chart-parts.labels';
import type { ChartReference } from '../../components/data-visualization/reference-line/reference-line.types';
import { valueAxis, lastValuesOf, endRoom, clampedScale, pathsOf, pathFor } from './line-chart.helpers';
import type { LastValue } from './line-chart.helpers';
import { textsOfNotes } from '../chart-notes';
import type { DateNote } from '../chart-notes';
import type { LineSeries } from './line-chart.types';
import { textOf } from '../language/language';
import type { TextKey } from '../language/english';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { series: [] as LineSeries[] };

// What renderPlot measures once and the parts of the drawing share.
export interface Plot {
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
  last: (LastValue | null)[];
  paths: Path[][];
}

// The part of a drawing that a reference line needs: the plot, and its value axis.
export type AxisPlot = Pick<Plot, 'w' | 'left' | 'right' | 'y' | 'ticks' | 'fmtTick'>;

export abstract class CfLineChartBase extends CfChart {
  /** The series to draw, each with its name and values. */
  @Prop({ mutable: true }) series: LineSeries[] = [];
  /** One reference line, with a value and a label, such as a budget limit. */
  @Prop() reference: ChartReference | null = null;
  /** Reference lines to draw across the chart, each with a value and a label. */
  @Prop() references: ChartReference[] = [];
  /** Notes to place on the chart, each at a data point. */
  @Prop() annotations: DateNote[] = [];
  /** The lowest value of the value axis. */
  @Prop() min?: number;
  /** The highest value of the value axis. */
  @Prop() max?: number;
  /** Leaves out the legend. */
  @Prop() hideLegend = false;
  /** The name of the date column in the table of the data. Without it, the text `date` of the language of the page: "Date" in English. */
  @Prop() dateLabel?: string;
  /** When a date becomes the active reading, by pointer or keyboard. detail: { index, date, values }. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<{
    index: number;
    date: string | undefined;
    values: Readonly<Record<string, number | null | undefined>> | undefined;
  }>;

  protected override kind: TextKey = 'lineChart';

  override componentWillRender(): void {
    applyDefaults<CfLineChartBase>(this, DEFAULTS);
    super.componentWillRender();
  }

  // Whether the value axis always starts at zero, as it does for a chart whose filled area stands for the value.
  protected get fromZero(): boolean {
    return false;
  }

  protected get dates(): ChartRow[] {
    return this.data ?? [];
  }
  protected slotOf(s: LineSeries, i: number): number {
    return Math.min(8, Math.max(1, s.slot ?? i + 1));
  }

  // The end of the class names of a series: "plan" for a plan, "s3" for the data in color slot 3.
  protected markOf(s: LineSeries, i: number): string {
    return s.plan ? 'plan' : `s${this.slotOf(s, i)}`;
  }

  // One reading per date. The value text lists every series at that date, so the live announcement reads them all.
  protected override get points(): ChartPoint[] {
    return this.dates.map((d) => ({ label: dateFormat(this.reader, 'long').format(time(d.date)), value: null, date: d.date }));
  }
  protected override get notes(): string[] {
    return textsOfNotes(this.annotations, this.dates, (note, { date }) => note.date === date);
  }
  protected override get tableColumns(): string[] {
    return [this.dateLabel ?? textOf(getElement(this), 'date'), ...this.series.map((s) => s.label)];
  }
  protected override get tableRows(): string[][] {
    return this.dates.map((d) => [
      dateFormat(this.reader, 'long').format(time(d.date)),
      ...this.series.map((s) => formatValue(d.values?.[s.key] ?? null, this.fmt)),
    ]);
  }

  protected override reading(i: number = this.active): ChartReading | null {
    const d = this.dates[i];
    if (!d) {
      return null;
    }
    const text = this.series.map((s) => `${s.label} ${formatValue(d.values?.[s.key] ?? null, this.fmt)}`).join(', ');
    return { value: text, label: dateFormat(this.reader, 'long').format(time(d.date)) };
  }

  override componentDidRender(): void {
    // The tooltip sits beside the crosshair at the top of the plot, so it never covers the lines being read.
    const root = this.host.shadowRoot;
    const tip = root?.querySelector<HTMLElement>('.cf-chart-tooltip');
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
      this.cfPointFocus.emit({ index: this.active, date: d?.date, values: d?.values });
    }
  }

  // The nearest date to a pointer position becomes the active reading.
  protected pick(event: PointerEvent, xs: readonly number[]): void {
    const svgEl = this.host.shadowRoot?.querySelector('.cf-chart-axis__svg');
    if (!svgEl || !xs.length) {
      return;
    }
    const x = event.clientX - svgEl.getBoundingClientRect().left;
    let best = 0;
    xs.forEach((px, i) => {
      if (Math.abs(px - x) < Math.abs(nth(xs, best) - x)) {
        best = i;
      }
    });
    if (best !== this.active) {
      this.active = best;
    }
  }

  protected override renderLegend(): VNode | null {
    if (this.series.length < 2 || this.hideLegend) {
      return null;
    }
    return (
      <ul class="cf-legend" part="legend" role="list" aria-label={textOf(this.host, 'series')}>
        {this.series.map((s, i) => (
          <li class="cf-legend__item">
            <span
              class={`cf-legend__swatch cf-legend__swatch--line ${s.plan ? 'cf-line-chart__swatch--plan' : `cf-legend__swatch--${this.slotOf(s, i)}`}`}
              aria-hidden="true"
            ></span>
            <span class="cf-legend__label">{s.label}</span>
          </li>
        ))}
      </ul>
    );
  }

  protected override get figureClass(): string {
    return 'cf-chart-axis cf-line-chart';
  }
  protected override get readUnit(): TextKey {
    return 'unitDate';
  }

  protected override renderTooltip(): VNode | null {
    const d = this.dates[this.active];
    if (!d) {
      return null;
    }
    return (
      <div class="cf-chart-tooltip" part="tooltip" aria-hidden="true">
        <span class="cf-chart-tooltip__label">{dateFormat(this.reader, 'long').format(time(d.date))}</span>
        {this.series.map((s, i) => (
          <div class="cf-line-chart__tooltip-row">
            <span class={`cf-chart-tooltip__key cf-line-chart__key--${this.markOf(s, i)}`}></span>
            <span class="cf-chart-tooltip__value">{formatValue(d.values?.[s.key] ?? null, this.fmt)}</span>
            <span class="cf-chart-tooltip__label">{s.label}</span>
          </div>
        ))}
        {this.renderNoteLine()}
      </div>
    );
  }

  // The one reference line and the list of them together.
  protected get allReferences(): ChartReference[] {
    return [...(this.reference ? [this.reference] : []), ...(this.references ?? [])];
  }

  private valueText(v: number): string {
    return formatValue(v, { ...this.fmt, compact: Math.abs(v) >= 10000 });
  }

  // Measures the drawing: the ends of the axis, the room at its sides, and the pixel of every date and value. Null when there is nothing to draw.
  private measure(w: number, plotH: number): Plot | null {
    const dates = this.dates;
    if (!dates.length || !this.series.length) {
      return null;
    }
    const ts = dates.map((d) => time(d.date));
    const all = dates.flatMap((d) => this.series.map((s) => d.values?.[s.key])).filter((v): v is number => typeof v === 'number');
    all.push(...this.allReferences.map((r) => r.value));
    if (!all.length) {
      return null;
    }
    const { ticks, axisLo, axisHi, fmtTick } = valueAxis(all, { min: this.min, max: this.max, area: this.fromZero, height: plotH, fmt: this.fmt });
    const left = tickColumn(ticks, fmtTick);
    const labelOf = (v: number): string => this.valueText(v);
    const last = lastValuesOf(dates, this.series);
    const right = endRoom(last, labelOf);
    const top = 16;
    const bottom = 32;
    const y = clampedScale(axisLo, axisHi, [plotH - bottom, top]);
    const xMin = nth(ts, 0);
    const xMax = nth(ts, -1);
    const x = (t: number): number => left + 8 + ((t - xMin) / (xMax - xMin || 1)) * (w - right - left - 8);
    const xs = ts.map(x);
    return {
      w,
      left,
      right,
      top,
      base: y(axisLo),
      bottom,
      ts,
      x,
      xs,
      y,
      ticks,
      fmtTick,
      labelOf,
      last,
      paths: this.series.map((s) => pathsOf(dates, s.key, xs, y)),
    };
  }

  private renderTicks(p: Plot): VNode[] {
    return p.ticks.map((t) => (
      <Fragment>
        <line
          class={t === 0 ? 'cf-chart-axis__baseline' : 'cf-chart-axis__grid'}
          x1={p.left}
          x2={p.w - p.right + 8}
          y1={Math.round(p.y(t)) + 0.5}
          y2={Math.round(p.y(t)) + 0.5}
        ></line>
        <text class="cf-chart-axis__tick" x={p.left - 8} y={p.y(t)} dy="0.32em" text-anchor="end">
          {p.fmtTick(t)}
        </text>
      </Fragment>
    ));
  }

  // The date labels: an ordered axis keeps its first and last label, and leaves out the ones between that would touch them.
  private renderDateLabels(p: Plot, plotH: number): VNode[] {
    const y = plotH - p.bottom + 20;
    const labels = dateAxisLabels({
      ts: p.ts,
      room: p.w - p.right - p.left,
      x: p.x,
      text: (t) => dateFormat(this.reader, 'short').format(t),
      start: p.left,
      y,
      size: LABEL_FONT,
    });
    return labels.map(({ text, x: lx, anchor }) => (
      <text class="cf-chart-axis__category" x={lx} y={y} text-anchor={anchor}>
        {text}
      </text>
    ));
  }

  protected renderReferences(p: AxisPlot, avoid: readonly Path[]): VNode[] {
    // The tick labels of the value axis, for the labels that keep clear of them.
    const taken = p.ticks.map((t) =>
      labelBox({ x: p.left - 8, y: p.y(t) + 0.32 * LABEL_FONT, text: p.fmtTick(t), size: LABEL_FONT, glyph: AXIS_GLYPH, anchor: 'end' }),
    );
    return this.allReferences.map((r) =>
      referenceLine({
        axis: 'y',
        at: p.y(r.value),
        from: p.left,
        to: p.w - p.right + 8,
        label: `${r.label}, ${this.valueText(r.value)}`,
        variant: r.variant,
        avoid,
        taken,
      }),
    );
  }

  // What is drawn behind the lines: nothing in a line chart, the filled area in an area chart.
  protected renderFill(_p: Plot): VNode | null {
    return null;
  }

  // The end of each line: a ring, a dot, and a label. Lines that end close together get their labels moved apart, each joined to its line's end by a leader.
  private renderEnds(p: Plot): VNode[] {
    const ends = this.series.flatMap((s, i) => {
      const l = p.last[i];
      return l && !s.plan ? [{ s, i, l, ly: p.y(l.v) }] : [];
    });
    const labelYs = spreadLabels(
      ends.map((e) => e.ly),
      { gap: valueRow, lo: p.top, hi: p.base },
    );
    return [
      ...ends.map(({ l, ly }) => <circle class="cf-line-chart__ring" cx={nth(p.xs, l.i)} cy={ly} r="6"></circle>),
      ...ends.map(({ s, i, l, ly }) => (
        <circle class={`cf-line-chart__dot cf-line-chart__dot--${this.markOf(s, i)}`} cx={nth(p.xs, l.i)} cy={ly} r="4"></circle>
      )),
      ...ends.flatMap(({ l, ly }, n) => endLabel({ x: nth(p.xs, l.i), y: ly, labelY: nth(labelYs, n), text: p.labelOf(l.v) })),
    ];
  }

  // The dots on the active date.
  private renderActive(p: Plot, row: ChartRow): VNode[] {
    const cx = nth(p.xs, this.active);
    return this.series.flatMap((s, i) => {
      const v = row.values?.[s.key];
      return typeof v === 'number'
        ? [
            <circle class="cf-line-chart__ring" cx={cx} cy={p.y(v)} r="6"></circle>,
            <circle class={`cf-line-chart__dot cf-line-chart__dot--${this.markOf(s, i)}`} cx={cx} cy={p.y(v)} r="4"></circle>,
          ]
        : [];
    });
  }

  private renderAnnotation(a: DateNote, p: Plot): VNode | null {
    const i = this.dates.findIndex((row) => row.date === a.date);
    const key = a.series ?? this.series[0]?.key ?? '';
    const v = i < 0 ? undefined : this.dates[i]?.values?.[key];
    return typeof v === 'number' ? chartAnnotation({ x: nth(p.xs, i), y: p.y(v), text: a.text, bounds: [p.left, 0, p.w, p.base] }) : null;
  }

  protected override renderPlot(w: number, plotH: number): VNode | null {
    const p = this.measure(w, plotH);
    if (!p) {
      return null;
    }
    const activeRow = this.active >= 0 ? this.dates[this.active] : undefined;
    if (activeRow) {
      this.anchor = { x: nth(p.xs, this.active), y: p.top };
    }
    const hit = Math.round(nth(p.xs, this.active)) + 0.5;
    return (
      <Fragment>
        {this.renderTicks(p)}
        {this.renderDateLabels(p, plotH)}
        {this.renderReferences(p, p.paths.flat())}
        {this.renderFill(p)}
        {activeRow ? <line class="cf-line-chart__crosshair" x1={hit} x2={hit} y1={p.top} y2={p.base}></line> : null}
        {this.series.map((s, i) => (
          <path class={`cf-line-chart__line cf-line-chart__line--${this.markOf(s, i)}`} d={pathFor(p.paths[i] ?? [])}></path>
        ))}
        {this.renderEnds(p)}
        {activeRow ? this.renderActive(p, activeRow) : null}
        <g pointer-events="none">{(this.annotations ?? []).map((a) => this.renderAnnotation(a, p))}</g>
        <rect
          class="cf-chart-axis__hit"
          x={p.left}
          y={p.top}
          width={Math.max(0, p.w - p.right - p.left + 8)}
          height={p.base - p.top}
          onPointerMove={(e: PointerEvent) => this.pick(e, p.xs)}
          onPointerDown={(e: PointerEvent) => this.pick(e, p.xs)}
        ></rect>
      </Fragment>
    );
  }
}
