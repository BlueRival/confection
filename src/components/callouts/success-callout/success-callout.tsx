// A success callout confirms that an action has completed. The title is an attribute. The message is the content between the tags.
import { Component, Element, Prop, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { SlotWatcher } from '../../../shared/slots';

/**
 * A success callout confirms that an action has completed. The title is an attribute. The message is the content between the tags.
 *
 * @slot - The message.
 * @slot actions - 1 or 2 links or buttons for the next step.
 * @part base - The callout surface.
 * @part icon - The success icon.
 * @part title - The title text.
 * @part body - The message region.
 * @part actions - The actions row.
 */
@Component({
  tag: 'cf-success-callout',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../callout/callout.css',
    'success-callout.css',
    'success-callout.host.css',
  ],
  shadow: true,
})
export class CfSuccessCallout {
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
      <div part="base" class="cf-callout cf-success-callout" role="status" aria-labelledby={this.heading ? 'title' : undefined}>
        <Icon name="success" class="cf-callout__icon" />
        <div class="cf-callout__content">
          {this.heading ? (
            <p part="title" id="title" class="cf-callout__title">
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
