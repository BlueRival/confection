// Implements components/mini-bars/spec.md, spec version 0.1.0. Renders the css-elements mini bars classes inside its
// shadow root.
import { Component, Element, Prop, State, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { formatValue } from '../../../shared/chart.helpers';
import { CfSkeletonElement } from '../../../shared/skeleton';
import { GAP, MAX_MARK, barsOf } from './mini-bars.helpers';
import { barMark, baseline } from './mini-bars.marks';
import type { BarsLayout } from './mini-bars.marks';
import type { MiniBarInput } from './mini-bars.types';
import { resizeObserver } from '../../../shared/observers';
import type { NumberFormat } from '../../../shared/setting-types';
import { textOf } from '../../../shared/language/language';

/**
 * A tiny bar series with no axes, for a table cell or a tile. Its size comes from its container: the height is 1.5em of
 * the text around it, and the width is 6em unless the container sets it. `data` is an array of numbers or of
 * { label, value }.
 *
 * @part svg - The drawing.
 */
@Component({
  tag: 'cf-mini-bars',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'mini-bars.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'mini-bars.host.css',
  ],
  shadow: true,
})
export class CfMiniBars extends CfSkeletonElement {
  @Element() host!: HTMLElement;

  protected override skeletonKind = 'line' as const;

  /** The data to draw: a list of numbers, or of { label, value }. */
  @Prop() data: MiniBarInput[] = [];
  /** The accessible name of the item, read by a screen reader. */
  @Prop() label = '';
  /** How a value is written: as a number, a percent, or an amount of money. */
  @Prop() format: NumberFormat = 'number';
  /** The unit written after a value. */
  @Prop() unit = '';
  /** The categorical color of the bars, from 1 to 8. */
  @Prop() color = 1;
  /** Draws every bar but the last one in a muted color. */
  @Prop() emphasizeLast = false;
  /** Hides the drawing from assistive technology, for bars that sit beside a number that says the same. */
  @Prop() decorative = false;

  @State() width = 0;
  @State() height = 0;

  private resizeObserver?: ResizeObserver;

  override connectedCallback(): void {
    super.connectedCallback();
    this.resizeObserver = resizeObserver(([entry]) => {
      if (!entry) {
        return;
      }
      this.width = Math.floor(entry.contentRect.width);
      this.height = Math.floor(entry.contentRect.height);
    });
    this.resizeObserver.observe(this.host);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.resizeObserver?.disconnect();
  }

  // "Failed logins, last 7 days: 12, 9, 14, 7, 11, 6, 4"
  private get name(): string {
    const bars = barsOf(this.data);
    const f = (v: number | null): string => formatValue(v, { format: this.format, unit: this.unit });
    const list = bars.map((b) => (b.label ? `${b.label} ${f(b.value)}` : f(b.value))).join(', ');
    if (!bars.length) {
      return this.label ? textOf(this.host, 'labelNoData', { label: this.label }) : textOf(this.host, 'noData');
    }
    return this.label ? `${this.label}: ${list}` : list;
  }

  private svgAttributes(): { role?: string; 'aria-label'?: string; 'aria-hidden'?: string } {
    return this.decorative ? { 'aria-hidden': 'true' } : { role: 'img', 'aria-label': this.name };
  }

  private renderBars(nums: number[]): VNode {
    const w = this.width;
    const plotH = this.height;
    const bars = barsOf(this.data);
    const hi = Math.max(0, ...nums);
    const lo = Math.min(0, ...nums);
    const span = hi - lo || 1;
    const zero = (hi / span) * plotH;
    const layout: BarsLayout = {
      w,
      plotH,
      zero,
      span,
      slot: Math.min(8, Math.max(1, this.color)),
      emphasizeLast: this.emphasizeLast,
      mark: Math.max(1, Math.min(MAX_MARK, (w - (bars.length - 1) * GAP) / bars.length)),
      fmt: { format: this.format, unit: this.unit },
    };
    return (
      <svg class="cf-mini-bars__svg" part="svg" width={w} height={plotH} viewBox={`0 0 ${w} ${plotH}`} {...this.svgAttributes()}>
        {lo < 0 ? baseline(w, zero) : null}
        {bars.map((b, i) => barMark(b, i, bars.length - 1, layout))}
      </svg>
    );
  }

  renderLoaded(): VNode {
    const nums = barsOf(this.data)
      .map((b) => b.value)
      .filter((v): v is number => typeof v === 'number');
    if (!this.width || !this.height || !nums.length) {
      return <svg class="cf-mini-bars__svg" part="svg" width={this.width} height={this.height} {...this.svgAttributes()}></svg>;
    }
    return this.renderBars(nums);
  }
}
