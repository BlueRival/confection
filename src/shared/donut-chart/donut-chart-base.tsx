// What the donut chart and the pie chart share. It is in a file of its own because Stencil reads the settings of a base class only
// through an import. Renders the css-elements chart axis, tooltip, data table, legend, and donut chart classes inside the shadow root.
import { Fragment, Prop, h, Event, getElement } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfChart } from '../chart';
import { formatValue } from '../chart.helpers';
import type { ChartReading } from '../chart.helpers';
import { GAP, LABEL_LINE, MAX_PARTS, RING, TOTAL_LINE, fullRing, partsOf, pct, point, sector, spansOf } from './donut-chart.helpers';
import type { DonutPart, Span } from './donut-chart.types';
import { textOf } from '../language/language';
import type { TextKey } from '../language/english';

export abstract class CfDonutChartBase extends CfChart {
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

  protected override kind: TextKey = 'donutChart';

  protected get total(): number {
    return this.points.reduce((sum, p) => sum + p.value, 0);
  }

  // The parts, largest first. Past 6 parts the rest become one "Other" part, last, in the neutral color.
  protected override get points(): DonutPart[] {
    return partsOf(this.data ?? [], { limit: MAX_PARTS, keep: MAX_PARTS, other: textOf(getElement(this), 'other') });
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

  // The ring is as tall as the chart's height, or as wide as the container when that is narrower. Before the width is known it is the height: the
  // most the ring can be, so the plot area reserves it from the first render.
  protected get ringSize(): number {
    return this.width ? Math.min(this.height, this.width) : this.height;
  }
  protected fmtTotal(): string {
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

  private renderSegment(p: DonutPart, i: number, span: Span, d: number, visible: number): VNode | null {
    if (p.value <= 0) {
      return null;
    }
    const cx = d / 2;
    const outer = d / 2 - 2;
    const inner = outer - RING;
    const { a0, a1 } = span;
    const active = i === this.active;
    const half = visible > 1 ? GAP / 2 / ((outer + inner) / 2) : 0;
    if (active) {
      const [ax, ay] = point(cx, cx, outer, (a0 + a1) / 2);
      this.anchor = { x: ax, y: ay };
    }
    if (a1 - a0 - 2 * half <= 0) {
      return null;
    }
    return (
      <path
        class={`cf-donut-chart__segment cf-donut-chart__segment--${p.other ? 'other' : `s${p.color}`} ${active ? 'cf-donut-chart__segment--active' : ''}`}
        d={visible === 1 ? fullRing(cx, cx, inner, outer) : sector(cx, cx, inner, outer, a0 + half, a1 - half)}
        fill-rule="evenodd"
        onPointerEnter={() => {
          this.active = i;
        }}
      ></path>
    );
  }

  protected renderRing(d: number): VNode {
    const pts = this.points;
    const cx = d / 2;
    const spans = spansOf(
      pts.map((p) => p.value),
      this.total,
    );
    const visible = pts.filter((p) => p.value > 0).length;
    return (
      <Fragment>
        {pts.map((p, i) => this.renderSegment(p, i, spans[i] ?? { a0: 0, a1: 0 }, d, visible))}
        <text class="cf-donut-chart__total" x={cx} y={cx - TOTAL_LINE} text-anchor="middle">
          {this.fmtTotal()}
        </text>
        <text class="cf-donut-chart__center-label" x={cx} y={cx + LABEL_LINE} text-anchor="middle">
          {this.centerLabel ?? textOf(getElement(this), 'total')}
        </text>
      </Fragment>
    );
  }

  protected override renderLegend(): VNode {
    return (
      <ul
        class="cf-legend cf-legend--vertical cf-donut-chart__legend"
        part="legend"
        role="list"
        aria-label={textOf(this.host, 'partsOfWhole')}
        onPointerLeave={() => {
          this.active = -1;
        }}
      >
        {this.points.map((p, i) => (
          <li
            class={`cf-legend__item cf-donut-chart__item ${i === this.active ? 'cf-donut-chart__item--active' : ''}`}
            onPointerEnter={() => {
              this.active = i;
            }}
          >
            <span
              class={`cf-legend__swatch ${p.other ? 'cf-donut-chart__swatch--other' : `cf-legend__swatch--${p.color}`}`}
              aria-hidden="true"
            ></span>
            <span class="cf-legend__label">{p.label}</span>
            <span class="cf-legend__value">{formatValue(p.value, this.fmt)}</span>
            <span class="cf-donut-chart__share">{pct(p.share)}</span>
          </li>
        ))}
      </ul>
    );
  }

  protected override get figureClass(): string {
    return 'cf-chart-axis cf-donut-chart';
  }
  protected override get plotClass(): string {
    return 'cf-chart-axis__plot cf-donut-chart__plot';
  }
  protected override get readUnit(): TextKey {
    return 'unitPart';
  }
  protected override get plotSize(): [number, number] {
    const d = this.ringSize;
    return [d, d];
  }

  protected override renderPlot(d: number): VNode | null {
    return this.renderRing(d);
  }

  // The legend sits beside the ring, after the plot.
  protected override renderBody(): VNode[] {
    return [
      <div class="cf-donut-chart__body">
        {this.renderPlotArea()}
        {this.renderLegend()}
      </div>,
    ];
  }
}
