// Implements components/disclosure/spec.md, spec version 0.1.0. Renders the css-elements disclosure inside its shadow
// root and adds the animation.
import { Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { SlotWatcher } from '../../../shared/slots';
import { targetOf } from '../../../shared/event-target';

/**
 * A single heading that shows and hides one block of content. It wraps the native `details` element and adds the
 * animation.
 *
 * @slot - The content that shows when the disclosure is open.
 * @fires toggle - The disclosure opened or closed. `detail.open` is the new state.
 * @part base - The native details element.
 * @part summary - The summary that opens and closes it.
 * @part icon - The chevron.
 * @part content - The block that shows when open.
 */
@Component({
  tag: 'cf-disclosure',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'disclosure.css', 'disclosure.host.css'],
  shadow: true,
})
export class CfDisclosure {
  @Element() host!: HTMLElement;

  /** The text of the heading that opens and closes the content. */
  @Prop() summary = '';
  /** Whether the content is shown. The disclosure fires `toggle` when it opens or closes. */
  @Prop({ mutable: true, reflect: true }) open = false;
  /** Draws the disclosure inside a box. */
  @Prop({ reflect: true }) boxed = false;
  /** A name shared by disclosures of which only one is open at a time. */
  @Prop() name = '';

  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  // Fires `toggle` with `detail.open` as the new state.
  private readonly handleToggle = (event: Event): void => {
    const open = targetOf(event, HTMLDetailsElement).open;
    if (open === this.open) {
      return;
    }
    this.open = open;
    this.host.dispatchEvent(new CustomEvent('toggle', { detail: { open }, bubbles: true, composed: true }));
  };

  render(): VNode {
    const classes = { 'cf-disclosure': true, 'cf-disclosure--animated': true, 'cf-disclosure--boxed': this.boxed };
    return (
      <details part="base" class={classes} name={this.name || undefined} open={this.open} onToggle={this.handleToggle}>
        <summary part="summary" class="cf-disclosure__summary">
          <span>{this.summary}</span>
          <Icon name="chevron-down" class="cf-disclosure__icon" />
        </summary>
        <div part="content" class={{ 'cf-disclosure__content': true, 'cf-disclosure__content--text': this.slots.hasText() }}>
          <slot></slot>
        </div>
      </details>
    );
  }
}
