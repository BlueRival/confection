// A button that shows only an icon. It needs a `label`.
import { Component, Element, Prop, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';
import type { ButtonVariant, Size } from '../../../shared/setting-types';

/**
 * A button that shows only an icon. It needs a `label`: the label is the accessible name and the text of the tooltip
 * that shows on hover and keyboard focus. With `toggle` it keeps an on and off state in `pressed`. With `href` it
 * renders a link that looks like a button.
 *
 * @fires click - Native click. Not fired while disabled.
 * @fires bx-toggle - When the user changes a toggle button. `detail.pressed` is the new state.
 * @part button - The native button or link.
 * @part icon - The icon.
 */
@Component({
  tag: 'bx-icon-button',
  styleUrls: [
    '../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', '../button/button.css',
    'icon-button.css', 'icon-button.host.css',
  ],
  shadow: { delegatesFocus: true },
})
export class BxIconButton {
  @Element() host!: HTMLElement;

  /** The name of the icon to show. */
  @Prop() icon: IconName = 'info';
  /** The accessible name of the button. It is also the text of the tooltip. */
  @Prop() label = '';
  /** How much the button stands out. */
  @Prop({ reflect: true }) variant: ButtonVariant = 'secondary';
  /** The size of the button. */
  @Prop({ reflect: true }) size: Size = 'md';
  /** Makes the button keep an on and off state in `pressed`. */
  @Prop({ reflect: true }) toggle = false;
  /** Whether a toggle button is on. */
  @Prop({ reflect: true, mutable: true }) pressed = false;
  /** Makes the button a link to this address. */
  @Prop() href?: string;
  /** Where the link opens, as the target of a link. */
  @Prop() target?: string;
  /** Blocks the button. It stays focusable, so a keyboard user can still read its label. */
  @Prop({ reflect: true }) disabled = false;
  /** Hides the tooltip. */
  @Prop({ reflect: true }) noTooltip = false;
  /** Where the tooltip opens: top or bottom. */
  @Prop() tooltipPlacement: 'top' | 'bottom' = 'bottom';

  /** When the user changes a toggle button. `detail.pressed` is the new state. */
  @Event({ eventName: 'bx-toggle', bubbles: true, composed: true, cancelable: false }) bxToggle!: EventEmitter<{ pressed: boolean }>;

  private warned = false;

  componentWillRender(): void {
    if (!this.label && !this.warned) {
      this.warned = true;
      console.warn('bx-icon-button needs a label: it is the accessible name of the button.', this.host);
    }
  }

  // A disabled button stays focusable, so a keyboard user can still read its label. aria-disabled blocks activation.
  private readonly handleClick = (event: MouseEvent): void => {
    if (this.disabled) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    if (this.toggle && !this.href) {
      this.pressed = !this.pressed;
      this.bxToggle.emit({ pressed: this.pressed });
    }
  };

  private classes(): Record<string, boolean> {
    return {
      'bx-button': true,
      'bx-button--icon-only': true,
      'bx-icon-button': true,
      [`bx-button--${this.variant}`]: true,
      [`bx-button--${this.size}`]: this.size !== 'md',
    };
  }

  private control() {
    const glyph = <Icon name={this.icon} class={this.size === 'lg' ? 'bx-button__icon bx-icon-button__icon--lg' : 'bx-button__icon'} />;
    if (this.href) {
      return (
        <a part="button" class={this.classes()} href={this.disabled ? undefined : this.href} target={this.target}
          role={this.disabled ? 'link' : undefined} aria-disabled={this.disabled ? 'true' : undefined}
          aria-label={this.label || undefined} onClick={this.handleClick}>{glyph}</a>
      );
    }
    return (
      <button part="button" class={this.classes()} type="button" aria-disabled={this.disabled ? 'true' : undefined}
        aria-pressed={this.toggle ? (this.pressed ? 'true' : 'false') : undefined}
        aria-label={this.label || undefined} onClick={this.handleClick}>{glyph}</button>
    );
  }

  render() {
    const control = this.control();
    if (this.noTooltip) return control;
    return <bx-tooltip text={this.label} placement={this.tooltipPlacement} decorative>{control}</bx-tooltip>;
  }
}
