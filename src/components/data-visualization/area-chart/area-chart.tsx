// Implements components/area-chart/spec.md, spec version 0.1.0. Extends the line chart: the same dates, legend, reading, and crosshair. One series is a line with
// the area under it filled, on an axis that starts at zero. Two or more series are bands, each on top of the one before it.
import { Component, Element, Fragment, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { formatValue } from '../../../shared/chart.helpers';
import type { ChartReading, ChartRow } from '../../../shared/chart.helpers';
import type { DateNote } from '../../../shared/chart-notes';
import {
  AXIS_GLYPH,
  FONT as LABEL_FONT,
  NAME_SHARE,
  chartAnnotation,
  dateAxisLabels,
  tickColumn,
  time,
  wrapOrCut,
} from '../../../shared/chart-parts/chart-parts';
import { dateFormat } from '../../../shared/language/formats';
import { nth } from '../../../shared/chart-parts/chart-parts.labels';
import { CfLineChartBase } from '../../../shared/line-chart/line-chart-base';
import type { Plot } from '../../../shared/line-chart/line-chart-base';
import { clampedScale, pathFor, valueAxis } from '../../../shared/line-chart/line-chart.helpers';
import type { LineSeries } from '../../../shared/line-chart/line-chart.types';
import { bandName } from './area-chart.parts';
import { NAME_LINE, spreadNames } from './area-chart.helpers';
import type { TextKey } from '../../../shared/language/english';
import { textOf } from '../../../shared/language/language';

// What renderPlot measures once and the parts of the drawing share.
interface Stack {
  w: number;
  left: number;
  right: number;
  top: number;
  bottom: number;
  base: number;
  last: number;
  xs: number[];
  y: (v: number) => number;
  ticks: number[];
  fmtTick: (v: number) => string;
  tops: number[][];
  names: string[][];
  firsts: number[];
  ts: number[];
  x: (t: number) => number;
}

/**
 * A chart that shows the size of a measure over time as a filled area. One series is one area from zero. Two or more series are parts of a total: each is a
 * band on the one before it, the first series at the bottom, and a missing value counts as 0. `series` is [{ key, label, slot? }]. `data` is
 * [{ date: '2026-10-01', values: { [key]: number } }], in date order.
 *
 * @fires cf-point-focus - When a date becomes the active reading, by pointer or keyboard. detail: { index, date, values }.
 * @part figure - The figure that holds the legend, the plot, the summary, and the data table.
 * @part legend - The legend of 2 or more series.
 * @part plot - The focusable plot area.
 * @part reference-line - A reference line.
 * @part annotation - An annotation.
 * @part tooltip - The tooltip.
 * @part table - The data table below, which opens and closes.
 */
@Component({
  tag: 'cf-area-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../data-display/legend/legend.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../../../shared/chart-data-table.css',
    '../reference-line/reference-line.css',
    '../chart-annotation/chart-annotation.css',
    '../line-chart/line-chart.css',
    'area-chart.css',
    '../../../shared/skeleton-shape.css',
    'area-chart.host.css',
  ],
  shadow: true,
})
export class CfAreaChart extends CfLineChartBase {
  @Element() host!: HTMLElement;

  protected override kind: TextKey = 'areaChart';

  protected override get fromZero(): boolean {
    return true;
  }

  private get stacked(): boolean {
    return this.series.length > 1;
  }

  private num(row: ChartRow, s: LineSeries): number {
    const v = row.values?.[s.key];
    return Math.max(0, typeof v === 'number' ? v : 0);
  }

  private total(row: ChartRow): number {
    return this.series.reduce((sum, s) => sum + this.num(row, s), 0);
  }

  protected override get tableColumns(): string[] {
    return this.stacked ? [...super.tableColumns, textOf(this.host, 'total')] : super.tableColumns;
  }
  protected override get tableRows(): string[][] {
    const rows = super.tableRows;
    return !this.stacked ? rows : rows.map((row, i) => [...row, formatValue(this.total(this.dates[i] ?? {}), this.fmt)]);
  }

  protected override reading(i: number = this.active): ChartReading | null {
    const r = super.reading(i);
    return r && this.stacked ? { ...r, value: `${r.value}. Total ${formatValue(this.total(this.dates[i] ?? {}), this.fmt)}` } : r;
  }

