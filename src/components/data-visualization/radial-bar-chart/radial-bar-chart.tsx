import { Component, Element, Event, Fragment, Prop, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { BxChart } from '../../../shared/chart';
import { barPath, formatValue } from '../../../shared/chart.helpers';
import type { ChartPoint, ChartReading } from '../../../shared/chart.helpers';
import { CIRCLE_HEIGHTS, circleOf, circleRings, circleTexts, nearestSpoke } from '../../../shared/chart-parts/chart-parts';
import type { Circle } from '../../../shared/chart-parts/chart-parts.circle';
import { barWidth, hasBar, turnOf } from './radial-bar-chart.helpers';
import type { RadialBarPoint, RadialBarPointFocus } from './radial-bar-chart.types';

/**
 * A chart of one value for each part of a cycle, such as the hours of a day or the months of a year, with bars that go outward from an inner circle.
 * The first category is at the top, and the others follow clockwise. `data` is [{ label, value }]. A category without a value has no bar and reads
 * "No data".
 *
 * @fires bx-point-focus - When a category becomes the active reading, by pointer or keyboard. detail: { index, label, value }.
 * @part figure - The figure that holds the plot, the summary, and the data table.
 * @part plot - The focusable plot area.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'bx-radial-bar-chart',
  styleUrls: [
    '../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', '../../data-display/table/table.css',
    '../chart-axis/chart-axis.css', '../../../shared/chart-circle.css', '../chart-tooltip/chart-tooltip.css', '../chart-data-table/chart-data-table.css',
    'radial-bar-chart.css',
    '../../media/skeleton-shape/skeleton-shape.css', '../../feedback/skeleton-loader/skeleton-loader.css', 'radial-bar-chart.host.css',
  ],
  shadow: true,
})
export class BxRadialBarChart extends BxChart {
  @Element() host!: HTMLElement;

  /** The categorical color of the bars, from 1 to 8. */
  @Prop() color = 1;
  /** The name of the column of categories in the table of the data. */
  @Prop() categoryLabel = 'Category';
  /** The name of the column of values in the table of the data. */
  @Prop() valueLabel = 'Value';
  /** When a category becomes the active reading, by pointer or keyboard. detail: { index, label, value }. */
  @Event({ eventName: 'bx-point-focus', bubbles: true, composed: true, cancelable: false }) bxPointFocus!: EventEmitter<RadialBarPointFocus>;

  protected override kind = 'Radial bar chart';

  override get height(): number { return CIRCLE_HEIGHTS[this.size] ?? CIRCLE_HEIGHTS.md; }
  private get categories(): RadialBarPoint[] {
    return (this.data ?? []).map(({ label, value }) => ({ label: label ?? '', value: typeof value === 'number' && Number.isFinite(value) ? value : null }));
  }
  protected override get points(): ChartPoint[] { return this.categories.map(({ label, value }) => ({ label, value })); }
  protected override get tableColumns(): string[] { return [this.categoryLabel, this.valueLabel]; }
  protected override get tableRows(): string[][] { return this.categories.map(({ label, value }) => [label, formatValue(value, this.fmt)]); }

  protected override reading(i: number = this.active): ChartReading | null {
    const point = this.categories[i];
    return point ? { label: point.label, value: formatValue(point.value, this.fmt) } : null;
  }

  override componentDidRender(): void {
    super.componentDidRender();
    const point = this.activeChanged() ? this.categories[this.active] : undefined;
    if (point) this.bxPointFocus.emit({ index: this.active, label: point.label, value: point.value });
  }

  private pick(event: PointerEvent, { cx, cy, labels }: Circle): void {
    const box = this.host.shadowRoot?.querySelector('.bx-chart-axis__svg')?.getBoundingClientRect();
    if (box) this.active = nearestSpoke(event.clientX - box.left - cx, event.clientY - box.top - cy, labels.length);
  }

  protected override renderPlot(w: number, plotH: number): VNode | null {
    const points = this.categories;
    if (!points.length) return null;
    const circle = circleOf({ w, h: plotH, labels: points.map(({ label }) => label), values: points.map(({ value }) => value), fmt: this.fmt });
    const active = points[this.active];
    if (active) {
      const [x, y] = circle.at(this.active, circle.radius(active.value ?? 0));
      this.anchor = { x, y };
    }
    return (
      <Fragment>
        {circleRings(circle)}
        {points.map(({ value }, i) => this.renderBar(circle, value, i))}
        {circleTexts(circle, this.active)}
        <rect class="bx-chart-axis__hit" x="0" y="0" width={w} height={plotH} onPointerMove={(e: PointerEvent) => { this.pick(e, circle); }} onPointerDown={(e: PointerEvent) => { this.pick(e, circle); }}></rect>
      </Fragment>
    );
  }

  private renderBar(circle: Circle, value: number | null, i: number): VNode | null {
    if (!hasBar(value)) return null;
    const { cx, cy, hole, labels, radius } = circle;
    const mark = barWidth(hole, labels.length);
    return (
      <path class={`bx-radial-bar-chart__bar bx-radial-bar-chart__bar--s${this.color} ${i === this.active ? 'bx-radial-bar-chart__bar--active' : ''}`}
        d={barPath(cx - mark / 2, cy - radius(value), mark, radius(value) - hole)} transform={turnOf(circle, i)} pointer-events="none"></path>
    );
  }
}
