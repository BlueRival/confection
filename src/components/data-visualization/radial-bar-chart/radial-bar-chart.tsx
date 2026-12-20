import { Component, Element, Event, Fragment, Prop, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { CfChart } from '../../../shared/chart';
import { barPath, formatValue } from '../../../shared/chart.helpers';
import type { ChartPoint, ChartReading } from '../../../shared/chart.helpers';
import { CIRCLE_HEIGHTS, circleOf, circleRings, circleTexts, spokeUnder } from '../../../shared/chart-parts/chart-parts';
import type { Circle } from '../../../shared/chart-parts/chart-parts.circle';
import { barWidth, hasBar, turnOf } from './radial-bar-chart.helpers';
import type { RadialBarPoint, RadialBarPointFocus } from './radial-bar-chart.types';
import { textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';

/**
 * A chart of one value for each part of a cycle, such as the hours of a day or the months of a year, with bars that go outward from an inner circle.
 * The first category is at the top, and the others follow clockwise. `data` is [{ label, value }]. A category without a value has no bar and reads
 * "No data".
 *
 * @fires cf-point-focus - When a category becomes the active reading, by pointer or keyboard. detail: { index, label, value }.
 * @part figure - The figure that holds the plot, the summary, and the data table.
 * @part plot - The focusable plot area.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'cf-radial-bar-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../chart-axis/chart-axis.css',
    '../../../shared/chart-circle.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    'radial-bar-chart.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'radial-bar-chart.host.css',
  ],
  shadow: true,
})
export class CfRadialBarChart extends CfChart {
  @Element() host!: HTMLElement;

  /** The categorical color of the bars, from 1 to 8. */
  @Prop() color = 1;
  /** The name of the column of categories in the table of the data. Without it, the text `category` of the language of the page: "Category" in English. */
  @Prop() categoryLabel?: string;
  /** The name of the column of values in the table of the data. Without it, the text `value` of the language of the page: "Value" in English. */
  @Prop() valueLabel?: string;
  /** When a category becomes the active reading, by pointer or keyboard. detail: { index, label, value }. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<RadialBarPointFocus>;

  protected override kind: TextKey = 'radialBarChart';

  override get height(): number {
    return CIRCLE_HEIGHTS[this.size] ?? CIRCLE_HEIGHTS.md;
  }
  private get categories(): RadialBarPoint[] {
    return (this.data ?? []).map(({ label, value }) => ({
      label: label ?? '',
      value: typeof value === 'number' && Number.isFinite(value) ? value : null,
    }));
  }
  protected override get points(): ChartPoint[] {
    return this.categories.map(({ label, value }) => ({ label, value }));
  }
  protected override get tableColumns(): string[] {
    return [this.categoryLabel ?? textOf(this.host, 'category'), this.valueLabel ?? textOf(this.host, 'value')];
  }
  protected override get tableRows(): string[][] {
    return this.categories.map(({ label, value }) => [label, formatValue(value, this.fmt)]);
  }

  protected override reading(i: number = this.active): ChartReading | null {
    const point = this.categories[i];
    return point ? { label: point.label, value: formatValue(point.value, this.fmt) } : null;
  }

  override componentDidRender(): void {
    super.componentDidRender();
    const point = this.activeChanged() ? this.categories[this.active] : undefined;
    if (point) {
      this.cfPointFocus.emit({ index: this.active, label: point.label, value: point.value });
    }
  }

  protected override renderPlot(w: number, plotH: number): VNode | null {
    const points = this.categories;
    if (!points.length) {
      return null;
    }
    const circle = circleOf({
      w,
      h: plotH,
      labels: points.map(({ label }) => label),
      values: points.map(({ value }) => Math.max(0, value ?? 0)),
      fmt: this.fmt,
    });
    const active = points[this.active];
    if (active) {
      const [x, y] = circle.at(this.active, circle.radius(Math.max(0, active.value ?? 0)));
      this.anchor = { x, y };
    }
    const pick = (event: PointerEvent): void => {
      this.active = spokeUnder(this.host, event, circle);
    };
    return (
      <Fragment>
        {circleRings(circle)}
        {points.map(({ value }, i) => this.renderBar(circle, value, i))}
        {circleTexts(circle, this.active)}
        <rect class="cf-chart-axis__hit" x="0" y="0" width={w} height={plotH} onPointerMove={pick} onPointerDown={pick}></rect>
      </Fragment>
    );
  }

  private renderBar(circle: Circle, value: number | null, i: number): VNode | null {
    if (!hasBar(value)) {
      return null;
    }
    const { cx, cy, hole, labels, radius } = circle;
    const mark = barWidth(hole, labels.length);
    return (
      <path
        class={`cf-radial-bar-chart__bar cf-radial-bar-chart__bar--s${this.color} ${i === this.active ? 'cf-radial-bar-chart__bar--active' : ''}`}
        d={barPath(cx - mark / 2, cy - radius(value), mark, radius(value) - hole)}
        transform={turnOf(circle, i)}
        pointer-events="none"
      ></path>
    );
  }
}
