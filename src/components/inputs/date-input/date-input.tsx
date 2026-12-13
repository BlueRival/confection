// Three fields for a date the user already knows. It renders the form field, text input, and date input inside its shadow root.
import { AttachInternals, Component, Element, Prop, State, h } from '@stencil/core';
import { BxFormControl } from '../../../shared/form-control';
import type { NativeControl } from '../../../shared/form-control';
import { compare, formatUS, isReal, parts, toISO } from '../../../shared/dates';
import { liveValue } from '../../../shared/live';

type FieldName = 'month' | 'day' | 'year';
const FIELD_NAMES: FieldName[] = ['month', 'day', 'year'];

const digits = (text: string | null | undefined): string => String(text ?? '').replace(/\D/g, '');

/**
 * Three fields for a date the user already knows, such as a birth date or a renewal date: month, day, and year.
 * The fields sit in one fieldset with one legend. The control submits an ISO date, such as `1984-04-27`, or nothing
 * while the date is incomplete.
 *
 * @fires input - Native input event, on each change to a field.
 * @fires change - When the user finishes a field and the date has changed.
 * @part group - The fieldset.
 * @part legend - The legend, from the `label` property.
 * @part fields - The row of 3 fields.
 * @part month - The month field and its label.
 * @part day - The day field and its label.
 * @part year - The year field and its label.
 * @part input - A native input.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'bx-date-input',
  styleUrls: [
    '../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', '../form-field/form-field.css',
    '../../feedback/inline-validation-message/inline-validation-message.css', '../text-input/text-input.css', 'date-input.css', 'date-input.host.css',
  ],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class BxDateInput extends BxFormControl {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** The earliest date accepted, as an ISO date such as 1984-04-27. */
  @Prop() min = '';
  /** The latest date accepted, as an ISO date such as 1984-04-27. */
  @Prop() max = '';
  /** What the browser may fill in. The value bday fills the three fields from the birth date. */
  @Prop() autocomplete = '';

  @State() _month = '';
  @State() _day = '';
  @State() _year = '';
  @State() _touched = false;

  private emitted: string | undefined = undefined;

  // The first field is the control that holds focus and the validity message.
  override get control(): NativeControl | null {
    return this.host.shadowRoot?.querySelector('input') ?? null;
  }

  // A date the consumer sets fills the fields. A date the fields produce does not rewrite what the user typed.
  componentWillRender(): void {
    if (this.value === this.emitted) return;
    const p = parts(this.value);
    [this._year, this._month, this._day] = p ? [String(p[0]), String(p[1]), String(p[2])] : ['', '', ''];
    this.emitted = this.value;
  }

  private fieldText(name: FieldName): string {
    if (name === 'month') return this._month;
    return name === 'day' ? this._day : this._year;
  }

  // The ISO date of the 3 fields, or '' when they do not make a real date.
  get fieldDate(): string {
    const [m, d, y] = [Number(this._month), Number(this._day), Number(this._year)];
    return this._year.length === 4 && isReal(y, m, d) ? toISO(y, m, d) : '';
  }

  // What is wrong with the fields now, in words that state the fix. '' when nothing is wrong.
  get problem(): string {
    const missing = FIELD_NAMES.filter((name) => !this.fieldText(name));
    if (missing.length === 3) return '';
    if (missing.length) return `The date must include a ${missing.join(' and a ')}`;
    if (!this.fieldDate) return this._year.length !== 4 ? 'Enter a year with 4 digits, for example 1984' : 'Enter a real date, for example 4 27 1984';
    if (this.min && compare(this.fieldDate, this.min) < 0) return `Enter a date on or after ${formatUS(this.min)}`;
    if (this.max && compare(this.fieldDate, this.max) > 0) return `Enter a date on or before ${formatUS(this.max)}`;
    return '';
  }

  // The message shown under the legend: the consumer's error, else the problem found after the user leaves the group.
  override get shownError(): string {
    return this.error || (this._touched ? this.problem : '');
  }

  override syncValidity(): void {
    const control = this.control;
    if (!control) return;
    const problem = this.error || this.problem;
    if (problem) this.internals.setValidity({ customError: true }, problem, control);
    else if (this.required && !this.fieldDate) this.internals.setValidity({ valueMissing: true }, 'Enter a date', control);
    else this.internals.setValidity({});
  }

  private setField(name: FieldName, text: string): void {
    const clean = digits(text);
    if (name === 'month') this._month = clean;
    else if (name === 'day') this._day = clean;
    else this._year = clean;
    this.value = this.fieldDate;
    this.emitted = this.value;
    this.internals.setFormValue(this.formValue);
  }

  private handleFieldInput(event: Event, name: FieldName): void {
    const input = event.target as HTMLInputElement;
    this.setField(name, input.value);
    input.value = this.fieldText(name);
  }

  private readonly handleFieldChange = (): void => {
    this.host.dispatchEvent(new Event('change', { bubbles: true }));
  };

  // The group is finished when focus leaves all 3 fields. Problems show only then.
  private readonly handleFocusout = (event: FocusEvent): void => {
    const next = event.relatedTarget;
    if (!(next instanceof Node) || !this.host.shadowRoot?.contains(next)) this._touched = true;
  };

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (event.key !== 'Enter' || event.isComposing || !this.form) return;
    event.preventDefault();
    this._touched = true;
    this.internals.setFormValue(this.formValue);
    this.form.requestSubmit();
  };

  private renderField(name: FieldName, label: string, width: number) {
    const autocomplete = this.autocomplete === 'bday' ? `bday-${name}` : undefined;
    return (
      <div part={name} class={`bx-date-input__item bx-date-input__item--${name}`}>
        <label class="bx-date-input__label" htmlFor={name}>{label}</label>
        <input part="input" id={name} class="bx-text-input bx-date-input__input"
          type="text" inputMode="numeric" pattern="[0-9]*" maxLength={width} autocomplete={autocomplete ?? 'off'}
          value={this.fieldText(name)} ref={liveValue(this.fieldText(name))} disabled={this.disabled} aria-invalid={this.shownError ? 'true' : undefined}
          onInput={(event: Event) => this.handleFieldInput(event, name)} onChange={this.handleFieldChange} />
      </div>
    );
  }

  render() {
    return (
      <fieldset part="group" class={{ 'bx-form-field': true, 'bx-date-input': true, 'bx-form-field--error': Boolean(this.shownError) }}
        disabled={this.disabled} aria-describedby={this.describedBy} onFocusout={this.handleFocusout} onKeyDown={this.handleKeydown}>
        {this.renderLabel('legend')}
        <div class="bx-date-input__body">
          {this.renderHint()}
          {this.renderError()}
          <div part="fields" class="bx-date-input__fields">
            {this.renderField('month', 'Month', 2)}
            {this.renderField('day', 'Day', 2)}
            {this.renderField('year', 'Year', 4)}
          </div>
        </div>
      </fieldset>
    );
  }
}
