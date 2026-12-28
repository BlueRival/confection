// A single-line field for typed text. It renders the form field and the text input inside its shadow root.
import { AttachInternals, Component, Element, Prop, h } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import type { IconName } from '../../../shared/icon/icon-paths';
import { CfLimitedText } from '../../../shared/limited-text';
import { liveValue } from '../../../shared/live';
import { textOf } from '../../../shared/language/language';

/**
 * A single-line field for typed text, with its label, hint, and error message.
 *
 * @part field - The form field around the label, hint, error, and input.
 * @part input - The native input.
 * @part icon - Each icon it shows.
 * @part clear - The button that clears the field.
 * @part count - The visible character count.
 * @part cut - How many characters were cut off, with `over-limit="stop"`.
 */
@Component({
  tag: 'cf-text-input',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../form-field/form-field.css',
    '../../actions/button/button.css',
    '../../feedback/inline-validation-message/inline-validation-message.css',
    'text-input.css',
    '../../../shared/character-count.css',
    '../../../shared/floating-label.css',
    'text-input.host.css',
  ],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class CfTextInput extends CfLimitedText {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** The type of the native input, such as text, email, or tel. */
  @Prop() type = 'text';
  /** Example text shown while the field is empty. */
  @Prop() placeholder?: string;
  /** What the browser may fill in, as an autocomplete token. */
  @Prop() autocomplete?: string;
  /** Which on-screen keyboard the field asks for, as an inputmode value. */
  @Prop() inputmode?: string;
  /** The fewest characters accepted. */
  @Prop() minlength?: number;
  /** A regular expression the value must match. */
  @Prop() pattern?: string;
  /** Shows the value and blocks changes to it. */
  @Prop({ reflect: true }) readonly = false;
  /** Short text shown before the value, such as a currency sign. */
  @Prop() prefixText?: string;
  /** Short text shown after the value, such as a unit. */
  @Prop() suffixText?: string;
  /** The name of the icon at the start of the box. */
  @Prop() iconStart?: IconName;
  /** Shows a button that clears the field while it holds text. */
  @Prop() clearable = false;
  /** The width of the input, as a number of characters the design system supports. */
  @Prop() width?: string;
  /** The height of the input: sm or md. */
  @Prop() size: 'sm' | 'md' = 'md';
  /** Whether the browser checks spelling in the field. */
  @Prop() spellcheck?: string;

  // A box of a fixed width is sized for its answer, which is shorter than most labels.
  protected override get hasRoomForLabel(): boolean {
    return !this.width;
  }

  private classes(): Record<string, boolean> {
    return {
      'cf-text-input': true,
      'cf-text-input--sm': this.size === 'sm',
      [`cf-text-input--width-${this.width}`]: Boolean(this.width),
      'cf-text-input--has-icon': Boolean(this.iconStart),
      'cf-text-input--clearable': this.clearable,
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
        type={this.type}
        name={this.name || undefined}
        value={this.value ?? ''}
        ref={liveValue(this.value ?? '')}
        placeholder={this.placeholder || undefined}
        autocomplete={this.autocomplete || undefined}
        inputMode={this.inputmode || undefined}
        minLength={this.minlength}
        pattern={this.pattern || undefined}
        spellcheck={this.spellcheck || undefined}
        required={this.required}
        disabled={this.disabled}
        readOnly={this.readonly}
        aria-invalid={this.shownError ? 'true' : undefined}
        aria-describedby={this.describedBy}
        onInput={this.handleLimitedInput}
        onCompositionend={this.handleLimitedInput}
        onChange={this.handleChange}
        onKeyDown={this.submitOnEnter}
      />
    );
  }

  private readonly clear = (): void => {
    this.value = '';
    this.cut = 0;
    this.internals.setFormValue(this.formValue);
    this.host.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    this.host.dispatchEvent(new Event('change', { bubbles: true }));
    this.control?.focus();
  };

  private clearButton() {
    if (!this.clearable || !this.value || this.disabled || this.readonly) {
      return null;
    }
    return (
      <button
        part="clear"
        type="button"
        class="cf-button cf-button--tertiary cf-button--sm cf-button--icon-only cf-text-input__clear"
        aria-label={textOf(this.host, 'clearField', { field: this.label })}
        onClick={this.clear}
      >
        <Icon name="close" class="cf-button__icon" />
      </button>
    );
  }

  // The input, with the icon and the clear button that a page asks for inside its box.
  private box() {
    if (!this.iconStart && !this.clearable) {
      return this.input();
    }
    return (
      <div class="cf-text-input__box">
        {this.input()}
        {this.iconStart && <Icon name={this.iconStart} class="cf-text-input__icon" />}
        {this.clearButton()}
      </div>
    );
  }

  render() {
    const wrapped = this.prefixText || this.suffixText;
    return (
      <div part="field" class={{ 'cf-form-field': true, 'cf-form-field--error': Boolean(this.shownError) }}>
        {this.renderAbove()}
        {wrapped ? (
          <div class="cf-text-input__wrapper">
            {this.prefixText && (
              <span class="cf-text-input__prefix" aria-hidden="true">
                {this.prefixText}
              </span>
            )}
            {this.renderBox(this.box())}
            {this.suffixText && (
              <span class="cf-text-input__suffix" aria-hidden="true">
                {this.suffixText}
              </span>
            )}
          </div>
        ) : (
          this.renderBox(this.box())
        )}
        {this.renderLimit()}
      </div>
    );
  }
}
