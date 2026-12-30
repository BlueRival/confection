// A setting that is on or off and takes effect at once. It renders the switch inside its shadow root.
import { AttachInternals, Component, Element, Prop, h } from '@stencil/core';
import { CfFormControl } from '../../../shared/form-control';
import { Icon } from '../../../shared/icon/icon';
import { textOf } from '../../../shared/language/language';
import { fieldChecked } from '../../../shared/event-target';
import type { FieldAnswer } from '../../../shared/field.types';

/**
 * A setting that is on or off and takes effect at once. The label sits to the left of the track, with an optional
 * "On" or "Off" word. It submits its value while it is on.
 *
 * @fires input - Native input event, when the state changes.
 * @fires change - When the user turns the switch on or off.
 * @part row - The row that holds the label, hint, state text, and track.
 * @part input - The native checkbox with the switch role.
 * @part label - The label.
 * @part hint - The hint under the label.
 * @part state - The "On" or "Off" text.
 * @part track - The drawn track.
 * @part thumb - The drawn thumb.
 * @part field - The block around the switch and its error message.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-switch',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../form-field/form-field.css',
    '../../feedback/inline-message/inline-message.css',
    'switch.css',
    'switch.host.css',
  ],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class CfSwitch extends CfFormControl {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** The value sent with the form while the switch is on. */
  @Prop({ mutable: true }) override value = 'on';
  /** Whether the switch is on. */
  @Prop({ reflect: true, mutable: true }) checked = false;
  /** Shows the word "On" or "Off" next to the track. */
  @Prop({ reflect: true }) showState = false;

  private defaultChecked = false;
  private initialValue = 'on';

  override connectedCallback(): void {
    super.connectedCallback();
    this.defaultChecked = this.host.hasAttribute('checked');
    this.initialValue = this.host.getAttribute('value') ?? 'on';
  }

  // A switch submits its value only while it is on.
  protected override get answer(): FieldAnswer {
    return { value: this.value, checked: this.checked };
  }

  override get formValue(): string | null {
    return this.checked ? this.value : null;
  }

  override formResetCallback(): void {
    this.checked = this.defaultChecked;
    this.value = this.initialValue;
  }

  override formStateRestoreCallback(state: string | null): void {
    this.checked = state !== null && state !== undefined;
  }

  private readonly handleSwitchInput = (event: Event): void => {
    this.checked = fieldChecked(event);
  };

  private readonly handleSwitchChange = (event: Event): void => {
    this.checked = fieldChecked(event);
    this.host.dispatchEvent(new Event('change', { bubbles: true }));
  };

  private describedByIds(): string | undefined {
    return [this.hint ? 'hint' : '', this.error ? 'error' : ''].filter(Boolean).join(' ') || undefined;
  }

  render() {
    return (
      <div part="field" class={{ 'cf-form-field': true, 'cf-form-field--error': Boolean(this.shownError) }}>
        {this.renderError()}
        <div part="row" class={{ 'cf-switch': true, 'cf-switch--has-state': this.showState }}>
          <input
            part="input"
            id="control"
            class="cf-switch__input"
            type="checkbox"
            role="switch"
            checked={this.checked}
            disabled={this.disabled}
            aria-invalid={this.shownError ? 'true' : undefined}
            aria-describedby={this.describedByIds()}
            onInput={this.handleSwitchInput}
            onChange={this.handleSwitchChange}
          />
          <label part="label" class={{ 'cf-switch__label': true, 'cf-visually-hidden-text': this.hideLabel }} htmlFor="control">
            {this.label}
          </label>
          {this.hint ? (
            <p part="hint" class="cf-switch__hint" id="hint">
              {this.hint}
            </p>
          ) : null}
          {this.showState ? (
            <span part="state" class="cf-switch__state" aria-hidden="true">
              {textOf(this.host, this.checked ? 'on' : 'off')}
            </span>
          ) : null}
          <span part="track" class="cf-switch__track" aria-hidden="true"></span>
          <span part="thumb" class="cf-switch__thumb" aria-hidden="true"></span>
          <Icon name="check" class="cf-switch__icon" />
        </div>
      </div>
    );
  }
}
