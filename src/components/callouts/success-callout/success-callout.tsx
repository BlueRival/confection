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
  tag: 'bx-success-callout',
  styleUrls: [
    '../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', '../callout/callout.css',
    'success-callout.css', 'success-callout.host.css',
  ],
  shadow: true,
})
export class BxSuccessCallout {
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
      <div part="base" class="bx-callout bx-success-callout" role="status" aria-labelledby={this.heading ? 'title' : undefined}>
        <Icon name="success" class="bx-callout__icon" />
        <div class="bx-callout__content">
          {this.heading ? <p part="title" id="title" class="bx-callout__title">{this.heading}</p> : null}
          <div part="body" class={{ 'bx-callout__body': true, 'bx-callout__body--text': this.slots.hasText() }}><slot></slot></div>
          {this.slots.has('actions') ? <div part="actions" class="bx-callout__actions"><slot name="actions"></slot></div> : null}
        </div>
      </div>
    );
  }
}
