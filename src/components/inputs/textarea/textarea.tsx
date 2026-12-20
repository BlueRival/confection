// A multi-line field for longer text. It renders the form field and textarea inside its shadow root.
import { AttachInternals, Component, Element, Prop, State, h } from '@stencil/core';
import { CfTextControl } from '../../../shared/text-control';
import { liveValue } from '../../../shared/live';
import { textOf } from '../../../shared/language/language';

// A screen reader hears the remaining count only when this many characters or fewer remain.
const ANNOUNCE_AT = 20;
// The announcement waits for a pause in typing, so it does not interrupt each keystroke.
const ANNOUNCE_DELAY = 1000;

/**
 * A multi-line field for longer text, with its label, hint, error message, and an optional character count.
 *
 * @fires input - Native input event, on each change to the text.
 * @fires change - When the user commits a change.
 * @part field - The form field around the label, hint, error, textarea, and count.
 * @part textarea - The native textarea.
 * @part count - The visible character count.
 */
@Component({
  tag: 'cf-textarea',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../form-field/form-field.css',
    '../../feedback/inline-validation-message/inline-validation-message.css',
    'textarea.css',
    '../../../shared/floating-label.css',
    'textarea.host.css',
  ],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class CfTextarea extends CfTextControl {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** The number of visible text lines. */
  @Prop() rows = 5;
  /** The most characters accepted. */
  @Prop() maxlength?: number;
  /** Shows how many characters remain. It needs a maximum length. */
  @Prop({ reflect: true }) characterCount = false;
  /** Example text shown while the field is empty. */
  @Prop() placeholder?: string;
  /** What the browser may fill in, as an autocomplete token. */
  @Prop() autocomplete?: string;
  /** Whether the browser checks spelling in the field. */
  @Prop() spellcheck?: string;
  /** Shows the value and blocks changes to it. */
  @Prop({ reflect: true }) readonly = false;

  @State() announcement = '';

  private announceTimer: ReturnType<typeof setTimeout> | undefined;

  disconnectedCallback(): void {
    clearTimeout(this.announceTimer);
  }

  private get remaining(): number | null {
    return this.maxlength ? this.maxlength - (this.value ?? '').length : null;
  }

  private get countText(): string {
    const left = this.remaining;
    if (left === null) {
      return '';
    }
    const n = Math.abs(left);
    return textOf(this.host, left >= 0 ? 'charactersRemaining' : 'charactersTooMany', { count: n });
  }

  private readonly handleTextInput = (event: Event): void => {
    this.handleInput(event);
    clearTimeout(this.announceTimer);
    this.announceTimer = setTimeout(() => {
      const left = this.remaining;
      this.announcement = left !== null && left <= ANNOUNCE_AT ? this.countText : '';
    }, ANNOUNCE_DELAY);
  };

  private renderCount() {
    if (!this.characterCount || !this.maxlength) {
      return null;
    }
    const over = (this.remaining ?? 0) < 0;
    return [
      <p part="count" class={{ 'cf-textarea__count': true, 'cf-textarea__count--over': over }} aria-hidden="true">
        {this.countText}
      </p>,
      <p class="cf-visually-hidden-text" aria-live="polite">
        {this.announcement}
      </p>,
    ];
  }

  render() {
    return (
      <div part="field" class={{ 'cf-form-field': true, 'cf-form-field--error': Boolean(this.shownError) }}>
        {this.renderAbove()}
        {this.renderBox(
          <textarea
            part="textarea"
            id="control"
            class="cf-textarea"
            name={this.name || undefined}
            value={this.value ?? ''}
            ref={liveValue(this.value ?? '')}
            rows={this.rows}
            placeholder={this.placeholder || undefined}
            autocomplete={this.autocomplete || undefined}
            spellcheck={this.spellcheck || undefined}
            maxLength={this.maxlength ?? undefined}
            required={this.required}
            disabled={this.disabled}
            readOnly={this.readonly}
            aria-invalid={this.shownError ? 'true' : undefined}
            aria-describedby={this.describedBy}
            onInput={this.handleTextInput}
            onChange={this.handleChange}
          />,
        )}
        {this.renderCount()}
      </div>
    );
  }
}