  protected override renderLegend(): VNode | null {
    if (this.series.length < 2 || this.hideLegend) {
      return null;
    }
    return (
      <ul class="cf-legend" part="legend" role="list" aria-label={textOf(this.host, 'series')}>
        {this.series.map((s, i) => (
          <li class="cf-legend__item">
            <span class={`cf-legend__swatch cf-legend__swatch--${this.slotOf(s, i)}`} aria-hidden="true"></span>
            <span class="cf-legend__label">{s.label}</span>
          </li>
        ))}
      </ul>
    );
  }

  // The tooltip lists the series in the order of the stack, top band first, then the total.
  protected override renderTooltip(): VNode | null {
    const d = this.dates[this.active];
    if (!d || !this.stacked) {
      return super.renderTooltip();
    }
    const rows = this.series.map((s, i) => ({ s, i })).toReversed();
    return (
      <div class="cf-chart-tooltip" part="tooltip" aria-hidden="true">
        <span class="cf-chart-tooltip__label">{dateFormat(this.reader, 'long').format(time(d.date))}</span>
        <div class="cf-area-chart__tip">
          {rows.map(({ s, i }) => (
            <div class="cf-area-chart__tip-row">
              <span class={`cf-area-chart__key cf-area-chart__key--s${this.slotOf(s, i)}`}></span>
              <span>{s.label}</span>
              <span class="cf-area-chart__tip-value">{formatValue(this.num(d, s), this.fmt)}</span>
            </div>
          ))}
          <div class="cf-area-chart__tip-row cf-area-chart__tip-row--total">
            <span>{textOf(this.host, 'total')}</span>
            <span class="cf-area-chart__tip-value">{formatValue(this.total(d), this.fmt)}</span>
          </div>
        </div>
        {this.renderNoteLine()}
      </div>
    );
  }

  // The area under the line of the one series.
  protected override renderFill(p: Plot): VNode | null {
    const [first] = this.series;
    if (!first) {
      return null;
    }
    const d = `${pathFor(p.paths[0] ?? [])}L${nth(p.xs, -1).toFixed(1)},${p.base}L${nth(p.xs, 0).toFixed(1)},${p.base}Z`;
    return <path class={`cf-area-chart__band cf-area-chart__band--s${this.slotOf(first, 0)}`} d={d}></path>;
  }

  // Measures the drawing: the stack of every date, the margins, and the pixel of every date and value. Null when there is nothing to draw.
  private measureStack(w: number, plotH: number): Stack | null {
    const dates = this.dates;
    const series = this.series;
    if (!dates.length || !series.length) {
      return null;
    }
    const ts = dates.map((d) => time(d.date));
    // tops[s][d] is the upper edge of band s at date d.
    const tops: number[][] = series.map(() => []);
    dates.forEach((row) => {
      let cum = 0;
      series.forEach((s, i) => {
        cum += this.num(row, s);
        tops[i]?.push(cum);
      });
    });
    const totals = dates.map((row) => this.total(row));
    const { ticks, axisLo, axisHi, fmtTick } = valueAxis([0, ...totals, ...this.allReferences.map((r) => r.value)], {
      max: this.max,
      area: true,
      height: plotH,
      fmt: this.fmt,
    });
    const left = tickColumn(ticks, fmtTick);
    const last = dates.length - 1;
    // Every band has its name at the right of its end, wrapped to at most 2 lines. The margin for the names is as wide as the widest line plus 16 px, and at most a third
    // of the chart. The values of the bands stay in the tooltip and in the table.
    const glyph = LABEL_FONT * AXIS_GLYPH;
    const names = series.map((s) => wrapOrCut(s.label, Math.max(4, Math.floor((w * NAME_SHARE - 16) / glyph)), 2));
    const right = Math.ceil(Math.max(...names.flat().map((line) => line.length)) * glyph) + 16;
    const top = 16;
    const bottom = 32;
    const y = clampedScale(axisLo, axisHi, [plotH - bottom, top]);
    const xMin = nth(ts, 0);
    const xMax = nth(ts, -1);
    const x = (t: number): number => left + 8 + ((t - xMin) / (xMax - xMin || 1)) * (w - right - left - 8);
    const base = y(0);
    // The middles of the first lines of the names.
    const lastRow = dates[last] ?? {};
    const firsts = series.map(
      (s, i) =>
        (y(nth(tops[i] ?? [], last)) + y(nth(tops[i] ?? [], last) - this.num(lastRow, s))) / 2 - (((names[i] ?? []).length - 1) * NAME_LINE) / 2,
    );
    return { w, left, right, top, bottom, base, last, xs: ts.map(x), y, ticks, fmtTick, tops, names, firsts, ts, x };
  }

