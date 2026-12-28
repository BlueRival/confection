// Implements components/pie-chart/spec.md, spec version 0.1.0. Renders the css-elements chart axis, tooltip, data table, legend, and pie chart classes inside its
// shadow root.
import { Component, Element, Event, Fragment, Prop, getElement, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { CfChart } from '../../../shared/chart';
import { GLYPH, formatValue } from '../../../shared/chart.helpers';
import type { ChartReading } from '../../../shared/chart.helpers';
import type { TextKey } from '../../../shared/language/english';
import { textOf } from '../../../shared/language/language';
import {
  FONT,
  GAP,
  LABEL_AT,
  LABEL_LINE,
  RING,
  TOTAL_LINE,
  foldOf,
  fullRing,
  fullWedge,
  partsOf,
  pct,
  point,
  sector,
  slotOf,
  spansOf,
  wedge,
} from './pie-chart.helpers';
import type { PiePart, Span } from './pie-chart.types';

/**
 * A chart that shows the parts of a whole as wedges of a circle, or with `donut` as a ring with the total in the middle. A legend lists the name, the value and
 * the share of each part. A circle prints the share on each wedge that has room and holds at most 5 parts; a ring holds 6. The smallest of more parts become "Other".
 *
 * @fires cf-point-focus - When a part becomes the active reading, by pointer or keyboard. detail: { index, label, value, share }.
 * @part figure - The figure that holds the drawing, the legend, the summary, and the data table.
 * @part plot - The focusable circle or ring.
 * @part legend - The list of parts with values and shares.
 * @part tooltip - The tooltip.
 * @part table - The data table below, which opens and closes.
 */
@Component({
  tag: 'cf-pie-chart',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../data-display/legend/legend.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../../../shared/chart-data-table.css',
    'pie-chart.css',
    '../../../shared/skeleton-shape.css',
    'pie-chart.host.css',
  ],
  shadow: true,
})
export class CfPieChart extends CfChart {
  @Element() host!: HTMLElement;

  /** Draws a ring with the total in the middle in place of a full circle. */
  @Prop({ reflect: true }) donut = false;
  /** The text in the middle, when the chart is drawn as a ring. Without it, the text `total` of the language of the page: "Total" in English. */
  @Prop() centerLabel?: string;
  /** The name of the category column in the table of the data. Without it, the text `category` of the language of the page: "Category" in English. */
  @Prop() categoryLabel?: string;
  /** The name of the value column in the table of the data. Without it, the text `value` of the language of the page: "Value" in English. */
  @Prop() valueLabel?: string;

