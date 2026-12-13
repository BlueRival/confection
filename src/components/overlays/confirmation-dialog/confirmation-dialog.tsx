// Implements components/confirmation-dialog/spec.md, spec version 0.1.0. Renders the css-elements confirmation dialog
// inside its shadow root, on bx-modal-dialog.
import { Component, Element, Event, Method, Prop, State, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { whenDrawn } from '../../../shared/drawn';
import { Icon } from '../../../shared/icon/icon';
import type { ConfirmationVariant } from '../../../shared/setting-types';

/**
 * A dialog that asks the user to confirm an action. `confirmDialog(options)` opens one and returns a Promise of true
 * or false.
 *
 * @fires bx-confirm - When the user presses the confirm button.
 * @fires bx-cancel - When the user cancels with the cancel button, Escape, the close button, or the backdrop.
 * @fires bx-close - When the dialog has closed. Comes from the modal dialog inside.
 * @part dialog - The modal dialog.
 * @part message - The message text.
 * @part confirm-text - The field for the required text.
 * @part cancel-button - The cancel button.
 * @part confirm-button - The confirm button.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'bx-confirmation-dialog',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'confirmation-dialog.css', 'confirmation-dialog.host.css'],
  shadow: true,
})
export class BxConfirmationDialog {
  @Element() host!: HTMLElement;

  /** Whether the dialog is open. */
  @Prop({ reflect: true, mutable: true }) open = false;
  /** The heading of the dialog. */
  @Prop() heading = '';
  /** The question or the warning the user confirms. */
  @Prop() message = '';
  /** The text of the confirm button. */
  @Prop() confirmLabel = 'Confirm';
  /** The text of the cancel button. */
  @Prop() cancelLabel = 'Cancel';
  /** The look of the dialog: default, or warning, which adds a warning icon and a warning confirm button. */
  @Prop({ reflect: true }) variant: ConfirmationVariant = 'default';
  /** Text the user must type before the confirm button turns on. Empty for no typing. */
  @Prop() requireText = '';

  @State() typed = '';
  /** When the user presses the confirm button. */
  @Event({ eventName: 'bx-confirm', bubbles: true, composed: true, cancelable: false }) bxConfirm!: EventEmitter<void>;
  /** When the user cancels with the cancel button, Escape, the close button, or the backdrop. */
  @Event({ eventName: 'bx-cancel', bubbles: true, composed: true, cancelable: false }) bxCancel!: EventEmitter<void>;

  private decided = false;

  /** Opens the dialog. */
  @Method()
  async show(): Promise<void> {
    this.open = true;
  }

  /** Closes the dialog. It counts as a cancel. */
  @Method()
  async close(): Promise<void> {
    this.closeModal();
  }

  private closeModal(): void {
    const modal = this.host.shadowRoot?.querySelector('bx-modal-dialog');
    const close: unknown = modal ? Reflect.get(modal, 'close') : undefined;
    if (modal && typeof close === 'function') void close.call(modal, 'method');
  }

  private canConfirm(): boolean {
    return !this.requireText || this.typed === this.requireText;
  }

  private readonly handleConfirm = (): void => {
    if (!this.canConfirm()) return;
    this.decided = true;
    this.bxConfirm.emit();
    this.closeModal();
  };

  private readonly handleCancel = (): void => this.closeModal();

  private readonly handleOpen = async (): Promise<void> => {
    // A decision with no text to type starts on the safe choice.
    if (this.requireText) return;
    const cancel = this.host.shadowRoot?.querySelector<HTMLElement>('[part="cancel-button"]');
    if (!cancel) return;
    await whenDrawn(cancel);
    cancel.focus();
  };

  private readonly handleClose = (): void => {
    this.open = false;
    if (!this.decided) this.bxCancel.emit();
    this.decided = false;
    this.typed = '';
  };

  private readonly handleTyped = (event: Event): void => {
    this.typed = (event.target as HTMLInputElement).value;
  };

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (event.key === 'Enter' && this.canConfirm()) {
      event.preventDefault();
      this.handleConfirm();
    }
  };

  private renderConfirmText() {
    return (
      <bx-text-input part="confirm-text" class="bx-confirmation-dialog__confirm-text" label={`Type ${this.requireText} to confirm`}
        hint={`The ${this.confirmLabel} button turns on when the text matches exactly.`} autocomplete="off" spellcheck="false"
        value={this.typed} onInput={this.handleTyped} onKeyDown={this.handleKeydown}></bx-text-input>
    );
  }

  render() {
    const warning = this.variant === 'warning';
    return (
      <bx-modal-dialog part="dialog" size="sm" alert heading={this.heading} open={this.open} persistent={Boolean(this.requireText)}
        onBx-open={this.handleOpen} onBx-close={this.handleClose}>
        <div class="bx-confirmation-dialog__content">
          <div class="bx-confirmation-dialog__summary">
            {warning ? <Icon name="warning" class="bx-confirmation-dialog__icon" /> : null}
            <p part="message" class="bx-confirmation-dialog__message">{this.message}</p>
          </div>
          {this.requireText ? this.renderConfirmText() : null}
        </div>
        <bx-button slot="footer" part="cancel-button" variant="secondary" onClick={this.handleCancel}>{this.cancelLabel}</bx-button>
        <bx-button slot="footer" part="confirm-button" variant={warning ? 'warning' : 'primary'} disabled={!this.canConfirm()}
          onClick={this.handleConfirm}>{this.confirmLabel}</bx-button>
      </bx-modal-dialog>
    );
  }
}