  private renderStackTicks(p: Stack): VNode[] {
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

  private renderStackDates(p: Stack, plotH: number): VNode[] {
    const labels = dateAxisLabels({
      ts: p.ts,
      room: p.w - p.right - p.left,
      x: p.x,
      text: (t) => dateFormat(this.reader, 'short').format(t),
      start: p.left,
      y: plotH - p.bottom + 20,
    });
    return labels.map(({ text, x: lx, anchor }) => (
      <text class="cf-chart-axis__category" x={lx} y={plotH - p.bottom + 20} text-anchor={anchor}>
        {text}
      </text>
    ));
  }

  // The path of the upper edge of band i, and of the lower edge (the base for the first band).
  private edge(p: Stack, i: number): string[] {
    return (p.tops[i] ?? []).map((v, d) => `${nth(p.xs, d).toFixed(1)},${p.y(v).toFixed(1)}`);
  }
  private lower(p: Stack, i: number): string[] {
    return i === 0 ? p.xs.map((px) => `${px.toFixed(1)},${p.base.toFixed(1)}`) : this.edge(p, i - 1);
  }

  private renderBands(p: Stack): VNode[] {
    return this.series.map((s, i) => (
      <path
        class={`cf-area-chart__band cf-area-chart__band--s${this.slotOf(s, i)}`}
        d={`M${this.edge(p, i).join('L')}L${this.lower(p, i).toReversed().join('L')}Z`}
      ></path>
    ));
  }

  // The name of a band is centered on the end of the band. Names that would touch are spread apart, each at least a row from the next, and a name moved off its band
  // is joined to it by a leader.
  private renderNames(p: Stack): VNode[] {
    const nameYs = spreadNames(
      p.firsts,
      p.names.map((lines) => lines.length),
      { lo: p.top, hi: p.base },
    );
    return this.series.flatMap((_, i) => bandName({ x: nth(p.xs, p.last), y: nth(p.firsts, i), labelY: nth(nameYs, i), lines: p.names[i] ?? [] }));
  }

  private renderStackActive(p: Stack): VNode[] {
    const cx = nth(p.xs, this.active);
    return this.series.flatMap((s, i) => [
      <circle class="cf-line-chart__ring" cx={cx} cy={p.y(nth(p.tops[i] ?? [], this.active))} r="6"></circle>,
      <circle
        class={`cf-line-chart__dot cf-line-chart__dot--s${this.slotOf(s, i)}`}
        cx={cx}
        cy={p.y(nth(p.tops[i] ?? [], this.active))}
        r="4"
      ></circle>,
    ]);
  }

  // A note at a date takes hold of the upper edge of the band of its series, or else of the whole stack.
  // Its box keeps clear of the edges of the bands where it can.
  private renderStackNote(a: DateNote, p: Stack): VNode | null {
    const i = this.dates.findIndex((row) => row.date === a.date);
    const band = this.series.findIndex((s) => s.key === a.series);
    const top = p.tops.at(band)?.[i];
    if (top === undefined) {
      return null;
    }
    const avoid = p.tops.flatMap((tops) => tops.map((v, n) => [nth(p.xs, n), p.y(v), 2] as const));
    return chartAnnotation({ x: nth(p.xs, i), y: p.y(top), text: a.text, bounds: [p.left, 0, p.w - p.right, p.base], avoid });
  }

  protected override renderPlot(w: number, plotH: number): VNode | null {
    if (!this.stacked) {
      return super.renderPlot(w, plotH);
    }
    const p = this.measureStack(w, plotH);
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
        {this.renderStackTicks(p)}
        {this.renderStackDates(p, plotH)}
        {this.renderBands(p)}
        {activeRow ? <line class="cf-line-chart__crosshair" x1={hit} x2={hit} y1={p.top} y2={p.base}></line> : null}
        {this.series.map((s, i) => (
          <path class={`cf-line-chart__line cf-line-chart__line--s${this.slotOf(s, i)}`} d={`M${this.edge(p, i).join('L')}`}></path>
        ))}
        {this.renderReferences(
          p,
          p.tops.map((tops) => tops.map((v, n) => [nth(p.xs, n), p.y(v)] as const)),
        )}
        {this.renderNames(p)}
        {activeRow ? this.renderStackActive(p) : null}
        <g pointer-events="none">{(this.annotations ?? []).map((a) => this.renderStackNote(a, p))}</g>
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
