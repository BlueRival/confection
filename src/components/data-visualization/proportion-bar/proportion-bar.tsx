// Implements components/proportion-bar/spec.md, spec version 0.1.0. Renders the css-elements chart axis, tooltip, data
// table, legend, and proportion bar classes inside its shadow root.
import { Component, Element, Fragment, Prop, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfChart } from '../../../shared/chart';
import { colorClass, swatchClass, isSeverity, formatValue, GLYPH } from '../../../shared/chart.helpers';
import type { ChartReading } from '../../../shared/chart.helpers';
import { MAX_PARTS, GAP, FONT, TALL, THIN, DENSE, MIN_TARGET, pct, block } from './proportion-bar.helpers';
import type { ProportionPart } from './proportion-bar.types';
import { textOf } from '../../../shared/language/language';
import type { TextKey } from '../../../shared/language/english';

/**
 * One bar split into parts that add up to a whole. The thin form sits beside figures and prints no text. The tall form
 * prints the share of each part that has room for it. More than 6 parts fold the smallest into "Other".
 *
 * @fires cf-point-focus - When a part becomes the active reading, by pointer or keyboard. detail: { index, label, value, share }.
 * @part figure - The figure that holds the legend, the bar, the summary, and the data table.
 * @part legend - The list of part names.
 * @part plot - The focusable bar.
 * @part tooltip - The tooltip.
 * @part table - The data table disclosure.
 */
@Component({
  tag: 'cf-proportion-bar',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../../data-display/table/table.css',
    '../../data-display/legend/legend.css',
    '../chart-axis/chart-axis.css',
    '../chart-tooltip/chart-tooltip.css',
    '../chart-data-table/chart-data-table.css',
    'proportion-bar.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'proportion-bar.host.css',
  ],
  shadow: true,
})
export class CfProportionBar extends CfChart {
  @Element() host!: HTMLElement;

  /** The form of the bar: tall (prints the share of each part) or thin (prints no text). */
  @Prop({ reflect: true }) form: 'tall' | 'thin' = 'tall';
  /** Makes the thin form thinner. */
  @Prop({ reflect: true }) dense = false;
  /** Leaves out the legend. */
  @Prop() hideLegend = false;
  /** The name of the category column in the table of the data. Without it, the text `part` of the language of the page: "Part" in English. */
  @Prop() categoryLabel?: string;
  /** The name of the value column in the table of the data. Without it, the text `value` of the language of the page: "Value" in English. */
  @Prop() valueLabel?: string;
  /** When a part becomes the active reading, by pointer or keyboard. detail: { index, label, value, share }. */
  @Event({ eventName: 'cf-point-focus', bubbles: true, composed: true, cancelable: false }) cfPointFocus!: EventEmitter<{
    index: number;
    label: string;
    value: number;
    share: number;
  }>;

  protected override kind: TextKey = 'proportionBar';

  private get thin(): boolean {
    return this.form === 'thin';
  }
  private get barHeight(): number {
    return this.thin ? (this.dense ? DENSE : THIN) : TALL;
  }
  // Room above and below the bar, so the hit area is at least 24 px tall.
  private get pad(): number {
    return this.thin ? Math.ceil((MIN_TARGET - this.barHeight) / 2) : 6;
  }
  override get height(): number {
    return this.barHeight + 2 * this.pad;
  }

  // The parts in the order of the data. Past 6 parts the smallest become one "Other" part, last, in the neutral color.
  protected override get points(): ProportionPart[] {
    type Row = Omit<ProportionPart, 'share'>;
    let rows: Row[] = (this.data ?? []).map((d, i) => ({
      label: d.label ?? '',
      value: Math.max(0, d.value ?? 0),
      color: isSeverity(d.color) ? String(d.color) : Math.min(8, Math.max(1, Number(d.color ?? i + 1))),
    }));
    if (rows.length > MAX_PARTS) {
      const keep = new Set([...rows].toSorted((a, b) => b.value - a.value).slice(0, MAX_PARTS - 1));
      const rest = rows.filter((r) => !keep.has(r));
      rows = [
        ...rows.filter((r) => keep.has(r)),
        { label: textOf(this.host, 'other'), value: rest.reduce((sum, r) => sum + r.value, 0), other: true },
      ];
    }
    const total = rows.reduce((sum, r) => sum + r.value, 0);
    return rows.map((r) => ({ ...r, share: total ? (r.value / total) * 100 : 0 }));
  }

  private get total(): number {
    return this.points.reduce((sum, p) => sum + p.value, 0);
  }
  protected override get tableColumns(): string[] {
    return [this.categoryLabel ?? textOf(this.host, 'part'), this.valueLabel ?? textOf(this.host, 'value'), textOf(this.host, 'share')];
  }
  protected override get tableRows(): string[][] {
    return this.points.map((p) => [p.label, formatValue(p.value, this.fmt), pct(p.share)]);
  }

