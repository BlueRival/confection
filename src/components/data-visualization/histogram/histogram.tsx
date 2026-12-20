// Implements components/histogram/spec.md, spec version 0.1.0. Renders the css-elements chart axis, tooltip, data
// table, and histogram classes inside its shadow root.
import { Component, Element, Fragment, Prop, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfChartFrame } from '../../../shared/chart-frame';
import { niceTicks, linearScale, tickFormat, formatValue, barPath, GLYPH } from '../../../shared/chart.helpers';
import type { ChartReading } from '../../../shared/chart.helpers';
import { tickColumn } from '../../../shared/chart-parts/chart-parts';
import { nth } from '../../../shared/chart-parts/chart-parts.labels';
import { FONT, GAP, histogramBins } from './histogram.helpers';
import type { HistogramBin, HistogramPoint } from './histogram.types';
import { textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';

// What renderPlot measures once and the parts of the drawing share.
interface Plot {
  w: number;
  h: number;
  bins: HistogramBin[];
  ticks: number[];
  fmtTick: (v: number) => string;
  left: number;
  top: number;
  bottom: number;
  y: (v: number) => number;
  x: (v: number) => number;
  edges: number[];
  every: number;
  max: number;
}

/**
 * A chart that shows how many values fall into each range. `data` is an array of numbers. The chart picks clean bin
 * edges, or uses `bin-width` or `bin-count`. `format` and `unit` describe the measured values, and the vertical axis
 * counts them.
 *
 * @fires cf-point-focus - When a bin becomes the active reading, by pointer or keyboard. detail: { index, from, to, count }.
 * @part figure - The figure that holds the plot, the summary, and the data table.
 * @part plot - The focusable plot area.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'cf-histogram',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    'histogram.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'histogram.host.css',
  ],
  shadow: true,
})
export class CfHistogram extends CfChartFrame {
  @Element() host!: HTMLElement;

  /** The numbers to count, in any order. */
  @Prop() data: number[] = [];
  /** The categorical color of the bars, from 1 to 8. */
  @Prop() color = 1;
  /** The width of a bin, in the unit of the data. 0 lets the chart choose. */
  @Prop() binWidth = 0;
  /** The number of bins. 0 lets the chart choose. */
  @Prop() binCount = 0;
  /** The lowest value, the start of the first bin. Left out, the lowest value of the data. */
  @Prop() min?: number;
  /** The highest value, the end of the last bin. Left out, the highest value of the data. */
  @Prop() max?: number;
  /** The name of the count column in the table of the data. Without it, the text `count` of the language of the page: "Count" in English. */
  @Prop() countLabel?: string;
  /** The name of the range column in the table of the data. Without it, the text `range` of the language of the page: "Range" in English. */
  @Prop() rangeLabel?: string;

  /** When a bin becomes the active reading, by pointer or keyboard. detail: { index, from, to, count }. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<{
    index: number;
    from: number;
    to: number;
    count: number;
  }>;

  protected override kind: TextKey = 'histogram';

  // The bins from the data.
  private get bins(): HistogramBin[] {
    return histogramBins(this.data ?? [], { binWidth: this.binWidth, binCount: this.binCount, min: this.min, max: this.max });
  }

  private range(b: HistogramBin): string {
    const f = (v: number): string => formatValue(v, { format: this.format, digits: 2 });
    return `${textOf(this.host, 'fromTo', { from: f(b.from), to: f(b.to) })}${this.unit ? ` ${this.unit}` : ''}`;
  }

  protected override get points(): HistogramPoint[] {
    return this.bins.map((b) => ({ label: this.range(b), ...b, value: b.count }));
  }
  protected override get tableColumns(): string[] {
    return [this.rangeLabel ?? textOf(this.host, 'range'), this.countLabel ?? textOf(this.host, 'count')];
  }
  protected override get tableRows(): string[][] {
    return this.points.map((p) => [p.label, formatValue(p.value)]);
  }

  protected override reading(i: number = this.active): ChartReading | null {
    const p = this.points[i];
    return p ? { value: formatValue(p.value), label: `${this.countLabel ?? textOf(this.host, 'count')}, ${p.label}` } : null;
  }

  override componentDidRender(): void {
    super.componentDidRender();
    if (this.activeChanged() && this.active >= 0) {
      const p = this.points[this.active];
      if (p) {
        this.cfPointFocus.emit({ index: this.active, from: p.from, to: p.to, count: p.value });
      }
    }
  }

  private edgeText(v: number): string {
    return formatValue(v, { format: this.format, digits: 2 });
  }

  private measure(w: number, plotH: number): Plot {
    const bins = this.bins;
    const glyph = FONT * GLYPH;
    const counts = bins.map((b) => b.count);
    const ticks = niceTicks(0, Math.max(...counts), Math.max(2, Math.round(plotH / 64)));
    const fmtTick = tickFormat(ticks, {});
    const left = tickColumn(ticks, fmtTick);
    const top = 24;
    const bottom = 36;
    const y = linearScale([0, nth(ticks, -1)], [plotH - bottom, top]);
    const edges = [
      ...bins.map((b) => b.from),
      nth(
        bins.map((b) => b.to),
        -1,
      ),
    ];
    const right = w - 12;
    const x = linearScale([nth(edges, 0), nth(edges, -1)], [left, right]);
    // Edge labels: every nth edge, starting with the first, so that neighbors never touch.
    const labelW = Math.max(...edges.map((e) => this.edgeText(e).length)) * glyph + 12;
    const every = Math.max(1, Math.ceil(labelW / ((right - left) / bins.length)));
    return { w, h: plotH, bins, ticks, fmtTick, left, top, bottom, y, x, edges, every, max: Math.max(...counts) };
  }

  protected override renderPlot(w: number, plotH: number): VNode | null {
    if (!this.bins.length) {
      return null;
    }
    const m = this.measure(w, plotH);
    return (
      <Fragment>
        {m.ticks.map((t) => this.renderTick(m, t))}
        {m.bins.map((b, i) => this.renderBin(m, b, i))}
        {m.edges.map((e, i) =>
          i % m.every === 0 ? (
            <text class="cf-chart-axis__category" x={m.x(e)} y={m.h - m.bottom + 20} text-anchor="middle" pointer-events="none">
              {this.edgeText(e)}
            </text>
          ) : null,
        )}
      </Fragment>
    );
  }

  private renderTick(m: Plot, t: number): VNode {
    return (
      <Fragment>
        <line
          class={t === 0 ? 'cf-chart-axis__baseline' : 'cf-chart-axis__grid'}
          x1={m.left}
          x2={m.w}
          y1={Math.round(m.y(t)) + 0.5}
          y2={Math.round(m.y(t)) + 0.5}
        ></line>
        <text class="cf-chart-axis__tick" x={m.left - 8} y={m.y(t)} dy="0.32em" text-anchor="end">
          {m.fmtTick(t)}
        </text>
      </Fragment>
    );
  }

  private renderBin(m: Plot, b: HistogramBin, i: number): VNode {
    const active = i === this.active;
    const x0 = m.x(b.from);
    const x1 = m.x(b.to);
    // A 2 px surface gap sits between touching bars: each inner edge gives up 1 px.
    const boxX = x0 + (i > 0 ? GAP / 2 : 0);
    const bw = x1 - boxX - (i < m.bins.length - 1 ? GAP / 2 : 0);
    const by = m.y(b.count);
    if (active) {
      this.anchor = { x: (x0 + x1) / 2, y: by - (b.count === m.max ? 22 : 0) };
    }
    return (
      <Fragment>
        <rect
          class={`cf-chart-axis__hit ${active ? 'cf-chart-axis__hit--active' : ''}`}
          x={x0}
          y={m.top - 4}
          width={x1 - x0}
          height={m.h - m.bottom - m.top + 8}
          rx="4"
          onPointerEnter={() => {
            this.active = i;
          }}
        ></rect>
        <path
          class={`cf-histogram__bar cf-histogram__bar--s${this.color} ${active ? 'cf-histogram__bar--active' : ''}`}
          d={barPath(boxX, by, bw, m.y(0) - by)}
          pointer-events="none"
        ></path>
        {b.count === m.max && m.max > 0 ? (
          <text class="cf-chart-axis__value cf-histogram__value" x={(x0 + x1) / 2} y={by - 6} text-anchor="middle" pointer-events="none">
            {formatValue(b.count)}
          </text>
        ) : null}
      </Fragment>
    );
  }
}
