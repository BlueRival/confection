// A callout sets one message apart from the text around it. The title is an attribute. The message is the content between the tags.
import { Component, Element, Prop, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';
import { SlotWatcher } from '../../../shared/slots';

const ICONS: Readonly<Record<string, IconName>> = { info: 'info', success: 'success', neutral: 'info', brand: 'info' };

/**
 * A callout sets one message apart from the text around it. The title is an attribute. The message is the content
 * between the tags.
 *
 * @slot - The message.
 * @slot actions - 1 or 2 links for the next step.
 * @part base - The callout surface.
 * @part icon - The variant icon.
 * @part title - The title text.
 * @part body - The message region.
 * @part actions - The actions row.
 */
@Component({
  tag: 'bx-callout',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'callout.css', 'callout.host.css'],
  shadow: true,
})
export class BxCallout {
  @Element() host!: HTMLElement;

  /** The kind of message: info, success, neutral, or brand. */
  @Prop({ reflect: true }) variant: 'info' | 'success' | 'neutral' | 'brand' = 'info';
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
    const variant = ICONS[this.variant] ? this.variant : 'info';
    return (
      <div part="base" class={{ 'bx-callout': true, [`bx-callout--${variant}`]: variant !== 'info' }} role="note"
        aria-labelledby={this.heading ? 'title' : undefined}>
        <Icon name={ICONS[variant] ?? 'info'} class="bx-callout__icon" />
        <div class="bx-callout__content">
          {this.heading ? <p part="title" class="bx-callout__title" id="title">{this.heading}</p> : null}
          <div part="body" class={{ 'bx-callout__body': true, 'bx-callout__body--text': this.slots.hasText() }}><slot></slot></div>
          {this.slots.has('actions') ? <div part="actions" class="bx-callout__actions"><slot name="actions"></slot></div> : null}
        </div>
      </div>
    );
  }
}
