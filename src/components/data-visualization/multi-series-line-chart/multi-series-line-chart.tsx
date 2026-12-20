// Implements components/multi-series-line-chart/spec.md, spec version 0.2.0. Renders the css-elements multi-series line
// chart layout and nests `cf-line-chart` inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import type { ChartRow } from '../../../shared/chart.helpers';
import { headingTag } from '../../../shared/heading';
import { CfSkeletonElement } from '../../../shared/skeleton';
import type { LineSeries } from '../../../shared/line-chart/line-chart.types';
import { MAX_SINGLE, sharedRange } from './multi-series-line-chart.helpers';
import type { NumberFormat, Size } from '../../../shared/setting-types';

/**
 * A multi-series line chart compares up to 4 series over time in one line chart, and shows a row of small line charts,
 * one for each series, when there are more. The label, format, size, summary, and the ends of the value axis are
 * attributes. `series` is [{ key, label }] and `data` is [{ date: '2026-10-01', values: { [key]: number } }], as in
 * `cf-line-chart`. In small multiples every panel keeps the color of its series and shares one value range.
 *
 * @part base - The chart, or the grid of panels.
 * @part chart - The line chart, when there is one chart.
 * @part panel - One panel of small multiples.
 * @part title - The name of the series, above a panel.
 * @part panel-chart - The line chart of one panel.
 */
@Component({
  tag: 'cf-multi-series-line-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'multi-series-line-chart.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'multi-series-line-chart.host.css',
  ],
  shadow: true,
})
export class CfMultiSeriesLineChart extends CfSkeletonElement {
  @Element() host!: HTMLElement;

  protected override skeletonKind = 'area' as const;

  /** The accessible name of the item, read by a screen reader. */
  @Prop() label = '';
  /** How a value is written: as a number, a percent, or an amount of money. */
  @Prop() format: NumberFormat = 'number';
  /** The height of each chart: sm, md, or lg. */
  @Prop({ reflect: true }) size: Size = 'md';
  /** One sentence that says what the content shows. */
  @Prop() summary = '';
  /** The lowest value of the value axis. */
  @Prop() min?: number;
  /** The highest value of the value axis. */
  @Prop() max?: number;
  /** One chart with all series, or a grid of small charts: auto (one chart for up to 4 series), single, or multiples. */
  @Prop({ reflect: true }) layout: 'auto' | 'single' | 'multiples' = 'auto';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 3;
  /** The series to draw, each with its name and values. */
  @Prop() series: LineSeries[] = [];
  /** The data to draw, as a list of rows. */
  @Prop() data: ChartRow[] = [];

  private get multiples(): boolean {
    return this.layout === 'multiples' || (this.layout !== 'single' && (this.series ?? []).length > MAX_SINGLE);
  }

  private renderPanel(s: LineSeries, index: number, min: number | undefined, max: number | undefined): VNode {
    const Heading = headingTag(this.headingLevel);
    return (
      <div part="panel" class="cf-multi-series-line-chart__panel">
        <Heading part="title" class="cf-multi-series-line-chart__title">
          {s.label}
        </Heading>
        <cf-line-chart
          part="panel-chart"
          label={`${s.label}, ${this.label}`}
          format={this.format}
          size={this.size}
          min={min}
          max={max}
          series={[{ key: s.key, label: s.label, slot: s.slot ?? index + 1 }]}
          data={this.data}
        ></cf-line-chart>
      </div>
    );
  }

  renderLoaded(): VNode {
    const series = this.series ?? [];
    if (!this.multiples) {
      return (
        <cf-line-chart
          part="chart"
          label={this.label}
          format={this.format}
          size={this.size}
          summary={this.summary || undefined}
          min={this.min}
          max={this.max}
          series={series}
          data={this.data}
        ></cf-line-chart>
      );
    }
    const [min, max] = sharedRange(this.data ?? [], series, this.min, this.max);
    return (
      <div part="base" class="cf-multi-series-line-chart">
        {series.map((s, index) => this.renderPanel(s, index, min, max))}
      </div>
    );
  }
}
