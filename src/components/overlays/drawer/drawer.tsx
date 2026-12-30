import { textOf } from '../../../shared/language/language';
// Implements components/drawer/spec.md, spec version 0.1.0. Renders the css-elements drawer inside its shadow root,
// on the native dialog element.
import { Component, Element, Event, Method, Prop, State, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { whenDrawn } from '../../../shared/drawn';
import { canFocus, deepActiveElement } from '../../../shared/focus';
import { lockScroll, unlockScroll } from '../../../shared/scroll-lock';
import { resizeObserver } from '../../../shared/observers';
import type { Size } from '../../../shared/setting-types';
import { targetOf } from '../../../shared/event-target';
import { CfInteractive } from '../../../shared/interactive';

/**
 * A side panel that slides in from the start or end edge and blocks the page until it closes. It uses the native
 * dialog element and `showModal()`.
 *
 * @slot - The drawer body.
 * @slot footer - The drawer actions.
 * @part dialog - The native dialog element.
 * @part surface - The visible panel.
 * @part header - The header with the heading and the close button.
 * @part heading - The heading.
 * @part close-button - The close icon button.
 * @part body - The scrolling body.
 * @part footer - The footer with the actions.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-drawer',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/slotted-container.css',
    '../../../shared/visually-hidden-text.css',
    'drawer.css',
    'drawer.host.css',
  ],
  shadow: true,
})
export class CfDrawer extends CfInteractive {
  @Element() host!: HTMLElement;

  /** Whether the drawer is open. */
  @Prop({ reflect: true, mutable: true }) open = false;
  /** The heading of the drawer. */
  @Prop() heading = '';
  /** The width of the panel: sm, md, or lg. */
  @Prop({ reflect: true }) size: Size = 'md';
  /** Keeps the drawer open when the user clicks the backdrop. */
  @Prop({ reflect: true }) persistent = false;
  /** The edge the drawer slides in from: start or end. */
  @Prop({ reflect: true }) placement: 'start' | 'end' = 'end';

  @State() hasFooter = false;
  @State() scrolls = false;
  /** When the drawer has opened and focus has moved inside. */
  @Event({ eventName: 'cf-open', bubbles: true, composed: true, cancelable: false }) cfOpen!: EventEmitter<void>;
  /** When the user is about to close it. `detail.reason` is the reason of `cf-close`. `preventDefault()` keeps it open, for example while there is unsaved work. The method `close` does not ask. */
  @Event({ eventName: 'cf-before-close', bubbles: true, composed: true, cancelable: true }) cfBeforeClose!: EventEmitter<{ reason: string }>;
  /** When the drawer has closed. `detail.reason` is `escape`, `close-button`, `backdrop`, or `method`. */
  @Event({ eventName: 'cf-close', bubbles: true, composed: true, cancelable: false }) cfClose!: EventEmitter<{ reason: string }>;

  private seenOpen: boolean | null = null;
  private shown = false;
  // Whether the page has just refused to let it close.
  private kept = false;
  private opener: Element | null = null;
  private reason = '';
  private pointerDownTarget: EventTarget | null = null;
  private locked = false;
  private resizeObserver: ResizeObserver | undefined;

  /** Opens the drawer. */
  @Method()
  async show(): Promise<void> {
    this.open = true;
  }

  /** Closes the drawer. `reason` is `escape`, `close-button`, `backdrop`, or `method`, and is sent with `cf-close`. */
  @Method()
  async close(reason = 'method'): Promise<void> {
    this.closeFor(reason);
  }

  private closeFor(reason: string): void {
    if (!this.open) {
      return;
    }
    this.kept = reason !== 'method' && this.cfBeforeClose.emit({ reason }).defaultPrevented;
    if (this.kept) {
      return;
    }
    this.reason = reason;
    this.open = false;
  }

  private dialog(): HTMLDialogElement | null {
    return this.host.shadowRoot?.querySelector('dialog') ?? null;
  }

  private query<T extends Element>(selector: string): T | null {
    return this.host.shadowRoot?.querySelector<T>(selector) ?? null;
  }

  disconnectedCallback(): void {
    this.resizeObserver?.disconnect();
    if (!this.locked) {
      return;
    }
    this.locked = false;
    unlockScroll();
  }

  componentDidRender(): void {
    if (!this.resizeObserver) {
      this.resizeObserver = resizeObserver(() => this.measure());
      const body = this.query('.cf-drawer__body');
      if (body) {
        this.resizeObserver.observe(body);
      }
    }
    if (this.seenOpen === this.open) {
      return;
    }
    this.seenOpen = this.open;
    this.syncDialog();
  }

  // Brings the native dialog to the state of `open`.
  private syncDialog(): void {
    const dialog = this.dialog();
    if (dialog) {
      if (this.open && !dialog.open) {
        void this.openDialog(dialog);
      } else if (!this.open && dialog.open) {
        dialog.close();
        // The native close event is not reliable after an earlier Escape close, so closing finishes here as well.
        this.finishClose();
      }
    }
  }

  private async openDialog(dialog: HTMLDialogElement): Promise<void> {
    this.opener = deepActiveElement();
    this.shown = true;
    dialog.showModal();
    if (!this.locked) {
      this.locked = true;
      lockScroll();
    }
    this.measure();
    await this.moveFocusIn();
    this.cfOpen.emit();
  }

  // Focus goes to the first focusable element in the body, or to the heading when the body has none.
  private async moveFocusIn(): Promise<void> {
    const target = this.focusableIn('slot:not([name])')[0] ?? this.query<HTMLElement>('.cf-drawer__heading');
    if (target) {
      await whenDrawn(target);
      target.focus();
    }
  }

  // The focusable elements assigned to a slot, in document order.
  private focusableIn(selector: string): HTMLElement[] {
    const slot = this.query<HTMLSlotElement>(selector);
    return (slot?.assignedElements({ flatten: true }) ?? []).flatMap((node) => [node, ...node.querySelectorAll('*')]).filter(canFocus);
  }

  // Tab and Shift+Tab wrap inside the dialog, in the order close button, body, footer.
  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (event.key !== 'Tab' || event.defaultPrevented) {
      return;
    }
    const order = [
      this.query<HTMLElement>('.cf-drawer__close'),
      ...(this.scrolls ? [this.query<HTMLElement>('.cf-drawer__body')] : []),
      ...this.focusableIn('slot:not([name])'),
      ...this.focusableIn('slot[name="footer"]'),
    ].filter((item): item is HTMLElement => item !== null);
    const path = event.composedPath();
    const index = order.findIndex((item) => path.includes(item));
    if (event.shiftKey && index <= 0) {
      event.preventDefault();
      order[order.length - 1]?.focus();
    } else if (!event.shiftKey && index === order.length - 1) {
      event.preventDefault();
      order[0]?.focus();
    }
  };

  private measure(): void {
    const body = this.query('.cf-drawer__body');
    if (body) {
      this.scrolls = body.scrollHeight > body.clientHeight;
    }
  }

  // Escape. When the browser lets the event be canceled, the drawer closes itself so that close always fires
  // cf-close. Otherwise the browser closes the dialog, and the check below finishes the close if no close event comes.
  private readonly handleCancel = (event: Event): void => {
    this.reason = 'escape';
    if (event.cancelable) {
      event.preventDefault();
      this.closeFor('escape');
    } else {
      setTimeout(() => {
        if (this.shown && !this.dialog()?.open) {
          this.finishClose();
        }
      }, 0);
    }
  };

  // A late native close event from an earlier close must not close a drawer that has opened again.
  // A second Escape makes some browsers close the native dialog without asking. When the page keeps the drawer open, the dialog comes back.
  private readonly handleClose = (): void => {
    const dialog = this.dialog();
    if (dialog?.open) {
      return;
    }
    if (this.kept && this.open) {
      this.kept = false;
      dialog?.showModal();
      return;
    }
    this.finishClose();
  };

  // Runs once for each close, whether the native close event or the property change comes first.
  private finishClose(): void {
    if (!this.shown) {
      return;
    }
    this.shown = false;
    this.open = false;
    if (this.locked) {
      this.locked = false;
      unlockScroll();
    }
    const reason = this.reason || 'method';
    this.reason = '';
    const opener = this.opener;
    this.opener = null;
    if (opener?.isConnected && opener instanceof HTMLElement) {
      opener.focus();
    }
    this.cfClose.emit({ reason });
  }

  private readonly handlePointerDown = (event: PointerEvent): void => {
    this.pointerDownTarget = event.target;
  };

  private readonly handleBackdropClick = (event: MouseEvent): void => {
    const frame = event.currentTarget;
    if (event.target === frame && this.pointerDownTarget === frame && !this.persistent) {
      this.closeFor('backdrop');
    }
    this.pointerDownTarget = null;
  };

  private readonly handleCloseButton = (): void => this.closeFor('close-button');

  private readonly handleFooterSlot = (event: Event): void => {
    const slot = targetOf(event, HTMLSlotElement);
    this.hasFooter = slot.assignedNodes({ flatten: true }).length > 0;
  };

  render() {
    const classes = { 'cf-drawer': true, [`cf-drawer--${this.size}`]: true, [`cf-drawer--${this.placement}`]: true };
    return (
      <dialog
        part="dialog"
        class={classes}
        aria-labelledby="heading"
        onCancel={this.handleCancel}
        onClose={this.handleClose}
        onKeyDown={this.handleKeydown}
      >
        <div class="cf-drawer__frame" onPointerDown={this.handlePointerDown} onClick={this.handleBackdropClick}>
          <div part="surface" class="cf-drawer__surface">
            <div part="header" class="cf-drawer__header">
              <h2 part="heading" class="cf-drawer__heading" id="heading" tabindex="-1">
                {this.heading}
              </h2>
              <button
                part="close-button"
                class="cf-drawer__close"
                type="button"
                aria-label={textOf(this.host, 'close')}
                onClick={this.handleCloseButton}
              >
                <Icon name="close" class="cf-drawer__close-icon" />
              </button>
            </div>
            <div
              part="body"
              class="cf-drawer__body cf-slotted-container"
              id="body"
              tabindex={this.scrolls ? '0' : undefined}
              role={this.scrolls ? 'region' : undefined}
              aria-labelledby={this.scrolls ? 'heading' : undefined}
            >
              <slot></slot>
            </div>
            <div part="footer" class="cf-drawer__footer" hidden={!this.hasFooter}>
              <slot name="footer" onSlotchange={this.handleFooterSlot}></slot>
            </div>
          </div>
        </div>
      </dialog>
    );
  }
}
