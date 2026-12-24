import { languageOf, textOf } from '../../../shared/language/language';
// Implements components/period-picker/spec.md, spec version 0.1.0. Renders the css-elements form field, select, button,
// and period picker inside its shadow root, with the date range picker for the custom range.
import { AttachInternals, Component, Element, Prop, State, Watch, Event, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import { fiscalStartHint, fiscalYearOf, formatLong, isValidISO, periodWords, todayOf } from '../../../shared/dates';
import { CfFormControl } from '../../../shared/form-control';
import { Icon } from '../../../shared/icon/icon';
import { DEFAULT_PRESET, PRESETS, presetNamed, presetNote, resolvePreset } from './period-picker.helpers';
import type { PeriodPickerPreset } from './period-picker.helpers';
import { savedEntries } from '../../../shared/form-state';
import type { FormValue } from '../../../shared/form-state';
import { targetOf } from '../../../shared/event-target';

/**
 * The reporting period control of the period selection pattern. The user picks a preset (Last 7 days, Last 30
 * days, This month, Last month, This fiscal year, Last fiscal year) or a custom range with the date range picker.
 * A preset applies at once. A custom range applies when the user chooses "Apply period". The control states the
 * period in words under the controls. Today is the current date in the time zone of `time-zone` (an IANA name such as "Europe/Paris"), or in
 * the reader's time zone when `time-zone` is not set.
 *
 * The control submits 2 ISO dates under the names `<name>-start` and `<name>-end`.
 *
 * @fires cf-period-change - When a new period applies. `detail` is `{ start, end, label, preset }`, where `start` and
 *   `end` are ISO dates and `label` is the period in words, such as "October 1, 2026 to October 30, 2026 (this month)".
 * @fires cf-period-invalid - When the user chooses "Apply period" and the custom range has a problem. `detail.errors`
 *   lists `{ field, message }`.
 * @part field - The form field around the label, hint, controls, and statement.
 * @part controls - The panel that holds the select and the custom range.
 * @part select - The native select.
 * @part range - The custom date range picker.
 * @part apply - The "Apply period" button.
 * @part statement - The period in words.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-period-picker',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../form-field/form-field.css',
    '../select/select.css',
    '../../actions/button/button.css',
    'period-picker.css',
    'period-picker.host.css',
  ],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class CfPeriodPicker extends CfFormControl {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** The text of the label. Empty means "Period" in the language of the page. */
  @Prop() override label = '';
  /** Help text under the label. Empty means the day the fiscal year starts, in the language of the page. */
  @Prop() override hint = '';
  /** The chosen preset: last-7-days, last-30-days, this-month, last-month, this-fiscal-year, last-fiscal-year, or custom. */
  @Prop({ reflect: true, mutable: true }) preset: PeriodPickerPreset = DEFAULT_PRESET;
  /** The start date of the period, as year-month-day. */
  @Prop({ reflect: true, mutable: true }) start = '';
  /** The end date of the period, as year-month-day. */
  @Prop({ reflect: true, mutable: true }) end = '';
  /** The date treated as today, as year-month-day. The default is the current date. */
  @Prop() today = '';
  /** The time zone that decides which day is today, as an IANA name. */
  @Prop() timeZone = '';
  /** Leaves out the period in words under the controls. */
  @Prop({ reflect: true }) hideStatement = false;

  @State() custom = false;
  @State() announcement = '';
  /** When a new period applies. `detail` is `{ start, end, label, preset }`, where `start` and `end` are ISO dates and `label` is the period in words, such as "October 1, 2026 to October 30, 2026 (this month)". */
  @Event({ eventName: 'cf-period-change', bubbles: true, composed: true, cancelable: false }) cfPeriodChange!: EventEmitter<{
    start: string;
    end: string;
    label: string;
    preset: PeriodPickerPreset;
  }>;
  /** When the user chooses "Apply period" and the custom range has a problem. `detail.errors` lists `{ field, message }`. */
  @Event({ eventName: 'cf-period-invalid', bubbles: true, composed: true, cancelable: false }) cfPeriodInvalid!: EventEmitter<{
    errors: Array<{ field: string; message: string }>;
  }>;

  private resolved = false;
  private applied = DEFAULT_PRESET;
  private defaultPreset = DEFAULT_PRESET;

  private todayDate(): string {
    return todayOf(this.today, this.timeZone);
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.defaultPreset = presetNamed(this.host.getAttribute('preset'));
  }

  componentWillLoad(): void {
    this.resolve();
  }

  // A preset sets the dates. The custom preset keeps the dates the consumer or the user set.
  @Watch('preset')
  @Watch('today')
  @Watch('timeZone')
  resolve(): void {
    const first = !this.resolved;
    this.resolved = true;
    const preset = presetNamed(this.preset);
    this.preset = preset;
    this.custom = preset === 'custom';
    const dates = resolvePreset(preset, this.todayDate());
    if (dates) {
      this.start = dates.start;
      this.end = dates.end;
      this.applied = preset;
    } else if (first) {
      this.applied = 'custom';
    }
  }

  override get formValue(): FormData | null {
    if (!this.name) {
      return null;
    }
    const data = new FormData();
    data.append(`${this.name}-start`, this.start);
    data.append(`${this.name}-end`, this.end);
    return data;
  }

  override syncValidity(): void {
    this.internals.setValidity(this.error ? { customError: true } : {}, this.error || undefined, this.control ?? undefined);
  }

  override formResetCallback(): void {
    this.preset = this.defaultPreset;
  }

  // The preset is saved with the dates, so a period such as "this month" stays that preset when the browser gives it back.
  override formStateRestoreCallback(state: FormValue): void {
    const [preset, start, end] = savedEntries(state) ?? [];
    if (preset === undefined || start === undefined || end === undefined) {
      return;
    }
    this.start = start;
    this.end = end;
    this.preset = presetNamed(preset);
    this.applied = this.preset;
    // The render that would save the period waits for the date range inside, so it is saved now.
    this.saveForm();
  }

  private saveForm(): void {
    const state = new FormData();
    for (const entry of [this.preset, this.start, this.end]) {
      state.append('period', entry);
    }
    this.internals.setFormValue(this.formValue, state);
  }

  override componentDidRender(): void {
    super.componentDidRender();
    this.saveForm();
    const select = this.control;
    if (select && select.value !== this.preset) {
      select.value = this.preset;
    }
  }

  protected override get shownLabel(): string {
    return this.label || textOf(this.host, 'period');
  }

  protected override get shownHint(): string {
    return this.hint || fiscalStartHint(languageOf(this.host));
  }

  // The period in words: "October 1, 2026 to October 30, 2026 (this month)". A whole calendar month reads "September 2026". A start or end that
  // is not a real date (a typo, or no date) states no period.
  private statement(): string {
    const { start, end } = this;
    if (!isValidISO(start) || !isValidISO(end)) {
      return '';
    }
    const language = languageOf(this.host);
    const words = periodWords(start, end, language);
    const note = presetNote(this.applied, fiscalYearOf(end), language);
    return note ? `${words} (${note})` : words;
  }

  // Fires the change and tells assistive technology, which the first render does not.
  private apply(): void {
    this.applied = this.preset;
    const label = this.statement();
    this.announcement = textOf(this.host, 'showingPeriod', { period: label });
    this.saveForm();
    this.cfPeriodChange.emit({ start: this.start, end: this.end, label, preset: this.preset });
  }

  // The watcher of the preset has set the dates by the time the assignment returns.
  private readonly handleSelect = (event: Event): void => {
    const preset = presetNamed(targetOf(event, HTMLSelectElement).value);
    this.preset = preset;
    this.value = preset;
    if (preset !== 'custom') {
      this.apply();
    }
  };

  private readonly handleApply = async (): Promise<void> => {
    const range = this.host.shadowRoot?.querySelector('cf-date-range-picker');
    if (range) {
      if (!(await range.validate())) {
        const { start, end } = await range.getProblems();
        const errors = [
          { field: 'start', message: start },
          { field: 'end', message: end },
        ].filter((e) => e.message);
        this.cfPeriodInvalid.emit({ errors });
        return;
      }
      this.start = range.start;
      this.end = range.end;
      this.preset = 'custom';
      this.apply();
    }
  };

  private renderCustom() {
    const today = this.todayDate();
    return (
      <div class="cf-period-picker__custom">
        <cf-date-range-picker
          part="range"
          label={textOf(this.host, 'customRange')}
          hideLabel
          startLabel={textOf(this.host, 'from')}
          endLabel={textOf(this.host, 'to')}
          required
          start={this.start || undefined}
          end={this.end || undefined}
          max={today}
          today={this.today || undefined}
          timeZone={this.timeZone || undefined}
          maxDays={366}
          maxMessage={textOf(this.host, 'endAfterToday', { date: formatLong(today, languageOf(this.host)) })}
        ></cf-date-range-picker>
        <div>
          <button part="apply" type="button" class="cf-button cf-button--primary" onClick={this.handleApply}>
            {textOf(this.host, 'applyPeriod')}
          </button>
        </div>
      </div>
    );
  }

  render() {
    return (
      <div part="field" class="cf-form-field cf-period-picker">
        <div part="controls" class="cf-period-picker__controls">
          <div class="cf-period-picker__heading">
            {this.renderLabel()}
            {this.renderHint()}
          </div>
          <div class="cf-select cf-period-picker__select">
            <select
              part="select"
              id="control"
              class="cf-select__control"
              disabled={this.disabled}
              aria-describedby={this.describedBy}
              onChange={this.handleSelect}
            >
              {PRESETS.map((p) => (
                <option class="cf-select__option" value={p.id} selected={p.id === this.preset}>
                  {textOf(this.host, p.label)}
                </option>
              ))}
            </select>
            <Icon name="chevron-down" class="cf-select__icon" />
          </div>
          {this.custom ? this.renderCustom() : null}
        </div>
        {this.hideStatement ? null : (
          <p part="statement" class="cf-period-picker__statement">
            {this.statement()}
          </p>
        )}
        <p class="cf-visually-hidden-text" role="status">
          {this.announcement}
        </p>
      </div>
    );
  }
}
