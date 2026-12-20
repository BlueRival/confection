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
 * @fires cf-toggle - When the user changes a toggle button. `detail.pressed` is the new state.
 * @part button - The native button or link.
 * @part icon - The icon.
 * @part badge - The count or the dot on the corner of the button.
 */
@Component({
  tag: 'cf-icon-button',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../button/button.css',
    'icon-button.css',
    'icon-button.host.css',
  ],
  shadow: { delegatesFocus: true },
})
export class CfIconButton {
  @Element() host!: HTMLElement;

  /** The name of the icon to show. */
  @Prop() icon: IconName = 'info';
  /** The accessible name of the button. It is also the text of the tooltip. */
  @Prop() label = '';
  /** How much the button stands out. */
  @Prop({ reflect: true }) variant: ButtonVariant = 'secondary';
  /** The size of the button. */
  @Prop({ reflect: true }) size: Size = 'md';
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
  @Event({ eventName: 'cf-toggle', bubbles: true, composed: true, cancelable: false }) cfToggle!: EventEmitter<{ pressed: boolean }>;

  private warned = false;

  componentWillRender(): void {
    if (this.warned) {
      return;
    }
    const missing = this.missing();
    if (!missing) {
      return;
    }
    this.warned = true;
    console.warn(`cf-icon-button needs a ${missing}`, this.host);
  }

  // What a screen reader user would not be told.
  private missing(): string | null {
    if (!this.label) {
      return 'label: it is the accessible name of the button.';
    }
    if (this.dot && !this.badge && !this.badgeLabel) {
      return 'badge-label: it says what the dot means.';
    }
    return null;
  }

  // The label, then the meaning of the count or the dot.
  private name(): string {
    const note = this.badge || this.dot ? this.badgeLabel || this.badge : '';
    return [this.label, note].filter(Boolean).join(', ');
  }

  private mark() {
    if (this.badge) {
      return (
        <span part="badge" class="cf-icon-button__badge" aria-hidden="true">
          {this.badge}
        </span>
      );
    }
    return this.dot ? <span part="badge" class="cf-icon-button__badge cf-icon-button__badge--dot" aria-hidden="true"></span> : null;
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
      this.cfToggle.emit({ pressed: this.pressed });
    }
  };

  private classes(): Record<string, boolean> {
    return {
      'cf-button': true,
      'cf-button--icon-only': true,
      'cf-icon-button': true,
      [`cf-button--${this.variant}`]: true,
      [`cf-button--${this.size}`]: this.size !== 'md',
    };
  }

  private glyph() {
    return [<Icon name={this.icon} class={this.size === 'lg' ? 'cf-button__icon cf-icon-button__icon--lg' : 'cf-button__icon'} />, this.mark()];
  }

  private control() {
    const glyph = this.glyph();
    const name = this.name() || undefined;
    if (this.href) {
      return (
        <a
          part="button"
          class={this.classes()}
          href={this.disabled ? undefined : this.href}
          target={this.target}
          role={this.disabled ? 'link' : undefined}
          aria-disabled={this.disabled ? 'true' : undefined}
          aria-label={name}
          onClick={this.handleClick}
        >
          {glyph}
        </a>
      );
    }
    return (
      <button
        part="button"
        class={this.classes()}
        type="button"
        aria-disabled={this.disabled ? 'true' : undefined}
        aria-pressed={this.toggle ? (this.pressed ? 'true' : 'false') : undefined}
        aria-label={name}
        onClick={this.handleClick}
      >
        {glyph}
      </button>
    );
  }

  render() {
    const control = this.control();
    if (this.noTooltip) {
      return control;
    }
    return (
      <cf-tooltip text={this.name()} placement={this.tooltipPlacement} decorative>
        {control}
      </cf-tooltip>
    );
  }
}
