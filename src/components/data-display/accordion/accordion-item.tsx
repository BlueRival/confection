// Implements components/accordion/spec.md, spec version 0.1.0. Renders the css-elements accordion item inside its shadow root.
import { Component, Element, Method, Prop, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { CfInteractive } from '../../../shared/interactive';

let nextId = 0;

/**
 * An accordion item is a heading that opens and closes one section of content. Use it inside `cf-accordion`.
 *
 * @slot - The section content.
 * @part item - The outer block.
 * @part heading - The heading element that holds the trigger.
 * @part trigger - The button that opens and closes the section.
 * @part icon - The chevron.
 * @part panel - The region that holds the content.
 * @part content - The padded content box.
 */
@Component({
  tag: 'cf-accordion-item',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'accordion.css', 'accordion.host.css'],
  shadow: true,
})
export class CfAccordionItem extends CfInteractive {
  @Element() host!: HTMLElement;

  /** The text of the heading. */
  @Prop() heading = '';
  /** Whether the item is open. */
  @Prop({ mutable: true, reflect: true }) open = false;

  /** When the section opens. */
  @Event({ eventName: 'cf-open', bubbles: true, composed: true, cancelable: false }) cfOpen!: EventEmitter<void>;
  /** When the section closes. */
  @Event({ eventName: 'cf-close', bubbles: true, composed: true, cancelable: false }) cfClose!: EventEmitter<void>;

  private readonly uid = ++nextId;

  /** Opens or closes the section. Pass `emit` to send `cf-open` or `cf-close`. */
  @Method()
  async setOpen(open: boolean, emit = false): Promise<void> {
    this.applyOpen(open, emit);
  }

  private applyOpen(open: boolean, emit: boolean): void {
    if (this.open === open) {
      return;
    }
    this.open = open;
    if (emit) {
      (open ? this.cfOpen : this.cfClose).emit();
    }
  }

  // The heading level, read from the parent accordion.
  private level(): number {
    const parent = this.host.closest('cf-accordion');
    const level = Number(parent ? Reflect.get(parent, 'headingLevel') : 0);
    return Math.min(6, Math.max(1, level || 3));
  }

  private readonly handleClick = (): void => this.applyOpen(!this.open, true);

  render(): VNode {
    const triggerId = `trigger-${this.uid}`;
    const panelId = `panel-${this.uid}`;
    return (
      <div class={{ 'cf-accordion__item': true, 'cf-accordion__item--open': this.open }} part="item">
        <div class="cf-accordion__heading" role="heading" aria-level={this.level()} part="heading">
          <button
            type="button"
            class="cf-accordion__trigger"
            part="trigger"
            id={triggerId}
            aria-expanded={this.open ? 'true' : 'false'}
            aria-controls={panelId}
            onClick={this.handleClick}
          >
            <span class="cf-accordion__title">{this.heading}</span>
            <Icon name="chevron-down" class="cf-accordion__icon" />
          </button>
        </div>
        <div
          class={{ 'cf-accordion__panel': true, 'cf-accordion__panel--collapsible': true, 'cf-accordion__panel--open': this.open }}
          part="panel"
          id={panelId}
          role="region"
          aria-labelledby={triggerId}
        >
          <div class="cf-accordion__clip">
            <div class="cf-accordion__content" part="content">
              <slot></slot>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
