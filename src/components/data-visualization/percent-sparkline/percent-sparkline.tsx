// Implements components/percent-sparkline/spec.md, spec version 0.1.0. Extends the sparkline: the same tiny line, drawn
// on a fixed scale from 0 to 100 percent, with an optional target line.
import { Component, Element, Fragment, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { formatValue } from '../../../shared/chart.helpers';
import { CfSparklineBase } from '../../../shared/sparkline/sparkline-base';
import { PAD, lastNumber, linePath, numbersOf } from '../../../shared/sparkline/sparkline.helpers';
import { endMarks, lineMarks } from '../../../shared/sparkline/sparkline.parts';
import type { SparkValue } from '../../../shared/sparkline/sparkline.types';
import type { NumberFormat } from '../../../shared/setting-types';
import { textOf } from '../../../shared/language/language';

/**
 * A tiny line with no axes that shows a percentage over time. The scale always runs from 0 to 100, so the line's height
 * is the real value. An optional target is drawn as a line across the scale. The size comes from the container, like
 * `cf-sparkline`: the height is 1.5em and the width is 6em unless the container sets it. The large size is 3em by 12em.
 *
 * @part svg - The drawing.
 */
@Component({
  tag: 'cf-percent-sparkline',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../sparkline/sparkline.css',
    '../sparkline/sparkline.host.css',
    'percent-sparkline.css',
    '../../media/skeleton-shape/skeleton-shape.css',
    '../../feedback/skeleton-loader/skeleton-loader.css',
    'percent-sparkline.host.css',
  ],
  shadow: true,
})
export class CfPercentSparkline extends CfSparklineBase {
  @Element() host!: HTMLElement;

  /** How a value is written: as a number, a percent, or an amount of money. */
  @Prop() override format: NumberFormat = 'percent';
  /** A target to draw as a line across the scale, as a percent from 0 to 100. */
  @Prop() target?: number;
  /** The size of the sparkline: md, or lg for 3em by 12em. */
  @Prop({ reflect: true }) size: 'md' | 'lg' = 'md';

  // "Backup success, last 30 days: from 96.4% to 99.1%, low 94.2%, high 99.9%, target 98%"
  protected override get accessibleName(): string {
    const base = super.accessibleName;
    if (typeof this.target !== 'number') {
      return base;
    }
    const f = formatValue(this.target, { format: 'percent', unit: this.unit });
    return numbersOf(this.data ?? []).length ? textOf(this.host, 'withTarget', { text: base, target: f }) : base;
  }

  protected override renderMarks(w: number, plotH: number, values: readonly SparkValue[], slot: number): VNode[] {
    const x = (i: number): number => PAD + (i / (values.length - 1)) * (w - 2 * PAD);
    const y = (v: number): number => PAD + (1 - Math.min(100, Math.max(0, v)) / 100) * (plotH - 2 * PAD);
    const last = lastNumber(values);
    const line = (v: number, cls: string): VNode => <line class={cls} x1="0" x2={w} y1={Math.round(y(v)) + 0.5} y2={Math.round(y(v)) + 0.5}></line>;
    return [
      <Fragment>
        {line(0, 'cf-percent-sparkline__scale')}
        {line(100, 'cf-percent-sparkline__scale')}
        {typeof this.target === 'number' ? line(this.target, 'cf-percent-sparkline__target') : null}
      </Fragment>,
      lineMarks({ d: linePath(values, x, y), area: this.area, slot, lastX: x(last), firstX: x(0), floor: y(0).toFixed(1) }),
      endMarks(x(last), y(values[last] ?? 0), slot),
    ];
  }
}
