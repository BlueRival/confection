// What the bar chart and the charts built on it share. It is in a file of its own because Stencil reads the settings of a base class only
// through an import. Renders the css-elements chart axis, tooltip, data
// table, and bar classes inside its shadow root.
import { Fragment, Prop, h, Event, getElement } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfChart } from '../chart';
import { holdOfBar, textsOfNotes } from '../chart-notes';
import type { CategoryNote } from '../chart-notes';
import { linearScale, formatValue, barPath, barBox } from '../chart.helpers';
import type { ChartPoint } from '../chart.helpers';
import { referenceLine, chartAnnotation, categoryText, keepInside, keepValuesClear, labelBoxes } from '../chart-parts/chart-parts';
import { nth } from '../chart-parts/chart-parts.labels';
import type { ChartReference } from '../../components/data-visualization/reference-line/reference-line.types';
import { barFrame } from './bar-chart.helpers';
import type { BarFrame } from './bar-chart.helpers';
import type { Box } from '../label-boxes';
import type { BarFocus } from './bar-chart.types';
import { textOf } from '../language/language';
import type { TextKey } from '../language/english';

interface BarFrameWithValues extends BarFrame {
  values: number[];
}

export abstract class CfBarChartBase extends CfChart {
  /** The categorical color of the bars, from 1 to 8. */
  @Prop() color = 1;
  /** Which value labels show over the bars: auto, all, or none. */
  @Prop() labels: 'auto' | 'all' | 'none' = 'auto';
  /** Reference lines to draw across the chart, each with a value and a label. */
  @Prop() references: ChartReference[] = [];
  /** Notes to place on the chart, each at a data point. */
  @Prop() annotations: CategoryNote[] = [];
  /** The name of the category column in the table of the data. Without it, the text `category` of the language of the page: "Category" in English. */
  @Prop() categoryLabel?: string;
  /** The name of the value column in the table of the data. Without it, the text `value` of the language of the page: "Value" in English. */
  @Prop() valueLabel?: string;

