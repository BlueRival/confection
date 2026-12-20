// A warning callout tells the reader about a risk or a required action. The title is an attribute. The message is the content between the tags.
import { Component, Element, Prop, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { SlotWatcher } from '../../../shared/slots';

/**
 * A warning callout tells the reader about a risk or a required action. The title is an attribute. The message is the content between the tags.
 *
 * @slot - The message.
 * @slot actions - 1 or 2 links or buttons for the next step.
 * @part base - The callout surface.
 * @part icon - The warning icon.
 * @part title - The title text.
 * @part body - The message region.
 * @part actions - The actions row.
 */
@Component({
  tag: 'cf-warning-callout',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../callout/callout.css',
    'warning-callout.css',
    'warning-callout.host.css',
  ],
  shadow: true,
})
export class CfWarningCallout {
  @Element() host!: HTMLElement;

  /** The title of the callout. */
  @Prop() heading = '';

  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  render() {
    return (
      <div part="base" class="cf-callout cf-warning-callout" role="note">
        <Icon name="warning" class="cf-callout__icon" />
        <div class="cf-callout__content">
          {this.heading ? (
            <p part="title" class="cf-callout__title">
              {this.heading}
            </p>
          ) : null}
          <div part="body" class={{ 'cf-callout__body': true, 'cf-callout__body--text': this.slots.hasText() }}>
            <slot></slot>
          </div>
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
