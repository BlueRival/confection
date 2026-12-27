// Implements components/column-chart/spec.md, spec version 0.1.0. Renders the css-elements chart axis, tooltip, data
// table, and column chart classes inside its shadow root.
import { Component, Element, Fragment, Prop, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfChart } from '../../../shared/chart';
import { niceTicks, linearScale, bandScale, tickFormat, formatValue, barPath, barBox, GLYPH } from '../../../shared/chart.helpers';
import { holdOfBar, textsOfNotes } from '../../../shared/chart-notes';
import type { CategoryNote } from '../../../shared/chart-notes';
import { referenceLine, chartAnnotation, tickColumn, labelBoxes } from '../../../shared/chart-parts/chart-parts';
import { nth } from '../../../shared/chart-parts/chart-parts.labels';
import type { ChartReference } from '../reference-line/reference-line.types';
import { FONT, short, long } from '../../../shared/column-chart/column-chart.helpers';
import type { ColumnPlot, ColumnPoint } from './column-chart.types';
import { textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';

/**
 * A chart that shows one value for each date or period as vertical columns. It holds many columns, such as 30 days.
 * `references` is [{ value, label, variant }] and draws a reference line for each. `annotations` is [{ label, text }] and
 * labels the column whose data label equals `label`.
 *
 * @fires cf-point-focus - When a column becomes the active reading, by pointer or keyboard. detail: { index, label, value }.
 * @part figure - The figure that holds the plot, the summary, and the data table.
 * @part plot - The focusable plot area.
 * @part reference-line - A reference line.
 * @part annotation - An annotation.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'cf-column-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    '../reference-line/reference-line.css',
    '../chart-annotation/chart-annotation.css',
    'column-chart.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'column-chart.host.css',
  ],
  shadow: true,
})
export class CfColumnChart extends CfChart {
  @Element() host!: HTMLElement;

  /** The categorical color of the columns, from 1 to 8. */
  @Prop() color = 1;
  /** Reference lines to draw across the chart, each with a value and a label. */
  @Prop() references: ChartReference[] = [];
  /** Notes to place on the chart, each at a data point. */
  @Prop() annotations: CategoryNote[] = [];
  /** The name of the category column in the table of the data. Without it, the text `date` of the language of the page: "Date" in English. */
  @Prop() categoryLabel?: string;
  /** The name of the value column in the table of the data. Without it, the text `value` of the language of the page: "Value" in English. */
  @Prop() valueLabel?: string;

  /** When a column becomes the active reading, by pointer or keyboard. detail: { index, label, value }. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<{
    index: number;
    label: string;
    value: number | null | undefined;
  }>;

  protected override kind: TextKey = 'columnChart';

  protected override get points(): ColumnPoint[] {
    return (this.data ?? []).map((d) => ({ label: long(d.label, this.language), axis: short(d.label, this.language), value: d.value }));
  }
  protected override get notes(): string[] {
    return textsOfNotes(this.annotations, this.data ?? [], (note, { label }) => note.label === label);
  }
  protected override get tableColumns(): string[] {
    return [this.categoryLabel ?? textOf(this.host, 'date'), this.valueLabel ?? textOf(this.host, 'value')];
  }
  protected override get tableRows(): string[][] {
    return this.points.map((p) => [p.label, formatValue(p.value, this.fmt)]);
  }

  override componentDidRender(): void {
    super.componentDidRender();
    if (this.activeChanged() && this.active >= 0) {
      const { label, value } = this.points[this.active] ?? { label: '', value: undefined };
      this.cfPointFocus.emit({ index: this.active, label, value });
    }
  }

  private measure(w: number, plotH: number): ColumnPlot {
    const pts = this.points;
    const glyph = FONT * GLYPH;
    const values = pts.map((p) => p.value ?? 0);
    const refs = this.references ?? [];
    const levels = [...values, ...refs.map((r) => r.value)];
    const ticks = niceTicks(Math.min(0, ...levels), Math.max(0, ...levels), Math.max(2, Math.round(plotH / 64)));
    const fmtTick = tickFormat(ticks, this.fmt);
    const left = tickColumn(ticks, fmtTick);
    const top = 28;
    const bottom = 34;
    const y = linearScale([nth(ticks, 0), nth(ticks, -1)], [plotH - bottom, top]);
    const zero = y(0);
    const x = bandScale(pts.length, [left, w - 4], { padding: 0.3 });
    // Category labels: every nth, starting with the first, so that neighbors never touch.
    const labelW = Math.max(...pts.map((p) => p.axis.length)) * glyph + 10;
    const every = Math.max(1, Math.ceil(labelW / x.band));
    // Value labels: the highest column and the last column, unless they would touch.
    const max = values.indexOf(Math.max(...values));
    const last = pts.length - 1;
    const valueText = (v: number): string => formatValue(v, { ...this.fmt, compact: Math.abs(v) >= 10000 });
    const valueW = (i: number): number => valueText(nth(values, i)).length * glyph * 1.1 + 8;
    const showLast = last !== max && (last - max) * x.band >= (valueW(last) + valueW(max)) / 2;
    const shown = (i: number): boolean => i === max || (i === last && showLast);
    const valueAt = (i: number): { x: number; y: number; text: string } => {
      const v = nth(values, i);
      return {
        x: Math.min(w - valueW(i) / 2, Math.max(left + valueW(i) / 2, x.center(i))),
        y: v >= 0 ? Math.min(y(v), zero) - 6 : y(v) + 14,
        text: valueText(v),
      };
    };
    return { h: plotH, w, values, refs, ticks, fmtTick, left, top, bottom, y, zero, x, every, shown, valueAt, valueText };
  }

  protected override renderPlot(w: number, plotH: number): VNode | null {
    const pts = this.points;
    if (!pts.length) {
      return null;
    }
    const m = this.measure(w, plotH);
    const referenceText = (r: ChartReference): string => `${r.label}, ${m.valueText(r.value)}`;
    // The label of a reference line keeps clear of the columns and of the value labels that show. An annotation keeps clear of those and of the labels of the reference lines.
    const marks = [
      ...m.values.map((v, i) => barBox({ center: m.x.center(i), mark: m.x.mark, zero: m.zero, end: m.y(v) })),
      ...labelBoxes({
        values: pts
          .map((_, i) => i)
          .filter(m.shown)
          .map(m.valueAt),
      }),
    ];
    const taken = [
      ...marks,
      ...labelBoxes({ references: m.refs.map((r) => ({ at: m.y(r.value), from: m.left, to: w, text: referenceText(r) })), marks }),
    ];
    return (
      <Fragment>
        {m.ticks.map((t) => this.renderTick(m, t))}
        {m.refs.map((r) =>
          referenceLine({ axis: 'y', at: m.y(r.value), from: m.left, to: w, label: referenceText(r), variant: r.variant, taken: marks }),
        )}
        {pts.map((p, i) => this.renderColumn(m, p, i))}
        <g pointer-events="none">{(this.annotations ?? []).map((a) => this.renderAnnotation(m, a, taken))}</g>
      </Fragment>
    );
  }

  private renderTick(m: ColumnPlot, t: number): VNode {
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

  // One column: its hit area, the column, its value when it shows, and its date when it shows.
  private renderColumn(m: ColumnPlot, p: ColumnPoint, i: number): VNode {
    const { x, y, zero } = m;
    const v = nth(m.values, i);
    const cy = Math.min(y(v), zero);
    const height = Math.abs(zero - y(v));
    const active = i === this.active;
    // The tooltip clears the value label above a column.
    if (active) {
      this.anchor = { x: x.center(i), y: cy - (m.shown(i) && v >= 0 ? 22 : 0) };
    }
    const at = m.valueAt(i);
    return (
      <Fragment>
        <rect
          class={`cf-chart-axis__hit ${active ? 'cf-chart-axis__hit--active' : ''}`}
          x={x.start(i)}
          y={m.top - 4}
          width={x.band}
          height={m.h - m.bottom - m.top + 8}
          rx="4"
          onPointerEnter={() => {
            this.active = i;
          }}
        ></rect>
        <path
          class={`cf-column-chart__bar cf-column-chart__bar--s${this.color} ${active ? 'cf-column-chart__bar--active' : ''}`}
          d={barPath(x.center(i) - x.mark / 2, cy, x.mark, height, { down: v < 0 })}
          pointer-events="none"
        ></path>
        {m.shown(i) ? (
          <text class="cf-chart-axis__value cf-column-chart__value" x={at.x} y={at.y} text-anchor="middle" pointer-events="none">
            {m.valueText(v)}
          </text>
        ) : null}
        {i % m.every === 0 ? (
          <text
            class={`cf-chart-axis__category ${active ? 'cf-chart-axis__category--active' : ''}`}
            x={x.center(i)}
            y={m.h - m.bottom + 20}
            text-anchor="middle"
            pointer-events="none"
          >
            {p.axis}
          </text>
        ) : null}
      </Fragment>
    );
  }

  private renderAnnotation(m: ColumnPlot, a: CategoryNote, taken: ReturnType<typeof labelBoxes>): VNode | null {
    const i = (this.data ?? []).findIndex((d) => d.label === a.label);
    if (i < 0) {
      return null;
    }
    return chartAnnotation({
      x: m.x.center(i),
      y: holdOfBar(m.zero, m.y(nth(m.values, i))),
      text: a.text,
      bounds: [m.left, 0, m.w, m.h - m.bottom],
      taken,
    });
  }
}
