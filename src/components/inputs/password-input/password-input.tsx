// A single-line field for a password. It renders the form field, text input, and password input inside its shadow root.
import { AttachInternals, Component, Element, Prop, State, h } from '@stencil/core';
import { CfTextControl } from '../../../shared/text-control';
import { liveValue } from '../../../shared/live';
import { textOf } from '../../../shared/language/language';

/**
 * A single-line field for a password. It hides the typed characters, and a Show button reveals them.
 *
 * @fires input - Native input event, on each change to the text.
 * @fires change - When the user commits a change.
 * @part field - The form field around the label, hint, error, and input.
 * @part group - The row that holds the input and the Show button.
 * @part input - The native input.
 * @part toggle - The Show or Hide button.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-password-input',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../form-field/form-field.css',
    '../../feedback/inline-validation-message/inline-validation-message.css',
    '../text-input/text-input.css',
    '../../actions/button/button.css',
    'password-input.css',
    '../../../shared/floating-label.css',
    'password-input.host.css',
  ],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class CfPasswordInput extends CfTextControl {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** What the browser may fill in, as an autocomplete token. */
  @Prop() autocomplete?: string = 'current-password';
  /** The fewest characters accepted. */
  @Prop() minlength?: number;
  /** The most characters accepted. */
  @Prop() maxlength?: number;
  /** Shows the typed characters as text. */
  @Prop({ reflect: true, mutable: true }) shown = false;

  @State() announcement = '';

  // The user's attempt to submit hides the password again, so it is not left on screen after the page changes.
  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (event.key !== 'Enter' || event.isComposing || !this.form) {
      return;
    }
    event.preventDefault();
    this.shown = false;
    this.internals.setFormValue(this.formValue);
    this.form.requestSubmit();
  };

  private readonly toggle = (): void => {
    this.shown = !this.shown;
    this.announcement = textOf(this.host, this.shown ? 'passwordShown' : 'passwordHidden');
    this.control?.focus();
  };

  private input() {
    return (
      <input
        part="input"
        id="control"
        class="cf-text-input cf-password-input__input"
        type={this.shown ? 'text' : 'password'}
        name={this.name || undefined}
        value={this.value ?? ''}
        ref={liveValue(this.value ?? '')}
        autocomplete={this.autocomplete || undefined}
        autocapitalize="off"
        spellcheck={false}
        minLength={this.minlength ?? undefined}
        maxLength={this.maxlength ?? undefined}
        required={this.required}
        disabled={this.disabled}
        aria-invalid={this.shownError ? 'true' : undefined}
        aria-describedby={this.describedBy}
        onInput={this.handleInput}
        onChange={this.handleChange}
        onKeyDown={this.handleKeydown}
      />
    );
  }

  private toggleButton() {
    return (
      <button
        part="toggle"
        type="button"
        class="cf-button cf-button--secondary cf-password-input__toggle"
        aria-controls="control"
        aria-label={textOf(this.host, this.shown ? 'hidePassword' : 'showPassword')}
        disabled={this.disabled}
        onClick={this.toggle}
      >
        <span>{textOf(this.host, this.shown ? 'hide' : 'show')}</span>
      </button>
    );
  }

  render() {
    return (
      <div part="field" class={{ 'cf-form-field': true, 'cf-form-field--error': Boolean(this.shownError) }}>
        {this.renderAbove()}
        <div part="group" class="cf-password-input">
          {this.renderBox(this.input())}
          {this.toggleButton()}
        </div>
        <p class="cf-visually-hidden-text" role="status">
          {this.announcement}
        </p>
      </div>
    );
  }
}
