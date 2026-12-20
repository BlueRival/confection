// An error callout reports a problem that blocks progress. The title is an attribute. The message is the content between the tags.
import { Component, Element, Prop, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { SlotWatcher } from '../../../shared/slots';
import type { ErrorCalloutEntry } from './error-callout.types';

/**
 * An error callout reports a problem that blocks progress. The title is an attribute. The message is the content
 * between the tags. The `errors` property lists the fields to correct, each as a link. Set `live` when the callout
 * appears after a user action, so a screen reader announces it.
 *
 * @slot - The message.
 * @slot actions - 1 or 2 links or buttons for the next step.
 * @part base - The callout surface.
 * @part icon - The error icon.
 * @part title - The title text.
 * @part body - The message region.
 * @part list - The list of errors.
 * @part link - The link of one error.
 * @part actions - The actions row.
 */
@Component({
  tag: 'cf-error-callout',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../callout/callout.css',
    'error-callout.css',
    'error-callout.host.css',
  ],
  shadow: true,
})
export class CfErrorCallout {
  @Element() host!: HTMLElement;

  /** The title of the callout. */
  @Prop() heading = '';
  /** Makes a screen reader announce the callout. Set it when the callout appears after a user action. */
  @Prop({ reflect: true }) live = false;
  /** The problems to show, as a list. Each entry is `{ href, text }`. */
  @Prop() errors: ErrorCalloutEntry[] = [];

  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  private renderErrors(errors: readonly ErrorCalloutEntry[]) {
    return (
      <ul part="list" class="cf-error-callout__list">
        {errors.map(({ href, text }) => (
          <li>
            <a part="link" class="cf-error-callout__link" href={href}>
              {text}
            </a>
          </li>
        ))}
      </ul>
    );
  }

  render() {
    const errors = this.errors || [];
    return (
      <div part="base" class="cf-callout cf-error-callout" role={this.live ? 'alert' : 'note'}>
        <Icon name="error" class="cf-callout__icon" />
        <div class="cf-callout__content">
          {this.heading ? (
            <p part="title" class="cf-callout__title">
              {this.heading}
            </p>
          ) : null}
          {this.slots.has() ? (
            <div part="body" class={{ 'cf-callout__body': true, 'cf-callout__body--text': this.slots.hasText() }}>
              <slot></slot>
            </div>
          ) : null}
          {errors.length ? this.renderErrors(errors) : null}
          {this.slots.has('actions') ? (
            <div part="actions" class="cf-callout__actions">
              <slot name="actions"></slot>
            </div>
          ) : null}
        </div>
      </div>
    );
  }
}
