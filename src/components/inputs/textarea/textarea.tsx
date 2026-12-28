// A multi-line field for longer text. It renders the form field and textarea inside its shadow root.
import { AttachInternals, Component, Element, Prop, h } from '@stencil/core';
import { CfLimitedText } from '../../../shared/limited-text';
import { liveValue } from '../../../shared/live';

/**
 * A multi-line field for longer text, with its label, hint, error message, and an optional character count.
 *
 * @fires input - Native input event, on each change to the text.
 * @fires change - When the user commits a change.
 * @part field - The form field around the label, hint, error, textarea, and count.
 * @part textarea - The native textarea.
 * @part count - The visible character count.
 * @part cut - How many characters were cut off, with `over-limit="stop"`.
 */
@Component({
  tag: 'cf-textarea',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../form-field/form-field.css',
    '../../feedback/inline-validation-message/inline-validation-message.css',
    'textarea.css',
    '../../../shared/character-count.css',
    '../../../shared/floating-label.css',
    'textarea.host.css',
  ],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class CfTextarea extends CfLimitedText {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** The number of visible text lines. */
  @Prop() rows = 5;
  /** Example text shown while the field is empty. */
  @Prop() placeholder?: string;
  /** What the browser may fill in, as an autocomplete token. */
  @Prop() autocomplete?: string;
  /** Whether the browser checks spelling in the field. */
  @Prop() spellcheck?: string;
  /** Shows the value and blocks changes to it. */
  @Prop({ reflect: true }) readonly = false;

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
            required={this.required}
            disabled={this.disabled}
            readOnly={this.readonly}
            aria-invalid={this.shownError ? 'true' : undefined}
            aria-describedby={this.describedBy}
            onInput={this.handleLimitedInput}
            onCompositionend={this.handleLimitedInput}
            onChange={this.handleChange}
          />,
        )}
        {this.renderLimit()}
      </div>
    );
  }
}
