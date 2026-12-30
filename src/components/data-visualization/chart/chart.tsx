// The one chart of bars, lines and areas: each series says how it is drawn.
import { Component, Element, Prop, State, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfRowChart } from '../../../shared/chart';
import { formatValue, swatchClass } from '../../../shared/chart.helpers';
import type { ChartPoint, ChartReading } from '../../../shared/chart.helpers';
import { paletteStyle } from '../../../shared/chart-palette';
import { headingTag } from '../../../shared/heading';
import type { TextKey } from '../../../shared/language/english';
import { textOf } from '../../../shared/language/language';
import { areDates, groupsOf, inMultiples, kindOf, markOf, partsOf, sharedRange, tracesOf, valueText } from './chart.data';
import { linePlot, lyingHeight, lyingPlot, rowOf, uprightPlot } from './chart.plot';
import { barDrawing, lineDrawing } from './chart.parts';
import type { Drawn } from './chart.parts';
import { sparkDrawing, sparkName } from './chart.spark';
import type { ChartGroup, ChartPart, ChartSeries, Drawing, SeriesType } from './chart.types';

type Taken = 'type' | 'data' | 'format' | 'unit' | 'size' | 'hideTable' | 'hideTooltip' | 'hideAxes';
type Shared = Pick<CfChart, Taken | 'categoryLabel' | 'valueLabel' | 'references' | 'labels' | 'emphasizeLast'>;

/**
 * A chart of bars, lines and areas on one axis of values. `data` is [{ label, value }]. With `series`, [{ key, label, type, color }], a row is
 * [{ label, values: { [key]: number } }], and each series is drawn as its `type` says: bar, line or area. A label that is a day, such as 2026-10-01, is written as a
 * date. With `display="spark"` the chart is as high as a line of text and has no axes.
 *
 * @part figure - The figure that holds the legend, the plot, the summary, and the data table.
 * @part legend - The list of series.
 * @part plot - The focusable plot area.
 * @part reference-line - A reference line.
 * @part annotation - An annotation.
 * @part tooltip - The tooltip.
 * @part table - The data table below, which opens and closes.
 * @part panel - One small chart of several, with its heading.
 * @part title - The heading of a small chart: the name of its series.
 * @part panel-chart - The chart of one panel.
 * @part svg - The drawing of a chart with `display="spark"`.
 * @part expand - The button around that drawing, with `expandable`.
 * @part dialog - The dialog that the button opens.
 * @part full-chart - The full chart in the dialog.
 */
@Component({
  tag: 'cf-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../../shared/chart-axis.css',
    '../../../shared/chart-tooltip.css',
    '../../../shared/chart-data-table.css',
    '../../../shared/reference-line.css',
    '../../../shared/chart-annotation.css',
    '../../data-display/legend/legend.css',
    'chart.css',
    '../../../shared/skeleton-shape.css',
    'chart.host.css',
  ],
  shadow: true,
})
export class CfChart extends CfRowChart {
  @Element() host!: HTMLElement;

  /** How a series is drawn that does not say it itself, and the values of a chart without series: bar, line, or area. */
  @Prop({ reflect: true }) type: SeriesType = 'bar';
  /**
   * The series to draw, each with its key in the values of a row, its name, its type (bar, line, or area) and its color (1 to 8, or a severity). One with `plan` is a
   * dashed line. Without series, each row has one value.
   */
  @Prop() series: ChartSeries[] = [];
  /** Puts the bars of a category in one bar, one on the other, or the areas in bands, and shows their total. */
  @Prop({ reflect: true }) stacked = false;
  /** The direction of the bars: vertical, or horizontal with the names of the categories at the left. A chart with a line or an area is always vertical. */
  @Prop({ reflect: true }) orientation: 'vertical' | 'horizontal' = 'vertical';
  /** The order of the categories: none (the order of the data) or value (the largest first). */
  @Prop() sort: 'none' | 'value' = 'none';
  /** The color of a chart without series, from 1 to 8, or sign: one color for bars above zero, another for those below, and a sign at each value. */
  @Prop() color: number | 'sign' = 1;
  /** Which values show at the bars: auto (all where they fit, or the highest), all, or none. */
  @Prop() labels: 'auto' | 'all' | 'none' = 'auto';
  /** Draws every bar but the last in a quiet color. */
  @Prop() emphasizeLast = false;
  /** The lowest value of the value axis. A chart with a bar or an area always holds zero. */
  @Prop() min?: number;
  /** The highest value of the value axis. */
  @Prop() max?: number;
  /** The name of the category column in the table of the data. Without it, the text `category` of the language of the page, or `date` when the labels are days. */
  @Prop() categoryLabel?: string;
  /** The name of the value column in the table of the data. Without it, the text `value` of the language of the page: "Value" in English. */
  @Prop() valueLabel?: string;
  /** One chart with all series, or a small chart for each: auto (small charts for more than 4 lines), single, or multiples. */
  @Prop({ reflect: true }) layout: 'auto' | 'single' | 'multiples' = 'auto';
  /** The level of the headings of the small charts, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 3;
  /** The full chart, or spark: a small one for a line of text, a table cell or a card, with no axes, legend or table. */
  @Prop({ reflect: true }) display: 'full' | 'spark' = 'full';
  /** With `display="spark"`: a press on the small chart opens the full one in a dialog. */
  @Prop({ reflect: true }) expandable = false;
  /** With `display="spark"`: hides the chart from assistive technology, for one beside a number that says the same. */
  @Prop() decorative = false;

