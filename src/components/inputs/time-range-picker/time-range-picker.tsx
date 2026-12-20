// Two time pickers that give a start and an end time on one day.
import { AttachInternals, Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfFieldPair } from '../../../shared/field-pair';
import type { PairProblem } from '../../../shared/field-pair';
import { formatTime } from '../../../shared/times';
import { savedEntries } from '../../../shared/form-state';
import type { FormValue } from '../../../shared/form-state';
import { languageOf, textOf } from '../../../shared/language/language';

/**
 * A start and an end time on one day, in one group, such as opening hours or a room booking. Both fields accept typing,
 * and each has a list to choose from. The list of end times begins at the start time. The control submits two values,
 * such as `09:30` and `17:00`.
 *
 * @fires input - When the user types, or chooses a time.
 * @fires change - When the user commits a time, by leaving its field or by choosing it.
 * @part group - The fieldset.
 * @part fields - The row of the two time pickers.
 * @part start - The time picker of the start.
 * @part end - The time picker of the end.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-time-range-picker',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../form-field/form-field.css',
    '../../feedback/inline-validation-message/inline-validation-message.css',
    '../../../shared/field-pair.css',
    'time-range-picker.css',
    'time-range-picker.host.css',
  ],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class CfTimeRangePicker extends CfFieldPair {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** The start time, as hh:mm in 24 hours, such as 09:30. */
  @Prop({ mutable: true }) start = '';
  /** The end time, as hh:mm in 24 hours, such as 17:00. */
  @Prop({ mutable: true }) end = '';
  /** The label of the start field. Without it, the text `start` of the language of the page: "Start" in English. */
  @Prop() startLabel?: string;
  /** The label of the end field. Without it, the text `end` of the language of the page: "End" in English. */
  @Prop() endLabel?: string;
  /** The name the start time is sent under with a form. The default is the name followed by "-start". */
  @Prop() startName = '';
  /** The name the end time is sent under with a form. The default is the name followed by "-end". */
  @Prop() endName = '';
  /** The earliest time that can be chosen, as hh:mm in 24 hours. */
  @Prop() min = '00:00';
  /** The latest time that can be chosen, as hh:mm in 24 hours. */
  @Prop() max = '23:59';
  /** The minutes between the times in the lists: 15, 30, or 60. */
  @Prop() step = 30;
  /** The short label of the time zone, shown in both fields, such as "UTC". */
  @Prop() zone = '';
  /** The long name of the time zone, such as "Central European Time". */
  @Prop() zoneName = '';

  private defaults = { start: '', end: '' };

  connectedCallback(): void {
    this.defaults = { start: this.host.getAttribute('start') ?? '', end: this.host.getAttribute('end') ?? '' };
  }

  // Both times as the form submits them: 2 entries, or none when the control has no name.
  override get formValue(): FormData | null {
    const startName = this.startName || (this.name && `${this.name}-start`);
    const endName = this.endName || (this.name && `${this.name}-end`);
    if (!startName || !endName) {
      return null;
    }
    const data = new FormData();
    data.append(startName, this.start);
    data.append(endName, this.end);
    return data;
  }

  // Times as hh:mm in 24 hours sort as text. A picker with text it cannot read says so itself, so it does not count as empty here.
  protected override get pairProblem(): PairProblem | null {
    if (this.start && this.end && this.end < this.start) {
      return { text: textOf(this.host, 'endTimeFrom', { time: formatTime(this.start, languageOf(this.host)) }), at: 1, missing: false };
    }
    const [noStart, noEnd] = [!this.start && !this._own[0], !this.end && !this._own[1]];
    if (noStart && noEnd) {
      return this.required ? { text: textOf(this.host, 'enterStartAndEndTime'), at: 0, missing: true } : null;
    }
    if (noStart) {
      return { text: textOf(this.host, 'enterStartTime'), at: 0, missing: true };
    }
    return noEnd ? { text: textOf(this.host, 'enterEndTime'), at: 1, missing: true } : null;
  }

  protected override readPickers(start: HTMLCfTimePickerElement, end: HTMLCfTimePickerElement): void {
    this.start = start.value;
    this.end = end.value;
  }

  override formResetCallback(): void {
    super.formResetCallback();
    this.start = this.defaults.start;
    this.end = this.defaults.end;
  }

  formStateRestoreCallback(state: FormValue): void {
    const [start, end] = savedEntries(state) ?? [];
    if (start === undefined || end === undefined) {
      return;
    }
    super.formResetCallback();
    this.start = start;
    this.end = end;
    // The render that would send the times waits for the pickers inside, so they are sent now.
    this.internals.setFormValue(this.formValue);
  }

  private renderPicker(which: 'start' | 'end', min: string): VNode {
    return (
      <cf-time-picker
        key={`${which}-${this._resets}`}
        part={which}
        class="cf-field-pair__field"
        label={which === 'start' ? (this.startLabel ?? textOf(this.host, 'start')) : (this.endLabel ?? textOf(this.host, 'end'))}
        value={this[which]}
        min={min}
        max={this.max}
        step={this.step}
        zone={this.zone}
        zoneName={this.zoneName}
        required={this.required}
        disabled={this.disabled}
        onInput={this.handlePickerInput}
        onChange={this.handlePickerChange}
      ></cf-time-picker>
    );
  }

  render(): VNode {
    return this.renderPair(this.renderPicker('start', this.min), this.renderPicker('end', this.start || this.min));
  }
}
