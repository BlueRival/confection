// Implements components/horizontal-bar-chart/spec.md, spec version 0.1.0. Renders the css-elements chart axis,
// tooltip, data table, and horizontal bar chart classes inside its shadow root.
import { Component, Element, Fragment, Prop, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfChart } from '../../../shared/chart';
import { linearScale, bandScale, tickFormat, formatValue, wrapLabel, barPath, GLYPH } from '../../../shared/chart.helpers';
import type { ChartPoint } from '../../../shared/chart.helpers';
import { fitTicks } from '../../../shared/chart-parts/chart-parts';
import { nth } from '../../../shared/chart-parts/chart-parts.labels';
import { FONT, LABEL_CHARS, ROW, TOP, AXIS_BAND } from './horizontal-bar-chart.helpers';
import type { HorizontalBarPlot, HorizontalBarPointFocus } from './horizontal-bar-chart.types';
import { textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';

/**
 * A chart that compares one value across categories as horizontal bars, with the category names at the left.
 *
 * @fires cf-point-focus - When a bar becomes the active reading, by pointer or keyboard. detail: { index, label, value }.
 * @part figure - The figure that holds the plot, the summary, and the data table.
 * @part plot - The focusable plot area.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'cf-horizontal-bar-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    'horizontal-bar-chart.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'horizontal-bar-chart.host.css',
  ],
  shadow: true,
})
export class CfHorizontalBarChart extends CfChart {
  @Element() host!: HTMLElement;

  /** The categorical color of the bars, from 1 to 8. */
  @Prop() color = 1;
  /** The order of the bars: value (largest first) or none (the order of the data). */
  @Prop() sort: 'value' | 'none' = 'value';
  /** The name of the category column in the table of the data. Without it, the text `category` of the language of the page: "Category" in English. */
  @Prop() categoryLabel?: string;
  /** The name of the value column in the table of the data. Without it, the text `value` of the language of the page: "Value" in English. */
  @Prop() valueLabel?: string;
  /** When a bar becomes the active reading, by pointer or keyboard. detail: { index, label, value }. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<HorizontalBarPointFocus>;

  protected override kind: TextKey = 'horizontalBarChart';

  // The bars in display order: largest first unless sort is "none".
  protected override get points(): ChartPoint[] {
    const rows = (this.data ?? []).map((d) => ({ label: d.label ?? '', value: d.value }));
    return this.sort === 'none' ? rows : rows.toSorted((a, b) => (b.value ?? 0) - (a.value ?? 0));
  }
  protected override get tableColumns(): string[] {
    return [this.categoryLabel ?? textOf(this.host, 'category'), this.valueLabel ?? textOf(this.host, 'value')];
  }
  protected override get tableRows(): string[][] {
    return this.points.map((p) => [p.label, formatValue(p.value, this.fmt)]);
  }

  // The labels need the chart's rows, so the height follows the number of bars.
  override get height(): number {
    return TOP + this.points.length * (ROW[this.size] ?? ROW.md) + AXIS_BAND;
  }

  override componentDidRender(): void {
    super.componentDidRender();
    if (this.activeChanged() && this.active >= 0) {
      const p = this.points[this.active];
      this.cfPointFocus.emit({ index: this.active, ...p });
    }
  }

  private measure(w: number): HorizontalBarPlot {
    const pts = this.points;
    const values = pts.map((p) => Math.max(0, p.value ?? 0));
    const rowH = ROW[this.size] ?? ROW.md;
    const glyph = FONT * GLYPH;
    // The label column is as wide as the longest label line, and at most half of the chart.
    const maxChars = Math.max(6, Math.min(LABEL_CHARS, Math.floor((w * 0.5 - 12) / glyph)));
    const lines = pts.map((p) => wrapLabel(p.label, maxChars));
    const labelW = Math.ceil(Math.max(...lines.flat().map((l) => l.length)) * glyph) + 12;
    const valueText = values.map((v) => formatValue(v, { ...this.fmt, compact: v >= 10000 }));
    const valueW = Math.ceil(Math.max(...valueText.map((t) => t.length)) * glyph * 1.1) + 8;
    const left = labelW;
    const right = w - Math.max(valueW, 24);
    const ticks = fitTicks({ max: Math.max(...values), left, right, fmt: this.fmt, count: Math.max(2, Math.round((right - left) / 90)) });
    const x = linearScale([0, nth(ticks, -1)], [left, right]);
    const plotBottom = TOP + pts.length * rowH;
    const band = bandScale(pts.length, [TOP, plotBottom], { padding: 0.35 });
    return { values, valueText, lines, left, ticks, fmtTick: tickFormat(ticks, this.fmt), x, band, plotBottom };
  }

  protected override renderPlot(w: number): VNode | null {
    if (!this.points.length) {
      return null;
    }
    const m = this.measure(w);
    return (
      <Fragment>
        {m.ticks.map((t) => this.renderTick(m, t))}
        {this.points.map((_, i) => this.renderBar(m, i, w))}
      </Fragment>
    );
  }

  private renderTick(m: HorizontalBarPlot, t: number): VNode {
    return (
      <Fragment>
        <line
          class={t === 0 ? 'cf-chart-axis__baseline' : 'cf-chart-axis__grid'}
          x1={Math.round(m.x(t)) + 0.5}
          x2={Math.round(m.x(t)) + 0.5}
          y1={TOP}
          y2={m.plotBottom}
        ></line>
        <text class="cf-chart-axis__tick" x={m.x(t)} y={m.plotBottom + 18} text-anchor="middle">
          {m.fmtTick(t)}
        </text>
      </Fragment>
    );
  }

  // One row: its hit area, the category name, the bar, and its value.
  private renderBar(m: HorizontalBarPlot, i: number, w: number): VNode {
    const { band, left, x } = m;
    const v = nth(m.values, i);
    const active = i === this.active;
    const barW = x(v) - left;
    const by = band.center(i) - band.mark / 2;
    if (active) {
      this.anchor = { x: x(v), y: band.start(i), below: by + band.mark };
    }
    const rowLines = m.lines[i] ?? [];
    return (
      <Fragment>
        <rect
          class={`cf-chart-axis__hit ${active ? 'cf-chart-axis__hit--active' : ''}`}
          x="0"
          y={band.start(i)}
          width={w}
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
          {rowLines.map((line, n) => (
            <tspan x={left - 10} dy={n ? '1.2em' : rowLines.length > 1 ? '-0.28em' : '0.32em'}>
              {line}
            </tspan>
          ))}
        </text>
        <path
          class={`cf-horizontal-bar-chart__bar cf-horizontal-bar-chart__bar--s${this.color} ${active ? 'cf-horizontal-bar-chart__bar--active' : ''}`}
          d={barPath(left, by, barW, band.mark, { horizontal: true })}
          pointer-events="none"
        ></path>
        <text class="cf-chart-axis__value" x={x(v) + 8} y={band.center(i)} dy="0.32em" pointer-events="none">
          {m.valueText[i]}
        </text>
      </Fragment>
    );
  }
}
