// Implements components/throughput-chart/spec.md, spec version 0.1.0. Renders the css-elements chart axis, tooltip,
// data table, legend, and throughput chart classes inside its shadow root.
import { Component, Element, Prop } from '@stencil/core';
import type { FormatOptions } from '../../../shared/chart.helpers';
import { CfBarLineChartBase } from '../../../shared/combo-chart/bar-line-chart-base';
import type { BarLinePart, BarLineRow } from '../../../shared/combo-chart/combo-chart.types';
import { axisText, longText, throughputRows, throughputSeries } from './throughput-chart.helpers';
import { languageOf, textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';
import type { Printable } from '../../../shared/printable';

/**
 * A chart that shows the items completed in each week as columns, with a rolling average line on the same scale.
 * `data` is [{ label, value }], one row for each week, in date order. A label of the form `2026-09-07` is read as the
 * first day of the week and shown as "Sep 7" on the axis and "Week of September 7, 2026" in the tooltip and table.
 * `averageWeeks` is the number of weeks in the average. The average starts at the week that has that many weeks of data.
 *
 * @fires cf-point-focus - When a week becomes the active reading, by pointer or keyboard. detail: { index, label, values }.
 * @part figure - The figure that holds the legend, the plot, the summary, and the data table.
 * @part legend - The key to the weekly count and the average.
 * @part plot - The focusable plot area.
 * @part annotation - A note at a mark.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'cf-throughput-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../data-display/legend/legend.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    '../chart-annotation/chart-annotation.css',
    'throughput-chart.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'throughput-chart.host.css',
  ],
  shadow: true,
})
export class CfThroughputChart extends CfBarLineChartBase {
  @Element() host!: HTMLElement;

  /** How many weeks the rolling average covers. */
  @Prop() averageWeeks = 4;
  /** The name of the item column in the table of the data. Without it, the text `itemsCompleted` of the language of the page: "Items completed" in English. */
  @Prop() itemLabel?: string;
  /** The name of the week column in the table of the data. */
  protected override get categoryWord(): string {
    return textOf(this.host, 'week');
  }

  protected override kind: TextKey = 'throughputChart';

  protected override get prefix(): string {
    return 'cf-throughput-chart';
  }

  // The average can have a decimal place; whole counts stay whole.
  protected override get fmt(): FormatOptions {
    return { format: this.format, unit: this.unit, digits: 1 };
  }

  protected override get seriesList(): BarLinePart[] {
    return throughputSeries(this.itemLabel ?? textOf(this.host, 'itemsCompleted'), this.averageWeeks, languageOf(this.host));
  }
  protected override get rows(): BarLineRow[] {
    return throughputRows(this.data ?? [], this.averageWeeks);
  }
  protected override axisText(label: Printable): string {
    return axisText(label, languageOf(this.host));
  }
  protected override longText(label: Printable): string {
    return longText(label, languageOf(this.host));
  }
}
