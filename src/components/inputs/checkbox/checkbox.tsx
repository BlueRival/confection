// One option that is turned on or off. It renders the checkbox inside its shadow root.
import { AttachInternals, Component, Element, Prop, h } from '@stencil/core';
import { CfFormControl } from '../../../shared/form-control';
import { Icon } from '../../../shared/icon/icon';
import { textOf } from '../../../shared/language/language';
import { fieldChecked } from '../../../shared/event-target';
import type { FieldAnswer } from '../../../shared/field.types';

/**
 * One option that is turned on or off, with its label to the right and an optional hint under the label. It submits
 * its value when it is checked.
 *
 * @fires input - Native input event, when the checked state changes.
 * @fires change - When the user checks or unchecks the box.
 * @part field - The form field around the error and the checkbox row.
 * @part row - The row that holds the box, the label, and the hint.
 * @part input - The native checkbox.
 * @part box - The drawn box.
 * @part label - The label.
 * @part hint - The hint under the label.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-checkbox',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../form-field/form-field.css',
    '../../feedback/inline-message/inline-message.css',
    'checkbox.css',
    'checkbox.host.css',
  ],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class CfCheckbox extends CfFormControl {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** The value sent with the form while the box is checked. */
  @Prop({ mutable: true }) override value = 'on';
  /** Whether the box is checked. */
  @Prop({ reflect: true, mutable: true }) checked = false;
  /** Shows the mixed state, for a box that stands for a group that is partly checked. */
  @Prop({ reflect: true, mutable: true }) indeterminate = false;

  private defaultChecked = false;
  private initialValue = 'on';

  override connectedCallback(): void {
    super.connectedCallback();
    this.defaultChecked = this.host.hasAttribute('checked');
    this.initialValue = this.host.getAttribute('value') ?? 'on';
  }

  // A checkbox submits its value only while it is checked.
  protected override get answer(): FieldAnswer {
    return { value: this.value, checked: this.checked };
  }

  override get formValue(): string | null {
    return this.checked ? this.value : null;
  }

  override formResetCallback(): void {
    this.checked = this.defaultChecked;
    this.indeterminate = false;
    this.value = this.initialValue;
  }

  override formStateRestoreCallback(state: string | null): void {
    this.checked = state !== null && state !== undefined;
  }

  private readonly handleCheckInput = (event: Event): void => {
    this.checked = fieldChecked(event);
    this.indeterminate = false;
  };

  private readonly handleCheckChange = (event: Event): void => {
    this.checked = fieldChecked(event);
    this.indeterminate = false;
    this.host.dispatchEvent(new Event('change', { bubbles: true }));
  };

  // The native indeterminate state is a property only, so it is set after each render.
  override componentDidRender(): void {
    const control = this.control;
    if (control instanceof HTMLInputElement) {
      control.indeterminate = this.indeterminate;
    }
    super.componentDidRender();
  }

  private describedByIds(): string | undefined {
    return [this.hint ? 'hint' : '', this.error ? 'error' : ''].filter(Boolean).join(' ') || undefined;
  }

  render() {
    const optional = this.optional && !this.required ? [' ', <span class="cf-checkbox__optional">{textOf(this.host, 'optionalMark')}</span>] : null;
    return (
      <div part="field" class={{ 'cf-form-field': true, 'cf-form-field--error': Boolean(this.shownError) }}>
        {this.renderError()}
        <div part="row" class="cf-checkbox">
          <input
            part="input"
            id="control"
            class="cf-checkbox__input"
            type="checkbox"
            checked={this.checked}
            required={this.required}
            disabled={this.disabled}
            aria-invalid={this.shownError ? 'true' : undefined}
            aria-describedby={this.describedByIds()}
            onInput={this.handleCheckInput}
            onChange={this.handleCheckChange}
          />
          <span part="box" class="cf-checkbox__box" aria-hidden="true"></span>
          <Icon name="check" class="cf-checkbox__icon cf-checkbox__icon--check" />
          <Icon name="minus" class="cf-checkbox__icon cf-checkbox__icon--minus" />
          <label part="label" class={{ 'cf-checkbox__label': true, 'cf-visually-hidden-text': this.hideLabel }} htmlFor="control">
            {this.label}
            {optional}
          </label>
          {this.hint ? (
            <p part="hint" class="cf-checkbox__hint" id="hint">
              {this.hint}
            </p>
          ) : null}
        </div>
      </div>
    );
  }
}
