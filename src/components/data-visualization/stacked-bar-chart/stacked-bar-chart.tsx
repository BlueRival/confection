// Implements components/stacked-bar-chart/spec.md, spec version 0.1.0. Renders the css-elements chart axis, tooltip,
// data table, legend, and stacked bar chart classes inside its shadow root.
import { Component, Element } from '@stencil/core';
import { CfStackedBarChartBase } from '../../../shared/stacked-bar-chart/stacked-bar-chart-base';

/**
 * A chart that compares totals across categories as horizontal bars split into labeled parts.
 *
 * @fires cf-point-focus - When a bar becomes the active reading, by pointer or keyboard. detail: { index, label, value, values }.
 * @part figure - The figure that holds the legend, the plot, the summary, and the data table.
 * @part legend - The list of series.
 * @part plot - The focusable plot area.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'cf-stacked-bar-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../data-display/legend/legend.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    'stacked-bar-chart.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'stacked-bar-chart.host.css',
  ],
  shadow: true,
})
export class CfStackedBarChart extends CfStackedBarChartBase {
  @Element() host!: HTMLElement;
}
