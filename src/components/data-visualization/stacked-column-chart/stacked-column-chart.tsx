// Implements components/stacked-column-chart/spec.md, spec version 0.1.0. Extends the stacked bar chart: the same series,
// parts, reading, tooltip, legend, and data table, drawn as vertical columns over dates or periods.
import { Component, Element, Fragment, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { GLYPH, HEIGHTS, bandScale, barPath, colorClass, formatValue, linearScale, niceTicks, tickFormat } from '../../../shared/chart.helpers';
import { tickColumn } from '../../../shared/chart-parts/chart-parts';
import { nth } from '../../../shared/chart-parts/chart-parts.labels';
import { long, short } from '../../../shared/column-chart/column-chart.helpers';
import { CfStackedBarChartBase } from '../../../shared/stacked-bar-chart/stacked-bar-chart-base';
import { GAP, spansOf } from '../../../shared/stacked-bar-chart/stacked-bar-chart.helpers';
import type { StackPoint, StackSpan } from '../../../shared/stacked-bar-chart/stacked-bar-chart.types';
import type { ColumnStack } from './stacked-column-chart.types';
import type { TextKey } from '../../../shared/language/english';
import { textOf } from '../../../shared/language/language';

const FONT = 12;

/**
 * A chart that shows the total for each date or period as a vertical column that splits into labeled parts. `series` is
 * [{ key, label, color? }]. `data` is [{ label, values: { [key]: number } }], in the order to show.
 *
 * @fires cf-point-focus - When a column becomes the active reading, by pointer or keyboard. detail: { index, label, value, values }.
 * @part figure - The figure that holds the legend, the plot, the summary, and the data table.
 * @part legend - The list of series.
 * @part plot - The focusable plot area.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'cf-stacked-column-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../data-display/legend/legend.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    '../stacked-bar-chart/stacked-bar-chart.css',
    'stacked-column-chart.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'stacked-column-chart.host.css',
  ],
  shadow: true,
})
export class CfStackedColumnChart extends CfStackedBarChartBase {
  @Element() host!: HTMLElement;

  /** The order of the columns: total (largest first) or none (the order of the data). */
  @Prop() override sort: 'total' | 'none' = 'none';
  /** The name of the date column in the table of the data. */
  protected override get categoryWord(): string {
    return textOf(this.host, 'date');
  }

  protected override kind: TextKey = 'stackedColumnChart';

  protected override get points(): StackPoint[] {
    return super.points.map((p) => ({ ...p, axis: short(p.label, this.language), label: long(p.label, this.language) }));
  }
  override get height(): number {
    return HEIGHTS[this.size] ?? HEIGHTS.md;
  }
  protected override get readUnit(): TextKey {
    return 'unitValue';
  }

  // One part of a column. A 2 px surface gap sits between touching segments: each inner edge gives up 1 px.
  private renderPart(span: StackSpan, c: ColumnStack, active: boolean, i: number): VNode {
    const { segment: s, from, to, index, count } = span;
    const sy = c.y(to) + (index < count - 1 ? GAP / 2 : 0);
    const ey = c.y(from) - (index > 0 ? GAP / 2 : 0);
    return (
      <path
        class={`cf-stacked-bar-chart__segment cf-stacked-bar-chart__segment--${colorClass(s.color)} ${active ? 'cf-stacked-bar-chart__segment--active' : ''}`}
        d={barPath(c.x.center(i) - c.x.mark / 2, sy, c.x.mark, ey - sy, { radius: index === count - 1 ? 4 : 0 })}
        pointer-events="none"
      ></path>
    );
  }

  // One column: its hit area, its parts, its total, and its date on the axis.
  private renderColumn(p: StackPoint, i: number, c: ColumnStack, plotH: number): VNode {
    const active = i === this.active;
    const colTop = c.y(p.value);
    const showsTotal = c.count <= 8 || p.value === c.max;
    if (active) {
      this.anchor = { x: c.x.center(i), y: colTop - (showsTotal ? 22 : 0) };
    }
    return (
      <Fragment>
        <rect
          class={`cf-chart-axis__hit ${active ? 'cf-chart-axis__hit--active' : ''}`}
          x={c.x.start(i)}
          y={c.top - 4}
          width={c.x.band}
          height={plotH - c.bottom - c.top + 8}
          rx="4"
          onPointerEnter={() => {
            this.active = i;
          }}
        ></rect>
        {spansOf(p).map((span) => this.renderPart(span, c, active, i))}
        {showsTotal ? (
          <text
            class="cf-chart-axis__value cf-stacked-column-chart__total"
            x={c.x.center(i)}
            y={colTop - 6}
            text-anchor="middle"
            pointer-events="none"
          >
            {formatValue(p.value, { ...this.fmt, compact: p.value >= 10000 })}
          </text>
        ) : null}
        {i % c.every === 0 ? (
          <text
            class={`cf-chart-axis__category ${active ? 'cf-chart-axis__category--active' : ''}`}
            x={c.x.center(i)}
            y={plotH - c.bottom + 20}
            text-anchor="middle"
            pointer-events="none"
          >
            {p.axis}
          </text>
        ) : null}
      </Fragment>
    );
  }

  protected override renderPlot(w: number, plotH: number): VNode | null {
    const pts = this.points;
    if (!pts.length) {
      return null;
    }
    const max = Math.max(...pts.map((p) => p.value));
    const ticks = niceTicks(0, max, Math.max(2, Math.round(plotH / 64)));
    const fmtTick = tickFormat(ticks, this.fmt);
    const left = tickColumn(ticks, fmtTick);
    const top = 28;
    const bottom = 34;
    const y = linearScale([0, nth(ticks, -1)], [plotH - bottom, top]);
    const x = bandScale(pts.length, [left, w - 4], { padding: 0.3 });
    // Category labels: every nth, starting with the first, so that neighbors never touch. Totals show above every column when there are 8 or fewer, and above the highest column otherwise.
    const labelW = Math.max(...pts.map((p) => (p.axis ?? '').length)) * FONT * GLYPH + 10;
    const c: ColumnStack = { x, y, top, bottom, max, count: pts.length, every: Math.max(1, Math.ceil(labelW / x.band)) };
    return (
      <Fragment>
        {ticks.map((t) => (
          <Fragment>
            <line
              class={t === 0 ? 'cf-chart-axis__baseline' : 'cf-chart-axis__grid'}
              x1={left}
              x2={w}
              y1={Math.round(y(t)) + 0.5}
              y2={Math.round(y(t)) + 0.5}
            ></line>
            <text class="cf-chart-axis__tick" x={left - 8} y={y(t)} dy="0.32em" text-anchor="end">
              {fmtTick(t)}
            </text>
          </Fragment>
        ))}
        {pts.map((p, i) => this.renderColumn(p, i, c, plotH))}
      </Fragment>
    );
  }
}
