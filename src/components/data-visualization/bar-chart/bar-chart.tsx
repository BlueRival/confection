// The one bar chart: bars that stand or lie, one bar for each category, several side by side, or several in one stack.
import { Component, Element, Event, Prop, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { CfChart } from '../../../shared/chart';
import { textsOfNotes } from '../../../shared/chart-notes';
import type { CategoryNote } from '../../../shared/chart-notes';
import { colorClass, formatValue, swatchClass } from '../../../shared/chart.helpers';
import type { ChartPoint, ChartReading } from '../../../shared/chart.helpers';
import type { TextKey } from '../../../shared/language/english';
import { textOf } from '../../../shared/language/language';
import type { ChartReference } from '../reference-line/reference-line.types';
import { areDates, groupsOf, lyingHeight, lyingPlot, partsOf, rowOf, uprightPlot } from './bar-chart.helpers';
import { barDrawing } from './bar-chart.parts';
import type { BarDrawing, BarFocus, BarGroup, BarPart, BarPlot, BarSeries } from './bar-chart.types';

/**
 * A chart that compares values across categories as bars. `data` is [{ label, value }]. With `series`, [{ key, label, color }], a row is
 * [{ label, values: { [key]: number } }], and its bars are side by side, or in one stack with `stacked`. A label that is a day, such as 2026-10-01, is written
 * as a date.
 *
 * @fires cf-point-focus - When a category becomes the active reading, by pointer or keyboard. detail: { index, label, value, values }.
 * @part figure - The figure that holds the legend, the plot, the summary, and the data table.
 * @part legend - The list of series.
 * @part plot - The focusable plot area.
 * @part reference-line - A reference line.
 * @part annotation - An annotation.
 * @part tooltip - The tooltip.
 * @part table - The data table below, which opens and closes.
 */
@Component({
  tag: 'cf-bar-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../../../shared/chart-data-table.css',
    '../reference-line/reference-line.css',
    '../chart-annotation/chart-annotation.css',
    '../../data-display/legend/legend.css',
    'bar-chart.css',
    '../../../shared/skeleton-shape.css',
    'bar-chart.host.css',
  ],
  shadow: true,
})
export class CfBarChart extends CfChart {
  @Element() host!: HTMLElement;

  /** Whether the bars stand (vertical) or lie, with the names of the categories at the left (horizontal). */
  @Prop({ reflect: true }) orientation: 'vertical' | 'horizontal' = 'vertical';
  /** The series to draw, each with its key in the values of a row, its name and its color. Without series, each row has one value. */
  @Prop() series: BarSeries[] = [];
  /** Puts the series of a category in one bar, one on the other, and shows their total. */
  @Prop({ reflect: true }) stacked = false;
  /** The order of the categories: none (the order of the data) or value (the largest first). */
  @Prop() sort: 'none' | 'value' = 'none';
  /** The color of the bars of a chart without series, from 1 to 8. */
  @Prop() color = 1;
  /** Which values show at the bars: auto (all where they fit, or the highest), all, or none. */
  @Prop() labels: 'auto' | 'all' | 'none' = 'auto';
  /** Reference lines to draw across the chart, each with a value and a label. */
  @Prop() references: ChartReference[] = [];
  /** Notes to place on the chart, each at a category, and at one of its series. */
  @Prop() annotations: CategoryNote[] = [];
  /** The name of the category column in the table of the data. Without it, the text `category` of the language of the page, or `date` when the labels are days. */
  @Prop() categoryLabel?: string;
  /** The name of the value column in the table of the data. Without it, the text `value` of the language of the page: "Value" in English. */
  @Prop() valueLabel?: string;

