// A preview of what a link leads to, which opens while the pointer or the keyboard focus is on the link.
import { Component, Element, Event, Method, Prop, State, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { leftInWindow, opensAbove } from '../../../shared/popup';
import { placementWatch } from '../../../shared/placement-watch';

// The room kept between the card and the sides of the window.
const EDGE = 16;
// How long the card stays after the pointer leaves, so that a pointer that slips off for a moment does not close it.
const CLOSE_DELAY = 200;

const isKeyboardFocus = (event: FocusEvent): boolean => {
  const origin = event.composedPath()[0];
  return origin instanceof globalThis.Element && origin.matches(':focus-visible');
};

/**
 * A card with a preview of what a link leads to. It opens when a mouse rests on the link or the keyboard focus reaches
 * it, and stays open while the pointer or the focus is on the link or the card. Escape closes it. A touch does not open
 * it: the touch follows the link. Everything in the card is therefore also on the page that the link leads to.
 *
 * @slot trigger - The link that the card is about.
 * @slot - The preview: a few lines, and at most 2 links or buttons.
 * @fires cf-open - When the card has opened. A page can load the preview then.
 * @fires cf-close - When the card has closed.
 * @part card - The card with the space between it and the link.
 * @part surface - The surface of the card.
 */
@Component({
  tag: 'cf-hover-card',
  styleUrls: ['../../../shared/shadow-base.css', 'hover-card.css', 'hover-card.host.css'],
  shadow: true,
})
export class CfHoverCard {
  @Element() host!: HTMLElement;

  /** The accessible name of the card, such as "About Dana Ortiz". */
  @Prop() label = '';
  /** How long the pointer or the focus must stay on the link, in milliseconds, before the card opens. */
  @Prop() delay = 500;
  /** Whether the card is open. */
  @Prop({ reflect: true, mutable: true }) open = false;

  @State() _above = false;
  /** When the card has opened. A page can load the preview then. */
  @Event({ eventName: 'cf-open', bubbles: true, composed: true, cancelable: false }) cfOpen!: EventEmitter<void>;
  /** When the card has closed. */
  @Event({ eventName: 'cf-close', bubbles: true, composed: true, cancelable: false }) cfClose!: EventEmitter<void>;

  private timer: number | undefined;
  private wasOpen = false;
  private hasPointer = false;
  private hasFocus = false;
  private card: HTMLElement | undefined;
  private readonly watch = placementWatch(() => this.place());

  private readonly handleEscape = (event: KeyboardEvent): void => {
    if (event.key !== 'Escape' || !this.open) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    this.returnFocus();
    this.setOpen(false);
  };

  connectedCallback(): void {
    document.addEventListener('keydown', this.handleEscape, true);
  }

  disconnectedCallback(): void {
    document.removeEventListener('keydown', this.handleEscape, true);
    clearTimeout(this.timer);
    this.watch.stop();
  }

  componentDidRender(): void {
    if (this.open === this.wasOpen) {
      return;
    }
    this.wasOpen = this.open;
    if (this.open) {
      this.didOpen();
    } else {
      this.didClose();
    }
  }

  private didOpen(): void {
    this.place();
    if (this.card) {
      this.watch.start([this.card]);
    }
    this.cfOpen.emit();
  }

  private didClose(): void {
    this.watch.stop();
    this.cfClose.emit();
  }

  /** Opens the card now, without the delay. */
  @Method()
  async show(): Promise<void> {
    this.setOpen(true);
  }

  /** Closes the card. */
  @Method()
  async hide(): Promise<void> {
    this.setOpen(false);
  }

  private setOpen(open: boolean): void {
    clearTimeout(this.timer);
    this.open = open;
  }

  // Focus that is in the card goes back to the link before the card closes, so it is not lost.
  private returnFocus(): void {
    const trigger = this.host.querySelector<HTMLElement>(':scope > [slot="trigger"]');
    if (this.card?.matches(':focus-within')) {
      trigger?.focus();
    }
  }

  // Opens below the link, or above it when there is no room below and more above, and moves sideways until the card fits the window.
  private place(): void {
    const box = this.card?.parentElement?.getBoundingClientRect();
    if (!this.card || !box) {
      return;
    }
    const width = this.card.offsetWidth;
    const wanted = getComputedStyle(this.card).direction === 'rtl' ? box.right - width : box.left;
    this.card.style.setProperty('--_left', `${Math.round(leftInWindow(wanted, width, EDGE) - box.left)}px`);
    this._above = opensAbove(box, this.card.offsetHeight);
  }

  // Opens or closes the card a moment after the pointer or the focus arrives or is gone.
  private settle(): void {
    clearTimeout(this.timer);
    const wanted = this.hasPointer || this.hasFocus;
    if (wanted !== this.open) {
      this.timer = window.setTimeout(() => this.setOpen(wanted), wanted ? this.delay : CLOSE_DELAY);
    }
  }

  private readonly handlePointerEnter = (event: PointerEvent): void => {
    if (event.pointerType === 'touch') {
      return;
    }
    this.hasPointer = true;
    this.settle();
  };

  private readonly handlePointerLeave = (): void => {
    this.hasPointer = false;
    this.settle();
  };

  private readonly handleFocusIn = (event: FocusEvent): void => {
    this.hasFocus = isKeyboardFocus(event);
    this.settle();
  };

  private readonly handleFocusOut = (): void => {
    this.hasFocus = false;
    this.settle();
  };

  render() {
    return (
      <div
        class={{ 'cf-hover-card': true, 'cf-hover-card--open': this.open, 'cf-hover-card--above': this._above }}
        onPointerEnter={this.handlePointerEnter}
        onPointerLeave={this.handlePointerLeave}
        onFocusin={this.handleFocusIn}
        onFocusout={this.handleFocusOut}
      >
        <slot name="trigger"></slot>
        <div
          part="card"
          class="cf-hover-card__card"
          role="group"
          aria-label={this.label || undefined}
          ref={(card) => {
            this.card = card;
          }}
        >
          <div part="surface" class="cf-hover-card__surface">
            <slot></slot>
          </div>
        </div>
      </div>
    );
  }
}
