// Implements components/count-pill/spec.md, spec version 0.2.0. Renders the css-elements count pill inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';

const TONES = ['neutral', 'brand', 'error'];

/**
 * A count pill shows a number in a small rounded shape beside a heading, a tab, or a navigation item. The number and
 * the words for what it counts are attributes. The `tone` attribute is `neutral`, `brand`, or `error`.
 *
 * @part base - The pill.
 * @part hidden-text - The visually hidden words that say what the number counts, when `counts` is set.
 */
@Component({
  tag: 'bx-count-pill',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'count-pill.css', 'count-pill.host.css'],
  shadow: true,
})
export class BxCountPill {
  @Element() host!: HTMLElement;

  /** The number to show, as text. */
  @Prop() count = '';
  /** The color of the pill: neutral, brand, or error. */
  @Prop({ reflect: true }) tone: 'neutral' | 'brand' | 'error' = 'neutral';
  /** The words for what the number counts, read by a screen reader and not shown. */
  @Prop() counts = '';

  render() {
    const tone = TONES.includes(this.tone) ? this.tone : 'neutral';
    const classes = { 'bx-count-pill': true, [`bx-count-pill--${tone}`]: tone !== 'neutral' };
    return (
      <span part="base" class={classes}>{this.count}{this.counts ? <span part="hidden-text" class="bx-visually-hidden-text">{` ${this.counts}`}</span> : null}</span>
    );
  }
}
