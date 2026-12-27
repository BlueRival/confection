import { Component, Element, Event, Fragment, Prop, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { CfChart } from '../../../shared/chart';
import { barBox, formatValue, linearScale, niceTicks, tickFormat } from '../../../shared/chart.helpers';
import type { ChartPoint, ChartReading } from '../../../shared/chart.helpers';
import { textsOfNotes } from '../../../shared/chart-notes';
import type { CategoryNote } from '../../../shared/chart-notes';
import { categoryAxis, categoryText, chartAnnotation, tickColumn } from '../../../shared/chart-parts/chart-parts';
import { nth } from '../../../shared/chart-parts/chart-parts.labels';
import { LABEL_LINE, LINE, MOVES, SMALLEST_BODY, TOP, candlesOf, moveOf } from './candlestick-chart.helpers';
import type { Candle, CandlePointFocus, CandlestickPlot, Prices } from './candlestick-chart.types';
import { textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';

/**
 * A chart that shows the first, highest, lowest, and last value of each period. `data` is [{ label, open, high, low, close }],
 * oldest period first. A period that ended higher has a hollow body, and one that ended lower has a filled body. A period
 * without all four values has no candle and reads "No data".
 *
 * @fires cf-point-focus - When a candle becomes the active reading, by pointer or keyboard. detail: { index, label, open, high, low, close }.
 * @part figure - The figure that holds the legend, the plot, the summary, and the data table.
 * @part legend - The key to the bodies of the candles.
 * @part plot - The focusable plot area.
 * @part annotation - A note at a mark.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'cf-candlestick-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../data-display/legend/legend.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    '../chart-annotation/chart-annotation.css',
    'candlestick-chart.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'candlestick-chart.host.css',
  ],
  shadow: true,
})
export class CfCandlestickChart extends CfChart {
  @Element() host!: HTMLElement;

  /** The name of the column of periods in the table of the data. Without it, the text `period` of the language of the page: "Period" in English. */
  @Prop() categoryLabel?: string;
  /** The name of the first value of a period. Without it, the text `openingPrice` of the language of the page: "Open" in English. */
  @Prop() openLabel?: string;
  /** The name of the highest value of a period. Without it, the text `high` of the language of the page: "High" in English. */
  @Prop() highLabel?: string;
  /** The name of the lowest value of a period. Without it, the text `low` of the language of the page: "Low" in English. */
  @Prop() lowLabel?: string;
  /** The name of the last value of a period. Without it, the text `closingPrice` of the language of the page: "Close" in English. */
  @Prop() closeLabel?: string;
  /** Notes to place on the chart, each at a data point. */
  @Prop() annotations: CategoryNote[] = [];
  /** When a candle becomes the active reading, by pointer or keyboard. detail: { index, label, open, high, low, close }. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<CandlePointFocus>;

  protected override kind: TextKey = 'candlestickChart';

  private get candles(): Candle[] {
    return candlesOf(this.data);
  }
  protected override get readUnit(): TextKey {
    return 'unitPeriod';
  }
  protected override get points(): ChartPoint[] {
    return this.candles.map(({ label, prices }) => ({ label, value: prices?.close ?? null }));
  }
  protected override get tableColumns(): string[] {
    return [
      this.categoryLabel ?? textOf(this.host, 'period'),
      this.openLabel ?? textOf(this.host, 'openingPrice'),
      this.highLabel ?? textOf(this.host, 'high'),
      this.lowLabel ?? textOf(this.host, 'low'),
      this.closeLabel ?? textOf(this.host, 'closingPrice'),
    ];
  }
  protected override get notes(): string[] {
    return textsOfNotes(this.annotations, this.candles, (note, { label }) => note.label === label);
  }
  protected override get tableRows(): string[][] {
    return this.candles.map(({ label, prices }) => [label, ...this.named(prices).map(([, text]) => text)]);
  }

  // The four values of a period in reading order, each with its name.
  private named(prices: Prices | null): Array<[string, string]> {
    const text = (v: number | undefined): string => formatValue(v, this.fmt);
    return [
      [this.openLabel ?? textOf(this.host, 'openingPrice'), text(prices?.open)],
      [this.highLabel ?? textOf(this.host, 'high'), text(prices?.high)],
      [this.lowLabel ?? textOf(this.host, 'low'), text(prices?.low)],
      [this.closeLabel ?? textOf(this.host, 'closingPrice'), text(prices?.close)],
    ];
  }

  protected override reading(i: number = this.active): ChartReading | null {
    const candle = this.candles[i];
    if (!candle) {
      return null;
    }
    const { label, prices } = candle;
    if (!prices) {
      return { label, value: formatValue(null) };
    }
    return {
      label: `${label}, ${textOf(this.host, moveOf(prices))}`,
      value: this.named(prices)
        .map(([name, text]) => `${name} ${text}`)
        .join(', '),
    };
  }

  override componentDidRender(): void {
    super.componentDidRender();
    const candle = this.activeChanged() ? this.candles[this.active] : undefined;
    if (!candle) {
      return;
    }
    const { open = null, high = null, low = null, close = null } = candle.prices ?? {};
    this.cfPointFocus.emit({ index: this.active, label: candle.label, open, high, low, close });
  }

  // The key names only the kinds of candles that the chart has.
  protected override renderLegend(): VNode | null {
    const has = new Set(this.candles.map(({ prices }) => prices && moveOf(prices)));
    const shown = MOVES.filter((move) => has.has(move));
    if (!shown.length) {
      return null;
    }
    return (
      <ul class="cf-legend" part="legend" role="list" aria-label={textOf(this.host, 'legendKey')}>
        {shown.map((move) => (
          <li class="cf-legend__item">
            <span class={`cf-legend__swatch cf-candlestick-chart__key cf-candlestick-chart__key--${move}`} aria-hidden="true"></span>
            <span class="cf-legend__label">{textOf(this.host, move)}</span>
          </li>
        ))}
      </ul>
    );
  }

  protected override renderTooltip(): VNode | null {
    const prices = this.candles[this.active]?.prices;
    const reading = this.reading();
    if (!prices || !reading) {
      return super.renderTooltip();
    }
    return (
      <div class="cf-chart-tooltip" part="tooltip" aria-hidden="true">
        <span class="cf-chart-tooltip__label">{reading.label}</span>
        <dl class="cf-candlestick-chart__tip">
          {this.named(prices).map(([name, text]) => (
            <Fragment>
              <dt>{name}</dt>
              <dd class="cf-candlestick-chart__tip-value">{text}</dd>
            </Fragment>
          ))}
        </dl>
        {this.renderNoteLine()}
      </div>
    );
  }

  private measure(w: number, plotH: number): CandlestickPlot {
    const { candles } = this;
    const levels = candles.flatMap(({ prices }) => (prices ? Object.values(prices) : []));
    const [min, max] = levels.length ? [Math.min(...levels), Math.max(...levels)] : [0, 1];
    const ticks = niceTicks(min, max, Math.max(2, Math.round(plotH / 64)));
    const fmtTick = tickFormat(ticks, this.fmt);
    const right = w - 4;
    const { left, x, names } = categoryAxis(
      candles.map(({ label }) => label),
      { left: tickColumn(ticks, fmtTick), right, w, padding: 0.3 },
    );
    const bottom = plotH - Math.max(Math.max(...names.lines.map((l) => l?.length ?? 0)) * LABEL_LINE + 18, names.depth + 10);
    return { candles, ticks, fmtTick, left, right, bottom, x, names, y: linearScale([nth(ticks, 0), nth(ticks, -1)], [bottom, TOP]) };
  }

  protected override renderPlot(w: number, plotH: number): VNode | null {
    if (!this.candles.length) {
      return null;
    }
    const m = this.measure(w, plotH);
    return (
      <Fragment>
        {m.ticks.map((t) => this.renderTick(m, t))}
        {m.candles.map((candle, i) => this.renderPeriod(m, candle, i))}
        {this.renderAnnotations(m)}
      </Fragment>
    );
  }

  // A note takes hold of the highest value of its period, and keeps clear of every candle.
  private renderAnnotations(m: CandlestickPlot): VNode {
    const taken = m.candles.flatMap(({ prices }, i) =>
      prices ? [barBox({ center: m.x.center(i), mark: m.x.mark, zero: m.y(prices.low), end: m.y(prices.high) })] : [],
    );
    const drawn = (this.annotations ?? []).map((a) => {
      const i = m.candles.findIndex((candle) => candle.label === a.label);
      const prices = m.candles[i]?.prices;
      return prices ? chartAnnotation({ x: m.x.center(i), y: m.y(prices.high), text: a.text, bounds: [m.left, 0, m.right, m.bottom], taken }) : null;
    });
    return <g pointer-events="none">{drawn}</g>;
  }

  private renderTick(m: CandlestickPlot, t: number): VNode {
    const y = Math.round(m.y(t)) + 0.5;
    return (
      <Fragment>
        <line class={t === 0 ? 'cf-chart-axis__baseline' : 'cf-chart-axis__grid'} x1={m.left} x2={m.right} y1={y} y2={y}></line>
        <text class="cf-chart-axis__tick" x={m.left - 8} y={m.y(t)} dy="0.32em" text-anchor="end">
          {m.fmtTick(t)}
        </text>
      </Fragment>
    );
  }

  // One period: its hit area, its candle, and its name.
  private renderPeriod(m: CandlestickPlot, { prices }: Candle, i: number): VNode {
    const { x, names } = m;
    const active = i === this.active;
    if (active) {
      this.anchor = prices ? { x: x.center(i), y: m.y(prices.high), below: m.y(prices.low), half: x.mark / 2 } : { x: x.center(i), y: TOP };
    }
    return (
      <Fragment>
        <rect
          class={`cf-chart-axis__hit ${active ? 'cf-chart-axis__hit--active' : ''}`}
          x={x.start(i)}
          y={TOP - 4}
          width={x.band}
          height={m.bottom - TOP + 8}
          rx="4"
          onPointerEnter={() => {
            this.active = i;
          }}
        ></rect>
        {prices ? this.renderCandle(m, prices, i) : null}
        {categoryText({ lines: names.lines[i] ?? null, x: nth(names.xs, i), y: m.bottom + 24, active, lineHeight: LABEL_LINE, turned: names.turned })}
      </Fragment>
    );
  }

  // The line runs from the highest to the lowest value, and the body covers it from the first to the last value.
  private renderCandle({ x, y }: CandlestickPlot, prices: Prices, i: number): VNode {
    const { open, high, low, close } = prices;
    const middle = (y(open) + y(close)) / 2;
    const height = Math.max(SMALLEST_BODY, Math.abs(y(open) - y(close)));
    return (
      <g class={`cf-candlestick-chart__candle cf-candlestick-chart__candle--${moveOf(prices)}`} pointer-events="none">
        <line class="cf-candlestick-chart__line" x1={x.center(i)} x2={x.center(i)} y1={y(high)} y2={y(low)}></line>
        <rect
          class="cf-candlestick-chart__body"
          x={x.center(i) - x.mark / 2 + LINE / 2}
          y={middle - height / 2 + LINE / 2}
          width={Math.max(1, x.mark - LINE)}
          height={height - LINE}
          rx="1"
        ></rect>
      </g>
    );
  }
}
