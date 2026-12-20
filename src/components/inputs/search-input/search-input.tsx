// A single-line field for a search query. It renders the form field, text input, and search input inside its shadow root.
import { AttachInternals, Component, Element, Event, Prop, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { CfFormControl } from '../../../shared/form-control';
import { Icon } from '../../../shared/icon/icon';
import { liveValue } from '../../../shared/live';
import { textOf } from '../../../shared/language/language';

/**
 * A single-line field for a search query, with a search icon and a button that clears the text. Enter runs the search.
 *
 * @fires input - Native input event, on each change to the text. Use it to filter as the user types.
 * @fires change - When the user commits a change.
 * @fires cf-search - When the user presses Enter. The detail is `{ value }`. Cancel it to stop the form submitting.
 * @fires cf-clear - When the user clears the field with the clear button or Escape.
 * @part field - The form field around the label, hint, error, and search box.
 * @part search - The box that holds the icon, the input, and the clear button.
 * @part input - The native input.
 * @part icon - The search icon.
 * @part clear - The clear button.
 */
@Component({
  tag: 'cf-search-input',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../form-field/form-field.css',
    '../../feedback/inline-validation-message/inline-validation-message.css',
    '../text-input/text-input.css',
    '../../actions/button/button.css',
    'search-input.css',
    'search-input.host.css',
  ],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class CfSearchInput extends CfFormControl {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** Example text shown while the field is empty. */
  @Prop() placeholder?: string;
  /** What the browser may fill in, as an autocomplete token. */
  @Prop() autocomplete?: string;
  /** The accessible name of the button that clears the text. Without it, the text `clearSearch` of the language of the page: "Clear search" in English. */
  @Prop() clearLabel?: string;
  /** The height of the input: sm or md. */
  @Prop() size: 'sm' | 'md' = 'md';
  /** When the user presses Enter. The detail is `{ value }`. Cancel it to stop the form submitting. */
  @Event({ eventName: 'cf-search', bubbles: true, composed: true, cancelable: true }) cfSearch!: EventEmitter<{ value: string }>;
  /** When the user clears the field with the clear button or Escape. */
  @Event({ eventName: 'cf-clear', bubbles: true, composed: true, cancelable: false }) cfClear!: EventEmitter<void>;

  // Set by clear, so the input takes focus once the cleared value has rendered.
  private focusAfterRender = false;

  override componentDidRender(): void {
    super.componentDidRender();
    if (!this.focusAfterRender) {
      return;
    }
    this.focusAfterRender = false;
    this.control?.focus();
  }

  // Enter runs the search. If nothing cancels the event and the field sits in a form, Enter submits the form.
  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (event.isComposing) {
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      this.internals.setFormValue(this.formValue);
      if (!this.cfSearch.emit({ value: this.value }).defaultPrevented && this.form) {
        this.form.requestSubmit();
      }
    } else if (event.key === 'Escape' && this.value) {
      event.preventDefault();
      this.clear();
    }
  };

  private readonly clear = (): void => {
    this.value = '';
    this.internals.setFormValue(this.formValue);
    this.host.dispatchEvent(new globalThis.Event('input', { bubbles: true, composed: true }));
    this.cfClear.emit();
    this.focusAfterRender = true;
  };

  private input() {
    const classes = { 'cf-text-input': true, 'cf-search-input__input': true, 'cf-text-input--sm': this.size === 'sm' };
    return (
      <input
        part="input"
        id="control"
        class={classes}
        type="search"
        name={this.name || undefined}
        value={this.value ?? ''}
        ref={liveValue(this.value ?? '')}
        placeholder={this.placeholder || undefined}
        autocomplete={this.autocomplete || 'off'}
        enterkeyhint="search"
        spellcheck={false}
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

  private clearButton() {
    if (!this.value || this.disabled) {
      return null;
    }
    return (
      <button
        part="clear"
        type="button"
        class="cf-button cf-button--tertiary cf-button--sm cf-button--icon-only cf-search-input__clear"
        aria-label={this.clearLabel ?? textOf(this.host, 'clearSearch')}
        onClick={this.clear}
      >
        <Icon name="close" class="cf-button__icon" />
      </button>
    );
  }

  render() {
    return (
      <div part="field" class={{ 'cf-form-field': true, 'cf-form-field--error': Boolean(this.shownError) }}>
        {this.renderLabel()}
        {this.renderHint()}
        {this.renderError()}
        <div part="search" class="cf-search-input">
          {this.input()}
          <Icon name="search" class="cf-search-input__icon" />
          {this.clearButton()}
        </div>
      </div>
    );
  }
}
