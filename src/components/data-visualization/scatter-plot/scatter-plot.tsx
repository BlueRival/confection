// Implements components/scatter-plot/spec.md, spec version 0.1.0. Renders the css-elements chart axis, tooltip, data
// table, legend, reference line, chart annotation, and scatter plot classes inside its shadow root.
import { Component, Element } from '@stencil/core';
import { CfScatterPlotBase } from '../../../shared/scatter-plot/scatter-plot-base';

/**
 * A chart that plots each item by two numbers. `data` is [{ label, x, y, series }]. `series` is [{ key, label, color }],
 * at most 3: each takes a color and a marker shape (circle, square, triangle). A 4th group and every group after it is
 * drawn together as "Other" in the neutral color with a diamond. Marks that share a group share a color and a shape.
 *
 * @part figure - The figure that holds the legend, the plot, the summary, and the data table.
 * @part legend - The legend of 2 or more groups.
 * @part plot - The focusable plot area.
 * @part tooltip - The tooltip.
 * @part table - The data table below, which opens and closes.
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
    '../../../shared/chart-axis.css',
    '../../../shared/chart-tooltip.css',
    '../../../shared/chart-data-table.css',
    '../../../shared/reference-line.css',
    '../../../shared/chart-annotation.css',
    'scatter-plot.css',
    '../../../shared/skeleton-shape.css',
    '../../../shared/chart-empty.css',
    'scatter-plot.host.css',
  ],
  shadow: true,
})
export class CfScatterPlot extends CfScatterPlotBase {
  @Element() host!: HTMLElement;
}
