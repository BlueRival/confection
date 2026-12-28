// Implements components/confirmation-dialog/spec.md, spec version 0.1.0. Renders the css-elements confirmation dialog
// inside its shadow root, on cf-modal-dialog.
import { Component, Element, Event, Method, Prop, State, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { whenDrawn } from '../../../shared/drawn';
import { Icon } from '../../../shared/icon/icon';
import type { ConfirmationVariant } from '../../../shared/setting-types';
import { textOf } from '../../../shared/language/language';
import { fieldText } from '../../../shared/event-target';

/**
 * A dialog that asks the user to confirm an action. `confirmDialog(options)` opens one and returns a Promise of true
 * or false.
 *
 * @fires cf-confirm - When the user presses the confirm button.
 * @fires cf-cancel - When the user cancels with the cancel button, Escape, the close button, or the backdrop.
 * @fires cf-close - When the dialog has closed. Comes from the modal dialog inside.
 * @part dialog - The modal dialog.
 * @part message - The message text.
 * @part confirm-text - The field for the required text.
 * @part cancel-button - The cancel button.
 * @part confirm-button - The confirm button.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-confirmation-dialog',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    'confirmation-dialog.css',
    'confirmation-dialog.host.css',
  ],
  shadow: true,
})
export class CfConfirmationDialog {
  @Element() host!: HTMLElement;

  /** Whether the dialog is open. */
  @Prop({ reflect: true, mutable: true }) open = false;
  /** The heading of the dialog. */
  @Prop() heading = '';
  /** The question or the warning the user confirms. */
  @Prop() message = '';
  /** The text of the confirm button. Without it, the text `confirm` of the language of the page: "Confirm" in English. */
  @Prop() confirmLabel?: string;
  /** The text of the cancel button. Without it, the text `cancel` of the language of the page: "Cancel" in English. */
  @Prop() cancelLabel?: string;
  /** The look of the dialog: default, warning for an action with effects to think about, or destructive for one that deletes or removes. The last two add an icon and color the confirm button. */
  @Prop({ reflect: true }) variant: ConfirmationVariant = 'default';
  /** Text the user must type before the confirm button turns on. Empty for no typing. */
  @Prop() requireText = '';

  @State() typed = '';
  /** When the user presses the confirm button. */
  @Event({ eventName: 'cf-confirm', bubbles: true, composed: true, cancelable: false }) cfConfirm!: EventEmitter<void>;
  /** When the user cancels with the cancel button, Escape, the close button, or the backdrop. */
  @Event({ eventName: 'cf-cancel', bubbles: true, composed: true, cancelable: false }) cfCancel!: EventEmitter<void>;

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
    const modal = this.host.shadowRoot?.querySelector('cf-modal-dialog');
    const close = modal ? Reflect.get(modal, 'close') : undefined;
    if (modal && typeof close === 'function') {
      void close.call(modal, 'method');
    }
  }

  private canConfirm(): boolean {
    return !this.requireText || this.typed === this.requireText;
  }

  private readonly handleConfirm = (): void => {
    if (!this.canConfirm()) {
      return;
    }
    this.decided = true;
    this.cfConfirm.emit();
    this.closeModal();
  };

  private readonly handleCancel = (): void => this.closeModal();

  private readonly handleOpen = async (): Promise<void> => {
    // A decision with no text to type starts on the safe choice.
    if (this.requireText) {
      return;
    }
    const cancel = this.host.shadowRoot?.querySelector<HTMLElement>('[part="cancel-button"]');
    if (cancel) {
      await whenDrawn(cancel);
      cancel.focus();
    }
  };

  private readonly handleClose = (): void => {
    this.open = false;
    if (!this.decided) {
      this.cfCancel.emit();
    }
    this.decided = false;
    this.typed = '';
  };

  private readonly handleTyped = (event: Event): void => {
    this.typed = fieldText(event);
  };

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (event.key === 'Enter' && this.canConfirm()) {
      event.preventDefault();
      this.handleConfirm();
    }
  };

  private renderConfirmText() {
    return (
      <cf-text-input
        part="confirm-text"
        class="cf-confirmation-dialog__confirm-text"
        label={textOf(this.host, 'typeTextToConfirm', { text: this.requireText })}
        hint={textOf(this.host, 'typeToConfirm', { button: this.confirmLabel ?? textOf(this.host, 'confirm') })}
        autocomplete="off"
        spellcheck="false"
        value={this.typed}
        onInput={this.handleTyped}
        onKeyDown={this.handleKeydown}
      ></cf-text-input>
    );
  }

  render() {
    const marked = this.variant === 'warning' || this.variant === 'destructive' ? this.variant : null;
    return (
      <cf-modal-dialog
        part="dialog"
        size="sm"
        alert
        heading={this.heading}
        open={this.open}
        persistent={Boolean(this.requireText)}
        onCf-open={this.handleOpen}
        onCf-close={this.handleClose}
      >
        <div class="cf-confirmation-dialog__content">
          <div class="cf-confirmation-dialog__summary">
            {marked ? <Icon name="warning" class={`cf-confirmation-dialog__icon cf-confirmation-dialog__icon--${marked}`} /> : null}
            <p part="message" class="cf-confirmation-dialog__message">
              {this.message}
            </p>
          </div>
          {this.requireText ? this.renderConfirmText() : null}
        </div>
        <cf-button slot="footer" part="cancel-button" variant="secondary" onClick={this.handleCancel}>
          {this.cancelLabel ?? textOf(this.host, 'cancel')}
        </cf-button>
        <cf-button slot="footer" part="confirm-button" variant={marked ?? 'primary'} disabled={!this.canConfirm()} onClick={this.handleConfirm}>
          {this.confirmLabel ?? textOf(this.host, 'confirm')}
        </cf-button>
      </cf-modal-dialog>
    );
  }
}
