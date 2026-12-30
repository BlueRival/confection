// Two date fields and one calendar for a range of dates. It renders the form field, text input, button, date picker, and date range picker inside its shadow root, and the calendar inside its popup.
import { AttachInternals, Component, Element, Method, Prop, State, Watch, forceUpdate, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfField } from '../../../shared/field';
import type { NativeControl } from '../../../shared/field';
import { checkText, compare, daysBetween, formatLong, formatNumeric, isValidISO, periodWords, todayOf, typedFormat } from '../../../shared/dates';
import type { CheckTextOptions } from '../../../shared/dates';
import { Icon } from '../../../shared/icon/icon';
import { liveValue } from '../../../shared/live';
import { openBeside } from '../../../shared/page-popup';
import type { CalendarElement, CalendarSelectDetail, DateDisabled } from '../calendar/calendar.types';

import { isAllowed, presetDates, presetNote, presetsIn } from './date-range-picker.presets';
import type { DateRangePreset } from './date-range-picker.presets';
import type { RangeEnd } from './date-range-picker.types';
import { savedEntries } from '../../../shared/form-state';
import type { FormValue } from '../../../shared/form-state';
import { readerOf, textOf } from '../../../shared/language/language';
import { fieldText } from '../../../shared/event-target';
import type { Reader } from '../../../shared/language/reader';
import { watchPresses } from '../../../shared/outside-press';
import type { PressPath } from '../../../shared/outside-press';
import type { FieldAnswer } from '../../../shared/field.types';

interface Problems {
  start: string;
  end: string;
}

