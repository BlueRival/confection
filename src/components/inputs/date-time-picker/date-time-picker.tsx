// A date picker and a time picker that give one value.
import { AttachInternals, Component, Element, Prop, State, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfFieldPair } from '../../../shared/field-pair';
import type { PairProblem } from '../../../shared/field-pair';
import type { DateDisabled } from '../calendar/calendar.types';
import { formatDateTime, joinDateTime, splitDateTime } from './date-time-picker.helpers';
import { languageOf, textOf } from '../../../shared/language/language';

/**
 * A date picker and a time picker in one group, for one moment such as the start of a maintenance window. Both accept
 * typing, and each has a popup to choose from. The control submits one value, such as `2026-10-30T09:30`, and only when
 * both the date and the time are there and within the limits.
 *
 * @fires input - When the user types, or chooses a date or a time.
 * @fires change - When the user commits a date or a time, by leaving its field or by choosing it.
 * @part group - The fieldset.
 * @part fields - The row of the date picker and the time picker.
 * @part date - The date picker.
 * @part time - The time picker.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-date-time-picker',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../form-field/form-field.css',
    '../../feedback/inline-validation-message/inline-validation-message.css',
    '../../../shared/field-pair.css',
    'date-time-picker.css',
    'date-time-picker.host.css',
  ],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class CfDateTimePicker extends CfFieldPair {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** The date and time, as 2026-10-30T09:30 with the time in 24 hours. Empty until both are chosen. */
  @Prop({ mutable: true }) value = '';
  /** The earliest date and time that can be chosen, such as 2026-10-30T09:00. */
  @Prop() min = '';
  /** The latest date and time that can be chosen, such as 2026-12-18T17:00. */
  @Prop() max = '';
  /** The label of the date field. Without it, the text `date` of the language of the page: "Date" in English. */
  @Prop() dateLabel?: string;
  /** The label of the time field. Without it, the text `time` of the language of the page: "Time" in English. */
  @Prop() timeLabel?: string;
  /** The minutes between the times in the list: 15, 30, or 60. */
  @Prop() step = 30;
  /** The short label of the time zone, shown in the time field, such as "UTC". */
  @Prop() zone = '';
  /** The long name of the time zone, such as "Central European Time". */
  @Prop() zoneName = '';
  /** The date treated as today, as year-month-day. The default is the current date. */
  @Prop() today = '';
  /** The time zone that decides which day is today, as an IANA name. */
  @Prop() timeZone = '';
  /** A function that says whether a date cannot be chosen. */
  @Prop() isDateDisabled: DateDisabled | null = null;

  @State() _date = '';
  @State() _time = '';

  private defaultValue = '';
  private synced: string | undefined = undefined;

  connectedCallback(): void {
    this.defaultValue = this.host.getAttribute('value') ?? '';
  }

  // A value the consumer sets fills both pickers. A value the user made leaves them as they are.
  componentWillRender(): void {
    if (this.value === this.synced) {
      return;
    }
    const { date, time } = splitDateTime(this.value);
    this._date = date;
    this._time = time;
    this.synced = this.value;
  }

  override get formValue(): string {
    return this.value;
  }

  // What is wrong with a date and a time that are both there.
  private get limitProblem(): string {
    const chosen = joinDateTime({ date: this._date, time: this._time });
    if (!chosen) {
      return '';
    }
    const language = languageOf(this.host);
    if (this.min && chosen < this.min) {
      return textOf(language, 'dateTimeTooEarly', { date: formatDateTime(splitDateTime(this.min), language) });
    }
    if (this.max && chosen > this.max) {
      return textOf(language, 'dateTimeTooLate', { date: formatDateTime(splitDateTime(this.max), language) });
    }
    return '';
  }

  // A picker with text it cannot read says so itself, so it does not count as empty here.
  protected override get pairProblem(): PairProblem | null {
    if (this.limitProblem) {
      return { text: this.limitProblem, at: this._date === splitDateTime(this.min || this.max).date ? 1 : 0, missing: false };
    }
    const [noDate, noTime] = [!this._date && !this._own[0], !this._time && !this._own[1]];
    if (noDate && noTime) {
      return this.required ? { text: textOf(this.host, 'enterDateAndTime'), at: 0, missing: true } : null;
    }
    if (noDate) {
      return { text: textOf(this.host, 'enterDateWithTime'), at: 0, missing: true };
    }
    return noTime ? { text: textOf(this.host, 'enterTimeWithDate'), at: 1, missing: true } : null;
  }

  protected override readPickers(date: HTMLCfDatePickerElement, time: HTMLCfTimePickerElement): void {
    this._date = date.value;
    this._time = time.value;
    this.value = this.limitProblem ? '' : joinDateTime({ date: date.value, time: time.value });
    this.synced = this.value;
  }

  override formResetCallback(): void {
    super.formResetCallback();
    this.value = this.defaultValue;
    this.synced = undefined;
  }

  formStateRestoreCallback(state: string | null): void {
    this.value = state ?? '';
  }

  render(): VNode {
    const [min, max] = [splitDateTime(this.min), splitDateTime(this.max)];
    const date = (
      <cf-date-picker
        key={`date-${this._resets}`}
        part="date"
        class="cf-field-pair__field"
        label={this.dateLabel ?? textOf(this.host, 'date')}
        value={this._date}
        min={min.date}
        max={max.date}
        today={this.today}
        timeZone={this.timeZone}
        isDateDisabled={this.isDateDisabled}
        required={this.required}
        disabled={this.disabled}
        onInput={this.handlePickerInput}
        onChange={this.handlePickerChange}
      ></cf-date-picker>
    );
    // The limits of the time apply only on the first and the last day.
    const time = (
      <cf-time-picker
        key={`time-${this._resets}`}
        part="time"
        class="cf-field-pair__field"
        label={this.timeLabel ?? textOf(this.host, 'time')}
        value={this._time}
        step={this.step}
        min={(this._date === min.date && min.time) || '00:00'}
        max={(this._date === max.date && max.time) || '23:59'}
        zone={this.zone}
        zoneName={this.zoneName}
        required={this.required}
        disabled={this.disabled}
        onInput={this.handlePickerInput}
        onChange={this.handlePickerChange}
      ></cf-time-picker>
    );
    return this.renderPair(date, time);
  }
}
