// Implements components/area-chart/spec.md, spec version 0.1.0. Extends the line chart: one series drawn as a line with
// the area under it filled, on an axis that starts at zero.
import { Component, Element, Prop } from '@stencil/core';
import { CfLineChartBase } from '../../../shared/line-chart/line-chart-base';
import type { TextKey } from '../../../shared/language/english';

/**
 * A chart that shows the size of one series over time as a filled area. `series` is [{ key, label }] and holds one
 * series; any further series are ignored. `data` is [{ date: '2026-10-01', values: { [key]: number } }], in date order.
 *
 * @fires cf-point-focus - When a date becomes the active reading, by pointer or keyboard. detail: { index, date, values }.
 * @part figure - The figure that holds the plot, the summary, and the data table.
 * @part plot - The focusable plot area.
 * @part reference-line - A reference line.
 * @part annotation - An annotation.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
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
    '../chart-data-table/chart-data-table.css',
    '../reference-line/reference-line.css',
    '../chart-annotation/chart-annotation.css',
    '../line-chart/line-chart.css',
    'area-chart.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'area-chart.host.css',
  ],
  shadow: true,
})
export class CfAreaChart extends CfLineChartBase {
  @Element() host!: HTMLElement;

  /** Fills the area under the line. The area chart always fills it. */
  @Prop({ mutable: true }) override area = true;

  protected override kind: TextKey = 'areaChart';

  override componentWillRender(): void {
    super.componentWillRender();
    this.area = true;
    if ((this.series?.length ?? 0) > 1) {
      this.series = this.series.slice(0, 1);
    }
  }
}
