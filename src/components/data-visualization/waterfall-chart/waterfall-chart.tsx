// Implements components/waterfall-chart/spec.md, spec version 0.1.0. Renders the css-elements chart axis, tooltip, data
// table, legend, and waterfall chart classes inside its shadow root.
import { Component, Element, Fragment, Prop, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfChart } from '../../../shared/chart';
import { niceTicks, linearScale, tickFormat, formatValue, barPath } from '../../../shared/chart.helpers';
import type { ChartPoint, ChartReading } from '../../../shared/chart.helpers';
import { categoryAxis, categoryText, tickColumn, keepInside, keepValuesClear } from '../../../shared/chart-parts/chart-parts';
import { nth } from '../../../shared/chart-parts/chart-parts.labels';
import { LABEL_LINE, signed, waterfallSteps } from './waterfall-chart.helpers';
import type { WaterfallPlace, WaterfallPlot, WaterfallStep } from './waterfall-chart.types';
import { textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';

/**
 * A chart that shows how a starting value changes to an ending value through increases and decreases. `data` is
 * [{ label, value, total }]. An item with `total: true` is a total drawn from zero (its `value` is the level, and when
 * it is left out the running total is used). Every other item is a change that is added to the running total.
 *
 * @fires cf-point-focus - When a bar becomes the active reading, by pointer or keyboard. detail: { index, label, value, total }.
 * @part figure - The figure that holds the legend, the plot, the summary, and the data table.
 * @part legend - The key to total, increase, and decrease.
 * @part plot - The focusable plot area.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'cf-waterfall-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../data-display/legend/legend.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    'waterfall-chart.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'waterfall-chart.host.css',
  ],
  shadow: true,
})
export class CfWaterfallChart extends CfChart {
  @Element() host!: HTMLElement;

  /** The name of the category column in the table of the data. Without it, the text `step` of the language of the page: "Step" in English. */
  @Prop() categoryLabel?: string;
  /** When a bar becomes the active reading, by pointer or keyboard. detail: { index, label, value, total }. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<{
    index: number;
    label: string;
    value: number;
    total: number;
  }>;

  protected override kind: TextKey = 'waterfallChart';

  // Each bar with its start level, end level, and kind.
  private get steps(): WaterfallStep[] {
    return waterfallSteps(this.data);
  }

  protected override get points(): ChartPoint[] {
    return this.steps.map((s) => ({ label: s.label, value: s.kind === 'total' ? s.end : s.change }));
  }

  protected override get tableColumns(): string[] {
    return [this.categoryLabel ?? textOf(this.host, 'step'), textOf(this.host, 'change'), textOf(this.host, 'runningTotal')];
  }
  protected override get tableRows(): string[][] {
    return this.steps.map((s) => [
      s.label,
      s.kind === 'total' ? textOf(this.host, 'total') : signed(s.change, this.fmt),
      formatValue(s.end, this.fmt),
    ]);
  }

  protected override reading(i: number = this.active): ChartReading | null {
    const s = this.steps[i];
    if (!s) {
      return null;
    }
    if (s.kind === 'total') {
      return { value: formatValue(s.end, this.fmt), label: textOf(this.host, 'labelTotal', { label: s.label }) };
    }
    return {
      value: signed(s.change, this.fmt),
      label: textOf(this.host, s.kind === 'decrease' ? 'stepDecrease' : 'stepIncrease', { label: s.label, total: formatValue(s.end, this.fmt) }),
    };
  }

  override componentDidRender(): void {
    super.componentDidRender();
    if (this.activeChanged() && this.active >= 0) {
      const s = this.steps[this.active];
      if (s) {
        this.cfPointFocus.emit({ index: this.active, label: s.label, value: s.change, total: s.end });
      }
    }
  }

  protected override renderLegend(): VNode {
    return (
      <ul class="cf-legend" part="legend" role="list" aria-label={textOf(this.host, 'legendKey')}>
        {['total', 'increase', 'decrease'].map((k) => (
          <li class="cf-legend__item">
            <span class={`cf-legend__swatch cf-waterfall-chart__key--${k}`} aria-hidden="true"></span>
            <span class="cf-legend__label">{`${k.charAt(0).toUpperCase()}${k.slice(1)}`}</span>
          </li>
        ))}
      </ul>
    );
  }

  private measure(w: number, plotH: number): WaterfallPlot {
    const steps = this.steps;
    const levels = steps.flatMap((s) => [s.start, s.end]);
    const ticks = niceTicks(Math.min(0, ...levels), Math.max(0, ...levels), Math.max(2, Math.round(plotH / 64)));
    const fmtTick = tickFormat(ticks, this.fmt);
    const top = 28;
    const { left, x, names } = categoryAxis(
      steps.map((s) => s.label),
      { left: tickColumn(ticks, fmtTick), right: w - 4, w, padding: 0.3 },
    );
    const bottom = Math.max(Math.max(...names.lines.map((l) => l?.length ?? 0)) * LABEL_LINE + 18, names.depth + 10);
    const y = linearScale([nth(ticks, 0), nth(ticks, -1)], [plotH - bottom, top]);
    const text = (s: WaterfallStep): string =>
      s.kind === 'total'
        ? formatValue(s.end, { ...this.fmt, compact: Math.abs(s.end) >= 10000 })
        : signed(s.change, { ...this.fmt, compact: Math.abs(s.change) >= 10000 });
    // Where a step's bar and its value label go. An increase or total grows up from its start level; a decrease grows down from it.
    const place = (s: WaterfallStep): WaterfallPlace => {
      const barTop = y(Math.max(s.start, s.end));
      const lowY = y(Math.min(s.start, s.end));
      const labelUp = s.kind === 'total' ? s.end >= 0 : s.kind !== 'decrease';
      return { barTop, barH: Math.max(1, lowY - barTop), labelUp, labelY: labelUp ? barTop - 6 : lowY + 15 };
    };
    // A value shows unless it would touch the value of a step before it in this order: the totals first, then the largest changes.
    const kept = keepValuesClear(
      steps.map((s, i) => ({
        x: keepInside(x.center(i), text(s), [left, w]),
        y: place(s).labelY,
        text: text(s),
        priority: s.kind === 'total' ? Number.MAX_SAFE_INTEGER : Math.abs(s.change),
      })),
    );
    return { steps, ticks, fmtTick, top, left, x, names, bottom, y, text, place, kept, w, h: plotH };
  }

  protected override renderPlot(w: number, plotH: number): VNode | null {
    if (!this.steps.length) {
      return null;
    }
    const m = this.measure(w, plotH);
    return (
      <Fragment>
        {m.ticks.map((t) => this.renderTick(m, t))}
        {m.steps.map((s, i) => this.renderStep(m, s, i))}
      </Fragment>
    );
  }

  private renderTick(m: WaterfallPlot, t: number): VNode {
    return (
      <Fragment>
        <line
          class={t === 0 ? 'cf-chart-axis__baseline' : 'cf-chart-axis__grid'}
          x1={m.left}
          x2={m.w}
          y1={Math.round(m.y(t)) + 0.5}
          y2={Math.round(m.y(t)) + 0.5}
        ></line>
        <text class="cf-chart-axis__tick" x={m.left - 8} y={m.y(t)} dy="0.32em" text-anchor="end">
          {m.fmtTick(t)}
        </text>
      </Fragment>
    );
  }

  // One step: its hit area, the connector to the next, the bar, its value, and its name.
  private renderStep(m: WaterfallPlot, s: WaterfallStep, i: number): VNode {
    const { x, y } = m;
    const active = i === this.active;
    const { barTop, barH, labelUp, labelY } = m.place(s);
    if (active) {
      this.anchor = { x: x.center(i), y: labelUp ? barTop - 22 : barTop };
    }
    const next = m.steps[i + 1];
    return (
      <Fragment>
        <rect
          class={`cf-chart-axis__hit ${active ? 'cf-chart-axis__hit--active' : ''}`}
          x={x.start(i)}
          y={m.top - 4}
          width={x.band}
          height={m.h - m.bottom - m.top + 8}
          rx="4"
          onPointerEnter={() => {
            this.active = i;
          }}
        ></rect>
        {next ? (
          <line
            class="cf-waterfall-chart__connector"
            x1={x.center(i) + x.mark / 2}
            x2={x.center(i + 1) - x.mark / 2}
            y1={Math.round(y(s.end)) + 0.5}
            y2={Math.round(y(s.end)) + 0.5}
          ></line>
        ) : null}
        <path
          class={`cf-waterfall-chart__bar cf-waterfall-chart__bar--${s.kind} ${active ? 'cf-waterfall-chart__bar--active' : ''}`}
          d={barPath(x.center(i) - x.mark / 2, barTop, x.mark, barH, { down: s.kind === 'decrease' || (s.kind === 'total' && s.end < 0) })}
          pointer-events="none"
        ></path>
        {m.kept[i] ? (
          <text
            class="cf-chart-axis__value cf-waterfall-chart__value"
            x={keepInside(x.center(i), m.text(s), [m.left, m.w])}
            y={labelY}
            text-anchor="middle"
            pointer-events="none"
          >
            {m.text(s)}
          </text>
        ) : null}
        {categoryText({
          lines: m.names.lines[i] ?? null,
          x: nth(m.names.xs, i),
          y: m.h - m.bottom + 24,
          active,
          lineHeight: LABEL_LINE,
          turned: m.names.turned,
        })}
      </Fragment>
    );
  }
}
