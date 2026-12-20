import { Component, Element, Event, Fragment, Prop, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { CfChart } from '../../../shared/chart';
import { formatValue } from '../../../shared/chart.helpers';
import type { ChartPoint, ChartReading, ChartRow } from '../../../shared/chart.helpers';
import { applyDefaults } from '../../../shared/defaults';
import { CIRCLE_HEIGHTS, circleOf, circleRings, circleTexts, spokeUnder } from '../../../shared/chart-parts/chart-parts';
import type { Circle } from '../../../shared/chart-parts/chart-parts.circle';
import { linePath, patternOf, standsAlone } from './radial-line-chart.helpers';
import type { RadialLinePointFocus, RadialLineSeries } from './radial-line-chart.types';
import { textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { series: [] as RadialLineSeries[] };
const DOT = 5;
const COLORS = 8;

/**
 * A chart that compares cycles, such as the months of this year and of last year, with one closed line for each around a circle. The first category
 * is at the top, and the others follow clockwise. `series` is [{ key, label }], and `data` is [{ label, values: { [key]: number } }], one row for each
 * category. A line is broken where a value is missing.
 *
 * @fires cf-point-focus - When a category becomes the active reading, by pointer or keyboard. detail: { index, label, values }.
 * @part figure - The figure that holds the legend, the plot, the summary, and the data table.
 * @part legend - The names of the lines, when there are two or more.
 * @part plot - The focusable plot area.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'cf-radial-line-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../data-display/legend/legend.css',
    '../chart-axis/chart-axis.css',
    '../../../shared/chart-circle.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    'radial-line-chart.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'radial-line-chart.host.css',
  ],
  shadow: true,
})
export class CfRadialLineChart extends CfChart {
  @Element() host!: HTMLElement;

  /** The lines to draw, each with its name and the key of its values in each row. */
  @Prop({ mutable: true }) series: RadialLineSeries[] = [];
  /** The name of the column of categories in the table of the data. Without it, the text `category` of the language of the page: "Category" in English. */
  @Prop() categoryLabel?: string;
  /** When a category becomes the active reading, by pointer or keyboard. detail: { index, label, values }. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<RadialLinePointFocus>;

  protected override kind: TextKey = 'radialLineChart';

  override componentWillRender(): void {
    applyDefaults<CfRadialLineChart>(this, DEFAULTS);
    super.componentWillRender();
  }

  override get height(): number {
    return CIRCLE_HEIGHTS[this.size] ?? CIRCLE_HEIGHTS.md;
  }
  private get rows(): ChartRow[] {
    return this.data ?? [];
  }
  private cellOf(row: ChartRow, { key }: RadialLineSeries): number | null {
    const value = row.values?.[key];
    return typeof value === 'number' && Number.isFinite(value) ? value : null;
  }
  private cellText(row: ChartRow, one: RadialLineSeries): string {
    return formatValue(this.cellOf(row, one), this.fmt);
  }

  protected override get points(): ChartPoint[] {
    return this.rows.map(({ label }) => ({ label: label ?? '', value: null }));
  }
  protected override get tableColumns(): string[] {
    return [this.categoryLabel ?? textOf(this.host, 'category'), ...this.series.map(({ label }) => label)];
  }
  protected override get tableRows(): string[][] {
    return this.rows.map((row) => [row.label ?? '', ...this.series.map((one) => this.cellText(row, one))]);
  }

  protected override reading(i: number = this.active): ChartReading | null {
    const row = this.rows[i];
    return row ? { label: row.label ?? '', value: this.series.map((one) => `${one.label} ${this.cellText(row, one)}`).join(', ') } : null;
  }

  override componentDidRender(): void {
    super.componentDidRender();
    const row = this.activeChanged() ? this.rows[this.active] : undefined;
    if (row) {
      this.cfPointFocus.emit({
        index: this.active,
        label: row.label ?? '',
        values: Object.fromEntries(this.series.map((one) => [one.key, this.cellOf(row, one)])),
      });
    }
  }

  private colorClass({ slot }: RadialLineSeries, place: number): string {
    return `cf-radial-line-chart__series--s${slot ?? (place % COLORS) + 1}`;
  }

  // The same line as in the plot, color and pattern, beside the name of its series.
  private renderKey(one: RadialLineSeries, place: number): VNode {
    return (
      <svg class={`cf-radial-line-chart__key ${this.colorClass(one, place)}`} width="26" height="12" viewBox="0 0 26 12" aria-hidden="true">
        <path class={`cf-radial-line-chart__line cf-radial-line-chart__line--${patternOf(place)}`} d="M0,6L26,6"></path>
      </svg>
    );
  }

  protected override renderLegend(): VNode | null {
    return this.series.length < 2 ? null : (
      <ul class="cf-legend" part="legend" role="list" aria-label={textOf(this.host, 'series')}>
        {this.series.map((one, place) => (
          <li class="cf-legend__item">
            {this.renderKey(one, place)}
            <span class="cf-legend__label">{one.label}</span>
          </li>
        ))}
      </ul>
    );
  }

  protected override renderTooltip(): VNode | null {
    const row = this.rows[this.active];
    return row ? (
      <div class="cf-chart-tooltip" part="tooltip" aria-hidden="true">
        <span class="cf-chart-tooltip__label">{row.label}</span>
        {this.series.map((one, place) => (
          <div class="cf-radial-line-chart__tooltip-row">
            {this.renderKey(one, place)}
            <span class="cf-chart-tooltip__value">{this.cellText(row, one)}</span>
            <span class="cf-chart-tooltip__label">{one.label}</span>
          </div>
        ))}
      </div>
    ) : null;
  }

  protected override renderPlot(w: number, plotH: number): VNode | null {
    const { rows, series } = this;
    if (!rows.length) {
      return null;
    }
    const lines = series.map((one) => rows.map((row) => this.cellOf(row, one)));
    const circle = circleOf({ w, h: plotH, labels: rows.map(({ label }) => label ?? ''), values: lines.flat(), fmt: this.fmt });
    if (this.active >= 0) {
      const [x, y] = circle.at(this.active, Math.max(circle.hole, ...lines.map((line) => circle.radius(line[this.active] ?? 0))));
      this.anchor = { x, y };
    }
    const pick = (event: PointerEvent): void => {
      this.active = spokeUnder(this.host, event, circle);
    };
    return (
      <Fragment>
        {circleRings(circle)}
        {circle.labels.map(({ shown }, i) => (shown || i === this.active ? this.renderSpoke(circle, i) : null))}
        {series.map((one, place) => this.renderLine(circle, lines[place] ?? [], [one, place]))}
        {circleTexts(circle, this.active)}
        <rect class="cf-chart-axis__hit" x="0" y="0" width={w} height={plotH} onPointerMove={pick} onPointerDown={pick}></rect>
      </Fragment>
    );
  }

  private renderSpoke({ at, hole, outer }: Circle, i: number): VNode {
    const [[x1, y1], [x2, y2]] = [at(i, hole), at(i, outer)];
    return (
      <line
        class={`cf-radial-line-chart__spoke ${i === this.active ? 'cf-radial-line-chart__spoke--active' : ''}`}
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
      ></line>
    );
  }

  private renderLine(circle: Circle, values: readonly (number | null)[], [one, place]: readonly [RadialLineSeries, number]): VNode {
    return (
      <g class={this.colorClass(one, place)} pointer-events="none">
        <path class={`cf-radial-line-chart__line cf-radial-line-chart__line--${patternOf(place)}`} d={linePath(circle, values)}></path>
        {values.map((value, i) => {
          if (value === null || (i !== this.active && !standsAlone(values, i))) {
            return null;
          }
          const [cx, cy] = circle.at(i, circle.radius(value));
          return <circle class="cf-radial-line-chart__dot" cx={cx} cy={cy} r={DOT}></circle>;
        })}
      </g>
    );
  }
}
