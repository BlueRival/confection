// A single-line field for typed text. It renders the form field and the text input inside its shadow root.
import { AttachInternals, Component, Element, Prop, h } from '@stencil/core';
import { BxFormControl } from '../../../shared/form-control';
import { liveValue } from '../../../shared/live';

/**
 * A single-line field for typed text, with its label, hint, and error message.
 *
 * @part field - The form field around the label, hint, error, and input.
 * @part input - The native input.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'bx-text-input',
  styleUrls: [
    '../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', '../form-field/form-field.css',
    '../../feedback/inline-validation-message/inline-validation-message.css', 'text-input.css', 'text-input.host.css',
  ],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class BxTextInput extends BxFormControl {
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
  /** The most characters accepted. */
  @Prop() maxlength?: number;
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
  /** The width of the input, as a number of characters the design system supports. */
  @Prop() width?: string;
  /** The height of the input: sm or md. */
  @Prop() size: 'sm' | 'md' = 'md';
  /** Whether the browser checks spelling in the field. */
  @Prop() spellcheck?: string;

  // Enter submits the form, as it does in a native single-line input. A native input inside a shadow root does not
  // reach its host's form, so the host submits it.
  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (event.key !== 'Enter' || event.isComposing || !this.form) return;
    event.preventDefault();
    this.internals.setFormValue(this.formValue);
    this.form.requestSubmit();
  };

  private classes(): Record<string, boolean> {
    return {
      'bx-text-input': true,
      'bx-text-input--sm': this.size === 'sm',
      [`bx-text-input--width-${this.width}`]: Boolean(this.width),
      'bx-text-input--has-prefix': Boolean(this.prefixText),
      'bx-text-input--has-suffix': Boolean(this.suffixText),
    };
  }

  private input() {
    return (
      <input part="input" id="control" class={this.classes()} type={this.type} name={this.name || undefined}
        value={this.value ?? ''} ref={liveValue(this.value ?? '')} placeholder={this.placeholder || undefined} autocomplete={this.autocomplete || undefined}
        inputMode={this.inputmode || undefined} maxLength={this.maxlength} minLength={this.minlength}
        pattern={this.pattern || undefined} spellcheck={this.spellcheck || undefined}
        required={this.required} disabled={this.disabled} readOnly={this.readonly}
        aria-invalid={this.shownError ? 'true' : undefined} aria-describedby={this.describedBy}
        onInput={this.handleInput} onChange={this.handleChange} onKeyDown={this.handleKeydown} />
    );
  }

  render() {
    const wrapped = this.prefixText || this.suffixText;
    return (
      <div part="field" class={{ 'bx-form-field': true, 'bx-form-field--error': Boolean(this.shownError) }}>
        {this.renderLabel()}
        {this.renderHint()}
        {this.renderError()}
        {wrapped ? (
          <div class="bx-text-input__wrapper">
            {this.prefixText && <span class="bx-text-input__prefix" aria-hidden="true">{this.prefixText}</span>}
            {this.input()}
            {this.suffixText && <span class="bx-text-input__suffix" aria-hidden="true">{this.suffixText}</span>}
          </div>
        ) : this.input()}
      </div>
    );
  }
}
