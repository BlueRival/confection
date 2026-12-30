// An editable combobox with a list of suggestions. It renders the form field, the text input, and the combobox inside its shadow root.
import { AttachInternals, Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfComboboxBase } from '../../../shared/combobox/combobox-base';
import type { ComboOption } from '../../../shared/combobox/combobox.types';
import { Icon } from '../../../shared/icon/icon';
import { textOf } from '../../../shared/language/language';

/**
 * An editable combobox with a list of suggestions. The user types, the list narrows to the matching options, and the
 * user chooses one. The control submits the value of the chosen option. Follows the Editable Combobox With List
 * Autocomplete pattern of the WAI-ARIA Authoring Practices.
 *
 * `options` is a list of `{ value, label, hint, group, disabled, icon, keywords }`: `icon` stands before the label, and `keywords` are words that
 * find the option and are not shown. `filter` is an optional function that takes the
 * typed text and returns the options, or a Promise of them, for a list that lives on a server. While the Promise is
 * pending the list shows a loading message. When the function throws or the Promise rejects, the popup shows
 * `filter-error-text` and no list, the status region announces it, the element fires `cf-filter-error`, and the error is
 * written to the console. The next key tries again. A value that is not in `options` shows `value-label` until the user chooses another.
 *
 * With `allow-custom` the user may also keep the typed text as the value. The list then ends with a choice that takes the text as it
 * stands, and leaving the field takes it too. Text that names an option always chooses that option.
 *
 * With `auto-highlight="false"` no option is active while a person types. Together with `allow-custom` this makes a search field with
 * suggestions: Enter sends the typed text, and an arrow key goes into the suggestions.
 *
 * @fires input - When the chosen option changes.
 * @fires change - When the user chooses an option, or clears the field.
 * @fires cf-filter-error - When the `filter` function fails. `detail.text` is the failure message and `detail.error` is the error.
 * @part field - The form field around the label, hint, error, and input.
 * @part control - The box that holds the input and the button.
 * @part input - The native text input.
 * @part clear - The button that clears the field.
 * @part toggle - The button that shows the whole list.
 * @part popup - The popup that holds the list and its message.
 * @part listbox - The list of options.
 * @part group - The heading of a group of options.
 * @part option - One option.
 * @part message - The loading, no-results, and failure message.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-combobox',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../form-field/form-field.css',
    '../../feedback/inline-message/inline-message.css',
    '../text-input/text-input.css',
    'combobox.css',
    '../../../shared/floating-label.css',
    'combobox.host.css',
  ],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class CfCombobox extends CfComboboxBase {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** Shows a button that clears the field while it holds a value or text. */
  @Prop() clearable = false;
  /** Whether the typed text may be the value when it names no option. */
  @Prop() allowCustom = false;
  /** With `allow-custom`, the choice that takes the typed text. `{text}` stands for the text. Without it, the text `useText` of the language of the page: "Use "{text}"" in English. */
  @Prop() customText?: string;
  /** Whether the first match is active while a person types, so that Enter chooses it. Off, no option is active until an arrow key, and Enter keeps the typed text: for a search field with suggestions. */
  @Prop() autoHighlight = true;

  protected override get inputClasses(): Record<string, boolean> {
    return { ...super.inputClasses, 'cf-combobox__input--clearable': this.clearable };
  }

  protected override get firstIsReady(): boolean {
    return this.autoHighlight;
  }

  protected override isCustom(option: ComboOption): boolean {
    return this.allowCustom && !this.known.some((o) => o.value === option.value);
  }

  // Text that names an option by its label or its value is that option. Any other text is an option of its own.
  protected override optionFor(text: string): ComboOption | undefined {
    const named = super.optionFor(text);
    if (named || !this.allowCustom) {
      return named;
    }
    const same = this.known.find((o) => o.value === text || o.label.toLowerCase() === text.toLowerCase());
    if (same) {
      return same.disabled ? undefined : same;
    }
    return { value: text, label: text };
  }

  protected override get listed(): ComboOption[] {
    const list = super.listed;
    const text = this._query.trim();
    const own = text ? this.optionFor(text) : undefined;
    return own && this.isCustom(own)
      ? [...list, { ...own, label: (this.customText ?? textOf(this.host, 'useText')).replace('{text}', () => text) }]
      : list;
  }

  protected override pick(option: ComboOption): void {
    super.pick(this.isCustom(option) ? { value: option.value, label: option.value } : option);
  }

  protected override labelOf(value: string): string {
    return super.labelOf(value) || (this.allowCustom ? value : '');
  }

  protected override renderSuffix(): VNode | null {
    if (!this.clearable || this.disabled || this.isEmpty) {
      return null;
    }
    return (
      <button
        part="clear"
        type="button"
        tabindex="-1"
        class="cf-combobox__toggle cf-combobox__clear"
        aria-label={textOf(this.host, 'clearField', { field: this.label })}
        onMouseDown={(e: MouseEvent) => e.preventDefault()}
        onClick={() => {
          this.clear();
          this.control?.focus();
        }}
      >
        <Icon name="close" class="cf-combobox__clear-icon" />
      </button>
    );
  }
}
