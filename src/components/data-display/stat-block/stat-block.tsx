// Implements components/stat-block/spec.md, spec version 0.2.0. Renders the css-elements stat block inside its shadow root.
import { Component, Prop } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { statBlockTemplate } from '../../../shared/stat-block/stat-block.helpers';
import type { ChangeDirection, ChangeSentiment } from '../../../shared/setting-types';

/**
 * A stat block shows one number with its label, and optionally its change and what the change is compared with. The
 * label, value, unit, change, and context are attributes. The direction says where the figure went. The sentiment says
 * whether that is good or bad. With `href`, the label is a link that covers the whole block.
 *
 * @part base - The stat block.
 * @part label - What the number counts or measures. It holds the link when there is an `href`.
 * @part link - The link, drawn with `href`.
 * @part value - The number and its unit.
 * @part unit - The unit after the number.
 * @part footer - The row that holds the change and the context.
 * @part delta - The change, with its direction mark and hidden direction text.
 * @part context - What the change is compared with.
 */
@Component({
  tag: 'cf-stat-block',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'stat-block.css',
    '../drill-down/drill-down.css',
    'stat-block.host.css',
  ],
  shadow: true,
})
export class CfStatBlock {
  /** What the number counts or measures. */
  @Prop() label = '';
  /** The number, as text. */
  @Prop() value = '';
  /** The unit after the number. */
  @Prop() unit = '';
  /** The size of the block: medium or large. */
  @Prop({ reflect: true }) size: 'medium' | 'large' = 'medium';
  /** Centers the content of the block. */
  @Prop({ reflect: true }) centered = false;
  /** Where the figure went: increase, decrease, or none. */
  @Prop({ reflect: true }) direction: ChangeDirection = 'none';
  /** Whether the change is good or bad: positive, negative, or neutral. */
  @Prop({ reflect: true }) sentiment: ChangeSentiment = 'neutral';
  /** The change, as text. */
  @Prop() delta = '';
  /** What the change is compared with. */
  @Prop() context = '';
  /** The address the link opens. */
  @Prop() href = '';

  render(): VNode {
    return statBlockTemplate(this);
  }
}
