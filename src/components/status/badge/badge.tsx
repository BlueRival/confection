// A count or a short word in a small filled shape, beside a heading, a tab or a name.
import { Component, Element, Prop, h } from '@stencil/core';
import { numberFormat } from '../../../shared/language/numbers';
import { readerOf } from '../../../shared/language/language';
import type { BadgeTone } from '../../../shared/setting-types';

const TONES: readonly BadgeTone[] = ['neutral', 'brand', 'success', 'warning', 'error', 'info'];

/**
 * Shows a count or a short word beside another element, such as 47 beside "Findings" or "Beta" beside the name of a feature.
 *
 * A `count` is written with the number marks of the page, and one above `max` is cut to "99+". A screen reader hears the whole count, and what it
 * counts when `counts` says it.
 *
 * @part base - The badge.
 * @part hidden-text - The visually hidden count and what it counts, when a screen reader hears more than the badge shows.
 */
@Component({
  tag: 'cf-badge',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'badge.css', 'badge.host.css'],
  shadow: true,
})
export class CfBadge {
  @Element() host!: HTMLElement;

  /** The word, when it shows no count. */
  @Prop() label = '';
  /** The number to show. It takes the place of the word. */
  @Prop() count?: number;
  /** The highest number it shows. A higher count is shown as this number and a plus sign. */
  @Prop() max = 99;
  /** What the number counts, such as "open findings". A screen reader says it, and it is not shown. */
  @Prop() counts = '';
  /** The color: neutral, brand, success, warning, error, or info. */
  @Prop({ reflect: true }) tone: BadgeTone = 'neutral';
  /** Fills the badge with the strong color of its tone, for the one that matters most. */
  @Prop({ reflect: true }) solid = false;

  private renderCount(count: number) {
    const numbers = numberFormat(readerOf(this.host));
    const isCut = count > this.max;
    const shown = isCut ? `${numbers.format(this.max)}+` : numbers.format(count);
    return isCut || this.counts
      ? [
          <span aria-hidden="true">{shown}</span>,
          <span part="hidden-text" class="cf-visually-hidden-text">
            {`${numbers.format(count)} ${this.counts}`.trim()}
          </span>,
        ]
      : shown;
  }

  render() {
    const tone = TONES.includes(this.tone) ? this.tone : 'neutral';
    const { count } = this;
    const hasCount = typeof count === 'number' && !Number.isNaN(count);
    const classes = {
      'cf-badge': true,
      [`cf-badge--${tone}`]: tone !== 'neutral',
      'cf-badge--solid': this.solid,
      'cf-badge--count': hasCount,
    };
    return (
      <span part="base" class={classes}>
        {hasCount ? this.renderCount(count) : this.label}
      </span>
    );
  }
}