  // The height of the host in px, which a small chart fills.
  @State() private room = 0;
  @State() private open = false;

  override componentWillRender(): void {
    this.kind = kindOf(this.parts);
    this.skeletonKind = this.display === 'spark' ? 'line' : 'area';
    super.componentWillRender();
  }

  private readonly openFull = (): void => {
    this.open = true;
  };
  private readonly closeFull = (event: Event): void => {
    event.stopPropagation();
    this.open = false;
  };
  private readonly keepIn = (event: Event): void => event.stopPropagation();
  private readonly read = (i: number): void => {
    this.active = i;
  };

  protected override measured({ width, height }: DOMRectReadOnly): void {
    this.width = Math.floor(width);
    if (this.display === 'spark') {
      this.room = Math.floor(height);
    }
  }

  private get parts(): ChartPart[] {
    return partsOf({ series: this.series ?? [], type: this.type, stacked: this.stacked, color: this.color });
  }

  // Whether the chart draws the one value of each row.
  private get single(): boolean {
    return (this.series ?? []).length === 0;
  }

  private get totals(): boolean {
    return this.parts.some(({ stacked }) => stacked);
  }

  private get groups(): ChartGroup[] {
    const { data, parts, sort, reader } = this;
    return groupsOf({ data: data ?? [], parts, sort, reader });
  }

  private get drawing(): Drawing {
    const { parts, groups, fmt } = this;
    const bars = parts.filter(({ type }) => type === 'bar');
    const piled = bars.some(({ stacked }) => stacked);
    const slots = piled ? 1 : Math.max(1, bars.length);
    return {
      groups,
      traces: tracesOf(groups, parts),
      slots,
      stacked: piled,
      horizontal: this.orientation === 'horizontal' && bars.length === parts.length,
      labels: this.labels,
      signed: this.single && this.color === 'sign',
      emphasizeLast: this.emphasizeLast,
      fmt,
      min: this.min,
      max: this.max,
      references: this.references ?? [],
      annotations: this.annotations ?? [],
      height: super.height,
      row: rowOf(this.size, slots),
    };
  }

  private get barred(): boolean {
    return this.parts.some(({ type }) => type === 'bar');
  }

  protected override get points(): ChartPoint[] {
    const { single, totals } = this;
    return this.groups.map(({ id, label, value, values }) => ({
      label,
      at: id,
      ...(single || totals ? { value } : {}),
      ...(single ? {} : { values }),
    }));
  }
  protected override get drawsNotes(): boolean {
    return true;
  }
  protected override get drawsReferences(): boolean {
    return true;
  }
  protected override get tableColumns(): string[] {
    const { parts, groups, host, totals } = this;
    const first = this.categoryLabel ?? textOf(host, areDates(groups) ? 'date' : 'category');
    return this.single
      ? [first, this.valueLabel ?? textOf(host, 'value')]
      : [first, ...parts.map(({ label }) => label), ...(totals ? [textOf(host, 'total')] : [])];
  }
  protected override get tableRows(): string[][] {
    const { parts, single, totals, drawing } = this;
    return drawing.groups.map(({ label, value, values }) => {
      const cells = single ? [] : parts.map(({ key }) => valueText(drawing, values[key]));
      return [label, ...cells, ...(single || totals ? [valueText(drawing, value)] : [])];
    });
  }

