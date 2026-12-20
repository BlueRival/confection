import { Component, Element, Event, Fragment, Prop, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { CfChart } from '../../../shared/chart';
import { GLYPH, bandScale, formatValue, linearScale, tickFormat, wrapLabel } from '../../../shared/chart.helpers';
import type { ChartPoint, ChartReading } from '../../../shared/chart.helpers';
import { fitTicks } from '../../../shared/chart-parts/chart-parts';
import { nth } from '../../../shared/chart-parts/chart-parts.labels';
import { AXIS_BAND, FONT, LABEL_CHARS, NAME_SHARE, ROW, SMALLEST_BAR, TOP, VALUE_GAP, rangeRows } from './range-bar-chart.helpers';
import type { RangeBarPlot, RangePointFocus, RangeRow } from './range-bar-chart.types';
import { textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';

/**
 * A chart that shows a low and a high value for each category, as a bar that runs from one to the other. `data` is
 * [{ label, from, to }]. A row without both values has no bar and reads "No data".
 *
 * @fires cf-point-focus - When a bar becomes the active reading, by pointer or keyboard. detail: { index, label, from, to }.
 * @part figure - The figure that holds the plot, the summary, and the data table.
 * @part plot - The focusable plot area.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'cf-range-bar-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    'range-bar-chart.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'range-bar-chart.host.css',
  ],
  shadow: true,
})
export class CfRangeBarChart extends CfChart {
  @Element() host!: HTMLElement;

  /** The categorical color of the bars, from 1 to 8. */
  @Prop() color = 1;
  /** The name of the category column in the table of the data. Without it, the text `category` of the language of the page: "Category" in English. */
  @Prop() categoryLabel?: string;
  /** The name of the column of low values in the table of the data. Without it, the text `low` of the language of the page: "Low" in English. */
  @Prop() lowLabel?: string;
  /** The name of the column of high values in the table of the data. Without it, the text `high` of the language of the page: "High" in English. */
  @Prop() highLabel?: string;
  /** When a bar becomes the active reading, by pointer or keyboard. detail: { index, label, from, to }. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<RangePointFocus>;

  protected override kind: TextKey = 'rangeBarChart';

  private get rows(): RangeRow[] {
    return rangeRows(this.data);
  }
  protected override get readUnit(): TextKey {
    return 'unitRange';
  }
  protected override get points(): ChartPoint[] {
    return this.rows.map(({ label, range }) => ({ label, value: range?.[1] ?? null }));
  }
  protected override get tableColumns(): string[] {
    return [
      this.categoryLabel ?? textOf(this.host, 'category'),
      this.lowLabel ?? textOf(this.host, 'low'),
      this.highLabel ?? textOf(this.host, 'high'),
    ];
  }
  protected override get tableRows(): string[][] {
    return this.rows.map(({ label, range }) => [label, formatValue(range?.[0], this.fmt), formatValue(range?.[1], this.fmt)]);
  }

  // The names need the chart's rows, so the height follows the number of bars.
  override get height(): number {
    return TOP + this.rows.length * (ROW[this.size] ?? ROW.md) + AXIS_BAND;
  }

  protected override reading(i: number = this.active): ChartReading | null {
    const row = this.rows[i];
    if (!row) {
      return null;
    }
    const value = row.range ? row.range.map((end) => formatValue(end, this.fmt)).join(' to ') : formatValue(null);
    return { value, label: row.label };
  }

  override componentDidRender(): void {
    super.componentDidRender();
    const row = this.activeChanged() ? this.rows[this.active] : undefined;
    if (row) {
      this.cfPointFocus.emit({ index: this.active, label: row.label, from: row.range?.[0] ?? null, to: row.range?.[1] ?? null });
    }
  }

  private measure(w: number): RangeBarPlot {
    const { rows } = this;
    const ends = rows.flatMap(({ range }) => range ?? []);
    const glyph = FONT * GLYPH;
    const maxChars = Math.max(6, Math.min(LABEL_CHARS, Math.floor((w * NAME_SHARE - 12) / glyph)));
    const lines = rows.map(({ label }) => wrapLabel(label, maxChars));
    const left = Math.ceil(Math.max(...lines.flat().map((line) => line.length)) * glyph) + 12;
    const compact = Math.max(...ends.map(Math.abs)) >= 10000;
    const fmtEnd = (v: number): string => formatValue(v, { ...this.fmt, compact });
    // A value stands at each end of a bar, so the axis leaves room for one at both sides.
    const valueW = Math.ceil(Math.max(0, ...ends.map((v) => fmtEnd(v).length)) * glyph * 1.1) + VALUE_GAP;
    const [start, end] = [left + valueW, w - valueW];
    const [min, max] = ends.length ? [Math.min(...ends), Math.max(...ends)] : [0, 1];
    const ticks = fitTicks({ min, max, left: start, right: end, fmt: this.fmt, count: Math.max(2, Math.round((end - start) / 90)) });
    const plotBottom = TOP + rows.length * (ROW[this.size] ?? ROW.md);
    return {
      rows,
      lines,
      left,
      ticks,
      fmtTick: tickFormat(ticks, this.fmt),
      fmtEnd,
      plotBottom,
      x: linearScale([nth(ticks, 0), nth(ticks, -1)], [start, end]),
      band: bandScale(rows.length, [TOP, plotBottom], { padding: 0.35 }),
    };
  }

  protected override renderPlot(w: number): VNode | null {
    if (!this.rows.length) {
      return null;
    }
    const m = this.measure(w);
    return (
      <Fragment>
        {m.ticks.map((t) => this.renderTick(m, t))}
        {m.rows.map((row, i) => this.renderRow(m, row, i))}
      </Fragment>
    );
  }

  private renderTick(m: RangeBarPlot, t: number): VNode {
    const x = Math.round(m.x(t)) + 0.5;
    return (
      <Fragment>
        <line class={t === 0 ? 'cf-chart-axis__baseline' : 'cf-chart-axis__grid'} x1={x} x2={x} y1={TOP} y2={m.plotBottom}></line>
        <text class="cf-chart-axis__tick" x={m.x(t)} y={m.plotBottom + 18} text-anchor="middle">
          {m.fmtTick(t)}
        </text>
      </Fragment>
    );
  }

  // One row: its hit area, the category name, and its range.
  private renderRow(m: RangeBarPlot, row: RangeRow, i: number): VNode {
    const { band, left } = m;
    const active = i === this.active;
    const lines = m.lines[i] ?? [];
    return (
      <Fragment>
        <rect
          class={`cf-chart-axis__hit ${active ? 'cf-chart-axis__hit--active' : ''}`}
          x="0"
          y={band.start(i)}
          width={this.width}
          height={band.band}
          rx="4"
          onPointerEnter={() => {
            this.active = i;
          }}
        ></rect>
        <text
          class={`cf-chart-axis__category ${active ? 'cf-chart-axis__category--active' : ''}`}
          x={left - 10}
          y={band.center(i)}
          text-anchor="end"
          pointer-events="none"
        >
          {lines.map((line, n) => (
            <tspan x={left - 10} dy={n ? '1.2em' : lines.length > 1 ? '-0.28em' : '0.32em'}>
              {line}
            </tspan>
          ))}
        </text>
        {this.renderRange(m, row, i)}
      </Fragment>
    );
  }

  // The bar of a row with the value at each of its ends, or the words "No data".
  private renderRange(m: RangeBarPlot, { range }: RangeRow, i: number): VNode {
    const { band } = m;
    const active = i === this.active;
    const [low, high] = range ?? [null, null];
    const middle = low === null ? m.x(nth(m.ticks, 0)) : (m.x(low) + m.x(high)) / 2;
    const top = band.center(i) - band.mark / 2;
    if (active) {
      this.anchor = { x: middle, y: band.start(i), below: top + band.mark };
    }
    const value = (x: number, anchor: string, text: string): VNode => (
      <text class="cf-chart-axis__value cf-range-bar-chart__value" x={x} y={band.center(i)} dy="0.32em" text-anchor={anchor} pointer-events="none">
        {text}
      </text>
    );
    if (low === null) {
      return value(middle, 'start', formatValue(null));
    }
    const width = Math.max(SMALLEST_BAR, m.x(high) - m.x(low));
    return (
      <Fragment>
        <rect
          class={`cf-range-bar-chart__bar cf-range-bar-chart__bar--s${this.color} ${active ? 'cf-range-bar-chart__bar--active' : ''}`}
          x={middle - width / 2}
          y={top}
          width={width}
          height={band.mark}
          rx="4"
          pointer-events="none"
        ></rect>
        {value(middle - width / 2 - VALUE_GAP, 'end', m.fmtEnd(low))}
        {value(middle + width / 2 + VALUE_GAP, 'start', m.fmtEnd(high))}
      </Fragment>
    );
  }
}
