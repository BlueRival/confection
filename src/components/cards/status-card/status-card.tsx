import { textAround } from '../../../shared/language/language';
import { stateWord } from '../../../shared/language/state-words';
// Implements components/status-card/spec.md, spec version 0.2.0. Renders the css-elements status card inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { headingTag } from '../../../shared/heading';
import { Icon } from '../../../shared/icon/icon';
import { SlotWatcher } from '../../../shared/slots';
import type { CardVariant } from '../../../shared/setting-types';

const TONES: Readonly<Record<string, string>> = {
  Operational: 'success',
  Degraded: 'warning',
  Outage: 'error',
  Maintenance: 'info',
  Unknown: 'neutral',
};

/**
 * A status card shows the state of one service as a word with a shape and a tone, with the time of the last check.
 * The heading, state, detail, and check time are attributes. The impact text is the content between the tags.
 *
 * @slot - The impact: 1 to 2 sentences.
 * @part base - The card surface.
 * @part header - The region that holds the eyebrow and the heading.
 * @part eyebrow - The category line above the heading.
 * @part title - The heading element.
 * @part status - The row that holds the pill and the detail.
 * @part pill - The state word with its shape and tone.
 * @part detail - A short phrase about the state.
 * @part body - The impact region.
 * @part footer - The region that holds the freshness line.
 * @part freshness - The line with the time of the last check.
 * @part icon - The clock icon, or the warning icon when the status is stale.
 */
@Component({
  tag: 'cf-status-card',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../card/card.css',
    '../../status/status-pill/status-pill.css',
    'status-card.css',
    'status-card.host.css',
  ],
  shadow: true,
})
export class CfStatusCard {
  @Element() host!: HTMLElement;

  /** The look of the surface. */
  @Prop({ reflect: true }) variant: CardVariant = 'outlined';
  /** The category line above the heading. */
  @Prop() eyebrow = '';
  /** The name of the service. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop({ reflect: true }) headingLevel = 3;
  /** The state of the service: Operational, Degraded, Outage, Maintenance, or Unknown. */
  @Prop({ reflect: true }) state: 'Operational' | 'Degraded' | 'Outage' | 'Maintenance' | 'Unknown' = 'Unknown';
  /** A short phrase about the state. */
  @Prop() detail = '';
  /** The time of the last check, as text. Without it no freshness line is shown. */
  @Prop() freshness = '';
  /** The time of the last check, as a machine readable date and time. */
  @Prop() datetime = '';
  /** Says the status is out of date, so the freshness line warns the reader. */
  @Prop({ reflect: true }) stale = false;

  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  private renderHeader(): VNode | null {
    if (!(this.eyebrow || this.heading)) {
      return null;
    }
    const Heading = headingTag(this.headingLevel);
    return (
      <header part="header" class="cf-card__header">
        {this.eyebrow ? (
          <p part="eyebrow" class="cf-card__eyebrow">
            {this.eyebrow}
          </p>
        ) : null}
        {this.heading ? (
          <Heading part="title" class="cf-card__title">
            {this.heading}
          </Heading>
        ) : null}
      </header>
    );
  }

  private renderStatus(): VNode {
    const tone = TONES[this.state] ?? 'neutral';
    return (
      <div part="status" class="cf-status-card__status">
        <span part="pill" class={{ 'cf-status-pill': true, [`cf-status-pill--${tone}`]: tone !== 'neutral' }}>
          {stateWord(this.host, this.state)}
        </span>
        {this.detail ? (
          <span part="detail" class="cf-status-card__detail">
            {this.detail}
          </span>
        ) : null}
      </div>
    );
  }

  private renderFooter(): VNode | null {
    if (!this.freshness) {
      return null;
    }
    return (
      <footer part="footer" class="cf-card__footer">
        <p part="freshness" class={{ 'cf-status-card__freshness': true, 'cf-status-card__freshness--stale': this.stale }}>
          <Icon name={this.stale ? 'warning' : 'clock'} class="cf-status-card__icon" />
          <span>
            {textAround(this.host, this.stale ? 'staleLastChecked' : 'checkedAt', {
              time: <time dateTime={this.datetime || undefined}>{this.freshness}</time>,
            })}
          </span>
        </p>
      </footer>
    );
  }

  render() {
    const classes = { 'cf-card': true, 'cf-status-card': true, [`cf-card--${this.variant}`]: this.variant !== 'outlined' };
    return (
      <article part="base" class={classes}>
        <div class="cf-card__content">
          {this.renderHeader()}
          {this.renderStatus()}
          {this.slots.has() ? (
            <div part="body" class={{ 'cf-card__body': true, 'cf-card__body--text': this.slots.hasText() }}>
              <slot></slot>
            </div>
          ) : null}
          {this.renderFooter()}
        </div>
      </article>
    );
  }
}
