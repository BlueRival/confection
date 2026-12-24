// A group of options of which any number are chosen. It renders the checkbox group and the checkboxes inside its shadow root.
import { AttachInternals, Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { applyDefaults } from '../../../shared/defaults';
import { Icon } from '../../../shared/icon/icon';
import { CfListControl } from '../../../shared/list-control';
import { liveChecked } from '../../../shared/live';
import type { CheckboxGroupOption } from './checkbox-group.types';
import { textOf } from '../../../shared/language/language';
import { targetOf } from '../../../shared/event-target';

// The inline layout is meant for short lists: more options than this stack.
const INLINE_MAX = 3;

// The defaults of the settings that hold a list: a setting that is not given takes its default (shared/defaults.ts).
const DEFAULTS = { value: [] as string[], options: [] as CheckboxGroupOption[] };

/**
 * A group of options of which any number are chosen. The group is a fieldset with a legend, each option is a native
 * checkbox, and the group submits every chosen value under its one `name`.
 *
 * @fires input - Native input event, when an option is checked or unchecked.
 * @fires change - When the user checks or unchecks an option.
 * @part group - The fieldset.
 * @part legend - The legend, from the `label` property.
 * @part select-all - The row that holds the select all option.
 * @part options - The list of options.
 * @part option - One option row.
 * @part input - A native checkbox.
 * @part box - A drawn box.
 * @part label - An option label.
 * @part hint - An option hint.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-checkbox-group',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../form-field/form-field.css',
    '../../feedback/inline-validation-message/inline-validation-message.css',
    '../checkbox/checkbox.css',
    'checkbox-group.css',
    'checkbox-group.host.css',
  ],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class CfCheckboxGroup extends CfListControl {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** The checkboxes, each with a value, a label, and optionally a hint and a disabled flag. */
  @Prop() options: CheckboxGroupOption[] = [];
  /** Lays the options out in one row. It applies to short lists without select all. */
  @Prop({ reflect: true }) inline = false;
  /** Adds a checkbox that checks every enabled option, and unchecks them all when they are all checked. */
  @Prop({ reflect: true }) selectAll = false;
  /** The label of the checkbox that selects all. Without it, the text `selectAll` of the language of the page: "Select all" in English. */
  @Prop() selectAllLabel?: string;

  override connectedCallback(): void {
    applyDefaults<CfCheckboxGroup>(this, DEFAULTS);
    super.connectedCallback();
  }

  componentWillRender(): void {
    applyDefaults<CfCheckboxGroup>(this, DEFAULTS);
  }

  private get inputs(): HTMLInputElement[] {
    return Array.from(this.host.shadowRoot?.querySelectorAll<HTMLInputElement>('input[data-option]') ?? []);
  }

  // The first checkbox. The validity and the error anchor on it.
  override get control(): HTMLInputElement | null {
    return this.inputs[0] ?? null;
  }

  private get enabledOptions(): CheckboxGroupOption[] {
    return (this.options ?? []).filter((o) => !o.disabled);
  }

  private toggle(optionValue: string, checked: boolean): void {
    const others = this.value.filter((v) => v !== optionValue);
    this.setValue(checked ? [...others, optionValue] : others);
  }

  private readonly handleOption = (event: Event): void => {
    const input = targetOf(event, HTMLInputElement);
    this.toggle(input.value, input.checked);
    this.host.dispatchEvent(new Event('change', { bubbles: true }));
  };

  // Select all checks every enabled option and unchecks them all when they are all checked. A disabled option keeps
  // its state.
  private readonly handleSelectAll = (event: Event): void => {
    const enabled = this.enabledOptions.map((o) => o.value);
    const kept = this.value.filter((v) => !enabled.includes(v));
    this.setValue(targetOf(event, HTMLInputElement).checked ? [...kept, ...enabled] : kept);
    this.host.dispatchEvent(new Event('change', { bubbles: true }));
  };

  // The native indeterminate state is a property only, so it is set after each render.
  override componentDidRender(): void {
    const all = this.host.shadowRoot?.querySelector<HTMLInputElement>('#select-all');
    if (all) {
      const enabled = this.enabledOptions.map((o) => o.value);
      const checked = enabled.filter((v) => this.value.includes(v)).length;
      all.indeterminate = checked > 0 && checked < enabled.length;
    }
    super.componentDidRender();
  }

  private renderBox(): VNode[] {
    return [
      <span part="box" class="cf-checkbox__box" aria-hidden="true"></span>,
      <Icon name="check" class="cf-checkbox__icon cf-checkbox__icon--check" />,
      <Icon name="minus" class="cf-checkbox__icon cf-checkbox__icon--minus" />,
    ];
  }

  private renderOption(option: CheckboxGroupOption, index: number): VNode {
    const id = `option-${index}`;
    const checked = this.value.includes(option.value);
    return (
      <div part="option" class="cf-checkbox">
        <input
          part="input"
          id={id}
          data-option=""
          class="cf-checkbox__input"
          type="checkbox"
          value={option.value}
          checked={checked}
          ref={liveChecked(checked)}
          disabled={this.disabled || option.disabled}
          aria-describedby={option.hint ? `${id}-hint` : undefined}
          onChange={this.handleOption}
        />
        {this.renderBox()}
        <label part="label" class="cf-checkbox__label" htmlFor={id}>
          {option.label}
        </label>
        {option.hint ? (
          <p part="hint" class="cf-checkbox__hint" id={`${id}-hint`}>
            {option.hint}
          </p>
        ) : null}
      </div>
    );
  }

  private renderSelectAll(): VNode | null {
    if (!this.selectAll) {
      return null;
    }
    const enabled = this.enabledOptions.map((o) => o.value);
    const checked = enabled.length > 0 && enabled.every((v) => this.value.includes(v));
    return (
      <div part="select-all" class="cf-checkbox-group__select-all">
        <div class="cf-checkbox">
          <input
            part="input"
            id="select-all"
            class="cf-checkbox__input"
            type="checkbox"
            checked={checked}
            ref={liveChecked(checked)}
            disabled={this.disabled || !enabled.length}
            onChange={this.handleSelectAll}
          />
          {this.renderBox()}
          <label part="label" class="cf-checkbox__label" htmlFor="select-all">
            {this.selectAllLabel ?? textOf(this.host, 'selectAll')}
          </label>
        </div>
      </div>
    );
  }

  render(): VNode {
    const options = this.options ?? [];
    const inline = this.inline && options.length <= INLINE_MAX && !this.selectAll;
    return (
      <fieldset
        part="group"
        class={{ 'cf-checkbox-group': true, 'cf-checkbox-group--error': Boolean(this.error) }}
        disabled={this.disabled}
        aria-describedby={this.describedBy}
      >
        {this.renderLabel('legend')}
        <div class="cf-checkbox-group__body">
          {this.renderHint()}
          {this.renderError()}
          {this.renderSelectAll()}
          <div part="options" class={{ 'cf-checkbox-group__options': true, 'cf-checkbox-group__options--inline': inline }}>
            {options.map((option, index) => this.renderOption(option, index))}
          </div>
        </div>
      </fieldset>
    );
  }
}
