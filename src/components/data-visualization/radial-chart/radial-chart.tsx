import { Component, Element, Fragment, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfRowChart } from '../../../shared/chart';
import { formatValue } from '../../../shared/chart.helpers';
import type { ChartPoint, ChartReading, ChartRow } from '../../../shared/chart.helpers';
import { applyDefaults } from '../../../shared/defaults';
import { CIRCLE_HEIGHTS, circleOf, circleRings, circleTexts, spokeUnder } from '../../../shared/chart-parts/chart-parts';
import type { Circle } from '../../../shared/chart-parts/chart-parts.circle';
import { partsOf, valueIn } from './radial-chart.helpers';
import { radialBars, radialKey, radialLine, radialSpokes } from './radial-chart.parts';
import type { RadialPart, RadialSeries, RadialType } from './radial-chart.types';
import { textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { series: [] as RadialSeries[] };

/**
 * A chart of a cycle, such as the hours of a day or the months of a year, with bars and lines around a circle. The first category is at the top, and the others
 * follow clockwise. `data` is [{ label, value }]. With `series`, [{ key, label, type, color }], a row is [{ label, values: { [key]: number } }], and each series is
 * drawn as its `type` says: bar or line. A bar is left out and a line is broken where a value is missing.
 *
 * @part figure - The figure that holds the legend, the plot, the summary, and the data table.
 * @part legend - The names of the series, when there are two or more.
 * @part plot - The focusable plot area.
 * @part tooltip - The tooltip.
 * @part table - The data table below, which opens and closes.
 */
@Component({
  tag: 'cf-radial-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../data-display/legend/legend.css',
    '../../../shared/chart-axis.css',
    '../../../shared/chart-circle.css',
    '../../../shared/chart-tooltip.css',
    '../../../shared/chart-data-table.css',
    'radial-chart.css',
    '../../../shared/skeleton-shape.css',
    'radial-chart.host.css',
  ],
  shadow: true,
})
export class CfRadialChart extends CfRowChart {
  @Element() host!: HTMLElement;

  /** How a series is drawn that does not say it itself, and the values of a chart without series: bar or line. */
  @Prop({ reflect: true }) type: RadialType = 'bar';
  /** The series to draw, each with its key in the values of a row, its name, its type (bar or line) and its color (1 to 8). Without series, each row has one value. */
  @Prop({ mutable: true }) series: RadialSeries[] = [];
  /** The color of a chart without series, from 1 to 8. */
  @Prop() color = 1;
  /** The name of the column of categories in the table of the data. Without it, the text `category` of the language of the page: "Category" in English. */
  @Prop() categoryLabel?: string;
  /** The name of the column of values in the table of a chart without series. Without it, the text `value` of the language of the page: "Value" in English. */
  @Prop() valueLabel?: string;

  protected override kind: TextKey = 'radialChart';

  override componentWillRender(): void {
    applyDefaults<CfRadialChart>(this, DEFAULTS);
    super.componentWillRender();
  }

  override get height(): number {
    return CIRCLE_HEIGHTS[this.size] ?? CIRCLE_HEIGHTS.md;
  }
  private get rows(): ChartRow[] {
    return this.data ?? [];
  }
  private get parts(): RadialPart[] {
    return partsOf(this.series, this.type, this.color);
  }
  private cellText(row: ChartRow, { key }: RadialPart): string {
    return formatValue(valueIn(row, key), this.fmt);
  }

  protected override get points(): ChartPoint[] {
    const { parts } = this;
    return this.rows.map((row) => ({
      label: row.label ?? '',
      ...(this.series.length === 0 ? { value: valueIn(row, '') } : { values: Object.fromEntries(parts.map(({ key }) => [key, valueIn(row, key)])) }),
    }));
  }
  protected override get tableColumns(): string[] {
    const { host, series, categoryLabel, valueLabel } = this;
    const names = series.length === 0 ? [valueLabel ?? textOf(host, 'value')] : series.map(({ label }) => label);
    return [categoryLabel ?? textOf(host, 'category'), ...names];
  }
  protected override get tableRows(): string[][] {
    const { parts } = this;
    return this.rows.map((row) => [row.label ?? '', ...parts.map((part) => this.cellText(row, part))]);
  }

  protected override reading(i: number = this.active): ChartReading | null {
    const row = this.rows[i];
    return row ? { label: row.label ?? '', value: this.parts.map((part) => `${part.label} ${this.cellText(row, part)}`.trim()).join(', ') } : null;
  }

  protected override renderLegend(): VNode | null {
    const { parts } = this;
    return parts.length < 2 ? null : (
      <ul class="cf-legend" part="legend" role="list" aria-label={textOf(this.host, 'series')}>
        {parts.map((part) => (
          <li class="cf-legend__item">
            {radialKey(part)}
            <span class="cf-legend__label">{part.label}</span>
          </li>
        ))}
      </ul>
    );
  }

  protected override renderTooltip(): VNode | null {
    const row = this.rows[this.active];
    if (!row || this.series.length === 0) {
      return super.renderTooltip();
    }
    return (
      <div class="cf-chart-tooltip" part="tooltip" aria-hidden="true">
        <span class="cf-chart-tooltip__label">{row.label}</span>
        {this.parts.map((part) => (
          <div class="cf-radial-chart__tooltip-row">
            {radialKey(part)}
            <span class="cf-chart-tooltip__value">{this.cellText(row, part)}</span>
            <span class="cf-chart-tooltip__label">{part.label}</span>
          </div>
        ))}
        {this.renderNoteLine()}
      </div>
    );
  }

  protected override renderPlot(w: number, plotH: number): VNode | null {
    const { rows, parts, active } = this;
    if (!rows.length) {
      return null;
    }
    const valuesOf = ({ key }: RadialPart): (number | null)[] => rows.map((row) => valueIn(row, key));
    const circle = circleOf({ w, h: plotH, labels: rows.map(({ label }) => label ?? ''), values: parts.flatMap(valuesOf), fmt: this.fmt });
    if (active >= 0) {
      this.anchor = this.anchorAt(
        circle,
        parts.map((part) => valuesOf(part)[active] ?? 0),
      );
    }
    const pick = (event: PointerEvent): void => {
      this.active = spokeUnder(this.host, event, circle);
    };
    const bars = parts.filter(({ type }) => type === 'bar');
    const lines = parts.filter(({ type }) => type === 'line');
    return (
      <Fragment>
        {circleRings(circle)}
        {lines.length > 0 ? radialSpokes(circle, active) : null}
        {bars.map((part) => radialBars(circle, valuesOf(part), { part, bars: bars.length, active }))}
        {lines.map((part) => radialLine(circle, valuesOf(part), { part, active }))}
        {circleTexts(circle, active)}
        <rect class="cf-chart-axis__hit" x="0" y="0" width={w} height={plotH} onPointerMove={pick} onPointerDown={pick}></rect>
      </Fragment>
    );
  }

  // The tooltip stands at the value of the category that is farthest from the center.
  private anchorAt(circle: Circle, values: readonly number[]): { x: number; y: number } {
    const [x, y] = circle.at(this.active, Math.max(circle.hole, ...values.map((value) => circle.radius(value))));
    return { x, y };
  }
}
