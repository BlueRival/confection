// A single-line field for a number, with an optional prefix and suffix. It renders the form field and text input
// inside its shadow root.
import { AttachInternals, Component, Element, Listen, Prop, State, h } from '@stencil/core';
import { CfTextControl } from '../../../shared/text-control';
import { fieldText } from '../../../shared/event-target';
import { liveValue } from '../../../shared/live';
import { decimalMark, numberFormat, readNumber } from '../../../shared/language/numbers';
import { readerOf, textOf } from '../../../shared/language/language';
import type { NativeControl } from '../../../shared/field';
import type { Audience, Reader } from '../../../shared/language/reader';

// A number as a page gives it and a form sends it: digits, with a point before the decimals.
const PLAIN = /^-?\d+(?:\.\d+)?$/;

const format = (n: number, reader: Audience): string => numberFormat(reader, { maximumFractionDigits: 20 }).format(n);

/**
 * A single-line field for a number, with an optional prefix and suffix. It is a text field with a numeric keyboard
 * and checks the number when the user leaves the field.
 *
 * @fires input - Native input event, on each change to the text.
 * @fires change - When the user commits a change.
 * @part field - The form field around the label, hint, error, and input.
 * @part input - The native input.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-number-input',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../form-field/form-field.css',
    '../../feedback/inline-validation-message/inline-validation-message.css',
    '../text-input/text-input.css',
    'number-input.css',
    '../../../shared/floating-label.css',
    'number-input.host.css',
  ],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class CfNumberInput extends CfTextControl {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** The smallest number accepted. */
  @Prop() min?: number;
  /** The largest number accepted. */
  @Prop() max?: number;
  /** Accepts whole numbers only. */
  @Prop({ reflect: true }) integer = false;
  /** Text shown in the empty field. */
  @Prop() placeholder?: string;
  /** What the browser may fill in, as an autocomplete token. */
  @Prop() autocomplete?: string;
  /** Shows the value and blocks changes to it. */
  @Prop({ reflect: true }) readonly = false;
  /** Short text shown before the value, such as a currency sign. */
  @Prop() prefixText?: string;
  /** Short text shown after the value, such as a unit. */
  @Prop() suffixText?: string;
  /** The width of the input, as a number of characters the design system supports. */
  @Prop() width?: string;
  /** The height of the input: sm or md. */
  @Prop() size: 'sm' | 'md' = 'md';

  @State() touched = false;

  // What the person typed, kept as it was typed until the page sets another value or writes its numbers another way.
  private typed: { readonly text: string; readonly value: string; readonly reader: Reader } | null = null;

  // A form that fails validation sends this event to each invalid field, so the problem shows without a blur.
  @Listen('invalid')
  onInvalid(): void {
    this.touched = true;
  }

  private get isTyped(): boolean {
    return this.typed !== null && this.typed.value === this.value && this.typed.reader === readerOf(this.host);
  }

  // The text in the box: as it was typed, or a number that the page gave, with the decimal mark of the page.
  private get text(): string {
    const value = this.value ?? '';
    if (this.isTyped) {
      return this.typed?.text ?? '';
    }
    return PLAIN.test(value) ? value.replace('.', decimalMark(readerOf(this.host))) : value;
  }

  // The number the text means, or NaN when the text is not a number.
  get valueAsNumber(): number {
    const value = this.value ?? '';
    return !this.isTyped && PLAIN.test(value) ? Number(value) : readNumber(readerOf(this.host), this.text);
  }

  // The first problem with the text, or an empty string.
  override get problem(): string {
    if (!(this.value ?? '').trim()) {
      return '';
    }
    const [n, reader] = [this.valueAsNumber, readerOf(this.host)];
    const examples = { whole: format(1250, reader), decimal: format(12.5, reader) };
    if (Number.isNaN(n)) {
      return textOf(this.host, this.integer ? 'enterWholeNumberDigits' : 'enterNumberDigits', examples);
    }
    if (this.integer && !Number.isInteger(n)) {
      return textOf(this.host, 'enterWholeNumber');
    }
    if (this.min !== undefined && !Number.isNaN(this.min) && n < this.min) {
      return textOf(this.host, 'enterAtLeast', { min: format(this.min, reader) });
    }
    if (this.max !== undefined && !Number.isNaN(this.max) && n > this.max) {
      return textOf(this.host, 'enterAtMost', { max: format(this.max, reader) });
    }
    return '';
  }

  // The problem that keeps the form from being sent: the one with the text, or that there is none.
  private get obstacle(): string {
    return this.required && !(this.value ?? '').trim() ? textOf(this.host, 'enterNumber') : this.problem;
  }

  override get shownError(): string {
    return this.error || (this.touched ? this.obstacle : '');
  }

  // A valid entry submits as the plain number, with no thousands separators.
  override get formValue(): string | null {
    const n = this.valueAsNumber;
    return Number.isNaN(n) ? this.value : String(n);
  }

  protected override copyValidity(control: NativeControl): void {
    const problem = this.error || this.obstacle;
    if (problem) {
      const flags = this.error ? { customError: true } : (this.value ?? '').trim() ? { customError: true } : { valueMissing: true };
      this.internals.setValidity(flags, problem, control);
    } else {
      this.internals.setValidity({});
    }
  }

  override formResetCallback(): void {
    super.formResetCallback();
    this.typed = null;
    this.touched = false;
  }

  // The check happens when the user leaves the field. While an error shows, each key re-checks so the message clears
  // as soon as the entry is right.
  private readonly handleBlur = (): void => {
    this.touched = Boolean(this.obstacle);
  };

  private readonly handleNumberInput = (event: Event): void => {
    this.type(event);
    if (this.touched && !this.obstacle) {
      this.touched = false;
    }
  };

  private readonly handleNumberChange = (event: Event): void => {
    this.type(event);
    this.host.dispatchEvent(new Event('change', { bubbles: true }));
  };

  // The value is the plain number, as the form sends it, or the text itself while that is no number.
  private type(event: Event): void {
    const text = fieldText(event);
    const reader = readerOf(this.host);
    const n = readNumber(reader, text);
    this.value = Number.isNaN(n) ? text : String(n);
    this.typed = { text, value: this.value, reader };
    this.internals.setFormValue(this.formValue);
  }

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (event.key !== 'Enter' || event.isComposing || !this.form) {
      return;
    }
    event.preventDefault();
    this.touched = Boolean(this.obstacle);
    this.internals.setFormValue(this.formValue);
    this.form.requestSubmit();
  };

  // A box of a fixed width is sized for its answer, which is shorter than most labels.
  protected override get hasRoomForLabel(): boolean {
    return !this.width;
  }

  private classes(): Record<string, boolean> {
    return {
      'cf-text-input': true,
      'cf-number-input': true,
      'cf-text-input--sm': this.size === 'sm',
      [`cf-text-input--width-${this.width}`]: Boolean(this.width),
      'cf-text-input--has-prefix': Boolean(this.prefixText),
      'cf-text-input--has-suffix': Boolean(this.suffixText),
    };
  }

  private input() {
    return (
      <input
        part="input"
        id="control"
        class={this.classes()}
        type="text"
        inputMode={this.integer ? 'numeric' : 'decimal'}
        name={this.name || undefined}
        value={this.text}
        ref={liveValue(this.text)}
        placeholder={this.placeholder || undefined}
        autocomplete={this.autocomplete || 'off'}
        spellcheck={false}
        required={this.required}
        disabled={this.disabled}
        readOnly={this.readonly}
        aria-invalid={this.shownError ? 'true' : undefined}
        aria-describedby={this.describedBy}
        onInput={this.handleNumberInput}
        onChange={this.handleNumberChange}
        onBlur={this.handleBlur}
        onKeyDown={this.handleKeydown}
      />
    );
  }

  render() {
    return (
      <div part="field" class={{ 'cf-form-field': true, 'cf-form-field--error': Boolean(this.shownError) }}>
        {this.renderAbove()}
        {this.prefixText || this.suffixText ? (
          <div class="cf-text-input__wrapper">
            {this.prefixText ? (
              <span class="cf-text-input__prefix" aria-hidden="true">
                {this.prefixText}
              </span>
            ) : null}
            {this.renderBox(this.input())}
            {this.suffixText ? (
              <span class="cf-text-input__suffix" aria-hidden="true">
                {this.suffixText}
              </span>
            ) : null}
          </div>
        ) : (
          this.renderBox(this.input())
        )}
      </div>
    );
  }
}
