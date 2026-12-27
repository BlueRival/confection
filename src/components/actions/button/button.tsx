// A button starts an action. With `href` it renders a link that looks like a button.
import { AttachInternals, Component, Element, Event, Method, Prop, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';
import type { ButtonChoice, ButtonShow, ButtonVariant, Size } from '../../../shared/setting-types';
import { textOf } from '../../../shared/language/language';
import { isIconOnly, missingOf, nameOf, noteOf, stateOf } from './button.helpers';
import type { ButtonFacts } from './button.helpers';
import { copyText } from '../../../shared/clipboard';
import { RESULT_ICONS, RESULT_MS, isCopier, textToCopy } from './button.copy';
import type { CopyState } from './button.copy';

export type ButtonType = 'button' | 'submit' | 'reset';

/**
 * A button starts an action. With `href` it renders a link that looks like a button. With `show="icon"` only its icon
 * shows, and its label is the accessible name and the text of a tooltip. With `toggle` it keeps an on and off state in
 * `pressed`. With `copyValue` or `copyFrom` it copies text to the clipboard and shows whether that worked.
 *
 * @slot - The text of the button. It takes the place of `label` on the button.
 * @fires click - Native click. Not fired while disabled or loading.
 * @fires cf-toggle - When the user changes a toggle button. `detail.pressed` is the new state.
 * @fires cf-copy - After the text reaches the clipboard. `detail.value` is the copied text.
 * @fires cf-copy-error - When the copy fails. `detail.value` is the text that was not copied.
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
  /** The text that a click copies to the clipboard. Without a label the button says "Copy" in the language of the page. */
  @Prop() copyValue?: string;
  /** A CSS selector of the element whose text a click copies, when there is no `copyValue`. */
  @Prop() copyFrom?: string;
  /** The result of the last copy, for two seconds: idle, copied, or failed. */
  @Prop({ reflect: true, mutable: true }) copyState: CopyState = 'idle';
  /** The name the value is sent under with a form. */
  @Prop() name?: string;
  /** The value sent with the form under the name. In a `cf-button-group` with a `selection` it is the value of the choice. */
  @Prop() value?: string;
  /**
   * The state of the button in a `cf-button-group` with a `selection`. The group sets it.
   * @internal
   */
  @Prop() choice?: ButtonChoice;

  /** When the user changes a toggle button. `detail.pressed` is the new state. */
  @Event({ eventName: 'cf-toggle', bubbles: true, composed: true, cancelable: false }) cfToggle!: EventEmitter<{ pressed: boolean }>;

  /** After the text reaches the clipboard. `detail.value` is the copied text. */
  @Event({ eventName: 'cf-copy', bubbles: true, composed: true, cancelable: false }) cfCopy!: EventEmitter<{ value: string }>;
  /** When the copy fails. `detail.value` is the text that was not copied. */
  @Event({ eventName: 'cf-copy-error', bubbles: true, composed: true, cancelable: false }) cfCopyError!: EventEmitter<{ value: string }>;

  private warned = false;
  private resultTimer = 0;

  disconnectedCallback(): void {
    clearTimeout(this.resultTimer);
  }

  componentWillRender(): void {
    const missing = this.warned ? null : missingOf(this.facts());
    if (missing) {
      this.warned = true;
      console.warn(`cf-button needs a ${missing}`, this.host);
    }
  }

  /** Copies the text now, as a click does, and shows the result. Does nothing while the button is disabled or loading, or has nothing to copy. */
  @Method()
  async copy(): Promise<void> {
    if (this.disabled || this.loading || !isCopier(this)) {
      return;
    }
    const text = textToCopy(this.host, this);
    const copied = text !== null && (await copyText(this.host, text));
    this.copyState = copied ? 'copied' : 'failed';
    (copied ? this.cfCopy : this.cfCopyError).emit({ value: text ?? '' });
    clearTimeout(this.resultTimer);
    this.resultTimer = window.setTimeout(() => {
      this.copyState = 'idle';
    }, RESULT_MS);
  }

  formDisabledCallback(disabled: boolean): void {
    this.disabled = disabled;
  }

  private readonly handleClick = (event: MouseEvent): void => {
    if (this.blocked() || this.loading) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    // The group of a choice hears the click itself.
    if (this.href || this.choice) {
      return;
    }
    if (this.toggle) {
      this.pressed = !this.pressed;
      this.cfToggle.emit({ pressed: this.pressed });
    }
    void this.copy();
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

  // The settings that name the button. A button that copies has its own icon and word until the page gives others, and shows its result in their place.
  private facts(): ButtonFacts & { readonly iconStart?: IconName; readonly iconEnd?: IconName } {
    const { show, badge, dot, badgeLabel, iconEnd } = this;
    const copier = isCopier(this);
    const resting = this.iconStart ?? (copier ? 'copy' : undefined);
    const iconStart = this.copyState === 'idle' ? resting : RESULT_ICONS[this.copyState];
    const label = this.label ?? (copier && show === 'icon' ? textOf(this.host, 'copy') : undefined);
    return { show, badge, dot, badgeLabel, iconStart, iconEnd, label };
  }

  // The result of a copy in words, or nothing at rest.
  private result(): string | undefined {
    return this.copyState === 'idle' ? undefined : textOf(this.host, this.copyState === 'copied' ? 'copied' : 'couldNotCopy');
  }

  // The accessible name. A result that shows as text is the name while it shows.
  private spokenName(): string | undefined {
    const facts = this.facts();
    return this.result() && !isIconOnly(facts) ? undefined : nameOf(facts);
  }

  private blocked(): boolean {
    return this.disabled || Boolean(this.choice?.blocked);
  }

  private classes(): Record<string, boolean> {
    return {
      'cf-button': true,
      [`cf-button--${this.choice ? 'choice' : this.variant}`]: true,
      'cf-button--chosen': Boolean(this.choice?.chosen),
      [`cf-button--${this.size}`]: this.size !== 'md',
      'cf-button--full-width': this.fullWidth,
      'cf-button--icon-only': isIconOnly(this.facts()),
      'cf-button--copied': this.copyState === 'copied',
      'cf-button--failed': this.copyState === 'failed',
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

  private text() {
    return this.result() ?? <slot>{this.label ?? (isCopier(this) ? textOf(this.host, 'copy') : undefined)}</slot>;
  }

  private content() {
    const facts = this.facts();
    const only = isIconOnly(facts);
    const spoken = this.spoken();
    return [
      this.loading && <span class="cf-button__spinner" aria-hidden="true"></span>,
      this.icon(only ? (facts.iconStart ?? facts.iconEnd) : facts.iconStart),
      only ? null : this.text(),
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
        aria-label={this.spokenName()}
        onClick={this.handleClick}
      >
        {this.content()}
      </a>
    );
  }

  // A button that is loading, or shows only an icon, stays focusable, so focus does not jump and its label can be read. aria-disabled blocks it.
  private button() {
    const focusable = this.loading || (this.blocked() && isIconOnly(this.facts()));
    return (
      <button
        part="button"
        class={this.classes()}
        type="button"
        disabled={this.blocked() && !focusable}
        aria-disabled={focusable ? 'true' : undefined}
        aria-busy={this.loading ? 'true' : undefined}
        {...stateOf(this.choice, this.toggle, this.pressed)}
        aria-label={this.spokenName()}
        onClick={this.handleClick}
      >
        {this.content()}
      </button>
    );
  }

  render() {
    const control = this.href ? this.link() : this.button();
    if (!isIconOnly(this.facts()) || this.noTooltip) {
      return control;
    }
    return (
      <cf-tooltip text={this.result() ?? this.spokenName()} placement={this.tooltipPlacement} decorative>
        {control}
      </cf-tooltip>
    );
  }
}
