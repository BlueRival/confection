// Implements components/delta-indicator/spec.md, spec version 0.2.0. Renders the css-elements delta indicator inside its shadow root.
import { Component, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import type { ChangeDirection, ChangeSentiment } from '../../../shared/setting-types';

const HIDDEN: Record<string, string> = { increase: 'Increase of ', decrease: 'Decrease of ', none: 'No change, ' };

/**
 * A delta indicator shows how a figure changed: a direction mark, the amount, and hidden text that says the direction
 * in words. The direction says where the figure went. The sentiment says whether that is good or bad.
 *
 * @part base - The indicator.
 * @part direction - The visually hidden words that say the direction.
 * @part amount - The amount of the change.
 */
@Component({
  tag: 'cf-delta-indicator',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'delta-indicator.css', 'delta-indicator.host.css'],
  shadow: true,
})
export class CfDeltaIndicator {
  /** Where the figure went: increase, decrease, or none. */
  @Prop({ reflect: true }) direction: ChangeDirection = 'none';
  /** Whether the change is good or bad: positive, negative, or neutral. */
  @Prop({ reflect: true }) sentiment: ChangeSentiment = 'neutral';
  /** The size of the indicator: medium or small. */
  @Prop({ reflect: true }) size: 'medium' | 'small' = 'medium';
  /** The amount of the change, as text. */
  @Prop() amount = '';

  render(): VNode {
    const direction = HIDDEN[this.direction] ? this.direction : 'none';
    const classes = {
      'cf-delta-indicator': true,
      [`cf-delta-indicator--${direction}`]: true,
      [`cf-delta-indicator--${this.sentiment}`]: this.sentiment === 'positive' || this.sentiment === 'negative',
      'cf-delta-indicator--sm': this.size === 'small',
    };
    return (
      <span part="base" class={classes}>
        <span part="direction" class="cf-visually-hidden-text">
          {HIDDEN[direction]}
        </span>
        <span part="amount">{this.amount}</span>
      </span>
    );
  }
}
