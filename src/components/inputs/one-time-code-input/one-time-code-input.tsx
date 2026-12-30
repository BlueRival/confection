// A field for a code that a person receives and types once. It renders the form field and one native input inside its shadow root.
import { AttachInternals, Component, Element, Event, Prop, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { CfFormControl } from '../../../shared/form-control';
import { liveValue } from '../../../shared/live';
import { codeIn, codeLength } from './one-time-code-input.helpers';
import type { CodeCharacters } from './one-time-code-input.helpers';
import { textOf } from '../../../shared/language/language';
import type { NativeControl } from '../../../shared/field';
import { targetOf } from '../../../shared/event-target';

/**
 * A field for a security code that is sent to a person, with one box for each character. It is one native input, so a phone can fill it from a
 * message, a whole code can be pasted, and a screen reader reads one field. Spaces, hyphens, and characters the code cannot have are taken out.
 *
 * @fires input - Native input event, on each change to the code.
 * @fires change - When the user commits a change.
 * @part field - The form field around the label, hint, error, and input.
 * @part control - The box around the input and the boxes.
 * @part input - The native input.
 * @part box - The box drawn for one character.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-one-time-code-input',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../form-field/form-field.css',
    '../../feedback/inline-message/inline-message.css',
    'one-time-code-input.css',
    'one-time-code-input.host.css',
  ],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class CfOneTimeCodeInput extends CfFormControl {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** How many characters the code has. */
  @Prop() length = 6;
  /** Which characters the code can have. */
  @Prop() characters: CodeCharacters = 'digits';

  /** When the last character of the code is filled in. `detail.value` is the code. */
  @Event({ eventName: 'cf-complete', bubbles: true, composed: true, cancelable: false }) cfComplete!: EventEmitter<{ value: string }>;

  private get boxes(): number {
    return codeLength(this.length);
  }

  // Keeps the characters of the code and puts the caret back after the same character. The new text goes into the native input here, because a
  // render changes nothing when the characters that were typed are all taken out.
  private readonly handleCode = (event: InputEvent): void => {
    const input = targetOf(event, HTMLInputElement);
    const before = input.value.slice(0, input.selectionStart ?? input.value.length);
    const caret = codeIn(before, this.characters, this.boxes).length;
    const last = this.value;
    const code = codeIn(input.value, this.characters, this.boxes);
    if (input.value !== code) {
      input.value = code;
      input.setSelectionRange(caret, caret);
    }
    this.handleInput(event);
    if (code !== last && code.length === this.boxes) {
      this.sayComplete(code);
    }
  };

  // The validity is brought up to date first, not at the next render, so a page can submit its form on this event.
  private sayComplete(code: string): void {
    this.syncValidity();
    this.cfComplete.emit({ value: code });
  }

  override get problem(): string {
    const isShort = this.value !== '' && this.value.length < this.boxes;
    return isShort
      ? textOf(this.host, this.characters === 'letters-and-digits' ? 'enterAllCharacters' : 'enterAllDigits', { count: this.boxes })
      : '';
  }

  protected override copyValidity(control: NativeControl): void {
    const letters = this.characters === 'letters-and-digits';
    if (this.error) {
      this.internals.setValidity({ customError: true }, this.error, control);
    } else if (this.required && !this.value) {
      this.internals.setValidity(
        { valueMissing: true },
        textOf(this.host, letters ? 'enterCharacterCode' : 'enterDigitCode', { count: this.boxes }),
        control,
      );
    } else if (this.problem) {
      this.internals.setValidity({ tooShort: true }, this.problem, control);
    } else {
      this.internals.setValidity({});
    }
  }

  private renderBoxes() {
    return Array.from({ length: this.boxes }, (_, index) => <span key={index} part="box" class="cf-one-time-code-input__box" aria-hidden="true" />);
  }

  render() {
    return (
      <div part="field" class={{ 'cf-form-field': true, 'cf-form-field--error': Boolean(this.shownError) }}>
        {this.renderLabel()}
        {this.renderHint()}
        {this.renderError()}
        <div
          part="control"
          class={{ 'cf-one-time-code-input': true, 'cf-one-time-code-input--disabled': this.disabled }}
          style={{ '--cf-one-time-code-input-length': String(this.boxes) }}
        >
          <div class="cf-one-time-code-input__boxes">
            {this.renderBoxes()}
            <input
              part="input"
              id="control"
              class="cf-one-time-code-input__input"
              type="text"
              name={this.name || undefined}
              value={this.value}
              ref={liveValue(this.value)}
              autocomplete="one-time-code"
              autocapitalize="off"
              spellcheck={false}
              inputMode={this.characters === 'letters-and-digits' ? 'text' : 'numeric'}
              required={this.required}
              disabled={this.disabled}
              aria-invalid={this.shownError ? 'true' : undefined}
              aria-describedby={this.describedBy}
              onInput={this.handleCode}
              onChange={this.handleChange}
              onKeyDown={this.submitOnEnter}
            />
          </div>
        </div>
      </div>
    );
  }
}