  /** When a bar becomes the active reading, by pointer or keyboard. detail: { index, label, value }. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<BarFocus>;

  protected override kind: TextKey = 'barChart';

  protected override get points(): ChartPoint[] {
    return (this.data ?? []).map((d) => ({ label: d.label ?? '', value: d.value }));
  }
  protected override get notes(): string[] {
    return textsOfNotes(this.annotations, this.points, (note, { label }) => note.label === label);
  }
  protected override get tableColumns(): string[] {
    return [this.categoryLabel ?? textOf(getElement(this), 'category'), this.valueLabel ?? textOf(getElement(this), 'value')];
  }
  protected override get tableRows(): string[][] {
    return this.points.map((p) => [p.label, formatValue(p.value, this.fmt)]);
  }

  override componentDidRender(): void {
    super.componentDidRender();
    if (this.activeChanged() && this.active >= 0) {
      this.cfPointFocus.emit(this.focusDetail(this.active));
    }
  }

  // The detail of the cf-point-focus event for the reading at `index`.
  protected focusDetail(index: number): BarFocus {
    return { index, ...this.points[index] };
  }

  // What the drawing holds around its plot when it is `w` wide (barFrame), with the values and the reference lines of this chart.
  private frame(w: number): BarFrameWithValues {
    const values = this.points.map((p) => p.value ?? 0);
    const refs = this.references ?? [];
    const frame = barFrame({
      labels: this.points.map((p) => p.label),
      values: [...values, ...refs.map((r) => r.value)],
      below: this.labels !== 'none',
      w,
      height: this.height,
      fmt: this.fmt,
      padding: 0.35,
    });
    return { ...frame, values };
  }

  // The drawing is taller by what the names of the categories need beyond the usual room, so long names never take the height of the plot.
  protected override get plotSize(): [number, number] {
    const [w, plotH] = super.plotSize;
    if (!w || !this.points.length) {
      return [w, plotH];
    }
    const { bottom, usual } = this.frame(w);
    return [w, plotH + bottom - usual];
  }

  protected valueText(v: number): string {
    return formatValue(v, { ...this.fmt, compact: Math.abs(v) >= 10000 });
  }

  // The reference lines from `from` to `to`, whose labels keep clear of `marks`, and the boxes that the notes keep clear of.
  protected drawReferences(y: (v: number) => number, [from, to]: readonly [number, number], marks: readonly Box[]): { lines: VNode[]; boxes: Box[] } {
    const lines = (this.references ?? []).map((r) => ({
      at: y(r.value),
      from,
      to,
      text: `${r.label}, ${this.valueText(r.value)}`,
      variant: r.variant,
    }));
    return {
      lines: lines.map(({ text, ...line }) => referenceLine({ ...line, axis: 'y', label: text, taken: marks })),
      boxes: labelBoxes({ references: lines, marks }),
    };
  }

  // The indexes of the bars that have a value label wanted.
  private wantedValues(values: readonly number[]): number[] {
    const top = Math.max(...values);
    return this.points
      .map((_, i) => i)
      .filter((i) => this.labels === 'all' || (this.labels === 'auto' && (this.points.length <= 6 || nth(values, i) === top)));
  }

  protected override renderPlot(w: number, plotH: number): VNode | null {
    const pts = this.points;
    if (!pts.length) {
      return null;
    }
    const f = this.frame(w);
    const { values, ticks, fmtTick, left, x, bottom } = f;
    const y = linearScale([nth(ticks, 0), nth(ticks, -1)], [plotH - bottom, 24]);
    const wanted = this.wantedValues(values);
    // A value shows over its bar unless it would touch the value of a taller bar.
    const valueLabels = wanted.map((i) => ({
      x: keepInside(x.center(i), this.valueText(nth(values, i)), [left, w]),
      y: nth(values, i) >= 0 ? y(nth(values, i)) - 6 : y(nth(values, i)) + 14,
      text: this.valueText(nth(values, i)),
      priority: Math.abs(nth(values, i)),
    }));
    const kept = keepValuesClear(valueLabels);
    const shown = new Set(wanted.filter((_, k) => kept[k]));
    // The label of a reference line keeps clear of the bars and of the value labels that show. An annotation keeps clear of those and of the labels of the reference lines.
    const marks = [
      ...values.map((v, i) => barBox({ center: x.center(i), mark: x.mark, zero: y(0), end: y(v) })),
      ...labelBoxes({ values: valueLabels.filter((_, k) => kept[k]) }),
    ];
    const references = this.drawReferences(y, [left, w], marks);
    const taken = [...marks, ...references.boxes];
    return (
      <Fragment>
        {ticks.map((t) => this.renderTick(t, y(t), left, w, fmtTick(t)))}
        {references.lines}
        {pts.map((p, i) => this.renderBar(i, f, w, plotH, y, shown.has(i)))}
        <g pointer-events="none">{(this.annotations ?? []).map((a) => this.renderAnnotation(a, f, y, w, plotH, taken))}</g>
      </Fragment>
    );
  }

  private renderTick(t: number, py: number, left: number, w: number, text: string): VNode {
    return (
      <Fragment>
        <line
          class={t === 0 ? 'cf-chart-axis__baseline' : 'cf-chart-axis__grid'}
          x1={left}
          x2={w}
          y1={Math.round(py) + 0.5}
          y2={Math.round(py) + 0.5}
        ></line>
        <text class="cf-chart-axis__tick" x={left - 8} y={py} dy="0.32em" text-anchor="end">
          {text}
        </text>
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
    if (active) {
      this.anchor = { x: x.center(i), y: showValue && v >= 0 ? top - 22 : top };
    }
    const text = this.valueText(v);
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
        <path
          class={`cf-bar-chart__bar cf-bar-chart__bar--s${this.color || 0} ${active ? 'cf-bar-chart__bar--active' : ''}`}
          d={barPath(boxX, top, x.mark, height, { down: v < 0 })}
          pointer-events="none"
        ></path>
        {showValue ? (
          <text
            class="cf-chart-axis__value"
            x={keepInside(x.center(i), text, [left, w])}
            y={v >= 0 ? top - 6 : top + height + 14}
            text-anchor="middle"
            pointer-events="none"
          >
            {text}
          </text>
        ) : null}
        {categoryText({ lines: names.lines[i] ?? null, x: nth(names.xs, i), y: plotH - bottom + (negative ? 38 : 22), active, turned: names.turned })}
      </Fragment>
    );
  }

  private renderAnnotation(
    a: CategoryNote,
    f: BarFrameWithValues,
    y: (v: number) => number,
    w: number,
    plotH: number,
    taken: ReturnType<typeof labelBoxes>,
  ): VNode | null {
    const i = this.points.findIndex((p) => p.label === a.label);
    if (i < 0) {
      return null;
    }
    return chartAnnotation({
      x: f.x.center(i),
      y: holdOfBar(y(0), y(nth(f.values, i))),
      text: a.text,
      bounds: [f.left, 0, w, plotH - f.bottom],
      taken,
    });
  }
}
