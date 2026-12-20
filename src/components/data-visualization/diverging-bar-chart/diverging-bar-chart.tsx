// Implements components/diverging-bar-chart/spec.md, spec version 0.1.0. Renders the css-elements chart axis,
// tooltip, data table, legend, and diverging bar chart classes inside its shadow root.
import { Component, Element, Fragment, Prop, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfChart } from '../../../shared/chart';
import { linearScale, bandScale, tickFormat, wrapLabel, barPath, GLYPH } from '../../../shared/chart.helpers';
import type { ChartPoint, ChartReading } from '../../../shared/chart.helpers';
import { fitTicks } from '../../../shared/chart-parts/chart-parts';
import { nth } from '../../../shared/chart-parts/chart-parts.labels';
import { FONT, LABEL_CHARS, ROW, TOP, AXIS_BAND, FEW_BARS, signed, leftBarPath } from './diverging-bar-chart.helpers';
import type { DivergingPlot } from './diverging-bar-chart.types';
import type { NumberFormat } from '../../../shared/setting-types';
import { textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';

/**
 * A chart that compares a change across categories as horizontal bars that run right (increase) or left (decrease) from
 * a zero line. `data` is [{ label, value }].
 *
 * @fires cf-point-focus - When a bar becomes the active reading, by pointer or keyboard. detail: { index, label, value }.
 * @part figure - The figure that holds the legend, the plot, the summary, and the data table.
 * @part legend - The key to increase and decrease.
 * @part plot - The focusable plot area.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'cf-diverging-bar-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../data-display/legend/legend.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    'diverging-bar-chart.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'diverging-bar-chart.host.css',
  ],
  shadow: true,
})
export class CfDivergingBarChart extends CfChart {
  @Element() host!: HTMLElement;

  /** How a value is written: as a number, a percent, or an amount of money. */
  @Prop() override format: NumberFormat = 'percent';
  /** The order of the bars: value (largest increase first) or none (the order of the data). */
  @Prop() sort: 'value' | 'none' = 'value';
  /** The name of the category column in the table of the data. Without it, the text `category` of the language of the page: "Category" in English. */
  @Prop() categoryLabel?: string;
  /** The name of the value column in the table of the data. Without it, the text `change` of the language of the page: "Change" in English. */
  @Prop() valueLabel?: string;
  /** The name of the bars above zero. Without it, the text `increase` of the language of the page: "Increase" in English. */
  @Prop() positiveLabel?: string;
  /** The name of the bars below zero. Without it, the text `decrease` of the language of the page: "Decrease" in English. */
  @Prop() negativeLabel?: string;

  /** When a bar becomes the active reading, by pointer or keyboard. detail: { index, label, value }. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<{
    index: number;
    label: string;
    value: number | null | undefined;
  }>;

  protected override kind: TextKey = 'divergingBarChart';

  // The bars in display order: largest increase first, largest decrease last, unless sort is "none".
  protected override get points(): ChartPoint[] {
    const rows = (this.data ?? []).map((d) => ({ label: d.label ?? '', value: d.value }));
    return this.sort === 'none' ? rows : rows.toSorted((a, b) => (b.value ?? 0) - (a.value ?? 0));
  }

  protected override get tableColumns(): string[] {
    return [this.categoryLabel ?? textOf(this.host, 'category'), this.valueLabel ?? textOf(this.host, 'change')];
  }
  protected override get tableRows(): string[][] {
    return this.points.map((p) => [p.label, signed(p.value, this.fmt)]);
  }

  override get height(): number {
    return TOP + this.points.length * (ROW[this.size] ?? ROW.md) + AXIS_BAND;
  }

  protected override reading(i: number = this.active): ChartReading | null {
    const p = this.points[i];
    if (!p) {
      return null;
    }
    const v = p.value ?? 0;
    const side =
      v > 0
        ? (this.positiveLabel ?? textOf(this.host, 'increase'))
        : v < 0
          ? (this.negativeLabel ?? textOf(this.host, 'decrease'))
          : textOf(this.host, 'noChange');
    return { value: signed(p.value, this.fmt), label: `${p.label}, ${side.toLowerCase()}` };
  }

  override componentDidRender(): void {
    super.componentDidRender();
    if (this.activeChanged() && this.active >= 0) {
      const p = this.points[this.active];
      if (p) {
        this.cfPointFocus.emit({ index: this.active, label: p.label, value: p.value });
      }
    }
  }

  protected override renderLegend(): VNode {
    return (
      <ul class="cf-legend" part="legend" role="list" aria-label={textOf(this.host, 'legendKey')}>
        <li class="cf-legend__item">
          <span class="cf-legend__swatch cf-diverging-bar-chart__key--negative" aria-hidden="true"></span>
          <span class="cf-legend__label">{this.negativeLabel ?? textOf(this.host, 'decrease')}</span>
        </li>
        <li class="cf-legend__item">
          <span class="cf-legend__swatch cf-diverging-bar-chart__key--positive" aria-hidden="true"></span>
          <span class="cf-legend__label">{this.positiveLabel ?? textOf(this.host, 'increase')}</span>
        </li>
      </ul>
    );
  }

  private measure(w: number): DivergingPlot {
    const pts = this.points;
    const glyph = FONT * GLYPH;
    const values = pts.map((p) => p.value ?? 0);
    const text = (v: number): string => signed(v, { ...this.fmt, compact: Math.abs(v) >= 10000 });
    const valueW = (v: number): number => text(v).length * glyph * 1.1 + 10;
    const maxChars = Math.max(6, Math.min(LABEL_CHARS, Math.floor((w * 0.4 - 12) / glyph)));
    const lines = pts.map((p) => wrapLabel(p.label, maxChars));
    const left = Math.ceil(Math.max(...lines.flat().map((l) => l.length)) * glyph) + 12;
    // Room beyond the end ticks for the value labels at the bar tips.
    const maxV = Math.max(...values);
    const minV = Math.min(...values);
    const x0 = left + (minV < 0 ? valueW(minV) : 0);
    const x1 = w - 4 - (maxV > 0 ? valueW(maxV) : 0);
    const ticks = fitTicks({ min: Math.min(0, ...values), max: Math.max(0, ...values), left: x0, right: x1, fmt: this.fmt, count: 4 });
    const x = linearScale([nth(ticks, 0), nth(ticks, -1)], [x0, x1]);
    const plotBottom = TOP + pts.length * (ROW[this.size] ?? ROW.md);
    const few = pts.length <= FEW_BARS;
    return {
      w,
      values,
      lines,
      left,
      ticks,
      fmtTick: tickFormat(ticks, this.fmt),
      x,
      zero: x(0),
      plotBottom,
      text,
      band: bandScale(pts.length, [TOP, plotBottom], { padding: 0.35 }),
      labelled: (i) => few || nth(values, i) === maxV || nth(values, i) === minV,
    };
  }

  protected override renderPlot(w: number): VNode | null {
    if (!this.points.length) {
      return null;
    }
    const m = this.measure(w);
    return (
      <Fragment>
        {m.ticks.map((t) => this.renderTick(m, t))}
        {m.values.map((_, i) => this.renderBar(m, i))}
      </Fragment>
    );
  }

  private renderTick(m: DivergingPlot, t: number): VNode {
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
  private renderBar(m: DivergingPlot, i: number): VNode {
    const { band, left, zero } = m;
    const v = nth(m.values, i);
    const active = i === this.active;
    const by = band.center(i) - band.mark / 2;
    const rowLines = m.lines[i] ?? [];
    const tip = m.x(v);
    if (active) {
      this.anchor = { x: tip, y: band.start(i) };
    }
    const kind = v < 0 ? 'negative' : 'positive';
    return (
      <Fragment>
        <rect
          class={`cf-chart-axis__hit ${active ? 'cf-chart-axis__hit--active' : ''}`}
          x="0"
          y={band.start(i)}
          width={m.w}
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
        {v === 0 ? null : (
          <path
            class={`cf-diverging-bar-chart__bar cf-diverging-bar-chart__bar--${kind} ${active ? 'cf-diverging-bar-chart__bar--active' : ''}`}
            d={v < 0 ? leftBarPath(zero, by, zero - tip, band.mark) : barPath(zero, by, tip - zero, band.mark, { horizontal: true })}
            pointer-events="none"
          ></path>
        )}
        {m.labelled(i) ? (
          <text
            class="cf-chart-axis__value"
            x={v < 0 ? tip - 8 : tip + 8}
            y={band.center(i)}
            dy="0.32em"
            text-anchor={v < 0 ? 'end' : 'start'}
            pointer-events="none"
          >
            {m.text(v)}
          </text>
        ) : null}
      </Fragment>
    );
  }
}