  // Lying bars take a row for each category, so the height follows their number.
  override get height(): number {
    const { drawing } = this;
    return drawing.horizontal ? lyingHeight(drawing) : super.height;
  }

  // The drawing is taller by what the names under upright bars need beyond the usual room, so long names never take the height of the plot.
  protected override get plotSize(): [number, number] {
    const [w, plotH] = super.plotSize;
    const { drawing, barred } = this;
    return w && barred && !drawing.horizontal && drawing.groups.length > 0 ? [w, uprightPlot(drawing, w).h] : [w, plotH];
  }

  protected override get readUnit(): TextKey {
    if (this.barred) {
      return this.totals ? 'unitBar' : 'unitValue';
    }
    return areDates(this.groups) ? 'unitDate' : 'unitValue';
  }

  // The reading of a label names each series, and then the total when they are stacked.
  protected override reading(i: number = this.active): ChartReading | null {
    const { drawing, parts } = this;
    const group = drawing.groups[i];
    if (!group) {
      return null;
    }
    if (this.single) {
      return { label: group.label, value: valueText(drawing, group.value) };
    }
    const texts = parts.map(({ key, label }) => `${label} ${valueText(drawing, group.values[key])}`).join(', ');
    return { label: group.label, value: this.totals ? `${texts}. ${textOf(this.host, 'total')} ${valueText(drawing, group.value)}` : texts };
  }

  protected override renderLegend(): VNode | null {
    const { parts } = this;
    return parts.length < 2 ? null : (
      <ul class="cf-legend" part="legend" role="list" aria-label={textOf(this.host, 'series')}>
        {parts.map(({ label, color, type, plan }) => (
          <li class="cf-legend__item">
            <span
              class={{
                'cf-legend__swatch': true,
                'cf-legend__swatch--line': type === 'line',
                'cf-chart__swatch--plan': plan,
                [`cf-legend__swatch--${swatchClass(color)}`]: !plan,
              }}
              aria-hidden="true"
            ></span>
            <span class="cf-legend__label">{label}</span>
          </li>
        ))}
      </ul>
    );
  }

  // The rows of the tooltip. The bands of a stack are listed from the top one down.
  private tipRows({ values }: ChartGroup): VNode[] {
    const { parts, fmt } = this;
    const listed = this.totals && !this.barred ? parts.toReversed() : parts;
    return listed.map(({ key, label, color, type }) => (
      <div class="cf-chart__tip-row">
        <span class={`cf-chart__key cf-chart__key--${type} cf-chart--${markOf(color)}`}></span>
        <span>{label}</span>
        <span class="cf-chart__tip-value">{formatValue(values[key], fmt)}</span>
      </div>
    ));
  }

  protected override renderTooltip(): VNode | null {
    const group = this.groups[this.active];
    if (!group || this.single) {
      return super.renderTooltip();
    }
    const { totals, fmt, host } = this;
    return (
      <div class="cf-chart-tooltip" part="tooltip" aria-hidden="true">
        {totals ? <span class="cf-chart-tooltip__value">{formatValue(group.value, fmt)}</span> : null}
        <span class="cf-chart-tooltip__label">{totals ? textOf(host, 'labelTotal', { label: group.label }) : group.label}</span>
        <div class="cf-chart__tip">{this.tipRows(group)}</div>
        {this.renderNoteLine()}
      </div>
    );
  }

  // Beside the crosshair of a chart of lines the tooltip never covers the lines that are read.
  protected override setTooltip(): void {
    if (this.barred) {
      super.setTooltip();
      return;
    }
    const plot = this.host.shadowRoot?.querySelector('[part="plot"]');
    const tip = plot?.querySelector<HTMLElement>('.cf-chart-tooltip');
    if (plot && tip && this.anchor) {
      const gap = 14;
      const { x, y } = this.anchor;
      const fits = x + gap + tip.offsetWidth <= plot.clientWidth;
      tip.style.setProperty('inset-inline-start', `${fits ? x + gap : Math.max(0, x - gap - tip.offsetWidth)}px`);
      tip.style.setProperty('inset-block-start', `${y}px`);
    }
  }

