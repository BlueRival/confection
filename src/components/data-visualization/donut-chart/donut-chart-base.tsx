// What the donut chart and the pie chart share. It is in a file of its own because Stencil reads the settings of a base class only
// through an import. Renders the css-elements chart axis, tooltip, data table, legend, and donut chart classes inside the shadow root.
import { Fragment, Prop, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { BxChart } from '../../../shared/chart';
import { formatValue } from '../../../shared/chart.helpers';
import type { ChartReading } from '../../../shared/chart.helpers';
import { GAP, LABEL_LINE, MAX_PARTS, RING, TOTAL_LINE, fullRing, partsOf, pct, point, sector, spansOf } from './donut-chart.helpers';
import type { DonutPart, Span } from './donut-chart.types';

export abstract class BxDonutChartBase extends BxChart {
  /** The text in the middle, when the chart is drawn as a ring. */
  @Prop() centerLabel = 'Total';
  /** The name of the category column in the table of the data. */
  @Prop() categoryLabel = 'Category';
  /** The name of the value column in the table of the data. */
  @Prop() valueLabel = 'Value';

  /** When a part becomes the active reading, by pointer or keyboard. detail: { index, label, value, share }. */
  @Event({ eventName: 'bx-point-focus', bubbles: true, composed: true, cancelable: false }) bxPointFocus!: EventEmitter<{ index: number; label: string | undefined; value: number | undefined; share: number | undefined }>;

  protected override kind = 'Donut chart';

  protected get total(): number { return this.points.reduce((sum, p) => sum + p.value, 0); }

  // The parts, largest first. Past 6 parts the rest become one "Other" part, last, in the neutral color.
  protected override get points(): DonutPart[] { return partsOf(this.data ?? [], MAX_PARTS, MAX_PARTS); }

  protected override get tableColumns(): string[] { return [this.categoryLabel, this.valueLabel, 'Share']; }
  protected override get tableRows(): string[][] { return this.points.map((p) => [p.label, formatValue(p.value, this.fmt), pct(p.share)]); }

  // The ring is as tall as the chart's height, or as wide as the container when that is narrower. Before the width is known it is the height: the
  // most the ring can be, so the plot area reserves it from the first render.
  protected get ringSize(): number { return this.width ? Math.min(this.height, this.width) : this.height; }
  protected fmtTotal(): string { const t = this.total; return formatValue(t, { ...this.fmt, compact: t >= 10000 }); }

  protected override reading(i: number = this.active): ChartReading | null {
    const p = this.points[i];
    if (!p) return null;
    return { value: formatValue(p.value, this.fmt), label: `${p.label}, ${pct(p.share)} of ${this.fmtTotal()}` };
  }

  override componentDidRender(): void {
    super.componentDidRender();
    if (this.activeChanged() && this.active >= 0) {
      const { label, value, share } = this.points[this.active] ?? {};
      this.bxPointFocus.emit({ index: this.active, label, value, share });
    }
  }

  private renderSegment(p: DonutPart, i: number, span: Span, d: number, visible: number): VNode | null {
    if (p.value <= 0) return null;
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
    if (a1 - a0 - 2 * half <= 0) return null;
    return (
      <path class={`bx-donut-chart__segment bx-donut-chart__segment--${p.other ? 'other' : `s${p.color}`} ${active ? 'bx-donut-chart__segment--active' : ''}`}
        d={visible === 1 ? fullRing(cx, cx, inner, outer) : sector(cx, cx, inner, outer, a0 + half, a1 - half)}
        fill-rule="evenodd" onPointerEnter={() => { this.active = i; }}></path>
    );
  }

  protected renderRing(d: number): VNode {
    const pts = this.points;
    const cx = d / 2;
    const spans = spansOf(pts.map((p) => p.value), this.total);
    const visible = pts.filter((p) => p.value > 0).length;
    return (
      <Fragment>
        {pts.map((p, i) => this.renderSegment(p, i, spans[i] ?? { a0: 0, a1: 0 }, d, visible))}
        <text class="bx-donut-chart__total" x={cx} y={cx - TOTAL_LINE} text-anchor="middle">{this.fmtTotal()}</text>
        <text class="bx-donut-chart__center-label" x={cx} y={cx + LABEL_LINE} text-anchor="middle">{this.centerLabel}</text>
      </Fragment>
    );
  }

  protected override renderLegend(): VNode {
    return (
      <ul class="bx-legend bx-legend--vertical bx-donut-chart__legend" part="legend" role="list" aria-label="Parts of the whole"
        onPointerLeave={() => { this.active = -1; }}>
        {this.points.map((p, i) => (
          <li class={`bx-legend__item bx-donut-chart__item ${i === this.active ? 'bx-donut-chart__item--active' : ''}`} onPointerEnter={() => { this.active = i; }}>
            <span class={`bx-legend__swatch ${p.other ? 'bx-donut-chart__swatch--other' : `bx-legend__swatch--${p.color}`}`} aria-hidden="true"></span>
            <span class="bx-legend__label">{p.label}</span>
            <span class="bx-legend__value">{formatValue(p.value, this.fmt)}</span>
            <span class="bx-donut-chart__share">{pct(p.share)}</span>
          </li>
        ))}
      </ul>
    );
  }

  protected override get figureClass(): string { return 'bx-chart-axis bx-donut-chart'; }
  protected override get plotClass(): string { return 'bx-chart-axis__plot bx-donut-chart__plot'; }
  protected override get readUnit(): string { return 'part'; }
  protected override get plotSize(): [number, number] { const d = this.ringSize; return [d, d]; }

  protected override renderPlot(d: number): VNode | null { return this.renderRing(d); }

  // The legend sits beside the ring, after the plot.
  protected override renderBody(): VNode[] {
    return [<div class="bx-donut-chart__body">{this.renderPlotArea()}{this.renderLegend()}</div>];
  }
}
