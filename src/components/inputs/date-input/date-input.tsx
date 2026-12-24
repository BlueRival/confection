// Three fields for a date the user already knows. It renders the form field, text input, and date input inside its shadow root.
import { AttachInternals, Component, Element, Prop, State, h } from '@stencil/core';
import { CfFormControl } from '../../../shared/form-control';
import type { NativeControl } from '../../../shared/form-control';
import { compare, formatNumeric, isReal, parts, toISO } from '../../../shared/dates';
import { dateOrder } from '../../../shared/language/formats';
import type { TextKey } from '../../../shared/language/english';
import { languageOf, textOf } from '../../../shared/language/language';
import { liveValue } from '../../../shared/live';
import { targetOf } from '../../../shared/event-target';

type FieldName = 'month' | 'day' | 'year';
const FIELD_NAMES: FieldName[] = ['month', 'day', 'year'];
// The sentence for the fields left empty, named in the order of FIELD_NAMES.
const NEEDS: Readonly<Record<string, TextKey>> = {
  month: 'dateNeedsMonth',
  day: 'dateNeedsDay',
  year: 'dateNeedsYear',
  'month day': 'dateNeedsMonthAndDay',
  'month year': 'dateNeedsMonthAndYear',
  'day year': 'dateNeedsDayAndYear',
};
// An example of the 3 fields filled in.
const EXAMPLE: Readonly<Record<FieldName, string>> = { month: '4', day: '27', year: '1984' };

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
  tag: 'cf-date-input',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../form-field/form-field.css',
    '../../feedback/inline-validation-message/inline-validation-message.css',
    '../text-input/text-input.css',
    'date-input.css',
    'date-input.host.css',
  ],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class CfDateInput extends CfFormControl {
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
    if (this.value === this.emitted) {
      return;
    }
    const p = parts(this.value);
    [this._year, this._month, this._day] = p ? [String(p[0]), String(p[1]), String(p[2])] : ['', '', ''];
    this.emitted = this.value;
  }

  private fieldText(name: FieldName): string {
    if (name === 'month') {
      return this._month;
    }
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
    if (missing.length === 3) {
      return '';
    }
    const language = languageOf(this.host);
    if (missing.length) {
      return textOf(language, NEEDS[missing.join(' ')] ?? 'enterDate');
    }
    if (!this.fieldDate) {
      return this._year.length !== 4
        ? textOf(language, 'yearNeedsFourDigits', { year: EXAMPLE.year })
        : textOf(language, 'dateNotRealFields', {
            example: dateOrder(language)
              .order.map((part) => EXAMPLE[part])
              .join(' '),
          });
    }
    if (this.min && compare(this.fieldDate, this.min) < 0) {
      return textOf(language, 'dateTooEarly', { date: formatNumeric(this.min, language) });
    }
    if (this.max && compare(this.fieldDate, this.max) > 0) {
      return textOf(language, 'dateTooLate', { date: formatNumeric(this.max, language) });
    }
    return '';
  }

  // The message shown under the legend: the consumer's error, else the problem found after the user leaves the group.
  override get shownError(): string {
    return this.error || (this._touched ? this.problem : '');
  }

  protected override copyValidity(control: NativeControl): void {
    const problem = this.error || this.problem;
    if (problem) {
      this.internals.setValidity({ customError: true }, problem, control);
    } else if (this.required && !this.fieldDate) {
      this.internals.setValidity({ valueMissing: true }, textOf(this.host, 'enterDate'), control);
    } else {
      this.internals.setValidity({});
    }
  }

  private setField(name: FieldName, text: string): void {
    const clean = digits(text);
    if (name === 'month') {
      this._month = clean;
    } else if (name === 'day') {
      this._day = clean;
    } else {
      this._year = clean;
    }
    this.value = this.fieldDate;
    this.emitted = this.value;
    this.internals.setFormValue(this.formValue);
  }

  private handleFieldInput(event: Event, name: FieldName): void {
    const input = targetOf(event, HTMLInputElement);
    this.setField(name, input.value);
    input.value = this.fieldText(name);
  }

  private readonly handleFieldChange = (): void => {
    this.host.dispatchEvent(new Event('change', { bubbles: true }));
  };

  // The group is finished when focus leaves all 3 fields. Problems show only then.
  private readonly handleFocusout = (event: FocusEvent): void => {
    const next = event.relatedTarget;
    if (!(next instanceof Node) || !this.host.shadowRoot?.contains(next)) {
      this._touched = true;
    }
  };

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (event.key !== 'Enter' || event.isComposing || !this.form) {
      return;
    }
    event.preventDefault();
    this._touched = true;
    this.internals.setFormValue(this.formValue);
    this.form.requestSubmit();
  };

  private renderField(name: FieldName, label: string, width: number) {
    const autocomplete = this.autocomplete === 'bday' ? `bday-${name}` : undefined;
    return (
      <div part={name} class={`cf-date-input__item cf-date-input__item--${name}`}>
        <label class="cf-date-input__label" htmlFor={name}>
          {label}
        </label>
        <input
          part="input"
          id={name}
          class="cf-text-input cf-date-input__input"
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={width}
          autocomplete={autocomplete ?? 'off'}
          value={this.fieldText(name)}
          ref={liveValue(this.fieldText(name))}
          disabled={this.disabled}
          aria-invalid={this.shownError ? 'true' : undefined}
          onInput={(event: Event) => this.handleFieldInput(event, name)}
          onChange={this.handleFieldChange}
        />
      </div>
    );
  }

  render() {
    return (
      <fieldset
        part="group"
        class={{ 'cf-form-field': true, 'cf-date-input': true, 'cf-form-field--error': Boolean(this.shownError) }}
        disabled={this.disabled}
        aria-describedby={this.describedBy}
        onFocusout={this.handleFocusout}
        onKeyDown={this.handleKeydown}
      >
        {this.renderLabel('legend')}
        <div class="cf-date-input__body">
          {this.renderHint()}
          {this.renderError()}
          <div part="fields" class="cf-date-input__fields">
            {dateOrder(languageOf(this.host)).order.map((part) => this.renderField(part, textOf(this.host, part), part === 'year' ? 4 : 2))}
          </div>
        </div>
      </fieldset>
    );
  }
}
