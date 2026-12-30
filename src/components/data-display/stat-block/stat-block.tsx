// Implements components/stat-block/spec.md, spec version 0.2.0. Renders the css-elements stat block inside its shadow root.
import { Component, Element, Prop } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { SlotWatcher } from '../../../shared/slots';
import { statBlockTemplate } from '../../../shared/stat-block/stat-block.helpers';
import type { ChangeDirection, ChangeSentiment } from '../../../shared/setting-types';

/**
 * A stat block shows one number with its label, and optionally its change, what the change is compared with, a trend
 * chart and a link. The label, value, unit, change, and context are attributes. The direction says where the figure
 * went. The sentiment says whether that is good or bad. With `href`, the label is a link that covers the whole block;
 * with `link-text` as well, the link is a line of its own under the figure. Inside a `cf-card` it is a card of one
 * figure. The display size is for the one figure of a slide.
 *
 * @slot chart - A trend chart under the figure, such as a `cf-chart` with `display="spark"` or an inline svg with a text alternative. It
 * takes the full width of the block.
 * @part base - The stat block.
 * @part label - What the number counts or measures. It holds the link when there is an `href`.
 * @part link - The link, drawn with `href`: the label, or the line under the figure with `link-text`.
 * @part chart - The region that holds the chart.
 * @part icon - The arrow at the end of the link text.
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
  @Element() host!: HTMLElement;

  /** What the number counts or measures. */
  @Prop() label = '';
  /** The number, as text. */
  @Prop() value = '';
  /** The unit after the number. */
  @Prop() unit = '';
  /** The size of the number: medium, large, or display. Display is for the one figure of a slide. */
  @Prop({ reflect: true }) size: 'medium' | 'large' | 'display' = 'medium';
  /** The look: default, or on-brand for a block that stands on the brand color. */
  @Prop({ reflect: true }) variant: 'default' | 'on-brand' = 'default';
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
  /** The text of a link under the figure, such as "View the cost report". Without it, the label is the link. */
  @Prop() linkText = '';

  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  render(): VNode {
    return statBlockTemplate(this, { host: this.host, hasChart: this.slots.has('chart') });
  }
}