/**
 * Two date fields, Start and End, and one calendar that shows 2 months and highlights the range. Typing is always
 * allowed and checked. The control submits 2 ISO dates under the names `<name>-start` and `<name>-end`, or under
 * `start-name` and `end-name` when those are set. The end is never before the start. With `presets`, the popup also
 * offers ready ranges, such as the last 30 days or the last fiscal year, and works out their dates.
 *
 * @fires input - When the user types, or chooses a date in the calendar.
 * @fires change - When the user commits a start or an end date, by leaving a field or by choosing dates in the calendar.
 * @part group - The fieldset.
 * @part legend - The legend, from the `label` property.
 * @part fields - The row of the Start and End fields.
 * @part start - The Start field with its label and error.
 * @part end - The End field with its label and error.
 * @part input - A native text input.
 * @part button - A button that opens the calendar.
 * @part popup - The popup that holds the calendar.
 * @part presets - The buttons of the ready ranges.
 * @part calendar - The calendar.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-date-range-picker',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../form-field/form-field.css',
    '../../feedback/inline-message/inline-message.css',
    '../text-input/text-input.css',
    '../../actions/button/button.css',
    '../../actions/button/button.states.css',
    '../date-picker/date-picker.css',
    'date-range-picker.css',
    'date-range-picker.host.css',
  ],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class CfDateRangePicker extends CfField {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** Not used by the range picker, which keeps its dates in `start` and `end`. */
  @Prop({ mutable: true }) value = '';
  /** The first date of the range, as an ISO date such as 2026-10-30. */
  @Prop({ reflect: true, mutable: true }) start = '';
  /** The last date of the range, as an ISO date such as 2026-10-30. */
  @Prop({ reflect: true, mutable: true }) end = '';
  /**
   * The ready ranges to offer, by name with spaces between them, in the order to show them: `last-7-days`, `last-30-days`, `this-month`, `last-month`,
   * `this-fiscal-year`, `last-fiscal-year`. The month the fiscal year starts in is the format `fiscalYearStart`.
   */
  @Prop() presets = '';
  /** The ready range that sets the dates. The picker sets it when the user chooses one, and clears it when the user chooses other dates. */
  @Prop({ reflect: true, mutable: true }) preset: DateRangePreset | '' = '';
  /** The label of the start date field. Without it, the text `startDate` of the language of the page: "Start date" in English. */
  @Prop() startLabel?: string;
  /** The label of the end date field. Without it, the text `endDate` of the language of the page: "End date" in English. */
  @Prop() endLabel?: string;
  /** The name the start date is sent under with a form. */
  @Prop() startName = '';
  /** The name the end date is sent under with a form. */
  @Prop() endName = '';
  /** The earliest date that can be chosen, as an ISO date such as 2026-10-30. */
  @Prop() min = '';
  /** The latest date that can be chosen, as an ISO date such as 2026-10-30. */
  @Prop() max = '';
  /** The error shown when a typed date is after the latest date allowed. */
  @Prop() maxMessage = '';
  /** The most days the range may span, both ends counted. 0 means no limit. */
  @Prop() maxDays = 0;
  /** The date treated as today, as year-month-day. The default is the current date. */
  @Prop() today = '';
  /** The time zone that decides which day is today, as an IANA name. */
  @Prop() timeZone = '';
  /** An example of a valid date, shown as a hint. The default is July 1, 2026 in the format of the page's language: 07/01/2026 in English. */
  @Prop() example?: string;
  /** A function that says whether a date cannot be chosen. */
  @Prop() isDateDisabled: DateDisabled | null = null;
  /** Whether the item is open. */
  @Prop({ reflect: true, mutable: true }) open = false;

  @State() _startText = '';
  @State() _endText = '';
  @State() _touched = false;
  // Whether a text changed since its field was last left.
  @State() isTyping = false;
  @State() _above = false;

  // Whom the texts are written for.
  private writtenFor: Reader | undefined = undefined;
  private synced: Record<RangeEnd, string | undefined> = { start: undefined, end: undefined };
  private opener: RangeEnd = 'start';
  private snapshot: { start: string; end: string; preset: DateRangePreset | '' } | null = null;
  private defaults: { start: string; end: string; preset: DateRangePreset | '' } = { start: '', end: '', preset: '' };
  // The preset, the reader and the day that the dates were last worked out for.
  private presetFor = '';
  private placeWanted = false;
  private hidePopup?: () => void;
  private focusWanted = false;
  private fieldFocusWanted = '';

  private stopPresses?: () => void;

  private readonly outsidePointer = (path: PressPath): void => {
    if (this.open && !path.includes(this.host)) {
      this.closePopup();
    }
  };

  connectedCallback(): void {
    this.defaults = { start: this.host.getAttribute('start') ?? '', end: this.host.getAttribute('end') ?? '', preset: this.preset };
    this.stopPresses = watchPresses(this.outsidePointer);
  }

  disconnectedCallback(): void {
    this.stopPresses?.();
    this.hidePopup?.();
  }

  get limits(): CheckTextOptions {
    return {
      min: this.min,
      max: this.max,
      isDateDisabled: this.isDateDisabled,
      reader: this.reader,
      example: this.example,
      today: this.todayDate,
    };
  }

  private get todayDate(): string {
    return todayOf(this.today, this.timeZone);
  }

  private get reader(): Reader {
    return readerOf(this.host);
  }

  // The format and the example the sentences about typed dates name.
  private get formatValues(): { format: string; example: string } {
    return { format: typedFormat(this.reader), example: this.example ?? formatNumeric('2026-07-01', this.reader) };
  }

  get calendar(): CalendarElement | null {
    return this.host.shadowRoot?.querySelector<CalendarElement>('cf-calendar') ?? null;
  }

  // The Start input holds the validity message.
  override get control(): NativeControl | null {
    return this.host.shadowRoot?.querySelector<HTMLInputElement>('#start') ?? null;
  }

  private text(which: RangeEnd): string {
    return which === 'start' ? this._startText : this._endText;
  }

  private setText(which: RangeEnd, text: string): void {
    if (which === 'start') {
      this._startText = text;
    } else {
      this._endText = text;
    }
  }

  private date(which: RangeEnd): string {
    return which === 'start' ? this.start : this.end;
  }

  private setDate(which: RangeEnd, value: string): void {
    if (which === 'start') {
      this.start = value;
    } else {
      this.end = value;
    }
  }

  // A preset sets the dates when it changes, and when the page changes its formats or its day. Dates that the page sets later take its place.
  private followPreset(reader: Reader): void {
    const presetFor = [this.preset, reader.key, this.today, this.timeZone].join('|');
    if (presetFor === this.presetFor) {
      if (this.start !== this.synced.start || this.end !== this.synced.end) {
        this.preset = '';
      }
      return;
    }
    this.presetFor = presetFor;
    const dates = presetDates(this.preset, this.todayDate, reader);
    if (dates) {
      this.setDates(dates.start, dates.end);
    }
  }

  // Dates the consumer sets fill the text. Dates the user typed do not rewrite what was typed, until the page writes its dates another way.
  componentWillRender(): void {
    const { reader } = this;
    const isOtherWriting = this.writtenFor !== undefined && this.writtenFor !== reader;
    this.writtenFor = reader;
    this.followPreset(reader);
    for (const which of ['start', 'end'] as const) {
      const date = this.date(which);
      if (date !== this.synced[which] || (isOtherWriting && isValidISO(date))) {
        this.setText(which, isValidISO(date) ? formatNumeric(date, reader) : '');
        this.synced[which] = date;
      }
    }
  }

  // Both dates as the form submits them: 2 entries, or none when the control has no name.
  protected override get answer(): FieldAnswer {
    return { value: [this.start, this.end] };
  }

  override get formValue(): FormData | null {
    const startName = this.startName || (this.name ? `${this.name}-start` : '');
    const endName = this.endName || (this.name ? `${this.name}-end` : '');
    if (!startName || !endName) {
      return null;
    }
    const data = new FormData();
    data.append(startName, this.start);
    data.append(endName, this.end);
    return data;
  }

  // What is wrong with one field. An empty field counts only after the user is done.
  private ownProblem(text: string, which: RangeEnd): string {
    if (!text.trim()) {
      return this._touched && this.required
        ? textOf(this.reader, which === 'start' ? 'enterStartDateFormat' : 'enterEndDateFormat', this.formatValues)
        : '';
    }
    const checked = checkText(text, this.limits);
    if (checked.problem && this.maxMessage && this.max) {
      const ignoringMax = checkText(text, { ...this.limits, max: '' });
      if (ignoringMax.value && compare(ignoringMax.value, this.max) > 0) {
        return this.maxMessage;
      }
    }
    return checked.problem;
  }

  // What is wrong with each field, in words that state the fix. Empty fields count only after the user is done.
  get problems(): Problems {
    const start = this.ownProblem(this._startText, 'start');
    let end = this.ownProblem(this._endText, 'end');
    // A start or end that is not a real date has no text in its field (the field is empty), and has no days to compare or count.
    if (!start && !end && isValidISO(this.start) && isValidISO(this.end)) {
      if (compare(this.start, this.end) > 0) {
        end = textOf(this.reader, 'endBeforeStart');
      } else if (this.maxDays && daysBetween(this.start, this.end) + 1 > this.maxDays) {
        end = textOf(this.reader, 'rangeTooLong', { days: this.maxDays });
      }
    }
    return { start, end };
  }

  get shown(): Problems {
    return this._touched ? this.problems : { start: '', end: '' };
  }

  /** The problem of the start field and of the end field as text, each empty when the field has none. It shows nothing and moves no focus. */
  @Method()
  async getProblems(): Promise<{ start: string; end: string }> {
    return this.problems;
  }

  /** Shows what is wrong with the two dates, and gives it as texts. It moves no focus. A `form` asks this before it is sent. */
  @Method()
  async showProblems(): Promise<string[]> {
    this._touched = true;
    return Object.values(this.problems).filter(Boolean);
  }

  /** Shows the problems now, and moves focus to the first field with one. Returns true when the range is acceptable. */
  @Method()
  async validate(options: { focus?: boolean } = {}): Promise<boolean> {
    const { focus = true } = options;
    this._touched = true;
    const { start, end } = this.problems;
    if (focus && (start || end)) {
      this.fieldFocusWanted = start ? '#start' : '#end';
      forceUpdate(this.host);
    }
    return !start && !end;
  }

  /** Opens the calendar from the Start or the End field and moves focus into it. */
  @Method()
  async show(which: RangeEnd = 'start'): Promise<void> {
    await this.showPopup(which);
  }

  /** Closes the calendar. With `restoreFocus`, focus returns to the button that opened it. */
  @Method()
  async close(options: { restoreFocus?: boolean } = {}): Promise<void> {
    this.closePopup(options);
  }

  override get describedBy(): string {
    return ['hint', this.error ? 'error' : ''].filter(Boolean).join(' ');
  }

  private fieldDescribedBy(which: RangeEnd): string {
    return [this.describedBy, this.shown[which] ? `${which}-error` : ''].filter(Boolean).join(' ');
  }

  // The range in words, with the name of its preset: "October 1, 2026 to October 30, 2026 (this month)".
  private get rangeWords(): string {
    const note = presetNote(this.preset, this.end, this.reader);
    return `${periodWords(this.start, this.end, this.reader)}${note ? ` (${note})` : ''}`;
  }

  // The format, until the fields hold both dates. Then the dates in words, so a person sees at once how 03/04/2026 was read.
  override renderHint(): VNode {
    return (
      <p class="cf-form-field__hint" id="hint">
        {this.hint ? `${this.hint} ` : ''}
        <span aria-live="polite">
          {this.isTyping || !isValidISO(this.start) || !isValidISO(this.end)
            ? textOf(this.reader, 'dateFormatHint', this.formatValues)
            : this.rangeWords}
        </span>
      </p>
    );
  }

  private message(id: string, text: string): VNode | null {
    return text ? (
      <p role="paragraph" class="cf-inline-message cf-inline-message--error cf-inline-message--plain" id={id}>
        <Icon name="error" class="cf-inline-message__icon" />
        <span class="cf-visually-hidden-text">{textOf(this.host, 'errorBefore')}</span>
        {text}
      </p>
    ) : null;
  }

  override renderError(): VNode | null {
    return this.message('error', this.error);
  }

  protected override copyValidity(control: NativeControl): void {
    const { start, end } = this.problems;
    const problem = this.error || start || end;
    if (problem) {
      this.internals.setValidity({ customError: true }, problem, control);
    } else if (this.required && (!this.start || !this.end)) {
      this.internals.setValidity({ valueMissing: true }, textOf(this.host, 'enterStartAndEndDate'), control);
    } else {
      this.internals.setValidity({});
    }
  }

  formResetCallback(): void {
    this.preset = this.defaults.preset;
    this.presetFor = '';
    this.showDates(this.defaults.start, this.defaults.end);
    this._touched = false;
  }

  formStateRestoreCallback(state: FormValue): void {
    const [start, end] = savedEntries(state) ?? [];
    if (start === undefined || end === undefined) {
      return;
    }
    this.preset = '';
    this.showDates(start, end);
    // The render that would send the dates waits for the calendar inside, so they are sent now.
    this.internals.setFormValue(this.formValue);
  }

  private showDates(start: string, end: string): void {
    this.isTyping = false;
    this.start = start;
    this.end = end;
    for (const which of ['start', 'end'] as const) {
      this.setText(which, isValidISO(this.date(which)) ? formatNumeric(this.date(which), this.reader) : '');
    }
  }

  @Watch('open')
  onOpenChange(): void {
    this.placeWanted = this.open;
    this.hidePopup?.();
    this.hidePopup = undefined;
  }

  override componentDidRender(): void {
    super.componentDidRender();
    if (this.placeWanted) {
      this.placeWanted = false;
      // The popup is a popover: the browser draws it in the top layer, where no dialog and no part that scrolls cuts it off.
      this.hidePopup = openBeside({
        root: this.host.shadowRoot,
        anchor: '.cf-date-range-picker__fields',
        onPlace: (above) => (this._above = above),
      });
    }
    if (this.focusWanted) {
      this.focusWanted = false;
      this.focusPopup();
    }
    if (this.fieldFocusWanted) {
      const selector = this.fieldFocusWanted;
      this.fieldFocusWanted = '';
      this.host.shadowRoot?.querySelector<HTMLElement>(selector)?.focus();
    }
  }

  // The presets come first in the popup, so the focus goes to the chosen one or the first one. Without presets it goes to the calendar.
  private focusPopup(): void {
    const buttons = [...(this.host.shadowRoot?.querySelectorAll<HTMLButtonElement>('.cf-date-range-picker__presets button:not([disabled])') ?? [])];
    const button = buttons.find((one) => one.getAttribute('aria-pressed') === 'true') ?? buttons[0];
    if (button) {
      button.focus();
    } else {
      void this.calendar?.focusDate();
    }
  }

  private async showPopup(which: RangeEnd): Promise<void> {
    if (this.disabled || this.open) {
      return;
    }
    this.opener = which;
    this.snapshot = { start: this.start, end: this.end, preset: this.preset };
    await this.calendar?.reveal(this.start || this.end || undefined);
    this.open = true;
    this.focusWanted = true;
  }

  // Closing before the user chooses an end date puts the dates back as they were.
  private closePopup({ restoreFocus = false }: { restoreFocus?: boolean } = {}): void {
    if (!this.open) {
      return;
    }
    this.open = false;
    if (this.start && !this.end && this.snapshot) {
      this.preset = this.snapshot.preset;
      this.setDates(this.snapshot.start, this.snapshot.end);
    }
    this.snapshot = null;
    if (restoreFocus) {
      this.host.shadowRoot?.querySelector<HTMLElement>(`.cf-date-range-picker__item--${this.opener} .cf-date-picker__button`)?.focus();
    }
  }

  private setDates(start: string, end: string): void {
    this.isTyping = false;
    this.start = start;
    this.end = end;
    this._startText = start ? formatNumeric(start, this.reader) : '';
    this._endText = end ? formatNumeric(end, this.reader) : '';
    this.synced = { start, end };
    this.internals.setFormValue(this.formValue);
  }

  private typeIn(event: Event, which: RangeEnd): void {
    const text = fieldText(event);
    this.isTyping = true;
    this.preset = '';
    this.setText(which, text);
    const { value } = checkText(text, this.limits);
    this.setDate(which, value);
    this.synced[which] = value;
    this.internals.setFormValue(this.formValue);
  }

  // The dates are written in the format of the page once the person is done with a field.
  private settle(): void {
    this.isTyping = false;
    for (const which of ['start', 'end'] as const) {
      if (isValidISO(this.date(which))) {
        this.setText(which, formatNumeric(this.date(which), this.reader));
      }
    }
  }

  private readonly handleFieldChange = (): void => {
    this.settle();
    this.host.dispatchEvent(new Event('change', { bubbles: true }));
  };

  private inputKeydown(event: KeyboardEvent, which: RangeEnd): void {
    if (event.key === 'ArrowDown' && event.altKey) {
      event.preventDefault();
      void this.showPopup(which);
    } else if (event.key === 'Enter' && !event.isComposing && this.form) {
      event.preventDefault();
      this._touched = true;
      this.settle();
      this.internals.setFormValue(this.formValue);
      this.form.requestSubmit();
    }
  }

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (event.key === 'Escape' && this.open) {
      event.stopPropagation();
      this.closePopup({ restoreFocus: true });
    }
  };

  // Problems show once focus leaves the whole control, so the user can finish both fields first.
  // The calendar closes when the focus moves to another element of the page. Focus that goes to nothing, as when a screen reader moves on, leaves it open.
  private readonly handleFocusout = (event: FocusEvent): void => {
    const next = event.relatedTarget;
    const inside = next instanceof Node && Boolean(this.host.shadowRoot?.contains(next));
    if (this.open && !inside && next instanceof Node) {
      this.closePopup();
    }
    if (!inside) {
      this._touched = true;
    }
  };

  private readonly handleClose = (): void => {
    this.closePopup({ restoreFocus: true });
  };

  // The user chose a date in the calendar. The first choice sets the start; the second sets the end.
  private readonly handleSelect = (event: CustomEvent<CalendarSelectDetail>): void => {
    const { start = '', end = '' } = event.detail;
    this.preset = '';
    this.choose(start, end);
  };

  private pickPreset(preset: DateRangePreset): void {
    const dates = presetDates(preset, this.todayDate, this.reader);
    if (dates) {
      this.preset = preset;
      this.choose(dates.start, dates.end);
    }
  }

  // The user chose dates in the popup. It stays open until there is an end.
  private choose(start: string, end: string): void {
    this.setDates(start, end);
    this.host.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    if (!end) {
      return;
    }
    this._touched = true;
    this.host.dispatchEvent(new Event('change', { bubbles: true }));
    this.snapshot = null;
    this.closePopup({ restoreFocus: true });
  }

  private renderField(which: RangeEnd, label: string): VNode {
    const error = this.shown[which];
    return (
      <div part={which} class={`cf-date-range-picker__item cf-date-range-picker__item--${which}`}>
        <label class="cf-form-field__label" htmlFor={which}>
          {label}
        </label>
        {this.message(`${which}-error`, error)}
        <div class="cf-date-picker__field">
          <input
            part="input"
            id={which}
            class="cf-text-input cf-date-picker__input"
            type="text"
            autocomplete="off"
            value={this.text(which)}
            ref={liveValue(this.text(which))}
            required={this.required}
            disabled={this.disabled}
            aria-invalid={error || this.error ? 'true' : undefined}
            aria-describedby={this.fieldDescribedBy(which)}
            onInput={(e: Event) => this.typeIn(e, which)}
            onChange={this.handleFieldChange}
            onKeyDown={(e: KeyboardEvent) => this.inputKeydown(e, which)}
          />
          <button
            part="button"
            type="button"
            class="cf-date-picker__button"
            disabled={this.disabled}
            aria-haspopup="dialog"
            aria-expanded={this.open ? 'true' : 'false'}
            aria-controls="popup"
            aria-label={
              this.date(which)
                ? textOf(this.host, which === 'start' ? 'chooseStartDateOf' : 'chooseEndDateOf', {
                    date: formatLong(this.date(which), this.reader),
                  })
                : textOf(this.host, which === 'start' ? 'chooseStartDate' : 'chooseEndDate')
            }
            onClick={() => {
              if (this.open) {
                this.closePopup();
              } else {
                void this.showPopup(which);
              }
            }}
          >
            <Icon name="calendar" class="cf-date-picker__icon" />
          </button>
        </div>
      </div>
    );
  }

  // Tells the user what the next click in the calendar sets.
  get calendarStatus(): string {
    const reader = this.reader;
    if (this.start && !this.end) {
      return textOf(reader, 'rangeStartChosen', { date: formatLong(this.start, reader) });
    }
    if (this.start && this.end) {
      return textOf(reader, 'rangeChosen', { start: formatLong(this.start, reader), end: formatLong(this.end, reader) });
    }
    return textOf(reader, 'rangeChooseStart');
  }

  // A range that the limits of the picker do not take is shown as not available.
  private renderPresets(): VNode | null {
    const { reader } = this;
    const presets = presetsIn(this.presets, reader);
    return presets.length === 0 ? null : (
      <div part="presets" class="cf-date-range-picker__presets" role="group" aria-label={textOf(reader, 'commonRanges')}>
        {presets.map(({ id, label }) => {
          const dates = presetDates(id, this.todayDate, reader);
          return (
            <button
              type="button"
              class="cf-button cf-button--secondary cf-button--sm"
              aria-pressed={this.preset === id ? 'true' : 'false'}
              disabled={!dates || !isAllowed(dates, this.limits, this.maxDays)}
              onClick={() => this.pickPreset(id)}
            >
              {label}
            </button>
          );
        })}
      </div>
    );
  }

  private renderPopup(): VNode {
    return (
      <div
        part="popup"
        id="popup"
        class="cf-date-picker__popup"
        popover="manual"
        role="dialog"
        aria-label={textOf(this.host, 'chooseDates')}
        tabindex="-1"
      >
        {this.renderPresets()}
        <cf-calendar
          part="calendar"
          plain
          range
          months={2}
          start={this.start || undefined}
          end={this.end || undefined}
          today={this.today || undefined}
          timeZone={this.timeZone || undefined}
          min={this.min || undefined}
          max={this.max || undefined}
          isDateDisabled={this.isDateDisabled}
          onCf-change={this.handleSelect}
        ></cf-calendar>
        <div class="cf-date-picker__footer">
          <span class="cf-date-range-picker__status" role="status">
            {this.open ? this.calendarStatus : ''}
          </span>
          <button type="button" class="cf-button cf-button--tertiary cf-button--sm" onClick={this.handleClose}>
            {textOf(this.host, 'close')}
          </button>
        </div>
      </div>
    );
  }

  render(): VNode {
    const wrapper = {
      'cf-date-picker': true,
      'cf-date-range-picker__wrap': true,
      'cf-date-picker--open': this.open,
      'cf-date-picker--above': this._above,
    };
    const invalid = Boolean(this.error || this.shown.start || this.shown.end);
    return (
      <fieldset
        part="group"
        class={{ 'cf-form-field': true, 'cf-date-range-picker': true, 'cf-form-field--error': invalid }}
        disabled={this.disabled}
        aria-describedby={this.describedBy}
      >
        {this.renderLabel('legend')}
        <div class="cf-date-range-picker__body">
          {this.renderHint()}
          {this.renderError()}
          <div class={wrapper} onKeyDown={this.handleKeydown} onFocusout={this.handleFocusout}>
            <div part="fields" class="cf-date-range-picker__fields">
              {this.renderField('start', this.startLabel ?? textOf(this.host, 'startDate'))}
              {this.renderField('end', this.endLabel ?? textOf(this.host, 'endDate'))}
            </div>
            {this.renderPopup()}
          </div>
        </div>
      </fieldset>
    );
  }
}
