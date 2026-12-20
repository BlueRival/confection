// A single-line field for a number, with an optional prefix and suffix. It renders the form field and text input
// inside its shadow root.
import { AttachInternals, Component, Element, Listen, Prop, State, h } from '@stencil/core';
import { CfTextControl } from '../../../shared/text-control';
import { liveValue } from '../../../shared/live';
import { numberFormat, readNumber } from '../../../shared/language/formats';
import { languageOf, textOf } from '../../../shared/language/language';
import type { NativeControl } from '../../../shared/field';

const format = (n: number, language: string): string => numberFormat(language, { maximumFractionDigits: 20 }).format(n);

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

  // A form that fails validation sends this event to each invalid field, so the problem shows without a blur.
  @Listen('invalid')
  onInvalid(): void {
    this.touched = true;
  }

  // The number the text means in the language of the page, or NaN when the text is not a number.
  get valueAsNumber(): number {
    return readNumber(languageOf(this.host), this.value ?? '');
  }

  // The first problem with the text, or an empty string. Empty text is a problem only when the field is required.
  get problem(): string {
    const text = (this.value ?? '').trim();
    if (!text) {
      return this.required ? textOf(this.host, 'enterNumber') : '';
    }
    const [n, language] = [this.valueAsNumber, languageOf(this.host)];
    const examples = { whole: format(1250, language), decimal: format(12.5, language) };
    if (Number.isNaN(n)) {
      return textOf(this.host, this.integer ? 'enterWholeNumberDigits' : 'enterNumberDigits', examples);
    }
    if (this.integer && !Number.isInteger(n)) {
      return textOf(this.host, 'enterWholeNumber');
    }
    if (this.min !== undefined && !Number.isNaN(this.min) && n < this.min) {
      return textOf(this.host, 'enterAtLeast', { min: format(this.min, language) });
    }
    if (this.max !== undefined && !Number.isNaN(this.max) && n > this.max) {
      return textOf(this.host, 'enterAtMost', { max: format(this.max, language) });
    }
    return '';
  }

  override get shownError(): string {
    return this.error || (this.touched ? this.problem : '');
  }

  // A valid entry submits as the plain number, with no thousands separators.
  override get formValue(): string | null {
    const n = this.valueAsNumber;
    return Number.isNaN(n) ? this.value : String(n);
  }

  protected override copyValidity(control: NativeControl): void {
    const problem = this.error || this.problem;
    if (problem) {
      const flags = this.error ? { customError: true } : (this.value ?? '').trim() ? { customError: true } : { valueMissing: true };
      this.internals.setValidity(flags, problem, control);
    } else {
      this.internals.setValidity({});
    }
  }

  override formResetCallback(): void {
    super.formResetCallback();
    this.touched = false;
  }

  // The check happens when the user leaves the field. While an error shows, each key re-checks so the message clears
  // as soon as the entry is right.
  private readonly handleBlur = (): void => {
    this.touched = Boolean(this.problem);
  };

  private readonly handleNumberInput = (event: Event): void => {
    this.handleInput(event);
    if (this.touched && !this.problem) {
      this.touched = false;
    }
  };

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (event.key !== 'Enter' || event.isComposing || !this.form) {
      return;
    }
    event.preventDefault();
    this.touched = Boolean(this.problem);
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
        value={this.value ?? ''}
        ref={liveValue(this.value ?? '')}
        placeholder={this.placeholder || undefined}
        autocomplete={this.autocomplete || 'off'}
        spellcheck={false}
        required={this.required}
        disabled={this.disabled}
        readOnly={this.readonly}
        aria-invalid={this.shownError ? 'true' : undefined}
        aria-describedby={this.describedBy}
        onInput={this.handleNumberInput}
        onChange={this.handleChange}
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
