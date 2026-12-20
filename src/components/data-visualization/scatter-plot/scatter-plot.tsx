// Implements components/scatter-plot/spec.md, spec version 0.1.0. Renders the css-elements chart axis, tooltip, data
// table, legend, reference line, chart annotation, and scatter plot classes inside its shadow root.
import { Component, Element } from '@stencil/core';
import { CfScatterPlotBase } from '../../../shared/scatter-plot/scatter-plot-base';

/**
 * A chart that plots each item by two numbers. `data` is [{ id, label, x, y, group }]. `groups` is [{ key, label, slot }],
 * at most 3: each takes a color and a marker shape (circle, square, triangle). A 4th group and every group after it is
 * drawn together as "Other" in the neutral color with a diamond. Marks that share a group share a color and a shape.
 *
 * @fires cf-point-focus - When a mark becomes the active reading, by pointer or keyboard. detail: { index, ...item }, the data item with its index.
 * @part figure - The figure that holds the legend, the plot, the summary, and the data table.
 * @part legend - The legend of 2 or more groups.
 * @part plot - The focusable plot area.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 * @part reference-line - A reference line.
 * @part annotation - An annotation.
 */
@Component({
  tag: 'cf-scatter-plot',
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
    'scatter-plot.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'scatter-plot.host.css',
  ],
  shadow: true,
})
export class CfScatterPlot extends CfScatterPlotBase {
  @Element() host!: HTMLElement;
}
