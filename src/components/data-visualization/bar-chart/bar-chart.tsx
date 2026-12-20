// Implements components/bar-chart/spec.md, spec version 0.1.0. Renders the css-elements chart axis, tooltip, data
// table, and bar chart classes inside its shadow root.
import { Component, Element } from '@stencil/core';
import { CfBarChartBase } from '../../../shared/bar-chart/bar-chart-base';

/**
 * A chart that compares one value across categories as vertical bars. `references` is [{ value, label, variant }] and
 * draws a reference line for each. `annotations` is [{ label, text }] and labels the bar of the category with that label.
 *
 * @fires cf-point-focus - When a bar becomes the active reading, by pointer or keyboard. detail: { index, label, value }.
 * @part figure - The figure that holds the plot, the summary, and the data table.
 * @part plot - The focusable plot area.
 * @part reference-line - A reference line.
 * @part annotation - An annotation.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'cf-bar-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    '../reference-line/reference-line.css',
    '../chart-annotation/chart-annotation.css',
    'bar-chart.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'bar-chart.host.css',
  ],
  shadow: true,
})
export class CfBarChart extends CfBarChartBase {
  @Element() host!: HTMLElement;
}
