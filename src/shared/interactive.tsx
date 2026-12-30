// Base class for every component that a person can press or move the focus to. It declares the common events that all of them have, and sends each one from
// the browser's own event. The browser's events are left as they are. A press inside several components is answered once, by the smallest one, whose
// event then goes up through the others (event-delivery.ts).
import { Event, Listen } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { componentAt } from './event-delivery';
import type { HeldKeys, KeyDetail } from './interactive.types';

// The events of the browser that a component has answered.
const answered = new WeakSet<globalThis.Event>();

const heldKeys = ({ altKey, ctrlKey, metaKey, shiftKey }: HeldKeys): HeldKeys => ({ altKey, ctrlKey, metaKey, shiftKey });
const keyOf = (event: KeyboardEvent): KeyDetail => ({ key: event.key, code: event.code, repeat: event.repeat, ...heldKeys(event) });

export abstract class CfInteractive {
  abstract host: HTMLElement;

  /** When the user presses it with the mouse, a finger, Enter or Space. `detail` says which of Alt, Ctrl, Meta and Shift were held. `preventDefault()` keeps a link from opening. */
  @Event({ eventName: 'cf-click', bubbles: true, composed: true, cancelable: true }) cfClick!: EventEmitter<HeldKeys>;
  /** When a key goes down while it has the focus. `detail.key` is the key. `preventDefault()` keeps the browser from acting on the key. */
  @Event({ eventName: 'cf-key-down', bubbles: true, composed: true, cancelable: true }) cfKeyDown!: EventEmitter<KeyDetail>;
  /** When a key comes up while it has the focus. `detail.key` is the key. */
  @Event({ eventName: 'cf-key-up', bubbles: true, composed: true, cancelable: false }) cfKeyUp!: EventEmitter<KeyDetail>;
  /** After it gets the focus. The `cf-blur` of the component that had the focus comes first. */
  @Event({ eventName: 'cf-focus', bubbles: true, composed: true, cancelable: false }) cfFocus!: EventEmitter<void>;
  /** After it loses the focus. */
  @Event({ eventName: 'cf-blur', bubbles: true, composed: true, cancelable: false }) cfBlur!: EventEmitter<void>;

  /** Whether this component is the one that answers the event of the browser: no smaller one has, and it is not blocked. */
  protected answers(event: globalThis.Event): boolean {
    if (answered.has(event)) {
      return false;
    }
    answered.add(event);
    return Reflect.get(this, 'disabled') !== true && Reflect.get(this, 'loading') !== true;
  }

  // The focus moves inside this component: it neither came nor went.
  private isInside({ relatedTarget }: FocusEvent): boolean {
    return componentAt(relatedTarget) === this.host;
  }

  @Listen('click')
  handlePressed(event: MouseEvent): void {
    if (this.answers(event) && this.cfClick.emit(heldKeys(event)).defaultPrevented) {
      event.preventDefault();
    }
  }

  @Listen('keydown')
  handleKeyDown(event: KeyboardEvent): void {
    if (this.answers(event) && this.cfKeyDown.emit(keyOf(event)).defaultPrevented) {
      event.preventDefault();
    }
  }

  @Listen('keyup')
  handleKeyUp(event: KeyboardEvent): void {
    if (this.answers(event)) {
      this.cfKeyUp.emit(keyOf(event));
    }
  }

  @Listen('focusin')
  handleFocusCame(event: FocusEvent): void {
    if (this.answers(event) && !this.isInside(event)) {
      this.cfFocus.emit();
    }
  }

  @Listen('focusout')
  handleFocusWent(event: FocusEvent): void {
    if (this.answers(event) && !this.isInside(event)) {
      this.cfBlur.emit();
    }
  }
}