  /** When a category becomes the active reading, by pointer or keyboard. detail: { index, label, value, values }. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<BarFocus>;

  protected override kind: TextKey = 'barChart';

  private get parts(): BarPart[] {
    return partsOf(this.series ?? []);
  }

  private get groups(): BarGroup[] {
    const { data, parts, stacked, color, sort, reader } = this;
    return groupsOf({ data: data ?? [], parts, stacked, color, sort, reader });
  }

  private get drawing(): BarDrawing {
    const { parts, groups, stacked, labels, fmt } = this;
    const slots = stacked ? 1 : Math.max(1, parts.length);
    return {
      groups,
      slots,
      stacked: stacked && parts.length > 0,
      horizontal: this.orientation === 'horizontal',
      labels,
      fmt,
      references: this.references ?? [],
      annotations: this.annotations ?? [],
      height: super.height,
      row: rowOf(this.size, slots),
    };
  }

  private measured(w: number): BarPlot {
    const { drawing } = this;
    return drawing.horizontal ? lyingPlot(drawing, w) : uprightPlot(drawing, w);
  }

  protected override get points(): ChartPoint[] {
    return this.groups.map(({ label, value }) => ({ label, value }));
  }
  protected override get notes(): string[] {
    return textsOfNotes(this.annotations, this.groups, (note, { id }) => note.label === id);
  }
  protected override get tableColumns(): string[] {
    const { parts, groups, host } = this;
    const first = this.categoryLabel ?? textOf(host, areDates(groups) ? 'date' : 'category');
    if (parts.length === 0) {
      return [first, this.valueLabel ?? textOf(host, 'value')];
    }
    return [first, ...parts.map(({ label }) => label), ...(this.stacked ? [textOf(host, 'total')] : [])];
  }
  protected override get tableRows(): string[][] {
    const { parts, fmt, stacked } = this;
    return this.groups.map(({ label, value, values }) => {
      const cells = parts.map(({ key }) => formatValue(values[key] ?? null, fmt));
      return [label, ...cells, ...(parts.length === 0 || stacked ? [formatValue(value, fmt)] : [])];
    });
  }

  // Lying bars take a row for each category, so the height follows their number.
  override get height(): number {
    return this.orientation === 'horizontal' ? lyingHeight(this.drawing) : super.height;
  }

  // The drawing is taller by what the names under upright bars need beyond the usual room, so long names never take the height of the plot.
  protected override get plotSize(): [number, number] {
    const [w, plotH] = super.plotSize;
    return w && this.groups.length > 0 ? [w, this.measured(w).h] : [w, plotH];
  }

  protected override get readUnit(): TextKey {
    return this.parts.length > 0 && this.stacked ? 'unitBar' : 'unitValue';
  }

  // The reading of a category with series names each of them, and then their total when they are stacked.
  protected override reading(i: number = this.active): ChartReading | null {
    const group = this.groups[i];
    const { parts, fmt } = this;
    if (!group || parts.length === 0) {
      return super.reading(i);
    }
    const texts = parts.map(({ key, label }) => `${label} ${formatValue(group.values[key] ?? null, fmt)}`).join(', ');
    return { label: group.label, value: this.stacked ? `${texts}. ${textOf(this.host, 'total')} ${formatValue(group.value, fmt)}` : texts };
  }

  override componentDidRender(): void {
    super.componentDidRender();
    const group = this.groups[this.active];
    if (this.activeChanged() && group) {
      const { id: label, value, values } = group;
      const several = this.parts.length > 0;
      this.cfPointFocus.emit({ index: this.active, label, ...(several && !this.stacked ? {} : { value }), ...(several ? { values } : {}) });
    }
  }

  protected override renderLegend(): VNode | null {
    const { parts } = this;
    return parts.length < 2 ? null : (
      <ul class="cf-legend" part="legend" role="list" aria-label={textOf(this.host, 'series')}>
        {parts.map(({ label, color }) => (
          <li class="cf-legend__item">
            <span class={`cf-legend__swatch cf-legend__swatch--${swatchClass(color)}`} aria-hidden="true"></span>
            <span class="cf-legend__label">{label}</span>
          </li>
        ))}
      </ul>
    );
  }

  protected override renderTooltip(): VNode | null {
    const group = this.groups[this.active];
    const { parts, fmt, stacked, host } = this;
    if (!group || parts.length === 0) {
      return super.renderTooltip();
    }
    return (
      <div class="cf-chart-tooltip" part="tooltip" aria-hidden="true">
        {stacked ? <span class="cf-chart-tooltip__value">{formatValue(group.value, fmt)}</span> : null}
        <span class="cf-chart-tooltip__label">{stacked ? textOf(host, 'labelTotal', { label: group.label }) : group.label}</span>
        <div class="cf-bar-chart__tip">
          {parts.map(({ key, label, color }) => (
            <div class="cf-bar-chart__tip-row">
              <span class={`cf-bar-chart__key cf-bar-chart__key--${colorClass(color)}`}></span>
              <span>{label}</span>
              <span class="cf-bar-chart__tip-value">{formatValue(group.values[key] ?? null, fmt)}</span>
            </div>
          ))}
        </div>
        {this.renderNoteLine()}
      </div>
    );
  }

  protected override renderPlot(w: number): VNode | null {
    const { drawing } = this;
    if (drawing.groups.length === 0) {
      return null;
    }
    const { drawn, anchor } = barDrawing(drawing, this.measured(w), {
      active: this.active,
      onEnter: (i) => {
        this.active = i;
      },
    });
    this.anchor = anchor;
    return drawn;
  }
}
