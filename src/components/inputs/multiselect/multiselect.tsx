// A combobox that chooses several options. It renders the form field, the combobox, and the multiselect inside its shadow root.
import { AttachInternals, Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { Icon } from '../../../shared/icon/icon';
import { CfComboboxBase } from '../../../shared/combobox/combobox-base';
import type { ComboOption } from '../../../shared/combobox/combobox.types';
import { savedEntries } from '../../../shared/form-state';
import type { FormValue } from '../../../shared/form-state';
import { textOf } from '../../../shared/language/language';
import { targetOf } from '../../../shared/event-target';

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { values: [] as string[] };

/**
 * A combobox that chooses several options. The chosen options show as removable tags inside the field. The list stays
 * open while the user chooses, and each option shows a check box. The control submits one entry for each chosen value
 * under its `name`.
 *
 * `values` is the list of chosen values. `options` and `filter` work as they do in `cf-combobox`. The `value` attribute
 * takes the same values as a comma separated list, for use without JavaScript.
 *
 * @fires input - When the chosen options change.
 * @fires change - When the user adds or removes an option.
 * @part field - The form field around the label, hint, error, and input.
 * @part control - The box that holds the tags, the input, and the button.
 * @part tags - The list of tags.
 * @part tag - One chosen option.
 * @part tag-remove - The button that removes a tag.
 * @part input - The native text input.
 * @part toggle - The button that shows the whole list.
 * @part popup - The popup that holds the list and its message.
 * @part listbox - The list of options.
 * @part group - The heading of a group of options.
 * @part option - One option.
 * @part message - The loading and no-results message.
 * @part count - The visible count of chosen options.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-multiselect',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../form-field/form-field.css',
    '../../feedback/inline-validation-message/inline-validation-message.css',
    '../text-input/text-input.css',
    '../combobox/combobox.css',
    'multiselect.css',
    '../../../shared/floating-label.css',
    'multiselect.host.css',
  ],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class CfMultiselect extends CfComboboxBase {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** The values of the chosen options. */
  @Prop({ mutable: true }) values: string[] = [];
  /** A word for the chosen options, such as "files". The visible count then reads "3 files selected". */
  @Prop() noun = '';
  /** The word for one chosen option, such as "file". One chosen option then reads "1 file selected". Without it, one chosen option reads "1 selected". */
  @Prop() nounOne = '';

  private readonly labels = new Map<string, string>();
  private defaultValues: string[] = [];
  // The tag to focus after the next drawing, once a removed tag is gone.
  private tagFocus: number | null = null;

  override connectedCallback(): void {
    super.connectedCallback();
    applyDefaults<CfMultiselect>(this, DEFAULTS);
    this.defaultValues = this.values.length ? [...this.values] : this.listOf(this.host.getAttribute('value') ?? '');
  }

  private listOf(text: string): string[] {
    return text
      .split(',')
      .map((v) => v.trim())
      .filter(Boolean);
  }

  protected override get multiple(): boolean {
    return true;
  }
  protected override get hasValue(): boolean {
    return this.values.length > 0;
  }
  protected override get fieldClass(): string {
    return `cf-multiselect__field${this.error ? ' cf-multiselect__field--error' : ''}${this.disabled ? ' cf-multiselect__field--disabled' : ''}`;
  }
  protected override get inputClasses(): Record<string, boolean> {
    return { 'cf-multiselect__input': true };
  }
  protected override isSelected(option: ComboOption): boolean {
    return this.values.includes(option.value);
  }
  protected override textFor(): string {
    return '';
  }

  // One entry for each chosen value, or none when the control has no name.
  override get formValue(): FormData | null {
    if (!this.name) {
      return null;
    }
    const data = new FormData();
    for (const v of this.values) {
      data.append(this.name, v);
    }
    return data;
  }

  private labelFor(value: string): string {
    return this.known.find((o) => o.value === value)?.label ?? this.labels.get(value) ?? value;
  }

  override componentWillRender(): void {
    applyDefaults<CfMultiselect>(this, DEFAULTS);
    if (this.value !== this.seenValue && this.value) {
      this.values = this.listOf(this.value);
    }
    super.componentWillRender();
  }

  override componentDidRender(): void {
    super.componentDidRender();
    const index = this.tagFocus;
    if (index === null) {
      return;
    }
    this.tagFocus = null;
    (this.tagButtons()[Math.min(index, this.values.length - 1)] ?? this.control)?.focus();
  }

  override formResetCallback(): void {
    this.values = [...this.defaultValues];
    this._text = '';
  }

  override formStateRestoreCallback(state: FormValue): void {
    const values = savedEntries(state);
    if (values) {
      this.values = values;
    }
  }

  private get countText(): string {
    const n = this.values.length;
    const noun = n === 1 ? this.nounOne : this.noun;
    return n ? textOf(this.host, noun ? 'countSelected' : 'numberSelected', { count: n, noun }) : '';
  }

  private announceChange(message: string): void {
    this._announce = textOf(this.host, 'thenSelected', { message, count: this.values.length });
    this.internals.setFormValue(this.formValue);
    this.host.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    this.host.dispatchEvent(new Event('change', { bubbles: true }));
  }

  // Choosing an option adds it, or removes it when it is chosen already. The list stays open.
  protected override pick(option: ComboOption): void {
    const had = this.isSelected(option);
    this.labels.set(option.value, option.label);
    this.values = had ? this.values.filter((v) => v !== option.value) : [...this.values, option.value];
    this.editing = false;
    this._text = '';
    this._query = '';
    this.announceChange(textOf(this.host, had ? 'optionRemoved' : 'optionSelected', { option: option.label }));
    this._active = this.listed.findIndex((o) => o.value === option.value);
  }

  private removeValue(value: string): void {
    const label = this.labelFor(value);
    this.values = this.values.filter((v) => v !== value);
    this.announceChange(textOf(this.host, 'optionRemoved', { option: label }));
  }

  // Leaving the field drops text that was not chosen. Choosing an option is the only way to add one.
  protected override commit(): void {
    this.editing = false;
    this._text = '';
    this._query = '';
  }

  private tagButtons(): HTMLElement[] {
    return Array.from(this.host.shadowRoot?.querySelectorAll<HTMLElement>('.cf-multiselect__remove') ?? []);
  }

  protected override handleKeydown(event: KeyboardEvent): void {
    const input = targetOf(event, HTMLInputElement);
    if (event.key === 'Backspace' && !this._text && this.values.length) {
      event.preventDefault();
      const last = this.values.at(-1);
      if (last !== undefined) {
        this.removeValue(last);
      }
      return;
    }
    if (event.key === 'ArrowLeft' && !this._text && input.selectionStart === 0 && this.values.length) {
      event.preventDefault();
      this.tagButtons().at(-1)?.focus();
      return;
    }
    super.handleKeydown(event);
  }

  private handleTagKeydown(event: KeyboardEvent, index: number): void {
    const buttons = this.tagButtons();
    const { key } = event;
    const value = this.values[index];
    if (key === 'ArrowLeft') {
      buttons[Math.max(index - 1, 0)]?.focus();
    } else if (key === 'ArrowRight') {
      (buttons[index + 1] ?? this.control)?.focus();
    } else if (key === 'Backspace' || key === 'Delete' || key === 'Enter' || key === ' ') {
      if (value !== undefined) {
        this.removeValue(value);
      }
      this.tagFocus = index;
    } else if (key === 'Escape' || key === 'Tab') {
      return;
    } else if (key.length === 1) {
      this.control?.focus();
    } else {
      return;
    }
    event.preventDefault();
  }

  private renderTag(value: string, index: number): VNode {
    const label = this.labelFor(value);
    return (
      <li part="tag" class="cf-multiselect__tag">
        <span class="cf-multiselect__tag-label">{label}</span>
        <button
          part="tag-remove"
          type="button"
          tabindex="-1"
          class="cf-multiselect__remove"
          disabled={this.disabled}
          aria-label={textOf(this.host, 'removeItem', { name: label })}
          onMouseDown={(e: MouseEvent) => e.preventDefault()}
          onClick={() => {
            this.removeValue(value);
            this.control?.focus();
          }}
          onKeyDown={(e: KeyboardEvent) => this.handleTagKeydown(e, index)}
        >
          <Icon name="close" class="cf-multiselect__remove-icon" />
        </button>
      </li>
    );
  }

  protected override renderTags(): VNode | null {
    if (!this.values.length) {
      return null;
    }
    return (
      <ul part="tags" class="cf-multiselect__tags" aria-label={`Selected: ${this.label}`}>
        {this.values.map((value, index) => this.renderTag(value, index))}
      </ul>
    );
  }

  protected override renderCount(): VNode | null {
    const text = this.countText;
    return text ? (
      <p part="count" class="cf-multiselect__count" aria-hidden="true">
        {text}
      </p>
    ) : null;
  }
}
