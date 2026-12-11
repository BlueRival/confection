// A button starts an action. With `href` it renders a link that looks like a button.
import { AttachInternals, Component, Element, Prop, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'warning' | 'accent';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonType = 'button' | 'submit' | 'reset';

/**
 * A button starts an action. With `href` it renders a link that looks like a button.
 *
 * @slot - The button label.
 * @part button - The native button or link.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'bx-button',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'button.css', 'button.host.css'],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class BxButton {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** How much the button stands out. */
  @Prop({ reflect: true }) variant: ButtonVariant = 'primary';
  /** The height of the button. */
  @Prop({ reflect: true }) size: ButtonSize = 'md';
  /** What the button does in a form: button, submit, or reset. */
  @Prop({ reflect: true }) type: ButtonType = 'button';
  /** Makes the button a link to this address. */
  @Prop() href?: string;
  /** Where the link opens, as the target of a link. */
  @Prop() target?: string;
  /** Blocks the button. */
  @Prop({ reflect: true, mutable: true }) disabled = false;
  /** Shows a spinner and blocks the button while an action runs. */
  @Prop({ reflect: true }) loading = false;
  /** Fills the width of its container. */
  @Prop({ reflect: true }) fullWidth = false;
  /** The icon before the label. */
  @Prop() iconStart?: IconName;
  /** The icon after the label. */
  @Prop() iconEnd?: IconName;
  /** The accessible name of the button, read by a screen reader. */
  @Prop() label?: string;
  /** The name the value is sent under with a form. */
  @Prop() name?: string;
  /** The value sent with the form under the name. */
  @Prop() value?: string;

  formDisabledCallback(disabled: boolean): void {
    this.disabled = disabled;
  }

  // Submit and reset buttons act on the host's form, as a native button in the form would.
  private readonly handleClick = (event: MouseEvent): void => {
    if (this.disabled || this.loading) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    const form = this.internals.form;
    if (!form || this.href) return;
    if (this.type === 'submit') {
      if (this.name) this.internals.setFormValue(this.value ?? '');
      form.requestSubmit();
    } else if (this.type === 'reset') {
      form.reset();
    }
  };

  private classes(): Record<string, boolean> {
    const iconOnly = Boolean(this.label) && !(this.host.textContent ?? '').trim();
    return {
      'bx-button': true,
      [`bx-button--${this.variant}`]: true,
      [`bx-button--${this.size}`]: this.size !== 'md',
      'bx-button--full-width': this.fullWidth,
      'bx-button--icon-only': iconOnly,
      'bx-button--loading': this.loading,
    };
  }

  private content() {
    const start = this.loading
      ? <span class="bx-button__spinner" aria-hidden="true"></span>
      : this.iconStart && <Icon name={this.iconStart} class="bx-button__icon" />;
    return [
      start,
      <slot></slot>,
      this.loading && <span class="bx-visually-hidden-text">Loading</span>,
      this.iconEnd && !this.loading && <Icon name={this.iconEnd} class="bx-button__icon" />,
    ];
  }

  render() {
    const inert = this.disabled || this.loading;
    if (this.href) {
      return (
        <a part="button" class={this.classes()} href={inert ? undefined : this.href} target={this.target}
          role={inert ? 'link' : undefined} aria-disabled={inert ? 'true' : undefined} aria-label={this.label}
          onClick={this.handleClick}>{this.content()}</a>
      );
    }
    // A loading button stays focusable so focus does not jump; aria-disabled blocks activation.
    return (
      <button part="button" class={this.classes()} type="button" disabled={this.disabled}
        aria-disabled={this.loading ? 'true' : undefined} aria-busy={this.loading ? 'true' : undefined}
        aria-label={this.label} onClick={this.handleClick}>{this.content()}</button>
    );
  }
}
