// Implements components/sparkline/spec.md, spec version 0.1.0. Renders the css-elements sparkline classes inside its
// shadow root.
import { Component, Element, Prop, State } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { formatValue, linearScale } from '../../../shared/chart.helpers';
import { textOf } from '../../../shared/language/language';
import { resizeObserver } from '../../../shared/observers';
import type { NumberFormat } from '../../../shared/setting-types';
import { CfSkeletonElement } from '../../../shared/skeleton';
import { PAD, heightOf, lastNumber, linePath, numbersOf } from './sparkline.helpers';
import { endMarks, levelMark, lineMarks, sparkSvg } from './sparkline.parts';
import type { SparkValue } from './sparkline.types';

/**
 * A tiny line with no axes that shows a trend beside a number. Its size comes from its container: the height is
 * 1.5em of the text around it, and the width is 6em unless the container sets it. The large size is 3em by 12em.
 * The line fills the height between its lowest and highest value. With `min` and `max` the scale is fixed, such as 0 to 100
 * for a percent, so sparklines can be compared with each other. `target` draws a line at a value to reach.
 *
 * @part svg - The drawing.
 */
@Component({
  tag: 'cf-sparkline',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'sparkline.css',
    '../../../shared/skeleton-shape.css',
    'sparkline.host.css',
  ],
  shadow: true,
})
export class CfSparkline extends CfSkeletonElement {
  @Element() host!: HTMLElement;

  protected override skeletonKind = 'line' as const;

  /** The data to draw, as a list of rows. */
  @Prop() data: SparkValue[] = [];
  /** The accessible name of the item, read by a screen reader. */
  @Prop() label = '';
  /** How a value is written: as a number, a percent, or an amount of money. */
  @Prop() format: NumberFormat = 'number';
  /** The unit written after a value. */
  @Prop() unit = '';
  /** The categorical color of the line, from 1 to 8. */
  @Prop() color = 1;
  /** Fills the area under the line. */
  @Prop() area = false;
  /** Hides the drawing from assistive technology, for a sparkline that sits beside a number that says the same. */
  @Prop() decorative = false;

  /** The value at the bottom of the scale, drawn as a line. Without it, the scale starts at the lowest value. */
  @Prop() min?: number;
  /** The value at the top of the scale, drawn as a line. Without it, the scale ends at the highest value. */
  @Prop() max?: number;
  /** A target to draw as a line across the scale. */
  @Prop() target?: number;
  /** The size of the sparkline: md, or lg for 3em by 12em. */
  @Prop({ reflect: true }) size: 'md' | 'lg' = 'md';

  @State() width = 0;
  @State() height = 0;

  private resizeObserver?: ResizeObserver;

  override connectedCallback(): void {
    super.connectedCallback();
    this.resizeObserver = resizeObserver(([entry]) => {
      if (entry) {
        this.width = Math.floor(entry.contentRect.width);
        this.height = Math.floor(entry.contentRect.height);
      }
    });
    this.resizeObserver.observe(this.host);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.resizeObserver?.disconnect();
  }

  // "Spend, last 30 days: from $1,210 to $1,980, low $1,050, high $2,140, target $2,000"
  private get accessibleName(): string {
    const values = numbersOf(this.data ?? []);
    if (!values.length) {
      return this.label ? textOf(this.host, 'labelNoData', { label: this.label }) : textOf(this.host, 'noData');
    }
    const f = (v: number): string => formatValue(v, { format: this.format, unit: this.unit });
    const text = textOf(this.host, 'trend', {
      first: f(values[0] ?? 0),
      last: f(values.at(-1) ?? 0),
      low: f(Math.min(...values)),
      high: f(Math.max(...values)),
    });
    const named = this.label ? textOf(this.host, 'labelText', { label: this.label, text }) : text;
    return this.target === undefined ? named : textOf(this.host, 'withTarget', { text: named, target: f(this.target) });
  }

  // The marks inside the drawing, `w` by `plotH` px, for the values with at least 2 numbers.
  private renderMarks(w: number, plotH: number, values: readonly SparkValue[], slot: number): VNode[] {
    const { min, max, target } = this;
    const x = linearScale([0, values.length - 1], [PAD, w - PAD]);
    const y = heightOf(numbersOf(values), { min, max, target, plotH });
    const last = lastNumber(values);
    const across = (v: number | undefined, name: 'scale' | 'target'): VNode[] => (v === undefined ? [] : [levelMark(w, y(v), name)]);
    return [
      ...across(min, 'scale'),
      ...across(max, 'scale'),
      ...across(target, 'target'),
      lineMarks({ d: linePath(values, x, y), area: this.area, slot, lastX: x(last), firstX: x(0), floor: String(plotH - PAD) }),
      endMarks(x(last), y(values[last] ?? 0), slot),
    ];
  }

  renderLoaded(): VNode {
    const w = this.width;
    const plotH = this.height;
    const values = this.data ?? [];
    const slot = Math.min(8, Math.max(1, this.color));
    const label = this.accessibleName;
    if (!w || !plotH || numbersOf(values).length < 2) {
      return sparkSvg({ w, plotH, label, decorative: this.decorative });
    }
    return sparkSvg({ w, plotH, label, decorative: this.decorative, children: this.renderMarks(w, plotH, values, slot) });
  }
}
