// Implements components/combo-chart/spec.md, spec version 0.1.0. Renders the css-elements chart axis, tooltip, data
// table, legend, and combo chart classes inside its shadow root.
import { Component, Element } from '@stencil/core';
import { CfBarLineChartBase } from '../../../shared/combo-chart/bar-line-chart-base';
import type { TextKey } from '../../../shared/language/english';

/**
 * A chart that shows bars and lines on one value scale, such as monthly spend as bars and the budget as a line. It has
 * one value axis and never a second one. `series` is [{ key, label, type: 'bar' | 'line', slot }]. `data` is
 * [{ label, values: { [key]: number } }].
 *
 * @fires cf-point-focus - When a category becomes the active reading, by pointer or keyboard. detail: { index, label, values }.
 * @part figure - The figure that holds the legend, the plot, the summary, and the data table.
 * @part legend - The key to the bar and line series.
 * @part plot - The focusable plot area.
 * @part annotation - A note at a mark.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'cf-combo-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../data-display/legend/legend.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    '../chart-annotation/chart-annotation.css',
    'combo-chart.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'combo-chart.host.css',
  ],
  shadow: true,
})
export class CfComboChart extends CfBarLineChartBase {
  @Element() host!: HTMLElement;

  protected override kind: TextKey = 'comboChart';
}
