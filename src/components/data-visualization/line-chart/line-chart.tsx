// Implements components/line-chart/spec.md, spec version 0.1.0. Renders the css-elements chart axis, tooltip, data
// table, legend, and line chart classes inside its shadow root.
import { Component, Element } from '@stencil/core';
import { CfLineChartBase } from '../../../shared/line-chart/line-chart-base';

/**
 * A chart that shows one or more series over time as lines. `series` is [{ key, label }]. `data` is
 * [{ date: '2026-10-01', values: { [key]: number } }], in date order. A series takes the categorical color of its
 * position in `series`, or of its `slot` (1 to 8) when it has one, so a series keeps its color when others are removed.
 * `references` is [{ value, label, variant }] and draws a reference line for each; `reference` is one of them. `annotations`
 * is [{ date, series, text }] and labels the point of a series at a date. `min` and `max` fix the ends of the value axis, so several charts can share one scale.
 *
 * @fires cf-point-focus - When a date becomes the active reading, by pointer or keyboard. detail: { index, date, values }.
 * @part figure - The figure that holds the legend, the plot, the summary, and the data table.
 * @part legend - The legend of 2 or more series.
 * @part plot - The focusable plot area.
 * @part reference-line - A reference line.
 * @part annotation - An annotation.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'cf-line-chart',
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
    'line-chart.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'line-chart.host.css',
  ],
  shadow: true,
})
export class CfLineChart extends CfLineChartBase {
  @Element() host!: HTMLElement;
}
