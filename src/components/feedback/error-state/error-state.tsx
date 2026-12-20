// Implements components/error-state/spec.md, spec version 0.2.0. Renders the css-elements error state inside its shadow root.
import { Component, Element, Fragment, Prop, Event, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { headingTag } from '../../../shared/heading';
import { Icon } from '../../../shared/icon/icon';
import { SlotWatcher } from '../../../shared/slots';
import { textOf } from '../../../shared/language/language';

/**
 * An error state tells the user that content failed to load, whether their data is safe, and how to try again or get
 * help. The title, the reference code, and the time are attributes. The text is the content between the tags. The tag
 * draws the Try again button and the Check service status link. A `region` error is announced as an alert. A `page`
 * error is not, and its heading is a level 1 heading unless `heading-level` says otherwise.
 *
 * @slot - The text: whether the data is safe and what the user can do.
 * @fires retry - The user selected Try again. The page repeats the request and sets `retrying` while it runs.
 * @part base - The error state.
 * @part art - The circle that holds the error icon.
 * @part title - The heading element.
 * @part text - The text region.
 * @part actions - The actions row.
 * @part retry - The Try again button.
 * @part status - The Check service status link.
 * @part reference - The line that holds the reference code and the time.
 * @part code - The reference code.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-error-state',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../empty-state/empty-state.css',
    'error-state.css',
    'error-state.host.css',
  ],
  shadow: true,
})
export class CfErrorState {
  @Element() host!: HTMLElement;

  /** The kind of error: `region` for one area of a page, or `page` for the whole page. */
  @Prop({ reflect: true }) variant: 'region' | 'page' = 'region';
  /** The title of the error state. */
  @Prop() heading = '';
  /** The level of the heading, from 1 to 6, that fits the outline of the page. */
  @Prop() headingLevel: number | null = null;
  /** The reference code that the user can give to support. */
  @Prop() reference = '';
  /** The time of the error. */
  @Prop() time = '';
  /** The address of the link to the status of the service. */
  @Prop() statusHref = '#status';
  /** Shows that the retry is running, and blocks the Try again button. */
  @Prop({ reflect: true }) retrying = false;
  /** The user selected Try again. The page repeats the request and sets `retrying` while it runs. */
  @Event({ eventName: 'retry', bubbles: true, composed: true, cancelable: false }) retry!: EventEmitter<void>;

  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  private readonly handleRetry = (): void => {
    this.retry.emit();
  };

  private renderReference() {
    return (
      <p part="reference" class="cf-error-state__reference">
        <span>{textOf(this.host, 'referenceCode')}</span>{' '}
        <span part="code" class="cf-error-state__code">
          {this.reference}
        </span>
        {this.time ? (
          <Fragment>
            {' '}
            <span>{textOf(this.host, 'atTime', { time: this.time })}</span>
          </Fragment>
        ) : null}
      </p>
    );
  }

  render() {
    const page = this.variant === 'page';
    const Heading = headingTag(this.headingLevel ?? (page ? 1 : 2), page ? 1 : 2);
    return (
      <section
        part="base"
        class={{ 'cf-empty-state': true, 'cf-empty-state--bordered': !page, 'cf-error-state--page': page }}
        aria-labelledby={this.heading ? 'title' : undefined}
        role={page ? undefined : 'alert'}
        aria-busy={this.retrying ? 'true' : undefined}
      >
        <span part="art" class="cf-empty-state__art cf-error-state__art" aria-hidden="true">
          <Icon name="error" class="cf-empty-state__icon" />
        </span>
        {this.heading ? (
          <Heading part="title" class="cf-empty-state__title" id="title">
            {this.heading}
          </Heading>
        ) : null}
        {this.slots.has() ? (
          <p part="text" class="cf-empty-state__text">
            <slot></slot>
          </p>
        ) : null}
        <div part="actions" class="cf-empty-state__actions">
          <cf-button part="retry" loading={this.retrying} onClick={this.handleRetry}>
            {textOf(this.host, 'tryAgain')}
          </cf-button>
          <cf-button part="status" variant="tertiary" href={this.statusHref}>
            {textOf(this.host, 'checkServiceStatus')}
          </cf-button>
        </div>
        {this.reference ? this.renderReference() : null}
      </section>
    );
  }
}
