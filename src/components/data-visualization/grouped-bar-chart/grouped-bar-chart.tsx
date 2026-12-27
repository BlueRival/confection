// Implements components/grouped-bar-chart/spec.md, spec version 0.1.0. Extends the bar chart: the same bars, baseline,
// and axis, with one bar for each series inside each category. Renders the chart axis, tooltip, data table, legend,
// bar chart, and grouped bar chart classes inside its shadow root.
import { Component, Element, Fragment, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { GLYPH, barBox, barPath, formatValue, linearScale } from '../../../shared/chart.helpers';
import type { ChartReading } from '../../../shared/chart.helpers';
import { holdOfBar } from '../../../shared/chart-notes';
import { categoryText, chartAnnotation, labelBoxes } from '../../../shared/chart-parts/chart-parts';
import { nth } from '../../../shared/chart-parts/chart-parts.labels';
import { CfBarChartBase } from '../../../shared/bar-chart/bar-chart-base';
import { barFrame } from '../../../shared/bar-chart/bar-chart.helpers';
import type { BarFrame } from '../../../shared/bar-chart/bar-chart.helpers';
import type { Box } from '../../../shared/label-boxes';
import type { BarFocus } from '../../../shared/bar-chart/bar-chart.types';
import type { BarPart, BarSeries, GroupPoint } from './grouped-bar-chart.types';
import { textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';

const FONT = 12;
const GAP = 2;
const MAX_MARK = 24;

type Bounds = readonly [number, number, number, number];

// A frame with every value of every series.
interface GroupFrame extends BarFrame {
  values: number[];
}

/**
 * A chart that compares several series across categories as vertical bars side by side. `series` is
 * [{ key, label, color? }]. `data` is [{ label, values: { [key]: number } }].
 *
 * @fires cf-point-focus - When a group becomes the active reading, by pointer or keyboard. detail: { index, label, values }.
 * @part figure - The figure that holds the legend, the plot, the summary, and the data table.
 * @part legend - The list of series.
 * @part plot - The focusable plot area.
 * @part reference-line - A reference line.
 * @part annotation - A note at a mark.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'cf-grouped-bar-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    '../reference-line/reference-line.css',
    '../chart-annotation/chart-annotation.css',
    '../bar-chart/bar-chart.css',
    '../../data-display/legend/legend.css',
    'grouped-bar-chart.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'grouped-bar-chart.host.css',
  ],
  shadow: true,
})
export class CfGroupedBarChart extends CfBarChartBase {
  @Element() host!: HTMLElement;

  /** The series to draw, each with its name and values. */
  @Prop() series: BarSeries[] = [];

  protected override kind: TextKey = 'groupedBarChart';

  // Each series keeps the color slot it names, or the slot of its position when it names none.
  private get parts(): BarPart[] {
    return (this.series ?? []).map((s, i) => ({ key: s.key, label: s.label, color: Math.min(8, Math.max(1, s.color ?? i + 1)) }));
  }

  private num(p: GroupPoint, s: BarPart): number | null {
    const v = p.values[s.key];
    return typeof v === 'number' ? v : null;
  }

  // One reading for each group. The reading text lists every series of the group.
  protected override get points(): GroupPoint[] {
    return (this.data ?? []).map((d) => ({ label: d.label ?? '', value: null, values: d.values ?? {} }));
  }
  protected override get tableColumns(): string[] {
    return [this.categoryLabel ?? textOf(this.host, 'category'), ...this.parts.map((p) => p.label)];
  }
  protected override get tableRows(): string[][] {
    return this.points.map((p) => [p.label, ...this.parts.map((s) => formatValue(p.values[s.key] ?? null, this.fmt))]);
  }

  protected override reading(i: number = this.active): ChartReading | null {
    const p = this.points[i];
    if (!p) {
      return null;
    }
    return { value: this.parts.map((s) => `${s.label} ${formatValue(p.values[s.key] ?? null, this.fmt)}`).join(', '), label: p.label };
  }

  protected override focusDetail(index: number): BarFocus {
    const p = this.points[index];
    return { index, label: p?.label, values: p?.values };
  }

  protected override renderLegend(): VNode | null {
    const parts = this.parts;
    if (parts.length < 2) {
      return null;
    }
    return (
      <ul class="cf-legend" part="legend" role="list" aria-label={textOf(this.host, 'series')}>
        {parts.map((p) => (
          <li class="cf-legend__item">
            <span class={`cf-legend__swatch cf-legend__swatch--${p.color}`} aria-hidden="true"></span>
            <span class="cf-legend__label">{p.label}</span>
          </li>
        ))}
      </ul>
    );
  }

  protected override renderTooltip(): VNode | null {
    const p = this.points[this.active];
    if (!p) {
      return null;
    }
    return (
      <div class="cf-chart-tooltip" part="tooltip" aria-hidden="true">
        <span class="cf-chart-tooltip__label">{p.label}</span>
        <div class="cf-grouped-bar-chart__tip">
          {this.parts.map((s) => (
            <div class="cf-grouped-bar-chart__tip-row">
              <span class={`cf-grouped-bar-chart__key cf-grouped-bar-chart__key--s${s.color}`}></span>
              <span>{s.label}</span>
              <span class="cf-grouped-bar-chart__tip-value">{formatValue(p.values[s.key] ?? null, this.fmt)}</span>
            </div>
          ))}
        </div>
        {this.renderNoteLine()}
      </div>
    );
  }

  // What the drawing holds around its plot when it is `w` wide (barFrame), with every value of every series.
  private groupFrame(w: number): GroupFrame {
    const all = this.points.flatMap((p) => this.parts.map((s) => p.values[s.key])).filter((v): v is number => typeof v === 'number');
    return {
      ...barFrame({
        labels: this.points.map((p) => p.label),
        values: [...all, ...(this.references ?? []).map((r) => r.value)],
        w,
        height: this.height,
        fmt: this.fmt,
        padding: 0.3,
      }),
      values: all,
    };
  }

  // The drawing is taller by what the names of the categories need beyond the usual room.
  protected override get plotSize(): [number, number] {
    const [w, plotH] = [this.width, this.height];
    if (!w || !this.points.length) {
      return [w, plotH];
    }
    const { bottom, usual } = this.groupFrame(w);
    return [w, plotH + bottom - usual];
  }

  // A value label shows on the highest bar, or on every bar when labels is "all" and the text fits over the bar.
  private showsValue(v: number, max: number, mark: number, band: number): boolean {
    const text = formatValue(v, { ...this.fmt, compact: true });
    const k = this.parts.length;
    return this.labels === 'all' ? text.length * FONT * GLYPH + 4 <= mark + (k > 1 ? GAP : band) : this.labels === 'auto' && v === max;
  }

  // The width of a bar, and where the first bar of group `i` starts.
  private barsOf(f: GroupFrame, i: number): { mark: number; from: number } {
    const k = this.parts.length;
    const mark = Math.max(2, Math.min(MAX_MARK, (f.x.band * 0.7 - (k - 1) * GAP) / k));
    return { mark, from: f.x.center(i) - (k * mark + (k - 1) * GAP) / 2 };
  }

  // The bars of group `i` that have a value: the series, the value, and the middle of the bar.
  private drawnBars(f: GroupFrame, i: number): { key: string; v: number; center: number; mark: number }[] {
    const { mark, from } = this.barsOf(f, i);
    const point = this.points[i];
    return this.parts.flatMap((s, j) => {
      const v = point ? this.num(point, s) : null;
      return v === null ? [] : [{ key: s.key, v, mark, center: from + j * (mark + GAP) + mark / 2 }];
    });
  }

  // The boxes of the bars and of the values that show, which the reference lines and the notes keep clear of.
  private marksOf(f: GroupFrame, w: number, y: (v: number) => number): Box[] {
    return this.points.flatMap((_, i) =>
      this.drawnBars(f, i).flatMap(({ v, center, mark }) => {
        const bar = barBox({ center, mark, zero: y(0), end: y(v) });
        const value = { x: Math.min(w - 12, center), y: v >= 0 ? y(v) - 6 : y(v) + 14, text: formatValue(v, { ...this.fmt, compact: true }) };
        return this.showsValue(v, Math.max(...f.values), mark, f.x.band) ? [bar, ...labelBoxes({ values: [value] })] : [bar];
      }),
    );
  }

  // A note at a group takes hold of the bar of its series, or else of the highest bar. The notes keep clear of `taken`.
  private renderNotes(f: GroupFrame, bounds: Bounds, taken: readonly Box[], y: (v: number) => number): VNode {
    const drawn = (this.annotations ?? []).map((a) => {
      const bars = this.drawnBars(
        f,
        this.points.findIndex((p) => p.label === a.label),
      );
      const bar = bars.find(({ key }) => key === a.series) ?? bars.toSorted((one, other) => other.v - one.v)[0];
      return bar ? chartAnnotation({ x: bar.center, y: holdOfBar(y(0), y(bar.v)), text: a.text, bounds, taken }) : null;
    });
    return <g pointer-events="none">{drawn}</g>;
  }

  // One group: its hit area, a bar for each series, and the name of its category.
  private renderGroup(p: GroupPoint, i: number, f: GroupFrame, w: number, plotH: number, y: (v: number) => number, max: number): VNode {
    const { x, names, negative, bottom } = f;
    const top = 24;
    const parts = this.parts;
    const { mark, from: gx } = this.barsOf(f, i);
    const zero = y(0);
    const active = i === this.active;
    let tip = zero;
    const bars = parts.map((s, j) => {
      const v = this.num(p, s);
      if (v === null) {
        return null;
      }
      const by = Math.min(y(v), zero);
      const bh = Math.abs(zero - y(v));
      const boxX = gx + j * (mark + GAP);
      const shows = this.showsValue(v, max, mark, x.band);
      tip = Math.min(tip, by - (shows && v >= 0 ? 22 : 0));
      return (
        <Fragment>
          <path
            class={`cf-bar-chart__bar cf-bar-chart__bar--s${s.color} ${active ? 'cf-bar-chart__bar--active' : ''}`}
            d={barPath(boxX, by, mark, bh, { down: v < 0 })}
            pointer-events="none"
          ></path>
          {shows ? (
            <text
              class="cf-chart-axis__value cf-grouped-bar-chart__value"
              x={Math.min(w - 12, boxX + mark / 2)}
              y={v >= 0 ? by - 6 : by + bh + 14}
              text-anchor="middle"
              pointer-events="none"
            >
              {formatValue(v, { ...this.fmt, compact: true })}
            </text>
          ) : null}
        </Fragment>
      );
    });
    if (active) {
      this.anchor = { x: x.center(i), y: tip };
    }
    return (
      <Fragment>
        <rect
          class={`cf-chart-axis__hit ${active ? 'cf-chart-axis__hit--active' : ''}`}
          x={x.start(i)}
          y={top - 4}
          width={x.band}
          height={plotH - bottom - top + 8}
          rx="4"
          onPointerEnter={() => {
            this.active = i;
          }}
        ></rect>
        {bars}
        {categoryText({ lines: names.lines[i] ?? [], x: nth(names.xs, i), y: plotH - bottom + (negative ? 38 : 22), active, turned: names.turned })}
      </Fragment>
    );
  }

  protected override renderPlot(w: number, plotH: number): VNode | null {
    const pts = this.points;
    if (!pts.length || !this.parts.length) {
      return null;
    }
    const f = this.groupFrame(w);
    const { values, ticks, fmtTick, left, bottom } = f;
    const y = linearScale([nth(ticks, 0), nth(ticks, -1)], [plotH - bottom, 24]);
    const max = Math.max(...values);
    const marks = this.marksOf(f, w, y);
    const references = this.drawReferences(y, [left, w], marks);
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
        {references.lines}
        {pts.map((p, i) => this.renderGroup(p, i, f, w, plotH, y, max))}
        {this.renderNotes(f, [left, 0, w, plotH - bottom], [...marks, ...references.boxes], y)}
      </Fragment>
    );
  }
}
