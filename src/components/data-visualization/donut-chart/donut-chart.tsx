// Implements components/donut-chart/spec.md, spec version 0.1.0. Renders the css-elements chart axis, tooltip, data
// table, legend, and donut chart classes inside its shadow root.
import { Component, Element } from '@stencil/core';
import { CfDonutChartBase } from '../../../shared/donut-chart/donut-chart-base';

/**
 * A chart that shows parts of a whole as a ring, with the total at the center and a legend that lists each part's
 * name, value, and share. More than 6 parts fold the smallest into "Other".
 *
 * @fires cf-point-focus - When a part becomes the active reading, by pointer or keyboard. detail: { index, label, value, share }.
 * @part figure - The figure that holds the ring, the legend, the summary, and the data table.
 * @part plot - The focusable ring.
 * @part legend - The list of parts with values and shares.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'cf-donut-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../data-display/legend/legend.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    'donut-chart.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'donut-chart.host.css',
  ],
  shadow: true,
})
export class CfDonutChart extends CfDonutChartBase {
  @Element() host!: HTMLElement;
}
