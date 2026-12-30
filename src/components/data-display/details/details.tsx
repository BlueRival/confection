// Implements components/details/spec.md, spec version 0.1.0. Renders the css-elements details inside its shadow
// root and adds the animation.
import { Component, Element, Event, Prop, h } from '@stencil/core';
import type { EventEmitter, VNode } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { SlotWatcher } from '../../../shared/slots';
import { targetOf } from '../../../shared/event-target';
import { CfInteractive } from '../../../shared/interactive';

/**
 * A single heading that shows and hides one block of content. It wraps the native `details` element and adds the
 * animation.
 *
 * @slot - The content that shows when it is open.
 * @part base - The native details element.
 * @part summary - The summary that opens and closes it.
 * @part icon - The chevron.
 * @part content - The block that shows when open.
 */
@Component({
  tag: 'cf-details',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'details.css', 'details.host.css'],
  shadow: true,
})
export class CfDetails extends CfInteractive {
  @Element() host!: HTMLElement;

  /** The text of the heading that opens and closes the content. */
  @Prop() summary = '';
  /** Whether the content is shown.  */
  @Prop({ mutable: true, reflect: true }) open = false;
  /** Draws it inside a box. */
  @Prop({ reflect: true }) boxed = false;
  /** A name that several share, of which only one is open at a time. */
  @Prop() name = '';

  /** When the content opens. */
  @Event({ eventName: 'cf-open', bubbles: true, composed: true, cancelable: false }) cfOpen!: EventEmitter<void>;
  /** When the content closes. */
  @Event({ eventName: 'cf-close', bubbles: true, composed: true, cancelable: false }) cfClose!: EventEmitter<void>;

  private readonly slots = new SlotWatcher(() => this.host);

  connectedCallback(): void {
    this.slots.connect();
  }

  disconnectedCallback(): void {
    this.slots.disconnect();
  }

  private readonly handleToggle = (event: Event): void => {
    const open = targetOf(event, HTMLDetailsElement).open;
    if (open === this.open) {
      return;
    }
    this.open = open;
    (open ? this.cfOpen : this.cfClose).emit();
  };

  render(): VNode {
    const classes = { 'cf-details': true, 'cf-details--animated': true, 'cf-details--boxed': this.boxed };
    return (
      <details part="base" class={classes} name={this.name || undefined} open={this.open} onToggle={this.handleToggle}>
        <summary part="summary" class="cf-details__summary">
          <span>{this.summary}</span>
          <Icon name="chevron-down" class="cf-details__icon" />
        </summary>
        <div part="content" class={{ 'cf-details__content': true, 'cf-details__content--text': this.slots.hasText() }}>
          <slot></slot>
        </div>
      </details>
    );
  }
}