  protected override reading(i: number = this.active): ChartReading | null {
    const p = this.points[i];
    if (!p) {
      return null;
    }
    return {
      value: formatValue(p.value, this.fmt),
      label: textOf(this.host, 'shareOfWhole', { label: p.label, share: pct(p.share), total: formatValue(this.total, this.fmt) }),
    };
  }

  // The tooltip opens under the bar, because the bar is too thin to hold it above. The base class placement is not used.
  override componentDidRender(): void {
    const root = this.host.shadowRoot;
    const tip = root?.querySelector<HTMLElement>('.cf-chart-tooltip');
    if (tip && this.anchor) {
      const plot = root?.querySelector('[part="plot"]');
      const room = (plot?.clientWidth ?? this.width) - tip.offsetWidth;
      tip.style.setProperty('inset-inline-start', `${Math.max(0, Math.min(room, this.anchor.x - tip.offsetWidth / 2))}px`);
      tip.style.setProperty('inset-block-start', `${this.anchor.y + 6}px`);
    }
    if (this.activeChanged() && this.active >= 0) {
      const p = this.points[this.active];
      if (p) {
        this.cfPointFocus.emit({ index: this.active, label: p.label, value: p.value, share: p.share });
      }
    }
  }

  protected override renderLegend(): VNode | null {
    const pts = this.points;
    if (pts.length < 2 || this.hideLegend) {
      return null;
    }
    return (
      <ul class="cf-legend" part="legend" role="list" aria-label={textOf(this.host, 'partsOfWhole')}>
        {pts.map((p) => (
          <li class="cf-legend__item">
            <span
              class={`cf-legend__swatch ${p.other ? 'cf-proportion-bar__swatch--other' : `cf-legend__swatch--${swatchClass(p.color ?? 1)}`}`}
              aria-hidden="true"
            ></span>
            <span class="cf-legend__label">{p.label}</span>
          </li>
        ))}
      </ul>
    );
  }

  protected override renderPlot(w: number): VNode | null {
    const pts = this.points;
    const total = this.total;
    if (!pts.length || !total) {
      return null;
    }
    const visible = pts.filter((p) => p.value > 0);
    let cum = 0;
    return (
      <Fragment>
        {pts.map((p, i) => {
          const x0 = (cum / total) * w;
          cum += p.value;
          return p.value <= 0 ? null : this.renderPart(p, i, x0, (cum / total) * w, visible.indexOf(p), visible.length);
        })}
      </Fragment>
    );
  }

  // One part: its hit area, its block, and its share when it has room.
  private renderPart(p: ProportionPart, i: number, x0: number, x1: number, n: number, count: number): VNode {
    const bh = this.barHeight;
    const y = this.pad;
    const first = n === 0;
    const last = n === count - 1;
    // A 2 px surface gap sits between touching parts: each inner edge gives up 1 px.
    const sx = x0 + (first ? 0 : GAP / 2);
    const ex = x1 - (last ? 0 : GAP / 2);
    const active = i === this.active;
    const round = this.thin ? bh / 2 : 4;
    const text = `${Math.round(p.share)}%`;
    const fits = !this.thin && p.share >= 1 && ex - sx >= text.length * FONT * GLYPH * 1.05 + 14;
    const color = p.color ?? 1;
    if (active) {
      this.anchor = { x: (sx + ex) / 2, y: y + bh };
    }
    return (
      <Fragment>
        <rect
          class={`cf-chart-axis__hit ${active ? 'cf-chart-axis__hit--active' : ''}`}
          x={x0}
          y="0"
          width={x1 - x0}
          height={this.height}
          rx="4"
          onPointerEnter={() => {
            this.active = i;
          }}
        ></rect>
        <path
          class={`cf-proportion-bar__segment ${p.other ? 'cf-proportion-bar__segment--other' : `cf-proportion-bar__segment--${colorClass(color)}`} ${active ? 'cf-proportion-bar__segment--active' : ''}`}
          d={block(sx, ex, y, bh, first || !this.thin ? round : 0, last || !this.thin ? round : 0)}
          pointer-events="none"
        ></path>
        {fits ? (
          <text
            class={`cf-proportion-bar__label cf-proportion-bar__label--${p.other ? 'other' : colorClass(color)}`}
            x={sx + 8}
            y={y + bh / 2}
            dy="0.32em"
            pointer-events="none"
          >
            {text}
          </text>
        ) : null}
      </Fragment>
    );
  }
}
