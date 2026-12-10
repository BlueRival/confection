// Implements components/bar-chart/spec.md, spec version 0.1.0. Renders the css-elements chart axis, tooltip, data
// table, and bar classes inside its shadow root.
import { Component, Element, Fragment, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { BxChart } from '../../../shared/chart';
import { linearScale, formatValue, barPath } from '../../../shared/chart.helpers';
import type { ChartPoint } from '../../../shared/chart.helpers';
import { referenceLine, chartAnnotation, categoryText, keepInside, keepValuesClear, labelBoxes } from '../reference-line/chart-parts';
import { nth } from '../reference-line/chart-parts.labels';
import type { ChartReference } from '../reference-line/reference-line.types';
import { barFrame } from './bar-chart.helpers';
import type { BarFrame } from './bar-chart.helpers';
import type { BarAnnotation } from './bar-chart.types';

interface BarFrameWithValues extends BarFrame {
  values: number[];
  refs: ChartReference[];
}

/**
 * A chart that compares one value across categories as vertical bars. `references` is [{ value, label, variant }] and
 * draws a reference line for each. `annotations` is [{ label, text }] and labels the bar of the category with that label.
 *
 * @fires bx-point-focus - When a bar becomes the active reading, by pointer or keyboard. detail: { index, label, value }.
 * @part figure - The figure that holds the plot, the summary, and the data table.
 * @part plot - The focusable plot area.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'bx-bar-chart',
  styleUrls: [
    '../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', '../../data-display/table/table.css',
    '../chart-axis/chart-axis.css', '../chart-tooltip/chart-tooltip.css', '../chart-data-table/chart-data-table.css',
    '../reference-line/reference-line.css', '../chart-annotation/chart-annotation.css', 'bar-chart.css',
    '../../media/skeleton-shape/skeleton-shape.css', '../../feedback/skeleton-loader/skeleton-loader.css', 'bar-chart.host.css',
  ],
  shadow: true,
})
export class BxBarChart extends BxChart {
  @Element() host!: HTMLElement;

  /** The categorical color of the bars, from 1 to 8. */
  @Prop() color = 1;
  /** Which value labels show over the bars: auto, all, or none. */
  @Prop() labels = 'auto';
  /** Reference lines to draw across the chart, each with a value and a label. */
  @Prop() references: ChartReference[] = [];
  /** Notes to place on the chart, each at a data point. */
  @Prop() annotations: BarAnnotation[] = [];
  /** The name of the category column in the table of the data. */
  @Prop() categoryLabel = 'Category';
  /** The name of the value column in the table of the data. */
  @Prop() valueLabel = 'Value';

  protected override kind = 'Bar chart';

  protected override get points(): ChartPoint[] { return (this.data ?? []).map((d) => ({ label: d.label ?? '', value: d.value })); }
  protected override get tableColumns(): string[] { return [this.categoryLabel, this.valueLabel]; }
  protected override get tableRows(): string[][] { return this.points.map((p) => [p.label, formatValue(p.value, this.fmt)]); }

  override componentDidRender(): void {
    super.componentDidRender();
    if (this.activeChanged() && this.active >= 0) {
      const p = this.points[this.active];
      this.host.dispatchEvent(new CustomEvent('bx-point-focus', { bubbles: true, composed: true, detail: { index: this.active, ...p } }));
    }
  }

  // What the drawing holds around its plot when it is `w` wide (barFrame), with the values and the reference lines of this chart.
  private frame(w: number): BarFrameWithValues {
    const values = this.points.map((p) => p.value ?? 0);
    const refs = this.references ?? [];
    const frame = barFrame({ labels: this.points.map((p) => p.label), values: [...values, ...refs.map((r) => r.value)], below: this.labels !== 'none', w, height: this.height, fmt: this.fmt, padding: 0.35 });
    return { ...frame, values, refs };
  }

  // The drawing is taller by what the names of the categories need beyond the usual room, so long names never take the height of the plot.
  protected override get plotSize(): [number, number] {
    const [w, plotH] = super.plotSize;
    if (!w || !this.points.length) return [w, plotH];
    const { bottom, usual } = this.frame(w);
    return [w, plotH + bottom - usual];
  }

  private valueText(v: number): string {
    return formatValue(v, { ...this.fmt, compact: Math.abs(v) >= 10000 });
  }

  private referenceText(r: ChartReference): string {
    return `${r.label}, ${this.valueText(r.value)}`;
  }

  // The indexes of the bars that have a value label wanted.
  private wantedValues(values: readonly number[]): number[] {
    const top = Math.max(...values);
    return this.points.map((_, i) => i).filter((i) => this.labels === 'all' || (this.labels === 'auto' && (this.points.length <= 6 || nth(values, i) === top)));
  }

  protected override renderPlot(w: number, plotH: number): VNode | null {
    const pts = this.points;
    if (!pts.length) return null;
    const f = this.frame(w);
    const { values, refs, ticks, fmtTick, left, x, bottom } = f;
    const y = linearScale([nth(ticks, 0), nth(ticks, -1)], [plotH - bottom, 24]);
    const wanted = this.wantedValues(values);
    // A value shows over its bar unless it would touch the value of a taller bar.
    const valueLabels = wanted.map((i) => ({ x: keepInside(x.center(i), this.valueText(nth(values, i)), [left, w]), y: nth(values, i) >= 0 ? y(nth(values, i)) - 6 : y(nth(values, i)) + 14, text: this.valueText(nth(values, i)), priority: Math.abs(nth(values, i)) }));
    const kept = keepValuesClear(valueLabels);
    const shown = new Set(wanted.filter((_, k) => kept[k]));
    // An annotation keeps clear of the value labels that show and of the labels of the reference lines.
    const taken = labelBoxes({ values: valueLabels.filter((_, k) => kept[k]), references: refs.map((r) => ({ at: y(r.value), from: left, to: w, text: this.referenceText(r) })) });
    return (
      <Fragment>
        {ticks.map((t) => this.renderTick(t, y(t), left, w, fmtTick(t)))}
        {refs.map((r) => referenceLine({ axis: 'y', at: y(r.value), from: left, to: w, label: this.referenceText(r), variant: r.variant }))}
        {pts.map((p, i) => this.renderBar(i, f, w, plotH, y, shown.has(i)))}
        <g pointer-events="none">{(this.annotations ?? []).map((a) => this.renderAnnotation(a, f, y, w, plotH, taken))}</g>
      </Fragment>
    );
  }

  private renderTick(t: number, py: number, left: number, w: number, text: string): VNode {
    return (
      <Fragment>
        <line class={t === 0 ? 'bx-chart-axis__baseline' : 'bx-chart-axis__grid'} x1={left} x2={w} y1={Math.round(py) + 0.5} y2={Math.round(py) + 0.5}></line>
        <text class="bx-chart-axis__tick" x={left - 8} y={py} dy="0.32em" text-anchor="end">{text}</text>
      </Fragment>
    );
  }

  // One bar: its hit area, the bar, its value, and the name of its category.
  private renderBar(i: number, f: BarFrameWithValues, w: number, plotH: number, y: (v: number) => number, showValue: boolean): VNode {
    const { x, left, names, negative, bottom } = f;
    const v = nth(f.values, i);
    const zero = y(0);
    const boxX = x.center(i) - x.mark / 2;
    const top = Math.min(y(v), zero);
    const height = Math.abs(zero - y(v));
    const active = i === this.active;
    // The tooltip sits above the value label so it never covers the number it repeats.
    if (active) this.anchor = { x: x.center(i), y: showValue && v >= 0 ? top - 22 : top };
    const text = this.valueText(v);
    return (
      <Fragment>
        <rect class={`bx-chart-axis__hit ${active ? 'bx-chart-axis__hit--active' : ''}`} x={x.start(i)} y={top - 4} width={x.band} height={plotH - bottom - top + 8}
          rx="4" onPointerEnter={() => { this.active = i; }}></rect>
        <path class={`bx-bar-chart__bar bx-bar-chart__bar--s${this.color} ${active ? 'bx-bar-chart__bar--active' : ''}`}
          d={barPath(boxX, top, x.mark, height, { down: v < 0 })} pointer-events="none"></path>
        {showValue ? <text class="bx-chart-axis__value" x={keepInside(x.center(i), text, [left, w])} y={v >= 0 ? top - 6 : top + height + 14} text-anchor="middle" pointer-events="none">{text}</text> : null}
        {categoryText({ lines: names.lines[i] ?? null, x: nth(names.xs, i), y: plotH - bottom + (negative ? 38 : 22), active, turned: names.turned })}
      </Fragment>
    );
  }

  private renderAnnotation(a: BarAnnotation, f: BarFrameWithValues, y: (v: number) => number, w: number, plotH: number, taken: ReturnType<typeof labelBoxes>): VNode | null {
    const i = this.points.findIndex((p) => p.label === a.label);
    if (i < 0) return null;
    const zero = y(0);
    const vy = y(nth(f.values, i));
    return chartAnnotation({ x: f.x.center(i), y: Math.abs(zero - vy) > 24 ? vy + Math.sign(zero - vy) * 14 : vy, text: a.text, bounds: [f.left, 0, w, plotH - f.bottom], taken });
  }
}
