// Implements components/line-chart/spec.md, spec version 0.1.0. Renders the css-elements chart axis, tooltip, data
// table, legend, and line chart classes inside its shadow root. As small charts it nests one cf-line-chart for each series.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { headingTag } from '../../../shared/heading';
import { CfLineChartBase } from '../../../shared/line-chart/line-chart-base';
import type { LineSeries } from '../../../shared/line-chart/line-chart.types';
import { MAX_SINGLE, notesOf, sharedRange } from './line-chart.helpers';

/**
 * A chart that shows one or more series over time as lines. `series` is [{ key, label }]. `data` is
 * [{ date: '2026-10-01', values: { [key]: number } }], in date order. A series takes the categorical color of its
 * position in `series`, or of its `slot` (1 to 8) when it has one, so a series keeps its color when others are removed.
 * A series with `plan: true` is a plan, a target or a forecast: its line is dashed, in a neutral color, with no label at its end.
 * `references` is [{ value, label, variant }] and draws a reference line for each; `reference` is one of them. `annotations`
 * is [{ date, series, text }] and labels the point of a series at a date. `min` and `max` fix the ends of the value axis, so several charts can share one scale.
 * With more than 4 series, or with `layout` set to `multiples`, each series gets a small chart of its own, with its name as a heading, and all of them share one scale.
 *
 * @fires cf-point-focus - When a date becomes the active reading, by pointer or keyboard. detail: { index, date, values }.
 * @part figure - The figure that holds the legend, the plot, the summary, and the data table.
 * @part legend - The legend of 2 or more series.
 * @part plot - The focusable plot area.
 * @part reference-line - A reference line.
 * @part annotation - An annotation.
 * @part tooltip - The tooltip.
 * @part table - The data table below, which opens and closes.
 * @part panel - One small chart with its heading.
 * @part title - The heading of a small chart: the name of its series.
 * @part panel-chart - The line chart of one panel.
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
    '../../../shared/chart-data-table.css',
    '../reference-line/reference-line.css',
    '../chart-annotation/chart-annotation.css',
    'line-chart.css',
    '../../../shared/skeleton-shape.css',
    'line-chart.host.css',
  ],
  shadow: true,
})
export class CfLineChart extends CfLineChartBase {
  @Element() host!: HTMLElement;

  /** One chart with all series, or a small chart for each: auto (one chart for up to 4 series), single, or multiples. */
  @Prop({ reflect: true }) layout: 'auto' | 'single' | 'multiples' = 'auto';
  /** The level of the headings of the small charts, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 3;

  private get multiples(): boolean {
    return this.layout === 'multiples' || (this.layout !== 'single' && this.series.length > MAX_SINGLE);
  }

  private renderPanel(s: LineSeries, index: number, [min, max]: [number | undefined, number | undefined]): VNode {
    const Heading = headingTag(this.headingLevel);
    return (
      <div part="panel" class="cf-line-chart__panel">
        <Heading part="title" class="cf-line-chart__title">
          {s.label}
        </Heading>
        <cf-line-chart
          part="panel-chart"
          layout="single"
          label={`${s.label}, ${this.label}`}
          format={this.format}
          unit={this.unit}
          size={this.size}
          hideTable={this.hideTable}
          dateLabel={this.dateLabel}
          min={min}
          max={max}
          references={this.allReferences}
          annotations={notesOf(this.annotations ?? [], this.series, index)}
          series={[{ ...s, slot: this.slotOf(s, index) }]}
          data={this.data}
        ></cf-line-chart>
      </div>
    );
  }

  override renderLoaded(): VNode {
    if (!this.multiples) {
      return super.renderLoaded();
    }
    const range = sharedRange(this.dates, { series: this.series, marks: this.allReferences.map((r) => r.value), min: this.min, max: this.max });
    return (
      <figure class={this.figureClass} part="figure" aria-label={this.label || undefined}>
        <div class="cf-line-chart__panels">{this.series.map((s, i) => this.renderPanel(s, i, range))}</div>
        {this.summary ? <figcaption class="cf-chart-axis__summary">{this.summary}</figcaption> : null}
      </figure>
    );
  }
}
