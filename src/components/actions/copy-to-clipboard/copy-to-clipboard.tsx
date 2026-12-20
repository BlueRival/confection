// Implements components/copy-to-clipboard/spec.md, spec version 0.1.0. Renders the css-elements button and the inline
// value inside its shadow root.
import { Component, Element, Method, Prop, h, Event } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';
import { marked } from '../../../shared/text-kinds';
import { announce } from '../../../shared/live-region-announcer/live-region-announcer.helpers';
import type { Size } from '../../../shared/setting-types';
import { textOf } from '../../../shared/language/language';

const STATE_ICONS: Readonly<Record<string, IconName>> = { idle: 'copy', copied: 'check', failed: 'error' };

// Stencil does not accept `hidden` as a setting of a slot element, so the attribute is set on the element itself.
const hide = (slot?: HTMLSlotElement): void => slot?.setAttribute('hidden', '');

// Whether the text was written to the clipboard: with the Clipboard API, or with `legacy` in a browser that has none. A browser that refuses the write (no
// permission, a page that is not in focus) did not write it.
const isWritten = async (text: string, legacy: (text: string) => boolean): Promise<boolean> => {
  try {
    if (!navigator.clipboard?.writeText) {
      return legacy(text);
    }
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
};

/**
 * A button that copies a value to the clipboard and confirms it. The value comes from `value`, from the element that
 * `target` selects, or from the element's own text, in that order. The `inline` form shows the value next to the button.
 *
 * @slot - The text to copy when `value` and `target` are not set. In the `inline` form, the text shown beside the
 *   button, which can differ from `value`.
 * @fires cf-copy - After the text reaches the clipboard. `detail.value` is the copied text.
 * @fires cf-copy-error - When the copy fails. `detail.value` is the text that was not copied.
 * @part container - The wrapper around the value and the button.
 * @part value - The text beside the button, in the `inline` form.
 * @part button - The native button.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-copy-to-clipboard',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../button/button.css',
    'copy-to-clipboard.css',
    'copy-to-clipboard.host.css',
  ],
  shadow: true,
})
export class CfCopyToClipboard {
  @Element() host!: HTMLElement;

  /** The text to copy. When empty, the text comes from `target`, then from the text of the element. */
  @Prop() value = '';
  /** A CSS selector of the element whose text is copied, when no value is set. */
  @Prop() target = '';
  /** The text of the button while it is at rest. Without it, the text `copy` of the language of the page: "Copy" in English. */
  @Prop() label?: string;
  /** How much the button stands out. */
  @Prop({ reflect: true }) variant: 'secondary' | 'tertiary' = 'secondary';
  /** The height of the button. */
  @Prop({ reflect: true }) size: Size = 'md';
  /** Shows the icon alone. The label becomes the accessible name. */
  @Prop({ reflect: true }) iconOnly = false;
  /** Shows the value next to the button. */
  @Prop({ reflect: true }) inline = false;
  /** Blocks the button. */
  @Prop({ reflect: true }) disabled = false;
  /** How long the result shows before the button returns to rest, in milliseconds. */
  @Prop() duration = 2000;
  /** The state of the button: idle, copied, or failed. */
  @Prop({ reflect: true, mutable: true }) state: 'idle' | 'copied' | 'failed' = 'idle';

  /** After the text reaches the clipboard. `detail.value` is the copied text. */
  @Event({ eventName: 'cf-copy', bubbles: true, composed: true, cancelable: false }) cfCopy!: EventEmitter<{ value: string }>;

  /** When the copy fails. `detail.value` is the text that was not copied. */
  @Event({ eventName: 'cf-copy-error', bubbles: true, composed: true, cancelable: false }) cfCopyError!: EventEmitter<{ value: string }>;

  private resetTimer = 0;

  disconnectedCallback(): void {
    clearTimeout(this.resetTimer);
  }

  private button(): HTMLElement | null {
    return this.host.shadowRoot?.querySelector<HTMLElement>('.cf-button') ?? null;
  }

  // The element that `target` selects: in the root that holds this tag first, then in the document.
  private targetNode(): Element | null {
    const root = this.host.getRootNode();
    const local = root instanceof Document || root instanceof ShadowRoot ? root.querySelector(this.target) : null;
    return local ?? document.querySelector(this.target);
  }

  // The text to copy: `value`, then the element `target` selects, then the element's own text.
  private source(): string {
    if (this.value) {
      return this.value;
    }
    const node = this.target ? this.targetNode() : null;
    if (node) {
      return ('value' in node && typeof node.value === 'string' ? node.value : (node.textContent ?? '')).trim();
    }
    return (this.host.textContent ?? '').trim();
  }

  // Used only when the Clipboard API does not exist, such as on a page served without HTTPS.
  private legacyCopy(text: string): boolean {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.append(field);
    field.select();
    try {
      return document.execCommand('copy');
    } finally {
      field.remove();
      this.button()?.focus();
    }
  }

  /** Copies the text now, as a click on the button does, and shows the result. Does nothing while disabled. */
  @Method()
  async copy(): Promise<void> {
    await this.performCopy();
  }

  private async performCopy(): Promise<void> {
    if (this.disabled) {
      return;
    }
    const text = this.source();
    const copied = await isWritten(text, (value) => this.legacyCopy(value));
    clearTimeout(this.resetTimer);
    if (copied) {
      this.state = 'copied';
      announce(textOf(this.host, 'copied'));
      this.cfCopy.emit({ value: text });
    } else {
      this.state = 'failed';
      announce(textOf(this.host, 'couldNotCopy'), { politeness: 'assertive' });
      this.cfCopyError.emit({ value: text });
    }
    this.resetTimer = window.setTimeout(() => {
      this.state = 'idle';
    }, this.duration);
  }

  private readonly handleClick = (): void => {
    void this.performCopy();
  };

  private renderButton() {
    const classes = {
      'cf-button': true,
      [`cf-button--${this.variant}`]: true,
      'cf-button--sm': this.size === 'sm',
      'cf-button--lg': this.size === 'lg',
      'cf-button--icon-only': this.iconOnly,
      'cf-copy-to-clipboard__button': true,
      'cf-copy-to-clipboard__button--copied': this.state === 'copied',
      'cf-copy-to-clipboard__button--failed': this.state === 'failed',
    };
    const iconName = STATE_ICONS[this.state] ?? 'copy';
    const text =
      { idle: this.label ?? textOf(this.host, 'copy'), copied: textOf(this.host, 'copied'), failed: textOf(this.host, 'couldNotCopy') }[this.state] ??
      this.label ??
      textOf(this.host, 'copy');
    return (
      <button
        part="button"
        type="button"
        class={classes}
        disabled={this.disabled}
        aria-label={this.iconOnly ? (this.label ?? textOf(this.host, 'copy')) : undefined}
        onClick={this.handleClick}
      >
        <Icon name={iconName} class="cf-button__icon" />
        {this.iconOnly ? null : <span>{text}</span>}
      </button>
    );
  }

  render() {
    const classes = {
      'cf-copy-to-clipboard': true,
      'cf-copy-to-clipboard--inline': this.inline,
      'cf-copy-to-clipboard--sm': this.size === 'sm',
      'cf-copy-to-clipboard--lg': this.size === 'lg',
    };
    return (
      <span part="container" class={classes}>
        {this.inline ? (
          <span part="value" class="cf-copy-to-clipboard__value">
            <slot>{marked(this.value)}</slot>
          </span>
        ) : (
          <slot ref={hide}></slot>
        )}
        {this.renderButton()}
      </span>
    );
  }
}
