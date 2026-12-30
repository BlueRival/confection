import { textOf } from '../../../shared/language/language';
// Implements components/modal-dialog/spec.md, spec version 0.1.0. Renders the css-elements modal dialog inside its
// shadow root, on the native dialog element.
import { Component, Element, Event, Method, Prop, State, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { whenDrawn } from '../../../shared/drawn';
import { canFocus, deepActiveElement } from '../../../shared/focus';
import { lockScroll, unlockScroll } from '../../../shared/scroll-lock';
import { resizeObserver } from '../../../shared/observers';
import type { Size } from '../../../shared/setting-types';
import { isSlot } from '../../../shared/slots';
import { targetOf } from '../../../shared/event-target';
import { CfInteractive } from '../../../shared/interactive';

const within = (node: Element): readonly Element[] => [node, ...node.querySelectorAll('*')];

/**
 * A window that blocks the page until the user responds. It uses the native dialog element and `showModal()`.
 *
 * @slot - The dialog body.
 * @slot footer - The dialog actions.
 * @part dialog - The native dialog element.
 * @part surface - The visible window.
 * @part header - The header with the heading and the close button.
 * @part heading - The heading.
 * @part close-button - The close icon button.
 * @part body - The scrolling body.
 * @part footer - The footer with the actions.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-modal-dialog',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/slotted-container.css',
    '../../../shared/visually-hidden-text.css',
    'modal-dialog.css',
    'modal-dialog.host.css',
  ],
  shadow: true,
})
export class CfModalDialog extends CfInteractive {
  @Element() host!: HTMLElement;

  /** Whether the dialog is open. */
  @Prop({ reflect: true, mutable: true }) open = false;
  /** The heading of the dialog. */
  @Prop() heading = '';
  /** The size of the window: sm, md, lg, or full, which leaves only a narrow edge of the page. */
  @Prop({ reflect: true }) size: Size | 'full' = 'md';
  /** Keeps the dialog open when the user clicks the backdrop. */
  @Prop({ reflect: true }) persistent = false;
  /** Makes the dialog an alert that asks for a decision. */
  @Prop({ reflect: true }) alert = false;

  @State() hasFooter = false;
  @State() scrolls = false;
  /** When the dialog has opened and focus has moved inside. */
  @Event({ eventName: 'cf-open', bubbles: true, composed: true, cancelable: false }) cfOpen!: EventEmitter<void>;
  /** When the user is about to close it. `detail.reason` is the reason of `cf-close`. `preventDefault()` keeps it open, for example while there is unsaved work. The method `close` does not ask. */
  @Event({ eventName: 'cf-before-close', bubbles: true, composed: true, cancelable: true }) cfBeforeClose!: EventEmitter<{ reason: string }>;
  /** When the dialog has closed. `detail.reason` is `escape`, `close-button`, `backdrop`, or `method`. */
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

  /** Opens the dialog. */
  @Method()
  async show(): Promise<void> {
    this.open = true;
  }

  /** Closes the dialog. `reason` is `escape`, `close-button`, `backdrop`, or `method`, and is sent with `cf-close`. */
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

  // Known before the first draw, so a button in the footer can take the focus as soon as the dialog opens.
  componentWillLoad(): void {
    this.hasFooter = [...this.host.children].some((child) => child.slot === 'footer');
  }

  connectedCallback(): void {
    // A dialog that was connected with `open` set while it was off the page did not open then.
    if (this.seenOpen !== null) {
      this.syncDialog();
    }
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
      const body = this.query('.cf-modal-dialog__body');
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
        // The native close event can arrive late or not at all, so closing finishes here as well.
        this.finishClose();
      }
    }
  }

  private async openDialog(dialog: HTMLDialogElement): Promise<void> {
    if (!this.host.isConnected) {
      return;
    }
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

  // Focus goes to the element of the body with `autofocus`, to the first focusable one, or to the heading when the body has none.
  private async moveFocusIn(): Promise<void> {
    const inBody = this.focusableIn('slot:not([name])');
    const target = inBody.find((item) => item.matches('[autofocus]')) ?? inBody[0] ?? this.query<HTMLElement>('.cf-modal-dialog__heading');
    if (target) {
      await whenDrawn(target);
      target.focus();
    }
  }

  // The focusable elements assigned to a slot, in document order. A slot among them, from a component that holds this dialog, gives its own elements.
  private focusableIn(selector: string): HTMLElement[] {
    const slot = this.query<HTMLSlotElement>(selector);
    return (slot?.assignedElements({ flatten: true }) ?? [])
      .flatMap(within)
      .flatMap((node) => (isSlot(node) ? node.assignedElements({ flatten: true }).flatMap(within) : [node]))
      .filter(canFocus);
  }

  // Tab and Shift+Tab wrap inside the dialog, in the order close button, body, footer.
  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (event.key !== 'Tab' || event.defaultPrevented) {
      return;
    }
    const order = [
      this.query<HTMLElement>('.cf-modal-dialog__close'),
      ...(this.scrolls ? [this.query<HTMLElement>('.cf-modal-dialog__body')] : []),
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
    const body = this.query('.cf-modal-dialog__body');
    if (body) {
      this.scrolls = body.scrollHeight > body.clientHeight;
    }
  }

  // Escape closes through the component's own path, so the close does not depend on the browser firing the native
  // close event after cancel, which it does not always do.
  private readonly handleCancel = (event: Event): void => {
    event.preventDefault();
    this.closeFor('escape');
  };

  // A late native close event from an earlier close must not close a dialog that has opened again.
  // A second Escape makes some browsers close the native dialog without asking. When the page keeps the dialog open, the dialog comes back.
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
    const classes = { 'cf-modal-dialog': true, [`cf-modal-dialog--${this.size}`]: true };
    return (
      <dialog
        part="dialog"
        class={classes}
        role={this.alert ? 'alertdialog' : undefined}
        aria-labelledby="heading"
        aria-describedby={this.alert ? 'body' : undefined}
        onCancel={this.handleCancel}
        onClose={this.handleClose}
        onKeyDown={this.handleKeydown}
      >
        <div class="cf-modal-dialog__frame" onPointerDown={this.handlePointerDown} onClick={this.handleBackdropClick}>
          <div part="surface" class="cf-modal-dialog__surface">
            <div part="header" class="cf-modal-dialog__header">
              <h2 part="heading" class="cf-modal-dialog__heading" id="heading" tabindex="-1">
                {this.heading}
              </h2>
              <button
                part="close-button"
                class="cf-modal-dialog__close"
                type="button"
                aria-label={textOf(this.host, 'close')}
                onClick={this.handleCloseButton}
              >
                <Icon name="close" class="cf-modal-dialog__close-icon" />
              </button>
            </div>
            <div
              part="body"
              class="cf-modal-dialog__body cf-slotted-container"
              id="body"
              tabindex={this.scrolls ? '0' : undefined}
              role={this.scrolls ? 'region' : undefined}
              aria-labelledby={this.scrolls ? 'heading' : undefined}
            >
              <slot></slot>
            </div>
            <div part="footer" class="cf-modal-dialog__footer" hidden={!this.hasFooter}>
              <slot name="footer" onSlotchange={this.handleFooterSlot}></slot>
            </div>
          </div>
        </div>
      </dialog>
    );
  }
}