  // The label nearest to the pointer becomes the active reading.
  private pick(event: PointerEvent, xs: readonly number[]): void {
    const svg = this.host.shadowRoot?.querySelector('.cf-chart-axis__svg');
    if (svg) {
      const x = event.clientX - svg.getBoundingClientRect().left;
      const distances = xs.map((at) => Math.abs(at - x));
      this.active = distances.indexOf(Math.min(...distances));
    }
  }

  private drawnAt(w: number): Drawn | null {
    const { drawing, active, read } = this;
    if (drawing.groups.length === 0) {
      return null;
    }
    if (this.barred) {
      return barDrawing(drawing, drawing.horizontal ? lyingPlot(drawing, w) : uprightPlot(drawing, w), { active, read });
    }
    const plot = linePlot(drawing, w);
    return plot && lineDrawing(drawing, plot, { active, pick: (event) => this.pick(event, plot.xs) });
  }

  protected override renderPlot(w: number): VNode | null {
    const result = this.drawnAt(w);
    this.anchor = result?.anchor ?? null;
    return result?.drawn ?? null;
  }

  // The settings that a chart inside this one takes from it.
  private get shared(): Shared {
    const { type, data, format, unit, size, hideTable, hideTooltip, hideAxes, categoryLabel, valueLabel, references, labels, emphasizeLast } = this;
    return { type, data, format, unit, size, hideTable, hideTooltip, hideAxes, categoryLabel, valueLabel, references, labels, emphasizeLast };
  }

  // The small chart of one series. A note that names no series belongs to the first one.
  private renderPanel(one: ChartSeries, index: number): VNode {
    const Heading = headingTag(this.headingLevel);
    const { drawing, parts, series, annotations } = this;
    return (
      <div part="panel" class="cf-chart__panel">
        <Heading part="title" class="cf-chart__title">
          {one.label}
        </Heading>
        <cf-chart
          part="panel-chart"
          {...this.shared}
          {...sharedRange(drawing)}
          layout="single"
          label={`${one.label}, ${this.label}`}
          annotations={(annotations ?? []).filter((note) => (note.series ?? series[0]?.key) === one.key)}
          series={[{ ...one, color: one.plan ? one.color : parts[index]?.color }]}
        ></cf-chart>
      </div>
    );
  }

  private renderPanels(): VNode {
    return (
      <figure class={this.figureClass} part="figure" style={paletteStyle(this.palette)} aria-label={this.label || undefined}>
        <div class="cf-chart__panels">{this.series.map((one, i) => this.renderPanel(one, i))}</div>
        {this.summary ? <figcaption class="cf-chart-axis__summary">{this.summary}</figcaption> : null}
      </figure>
    );
  }

  private renderSpark(): VNode {
    const { width: w, room, decorative, expandable, label, parts, drawing, host } = this;
    const name = sparkName(host, drawing, { label, parts });
    const spoken = expandable || decorative ? { 'aria-hidden': 'true' } : { role: 'img', 'aria-label': name };
    const svg = (
      <svg part="svg" class="cf-chart__svg" width={w} height={room} viewBox={`0 0 ${w} ${room}`} {...spoken}>
        {sparkDrawing(drawing, w, room)}
      </svg>
    );
    return expandable ? (
      <button part="expand" class="cf-chart__expand" type="button" aria-haspopup="dialog" aria-label={name} onClick={this.openFull}>
        {svg}
      </button>
    ) : (
      svg
    );
  }

  private renderFull(): VNode {
    const { series, stacked, orientation, sort, color, min, max, summary, annotations, label, open } = this;
    // An object of no named keys, because the types of JSX know `color` only as the text of the old HTML attribute.
    const settings: object = { series, stacked, orientation, sort, color, min, max, summary, annotations, label };
    return (
      <cf-modal-dialog part="dialog" size="lg" open={open} heading={label} onCf-open={this.keepIn} onCf-close={this.closeFull}>
        {open ? <cf-chart part="full-chart" {...this.shared} {...settings}></cf-chart> : null}
      </cf-modal-dialog>
    );
  }

  override renderLoaded(): VNode {
    if (this.display === 'spark') {
      return (
        <div class="cf-chart cf-chart--spark" style={paletteStyle(this.palette)}>
          {this.renderSpark()}
          {this.expandable ? this.renderFull() : null}
        </div>
      );
    }
    return inMultiples(this.layout, this.parts) ? this.renderPanels() : super.renderLoaded();
  }
}
