// Implements components/metric-card/spec.md, spec version 0.2.0. Renders the css-elements metric card inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { SlotWatcher } from '../../../shared/slots';
import type { CardVariant, ChangeDirection, ChangeSentiment } from '../../../shared/setting-types';

const HIDDEN: Readonly<Record<string, string>> = { increase: 'Increase of ', decrease: 'Decrease of ', none: 'No change, ' };

/**
 * A metric card shows one figure with its change, an optional trend chart, and an optional link to the report the
 * figure comes from. The label, value, change, and link text are attributes. The chart is the content of the `chart`
 * slot.
 *
 * @slot chart - A sparkline drawn as an inline svg with a text alternative, across the full width of the card.
 * @part base - The card surface.
 * @part stat - The stat block that holds the figure.
 * @part label - What the figure measures.
 * @part value - The figure.
 * @part change - The line that holds the delta and the context.
 * @part delta - The size and direction of the change.
 * @part context - What the change is compared with.
 * @part chart - The region that holds the chart.
 * @part footer - The region that holds the link.
 * @part link - The link to the report.
 * @part icon - The arrow icon at the end of the link.
 */
@Component({
  tag: 'cf-metric-card',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../card/card.css',
    '../../data-display/stat-block/stat-block.css',
    'metric-card.css',
    'metric-card.host.css',
  ],
  shadow: true,
})
export class CfMetricCard {
  @Element() host!: HTMLElement;

  /** The look of the surface. */
  @Prop({ reflect: true }) variant: CardVariant = 'outlined';
  /** What the figure measures. */
  @Prop() label = '';
  /** The figure. */
  @Prop() value = '';
  /** The direction of the change: increase, decrease, or none. */
  @Prop() direction: ChangeDirection = 'none';
  /** Whether the change is good or bad: positive, negative, or neutral. */
  @Prop() sentiment: ChangeSentiment = 'neutral';
  /** The size of the change, such as +4%. */
  @Prop() delta = '';
  /** What the change is compared with, such as last month. */
  @Prop() context = '';
  /** The text of the link to the report. Without it no link is shown. */
  @Prop() linkText = '';
  /** The address the link opens. */
  @Prop() href = '';

  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  private renderChange(direction: string): VNode | null {
    if (!(this.delta || this.context)) {
      return null;
    }
    const deltaClasses = {
      'cf-stat-block__delta': true,
      [`cf-stat-block__delta--${direction}`]: true,
      [`cf-stat-block__delta--${this.sentiment}`]: this.sentiment !== 'neutral',
    };
    return (
      <p part="change" class="cf-stat-block__footer">
        {this.delta ? (
          <span part="delta" class={deltaClasses}>
            <span class="cf-visually-hidden-text">{HIDDEN[direction]}</span>
            {this.delta}
          </span>
        ) : null}
        {this.context ? (
          <span part="context" class="cf-stat-block__context">
            {this.context}
          </span>
        ) : null}
      </p>
    );
  }

  private renderFooter(): VNode | null {
    if (!this.linkText) {
      return null;
    }
    return (
      <footer part="footer" class="cf-metric-card__footer">
        <a part="link" class="cf-metric-card__link" href={this.href || undefined}>
          {this.linkText}
          <Icon name="arrow-right" class="cf-metric-card__icon" />
        </a>
      </footer>
    );
  }

  render() {
    const classes = { 'cf-card': true, 'cf-metric-card': true, [`cf-card--${this.variant}`]: this.variant !== 'outlined' };
    const direction = HIDDEN[this.direction] ? this.direction : 'none';
    return (
      <article part="base" class={classes}>
        <div class="cf-card__content">
          <div part="stat" class="cf-stat-block">
            <p part="label" class="cf-stat-block__label">
              {this.label}
            </p>
            <p part="value" class="cf-stat-block__value">
              {this.value}
            </p>
            {this.renderChange(direction)}
          </div>
        </div>
        {this.slots.has('chart') ? (
          <div part="chart" class="cf-metric-card__chart">
            <slot name="chart"></slot>
          </div>
        ) : null}
        {this.renderFooter()}
      </article>
    );
  }
}
