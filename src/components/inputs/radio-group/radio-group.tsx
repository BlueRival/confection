// A group of options of which exactly one is chosen. It renders the radio group inside its shadow root.
import { AttachInternals, Component, Element, Prop, h } from '@stencil/core';
import { CfFormControl } from '../../../shared/form-control';

// The inline layout is meant for short lists: more options than this stack.
const INLINE_MAX = 3;

/** One choice in a radio group. */
export interface RadioOption {
  value: string;
  label: string;
  hint?: string;
  disabled?: boolean;
}

/**
 * A group of options of which exactly one is chosen. The group is a fieldset with a legend, and each option is a
 * native radio button, so the arrow keys move and select as they do in any browser.
 *
 * @fires input - Native input event, when the selected option changes.
 * @fires change - When the user chooses an option.
 * @part group - The fieldset.
 * @part legend - The legend, from the `label` property.
 * @part options - The list of options.
 * @part option - One option row.
 * @part input - A native radio button.
 * @part circle - A drawn circle.
 * @part label - An option label.
 * @part hint - An option hint.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-radio-group',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../form-field/form-field.css',
    '../../feedback/inline-validation-message/inline-validation-message.css',
    'radio-group.css',
    'radio-group.host.css',
  ],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class CfRadioGroup extends CfFormControl {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** The choices, each with a value, a label, and optionally a hint and a disabled flag. */
  @Prop() options: RadioOption[] = [];
  /** Lays the options out in one row. It applies to short lists only. */
  @Prop({ reflect: true }) inline = false;

  // The radio that holds focus, or the first one. The validity and the error anchor on it.
  override get control(): HTMLInputElement | null {
    const radios = Array.from(this.host.shadowRoot?.querySelectorAll<HTMLInputElement>('input[type="radio"]') ?? []);
    return radios.find((r) => r.checked) ?? radios[0] ?? null;
  }

  // A group with no choice submits nothing, as native radios do.
  override get formValue(): string | null {
    return this.value === '' || this.value === null ? null : this.value;
  }

  private renderOption(option: RadioOption, index: number) {
    const id = `option-${index}`;
    return (
      <div part="option" class="cf-radio-group__option">
        <input
          part="input"
          id={id}
          class="cf-radio-group__input"
          type="radio"
          name="group"
          value={option.value}
          checked={option.value === this.value}
          disabled={this.disabled || option.disabled}
          required={this.required}
          aria-describedby={option.hint ? `${id}-hint` : undefined}
          onInput={this.handleInput}
          onChange={this.handleChange}
        />
        <span part="circle" class="cf-radio-group__circle" aria-hidden="true"></span>
        <label part="label" class="cf-radio-group__label" htmlFor={id}>
          {option.label}
        </label>
        {option.hint ? (
          <p part="hint" class="cf-radio-group__hint" id={`${id}-hint`}>
            {option.hint}
          </p>
        ) : null}
      </div>
    );
  }

  render() {
    const options = this.options ?? [];
    const inline = this.inline && options.length <= INLINE_MAX;
    return (
      <fieldset
        part="group"
        class={{ 'cf-radio-group': true, 'cf-radio-group--error': Boolean(this.error) }}
        disabled={this.disabled}
        aria-describedby={this.describedBy}
      >
        {this.renderLabel('legend')}
        <div class="cf-radio-group__body">
          {this.renderHint()}
          {this.renderError()}
          <div part="options" class={{ 'cf-radio-group__options': true, 'cf-radio-group__options--inline': inline }}>
            {options.map((option, index) => this.renderOption(option, index))}
          </div>
        </div>
      </fieldset>
    );
  }
}
