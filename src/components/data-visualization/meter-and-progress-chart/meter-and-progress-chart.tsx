// Implements components/meter-and-progress-chart/spec.md, spec version 0.1.0. Renders the css-elements chart axis,
// tooltip, data table, and meter and progress chart classes inside its shadow root.
import { Component, Element, Fragment, Prop, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfChart } from '../../../shared/chart';
import { niceTicks, wrapLabel, formatValue, barPath, GLYPH } from '../../../shared/chart.helpers';
import type { ChartReading } from '../../../shared/chart.helpers';
import { nth } from '../../../shared/chart-parts/chart-parts.labels';
import { FONT, LABEL_CHARS, ROW, MARK, TOP, TICK_OVERHANG } from './meter-and-progress-chart.helpers';
import type { MeterPlot, MeterPoint } from './meter-and-progress-chart.types';
import { textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';

/**
 * A chart that shows progress toward a target as a row for each measure: a track, a fill up to the value, and a tick at
 * the target. `data` is [{ label, value, target, color? }]. The track runs from 0 to `max`, which defaults to the larger
 * of the highest value and the highest target, rounded up to a clean number (100 when the format is percent).
 *
 * @fires cf-point-focus - When a row becomes the active reading, by pointer or keyboard. detail: { index, label, value, target }.
 * @part figure - The figure that holds the rows, the summary, and the data table.
 * @part plot - The focusable plot area.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'cf-meter-and-progress-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    'meter-and-progress-chart.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'meter-and-progress-chart.host.css',
  ],
  shadow: true,
})
export class CfMeterAndProgressChart extends CfChart {
  @Element() host!: HTMLElement;

  /** The highest value, the end of the track. 0 lets the chart choose. */
  @Prop() max = 0;
  /** The categorical color of the fills, from 1 to 8. A row may set its own. */
  @Prop() color = 1;
  /** The name of the category column in the table of the data. Without it, the text `measure` of the language of the page: "Measure" in English. */
  @Prop() categoryLabel?: string;
  /** The name of the value column in the table of the data. Without it, the text `value` of the language of the page: "Value" in English. */
  @Prop() valueLabel?: string;
  /** When a row becomes the active reading, by pointer or keyboard. detail: { index, label, value, target }. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<{
    index: number;
    label: string;
    value: number;
    target: number;
  }>;

  protected override kind: TextKey = 'progressChart';

  protected override get points(): MeterPoint[] {
    return (this.data ?? []).map((d) => ({
      label: d.label ?? '',
      value: Math.max(0, d.value ?? 0),
      target: Math.max(0, Number(d.target ?? 0)),
      color: Number(d.color ?? this.color),
    }));
  }

  // The end of the track.
  private get scaleMax(): number {
    if (this.max > 0) {
      return this.max;
    }
    if (this.format === 'percent') {
      return 100;
    }
    const top = Math.max(0, ...this.points.flatMap((p) => [p.value, p.target]));
    return nth(niceTicks(0, top, 4), -1);
  }

  override get height(): number {
    return TOP + this.points.length * (ROW[this.size] ?? ROW.md);
  }

  // "On target" or how far below or above, in the unit of the value. A percent measure counts in points.
  private status(p: MeterPoint): string {
    const gap = Math.abs(p.value - p.target);
    if (gap === 0) {
      return textOf(this.host, 'onTarget');
    }
    const amount =
      this.format === 'percent'
        ? textOf(this.host, 'points', { amount: formatValue(gap, { format: 'number', digits: 1 }) })
        : formatValue(gap, this.fmt);
    return textOf(this.host, p.value > p.target ? 'aboveTarget' : 'belowTarget', { amount });
  }

  protected override get tableColumns(): string[] {
    return [
      this.categoryLabel ?? textOf(this.host, 'measure'),
      this.valueLabel ?? textOf(this.host, 'value'),
      textOf(this.host, 'target'),
      textOf(this.host, 'shareOfTarget'),
    ];
  }
  protected override get tableRows(): string[][] {
    return this.points.map((p) => [
      p.label,
      formatValue(p.value, this.fmt),
      ...(p.target
        ? [formatValue(p.target, this.fmt), formatValue((p.value / p.target) * 100, { format: 'percent', digits: 0 })]
        : [textOf(this.host, 'noTarget'), textOf(this.host, 'noTarget')]),
    ]);
  }

  protected override reading(i: number = this.active): ChartReading | null {
    const p = this.points[i];
    if (!p) {
      return null;
    }
    const label = p.target
      ? textOf(this.host, 'targetReading', { label: p.label, target: formatValue(p.target, this.fmt), status: this.status(p).replace(/^On/, 'on') })
      : textOf(this.host, 'noTargetReading', { label: p.label });
    return { value: formatValue(p.value, this.fmt), label };
  }

  // The tooltip opens under the row, because the rows are too close to the top of the plot to hold it above. The base class placement is not used.
  override componentDidRender(): void {
    const root = this.host.shadowRoot;
    const tip = root?.querySelector<HTMLElement>('.cf-chart-tooltip');
    if (tip && this.anchor) {
      const plot = root?.querySelector('[part="plot"]');
      const room = (plot?.clientWidth ?? this.width) - tip.offsetWidth;
      tip.style.setProperty('inset-inline-start', `${Math.max(0, Math.min(room, this.anchor.x - tip.offsetWidth / 2))}px`);
      tip.style.setProperty('inset-block-start', `${this.anchor.y}px`);
    }
    if (this.activeChanged() && this.active >= 0) {
      const { label, value, target } = this.points[this.active] ?? { label: '', value: 0, target: 0 };
      this.cfPointFocus.emit({ index: this.active, label, value, target });
    }
  }

  private measure(w: number): MeterPlot {
    const pts = this.points;
    const glyph = FONT * GLYPH;
    const max = this.scaleMax;
    const text = (v: number): string => formatValue(v, { ...this.fmt, compact: v >= 10000 });
    const maxChars = Math.max(6, Math.min(LABEL_CHARS, Math.floor((w * 0.4 - 12) / glyph)));
    const lines = pts.map((p) => wrapLabel(p.label, maxChars));
    const left = Math.ceil(Math.max(...lines.flat().map((l) => l.length)) * glyph) + 12;
    const valueW =
      Math.ceil(
        Math.max(...pts.flatMap((p) => [text(p.value).length, textOf(this.host, 'targetValue', { value: text(p.target) }).length * 0.9])) *
          glyph *
          1.05,
      ) + 8;
    const right = w - valueW - 12;
    const x = (v: number): number => left + (Math.min(v, max) / max) * (right - left);
    return { w, rowH: ROW[this.size] ?? ROW.md, mark: MARK[this.size] ?? MARK.md, lines, left, right, x, text };
  }

  protected override renderPlot(w: number): VNode | null {
    const pts = this.points;
    if (!pts.length) {
      return null;
    }
    const m = this.measure(w);
    return <Fragment>{pts.map((p, i) => this.renderRow(m, p, i))}</Fragment>;
  }

  // One row: its hit area, the name, the track, the fill, the target tick, the value, and the target.
  private renderRow(m: MeterPlot, p: MeterPoint, i: number): VNode {
    const { x, left, right, mark, rowH } = m;
    const active = i === this.active;
    const cy = TOP + i * rowH + rowH / 2;
    const by = cy - mark / 2;
    const rowLines = m.lines[i] ?? [];
    const slot = Math.min(8, Math.max(1, p.color));
    if (active) {
      this.anchor = { x: x(p.value), y: by + mark + TICK_OVERHANG + 6 };
    }
    return (
      <Fragment>
        <rect
          class={`cf-chart-axis__hit ${active ? 'cf-chart-axis__hit--active' : ''}`}
          x="0"
          y={TOP + i * rowH}
          width={m.w}
          height={rowH}
          rx="4"
          onPointerEnter={() => {
            this.active = i;
          }}
        ></rect>
        <text
          class={`cf-chart-axis__category ${active ? 'cf-chart-axis__category--active' : ''}`}
          x={left - 10}
          y={cy}
          text-anchor="end"
          pointer-events="none"
        >
          {rowLines.map((line, n) => (
            <tspan x={left - 10} dy={n ? '1.2em' : rowLines.length > 1 ? '-0.28em' : '0.32em'}>
              {line}
            </tspan>
          ))}
        </text>
        <path
          class={`cf-meter-and-progress-chart__track cf-meter-and-progress-chart__track--s${slot}`}
          d={barPath(left, by, right - left, mark, { horizontal: true })}
          pointer-events="none"
        ></path>
        <path
          class={`cf-meter-and-progress-chart__fill cf-meter-and-progress-chart__fill--s${slot} ${active ? 'cf-meter-and-progress-chart__fill--active' : ''}`}
          d={barPath(left, by, x(p.value) - left, mark, { horizontal: true })}
          pointer-events="none"
        ></path>
        {p.target ? this.renderTarget(m, p, by) : null}
        <text class="cf-chart-axis__value" x={right + 12} y={cy - 2} text-anchor="start" pointer-events="none">
          {m.text(p.value)}
        </text>
        {p.target ? (
          <text class="cf-meter-and-progress-chart__target-label" x={right + 12} y={cy + 14} pointer-events="none">
            {textOf(this.host, 'targetValue', { value: m.text(p.target) })}
          </text>
        ) : null}
      </Fragment>
    );
  }

  private renderTarget(m: MeterPlot, p: MeterPoint, by: number): VNode {
    const tx = Math.round(m.x(p.target));
    return (
      <Fragment>
        <line
          class="cf-meter-and-progress-chart__target-ring"
          x1={tx}
          x2={tx}
          y1={by - TICK_OVERHANG}
          y2={by + m.mark + TICK_OVERHANG}
          pointer-events="none"
        ></line>
        <line
          class="cf-meter-and-progress-chart__target"
          x1={tx}
          x2={tx}
          y1={by - TICK_OVERHANG}
          y2={by + m.mark + TICK_OVERHANG}
          pointer-events="none"
        ></line>
      </Fragment>
    );
  }
}
