// A text field for a time of day, with a list of times. It renders the form field, the text input, the combobox, and the time picker inside its shadow root.
import { AttachInternals, Component, Element, Method, Prop, State, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { Icon } from '../../../shared/icon/icon';
import { CfComboboxBase } from '../../../shared/combobox/combobox-base';
import type { ActiveStart, ComboOption } from '../../../shared/combobox/combobox.types';
import { formatTime, pad, parseTime, toMinutes } from '../../../shared/times';
import { readerOf, textOf } from '../../../shared/language/language';
import type { NativeControl } from '../../../shared/field';
import { fieldText } from '../../../shared/event-target';
import type { Reader } from '../../../shared/language/reader';

/**
 * A text field for a time of day, with a list of times every 15, 30, or 60 minutes. The user types a time such as
 * "9:30 a.m." or picks one from the list. The element has no time zone unless it is given one: `zone` is the short label shown in the
 * field, such as "UTC", and `zone-name` is the long name, such as "Central European Time". The hint says that all times are in the zone
 * it is given. The control submits a 24-hour time, such as `09:30`. Follows the Editable Combobox pattern of the WAI-ARIA Authoring Practices, with a list that does not narrow.
 *
 * @fires input - When the time changes.
 * @fires change - When the user commits a time, by choosing one or by leaving the field.
 * @part field - The form field around the label, hint, error, and input.
 * @part control - The box that holds the input and the button.
 * @part input - The native text input.
 * @part zone - The time zone shown in the field, when `zone` is set.
 * @part toggle - The button that shows the list of times.
 * @part popup - The popup that holds the list.
 * @part listbox - The list of times.
 * @part option - One time.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-time-picker',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../form-field/form-field.css',
    '../../feedback/inline-validation-message/inline-validation-message.css',
    '../text-input/text-input.css',
    '../combobox/combobox.css',
    'time-picker.css',
    '../../../shared/floating-label.css',
    'time-picker.host.css',
  ],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class CfTimePicker extends CfComboboxBase {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** The minutes between the times in the list: 15, 30, or 60. */
  @Prop() step = 30;
  /** The earliest time in the list, as hh:mm in 24 hours. */
  @Prop() min = '00:00';
  /** The latest time in the list, as hh:mm in 24 hours. */
  @Prop() max = '23:59';
  /** The short label of the time zone, shown in the field, such as "UTC". */
  @Prop() zone = '';
  /** The long name of the time zone, such as "Central European Time". */
  @Prop() zoneName = '';

  @State() _problem = '';

  private committed = '';
  private defaultTime = '';

  override connectedCallback(): void {
    super.connectedCallback();
    this.defaultTime = this.host.getAttribute('value') ?? '';
  }

  protected override get wrapperClass(): string {
    return 'cf-time-picker';
  }
  protected override get inputClasses(): Record<string, boolean> {
    return { 'cf-text-input': true, 'cf-combobox__input': true, 'cf-time-picker__input': true };
  }

  // The times in the list, from `min` to `max` at each `step`.
  private get times(): ComboOption[] {
    const step = [15, 30, 60].includes(Number(this.step)) ? Number(this.step) : 30;
    const [from, to] = [toMinutes(this.min || '00:00'), toMinutes(this.max || '23:59')];
    const list: ComboOption[] = [];
    for (let t = from; t <= to; t += step) {
      const value = `${pad(Math.floor(t / 60))}:${pad(t % 60)}`;
      list.push({ value, label: formatTime(value, this.reader) });
    }
    return list;
  }

  protected override get listed(): ComboOption[] {
    return this.times;
  }
  protected override labelOf(value: string): string {
    return formatTime(value, this.reader);
  }
  protected override textFor(value: string): string {
    return formatTime(value, this.reader);
  }

  // Whom the text is written for.
  private writtenFor: Reader | undefined = undefined;

  private get reader(): Reader {
    return readerOf(this.host);
  }

  private inRange(value: string): boolean {
    return toMinutes(value) >= toMinutes(this.min || '00:00') && toMinutes(value) <= toMinutes(this.max || '23:59');
  }

  // The index of the time in the list that is closest to a value, or -1 when there is no value.
  private nearest(value: string): number {
    if (!value) {
      return -1;
    }
    const target = toMinutes(value);
    const times = this.times;
    let best = -1;
    times.forEach((o, i) => {
      const current = times[best];
      if (!current || Math.abs(toMinutes(o.value) - target) < Math.abs(toMinutes(current.value) - target)) {
        best = i;
      }
    });
    return best;
  }

  override get shownError(): string {
    return this.error || this._problem;
  }

  override get describedBy(): string {
    return ['hint', this.shownError ? 'error' : ''].filter(Boolean).join(' ');
  }

  // The sentence about the time zone, made of what the element is given: the name and the label, either, or neither.
  private get zoneSentence(): string {
    const named = this.zoneName && this.zone ? `${this.zoneName} (${this.zone})` : this.zoneName || this.zone;
    return named ? textOf(this.reader, 'timeZoneNote', { zone: named }) : '';
  }

  override renderHint(): VNode {
    const parts = [this.hint, textOf(this.reader, 'timeHint', { example: formatTime('09:30', this.reader) }), this.zoneSentence];
    return (
      <p class="cf-form-field__hint" id="hint">
        {parts.filter(Boolean).join(' ')}
      </p>
    );
  }

  protected override renderToggleIcon(): VNode {
    return <Icon name="clock" class="cf-combobox__toggle-icon cf-time-picker__icon" />;
  }

  protected override renderSuffix(): VNode | null {
    return this.zone ? (
      <span part="zone" class="cf-time-picker__zone" aria-hidden="true">
        {this.zone}
      </span>
    ) : null;
  }

  protected override copyValidity(control: NativeControl): void {
    const problem = this.error || this._problem || this.currentProblem;
    if (problem) {
      this.internals.setValidity({ customError: true }, problem, control);
    } else if (this.required && !this.value) {
      this.internals.setValidity({ valueMissing: true }, textOf(this.host, 'enterTime'), control);
    } else {
      this.internals.setValidity({});
    }
  }

  // What is wrong with the text now, even before the user has left the field.
  private get currentProblem(): string {
    const { value, problem } = parseTime(this._text, this.reader);
    if (problem) {
      return problem;
    }
    if (value && !this.inRange(value)) {
      return textOf(this.reader, 'timeBetween', { from: formatTime(this.min, this.reader), to: formatTime(this.max, this.reader) });
    }
    return '';
  }

  /** What is wrong with the typed time, in words that state the fix. It is empty when nothing is wrong. It shows nothing and moves no focus. */
  @Method()
  async getProblem(): Promise<string> {
    return this.currentProblem;
  }

  override componentWillRender(): void {
    if (this.value !== this.seenValue && !this.editing && this.value !== this.committed) {
      this.committed = this.value;
    }
    super.componentWillRender();
    // The page writes its times another way, so a time in the box follows.
    const { reader } = this;
    if (this.writtenFor !== undefined && this.writtenFor !== reader && this.value && !this.editing) {
      this._text = this.textFor(this.value);
    }
    this.writtenFor = reader;
  }

  protected override show(active: ActiveStart = 'selected'): void {
    super.show('none');
    if (active !== 'none') {
      this._active = this.nearest(this.value);
    }
    if (active === 'selected' && this._active < 0) {
      this._active = 0;
    }
    if (active === 'last') {
      this._active = this.times.length - 1;
    }
  }

  // Typing sets the value as soon as the text is a time in range, and moves the highlight to the nearest time.
  protected override handleTextInput(event: Event): void {
    this.editing = true;
    this._text = fieldText(event);
    this._problem = '';
    const { value, problem } = parseTime(this._text, this.reader);
    const ok = !problem && value !== '' && this.inRange(value);
    this.value = ok ? value : '';
    this.internals.setFormValue(this.formValue);
    this.open = true;
    this._active = ok ? this.nearest(value) : -1;
  }

  private commitValue(value: string): void {
    if (value === this.committed) {
      return;
    }
    this.committed = value;
    this.host.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    this.host.dispatchEvent(new Event('change', { bubbles: true }));
  }

  protected override pick(option: ComboOption): void {
    this.editing = false;
    this._problem = '';
    this.value = option.value;
    this._text = option.label;
    this.internals.setFormValue(this.formValue);
    this.commitValue(option.value);
    this.close();
  }

  // Focus leaves the field: a time that reads correctly is written in full, and anything else is a problem to fix.
  protected override commit(): void {
    if (!this.editing) {
      return;
    }
    this.editing = false;
    this._query = '';
    this._problem = this.currentProblem;
    if (this.value && !this._problem) {
      this._text = formatTime(this.value, this.reader);
    }
    this.commitValue(this.value);
  }

  override formResetCallback(): void {
    this.value = this.defaultTime;
    this.editing = false;
    this._text = this.textFor(this.defaultTime);
    this._problem = '';
    this.committed = this.defaultTime;
  }
}
