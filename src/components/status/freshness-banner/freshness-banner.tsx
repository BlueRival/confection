// Implements components/freshness-banner/spec.md, spec version 0.2.0. Renders the css-elements freshness banner inside its shadow root.
import { Component, Element, Prop, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { SlotWatcher } from '../../../shared/slots';
import { textAround, textOf } from '../../../shared/language/language';

/**
 * A freshness banner states when the data on a page was last updated, and warns the user when the data is later than
 * expected. The time, the interval, and the detail are attributes. The action, such as a Refresh now button or a link
 * to the service status, is the content of the `action` slot. A stale banner has the status role, so it is announced.
 * A fresh banner is a quiet line.
 *
 * @slot action - A button or a link that acts on the stale data, such as "Refresh now".
 * @part base - The banner surface.
 * @part icon - The clock for fresh data, or the warning triangle for stale data.
 * @part content - The region that holds the message and the detail.
 * @part message - The sentence with the time of the last update.
 * @part detail - What is late and what the user should do, for the stale banner.
 * @part action - The region that holds the action.
 */
@Component({
  tag: 'cf-freshness-banner',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'freshness-banner.css', 'freshness-banner.host.css'],
  shadow: true,
})
export class CfFreshnessBanner {
  @Element() host!: HTMLElement;

  /** Shows the warning form: the data is later than expected. */
  @Prop({ reflect: true }) stale = false;
  /** The date and time in a form a program can read. */
  @Prop() datetime = '';
  /** The date and time as the text to show. */
  @Prop() label = '';
  /** The sentence shown after the date when the data is fresh, such as how often it updates. */
  @Prop() interval = '';
  /** The sentence shown after the date when the data is late. Without it, the text `updateLate` of the language of the page: "The update is late." in English. */
  @Prop() late?: string;
  /** What is late and what the user should do. Shown for the stale banner only. */
  @Prop() detail = '';

  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  render() {
    return (
      <div part="base" class={{ 'cf-freshness-banner': true, 'cf-freshness-banner--stale': this.stale }} role={this.stale ? 'status' : undefined}>
        <Icon name={this.stale ? 'warning' : 'clock'} class="cf-freshness-banner__icon" />
        <div part="content" class="cf-freshness-banner__content">
          <p part="message" class="cf-freshness-banner__message">
            {textAround(this.host, 'dataAsOf', { time: <time dateTime={this.datetime || undefined}>{this.label}</time> })}{' '}
            {this.stale ? (this.late ?? textOf(this.host, 'updateLate')) : this.interval}
          </p>
          {this.stale && this.detail ? (
            <p part="detail" class="cf-freshness-banner__detail">
              {this.detail}
            </p>
          ) : null}
        </div>
        {this.slots.has('action') ? (
          <div part="action" class="cf-freshness-banner__action">
            <slot name="action"></slot>
          </div>
        ) : null}
      </div>
    );
  }
}
