// A button starts an action. With `href` it renders a link that looks like a button.
import { AttachInternals, Component, Element, Event, Prop, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';
import type { ButtonVariant, Size } from '../../../shared/setting-types';
import { textOf } from '../../../shared/language/language';
import { isIconOnly, missingOf, nameOf, noteOf } from './button.helpers';
import type { ButtonShow } from './button.helpers';

export type ButtonType = 'button' | 'submit' | 'reset';

/**
 * A button starts an action. With `href` it renders a link that looks like a button. With `show="icon"` only its icon
 * shows, and its label is the accessible name and the text of a tooltip. With `toggle` it keeps an on and off state in
 * `pressed`.
 *
 * @slot - The text of the button. It takes the place of `label` on the button.
 * @fires click - Native click. Not fired while disabled or loading.
 * @fires cf-toggle - When the user changes a toggle button. `detail.pressed` is the new state.
 * @part button - The native button or link.
 * @part icon - Each icon it shows.
 * @part badge - The count or the dot on the corner of the button.
 */
@Component({
  tag: 'cf-button',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'button.css', 'button.states.css', 'button.host.css'],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class CfButton {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** How much the button stands out. */
  @Prop({ reflect: true }) variant: ButtonVariant = 'primary';
  /** The height of the button. */
  @Prop({ reflect: true }) size: Size = 'md';
  /** What the button does in a form: button, submit, or reset. */
  @Prop({ reflect: true }) type: ButtonType = 'button';
  /** Makes the button a link to this address. */
  @Prop() href?: string;
  /** Where the link opens, as the target of a link. */
  @Prop() target?: string;
  /** Blocks the button. With `show="icon"` it stays focusable, so a keyboard user can still read its label. */
  @Prop({ reflect: true, mutable: true }) disabled = false;
  /** Shows a spinner and blocks the button while an action runs. */
  @Prop({ reflect: true }) loading = false;
  /** Fills the width of its container. */
  @Prop({ reflect: true }) fullWidth = false;
  /** What the button shows: both, icon, or label. */
  @Prop({ reflect: true }) show: ButtonShow = 'both';
  /** The icon before the label. With `show="icon"` it is the icon of the button. */
  @Prop() iconStart?: IconName;
  /** The icon after the label. */
  @Prop() iconEnd?: IconName;
  /** The text of the button when there is none between the tags, and its accessible name. With `show="icon"` it is also the text of the tooltip. */
  @Prop() label?: string;
  /** Hides the tooltip that `show="icon"` gives the button. */
  @Prop({ reflect: true }) noTooltip = false;
  /** Where the tooltip opens: top or bottom. */
  @Prop() tooltipPlacement: 'top' | 'bottom' = 'bottom';
  /** A count on the corner of the button, such as 3 or 99+. */
  @Prop() badge?: string;
  /** Shows a dot on the corner of the button: there is something new. A `badge` takes its place. */
  @Prop() dot = false;
  /** What the count or the dot means, such as "3 unread". It follows the label in the accessible name and the tooltip. */
  @Prop() badgeLabel?: string;
  /** Makes the button keep an on and off state in `pressed`. */
  @Prop({ reflect: true }) toggle = false;
  /** Whether a toggle button is on. */
  @Prop({ reflect: true, mutable: true }) pressed = false;
  /** The name the value is sent under with a form. */
  @Prop() name?: string;
  /** The value sent with the form under the name. */
  @Prop() value?: string;

  /** When the user changes a toggle button. `detail.pressed` is the new state. */
  @Event({ eventName: 'cf-toggle', bubbles: true, composed: true, cancelable: false }) cfToggle!: EventEmitter<{ pressed: boolean }>;

  private warned = false;

  componentWillRender(): void {
    const missing = this.warned ? null : missingOf(this);
    if (missing) {
      this.warned = true;
      console.warn(`cf-button needs a ${missing}`, this.host);
    }
  }

  formDisabledCallback(disabled: boolean): void {
    this.disabled = disabled;
  }

  private readonly handleClick = (event: MouseEvent): void => {
    if (this.disabled || this.loading) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    if (this.href) {
      return;
    }
    if (this.toggle) {
      this.pressed = !this.pressed;
      this.cfToggle.emit({ pressed: this.pressed });
    }
    this.actOnForm();
  };

  // Submit and reset buttons act on the host's form, as a native button in the form would.
  private actOnForm(): void {
    const form = this.internals.form;
    if (!form) {
      return;
    }
    if (this.type === 'submit') {
      if (this.name) {
        this.internals.setFormValue(this.value ?? '');
      }
      form.requestSubmit();
    } else if (this.type === 'reset') {
      form.reset();
    }
  }

  private classes(): Record<string, boolean> {
    return {
      'cf-button': true,
      [`cf-button--${this.variant}`]: true,
      [`cf-button--${this.size}`]: this.size !== 'md',
      'cf-button--full-width': this.fullWidth,
      'cf-button--icon-only': isIconOnly(this),
      'cf-button--loading': this.loading,
    };
  }

  // A running action takes the place of the icons with a spinner.
  private icon(name: IconName | undefined) {
    return name && this.show !== 'label' && !this.loading ? <Icon name={name} class="cf-button__icon" /> : null;
  }

  private mark() {
    const dot = !this.badge;
    return this.badge || this.dot ? (
      <span part="badge" class={{ 'cf-button__badge': true, 'cf-button__badge--dot': dot }} aria-hidden="true">
        {this.badge}
      </span>
    ) : null;
  }

  // What only a screen reader says. With a `label`, the accessible name holds the note already.
  private spoken(): string {
    const note = noteOf(this);
    return [this.loading ? textOf(this.host, 'loading') : '', note && !this.label ? `, ${note}` : ''].join('');
  }

  private content() {
    const only = isIconOnly(this);
    const spoken = this.spoken();
    return [
      this.loading && <span class="cf-button__spinner" aria-hidden="true"></span>,
      this.icon(only ? (this.iconStart ?? this.iconEnd) : this.iconStart),
      only ? null : <slot>{this.label}</slot>,
      spoken && <span class="cf-visually-hidden-text">{spoken}</span>,
      only ? null : this.icon(this.iconEnd),
      this.mark(),
    ];
  }

  private link() {
    const inert = this.disabled || this.loading;
    return (
      <a
        part="button"
        class={this.classes()}
        href={inert ? undefined : this.href}
        target={this.target}
        role={inert ? 'link' : undefined}
        aria-disabled={inert ? 'true' : undefined}
        aria-label={nameOf(this)}
        onClick={this.handleClick}
      >
        {this.content()}
      </a>
    );
  }

  // A button that is loading, or shows only an icon, stays focusable, so focus does not jump and its label can be read. aria-disabled blocks it.
  private button() {
    const focusable = this.loading || (this.disabled && isIconOnly(this));
    return (
      <button
        part="button"
        class={this.classes()}
        type="button"
        disabled={this.disabled && !isIconOnly(this)}
        aria-disabled={focusable ? 'true' : undefined}
        aria-busy={this.loading ? 'true' : undefined}
        aria-pressed={this.toggle ? String(this.pressed) : undefined}
        aria-label={nameOf(this)}
        onClick={this.handleClick}
      >
        {this.content()}
      </button>
    );
  }

  render() {
    const control = this.href ? this.link() : this.button();
    if (!isIconOnly(this) || this.noTooltip) {
      return control;
    }
    return (
      <cf-tooltip text={nameOf(this)} placement={this.tooltipPlacement} decorative>
        {control}
      </cf-tooltip>
    );
  }
}