  /** When a part becomes the active reading, by pointer or keyboard. detail: { index, label, value, share }. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<{
    index: number;
    label: string | undefined;
    value: number | undefined;
    share: number | undefined;
  }>;

  override componentWillRender(): void {
    this.kind = this.donut ? 'donutChart' : 'pieChart';
    super.componentWillRender();
  }

  private get total(): number {
    return this.points.reduce((sum, p) => sum + p.value, 0);
  }

  // The parts, largest first. The smallest of too many become one "Other" part, last, in the neutral color.
  protected override get points(): PiePart[] {
    return partsOf(this.data ?? [], foldOf(this.donut, textOf(getElement(this), 'other')));
  }

  protected override get tableColumns(): string[] {
    return [
      this.categoryLabel ?? textOf(getElement(this), 'category'),
      this.valueLabel ?? textOf(getElement(this), 'value'),
      textOf(getElement(this), 'share'),
    ];
  }
  protected override get tableRows(): string[][] {
    return this.points.map((p) => [p.label, formatValue(p.value, this.fmt), pct(p.share)]);
  }

  // The drawing is as tall as the chart's height, or as wide as the container when that is narrower. Before the width is known it is the height: the
  // most the drawing can be, so the plot area reserves it from the first render.
  private get diameter(): number {
    return this.width ? Math.min(this.height, this.width) : this.height;
  }
  private fmtTotal(): string {
    const t = this.total;
    return formatValue(t, { ...this.fmt, compact: t >= 10000 });
  }

  protected override reading(i: number = this.active): ChartReading | null {
    const p = this.points[i];
    if (!p) {
      return null;
    }
    return {
      value: formatValue(p.value, this.fmt),
      label: textOf(this.host, 'shareOfWhole', { label: p.label, share: pct(p.share), total: this.fmtTotal() }),
    };
  }

  override componentDidRender(): void {
    super.componentDidRender();
    if (this.activeChanged() && this.active >= 0) {
      const { label, value, share } = this.points[this.active] ?? {};
      this.cfPointFocus.emit({ index: this.active, label, value, share });
    }
  }

  // The outline of one part between its angles, or null for a part too thin to show beside the gap of a ring.
  private shapeOf({ a0, a1 }: Span, r: number, alone: boolean): string | null {
    const c = this.diameter / 2;
    if (!this.donut) {
      return alone ? fullWedge(c, c, r) : wedge(c, c, r, a0, a1);
    }
    const inner = r - RING;
    const half = alone ? 0 : GAP / 2 / ((r + inner) / 2);
    if (alone) {
      return fullRing(c, c, inner, r);
    }
    return a1 - a0 - 2 * half <= 0 ? null : sector(c, c, inner, r, a0 + half, a1 - half);
  }

  private renderPart(p: PiePart, i: number, span: Span, alone: boolean): VNode | null {
    if (p.value <= 0) {
      return null;
    }
    const c = this.diameter / 2;
    const r = c - 2;
    const active = i === this.active;
    if (active) {
      const [x, y] = point(c, c, r, (span.a0 + span.a1) / 2);
      this.anchor = { x, y };
    }
    const d = this.shapeOf(span, r, alone);
    return d === null ? null : (
      <path
        class={{
          'cf-pie-chart__segment': true,
          [`cf-pie-chart__segment--${slotOf(p)}`]: true,
          'cf-pie-chart__segment--active': active,
          'cf-pie-chart__segment--slice': !this.donut,
        }}
        d={d}
        fill-rule="evenodd"
        onPointerEnter={() => {
          this.active = i;
        }}
      ></path>
    );
  }

  // The share on a wedge that has room for it.
  private renderShare(p: PiePart, { a0, a1 }: Span, alone: boolean): VNode | null {
    const c = this.diameter / 2;
    const at = (c - 2) * LABEL_AT;
    const text = `${Math.round(p.share)}%`;
    if (alone || p.share < 1 || (a1 - a0) * at < text.length * FONT * GLYPH * 1.05 + 16) {
      return null;
    }
    const [x, y] = point(c, c, at, (a0 + a1) / 2);
    return (
      <text class={`cf-pie-chart__label cf-pie-chart__label--${slotOf(p)}`} x={x} y={y} dy="0.32em" text-anchor="middle" pointer-events="none">
        {text}
      </text>
    );
  }

  private renderCenter(): VNode[] {
    const c = this.diameter / 2;
    return [
      <text class="cf-pie-chart__total" x={c} y={c - TOTAL_LINE} text-anchor="middle">
        {this.fmtTotal()}
      </text>,
      <text class="cf-pie-chart__center-label" x={c} y={c + LABEL_LINE} text-anchor="middle">
        {this.centerLabel ?? textOf(this.host, 'total')}
      </text>,
    ];
  }

  protected override renderLegend(): VNode {
    return (
      <ul
        class="cf-legend cf-legend--vertical cf-pie-chart__legend"
        part="legend"
        role="list"
        aria-label={textOf(this.host, 'partsOfWhole')}
        onPointerLeave={() => {
          this.active = -1;
        }}
      >
        {this.points.map((p, i) => (
          <li
            class={`cf-legend__item cf-pie-chart__item ${i === this.active ? 'cf-pie-chart__item--active' : ''}`}
            onPointerEnter={() => {
              this.active = i;
            }}
          >
            <span class={`cf-legend__swatch ${p.other ? 'cf-pie-chart__swatch--other' : `cf-legend__swatch--${p.color}`}`} aria-hidden="true"></span>
            <span class="cf-legend__label">{p.label}</span>
            <span class="cf-legend__value">{formatValue(p.value, this.fmt)}</span>
            <span class="cf-pie-chart__share">{pct(p.share)}</span>
          </li>
        ))}
      </ul>
    );
  }

  protected override get figureClass(): string {
    return 'cf-chart-axis cf-pie-chart';
  }
  protected override get plotClass(): string {
    return 'cf-chart-axis__plot cf-pie-chart__plot';
  }
  protected override get readUnit(): TextKey {
    return 'unitPart';
  }
  protected override get plotSize(): [number, number] {
    return [this.diameter, this.diameter];
  }

  protected override renderPlot(): VNode {
    const parts = this.points;
    const spans = spansOf(
      parts.map((p) => p.value),
      this.total,
    );
    const alone = parts.filter((p) => p.value > 0).length === 1;
    const spanAt = (i: number): Span => spans[i] ?? { a0: 0, a1: 0 };
    return (
      <Fragment>
        {parts.map((p, i) => [this.renderPart(p, i, spanAt(i), alone), this.donut ? null : this.renderShare(p, spanAt(i), alone)])}
        {this.donut ? this.renderCenter() : null}
      </Fragment>
    );
  }

  // The legend sits beside the drawing, after the plot.
  protected override renderBody(): VNode[] {
    return [
      <div class="cf-pie-chart__body">
        {this.renderPlotArea()}
        {this.renderLegend()}
      </div>,
    ];
  }
}
