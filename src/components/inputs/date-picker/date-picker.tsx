import { readerOf, textOf } from '../../../shared/language/language';
import type { Reader } from '../../../shared/language/reader';
// A text field for a date, with a button that opens a calendar. It renders the form field, text input, button, and date picker inside its shadow root, and the calendar inside its popup.
import { AttachInternals, Component, Element, Method, Prop, State, Watch, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfTextControl } from '../../../shared/text-control';
import { blocked, checkText, formatFull, formatLong, formatNumeric, isValidISO, todayOf, typedFormat } from '../../../shared/dates';
import type { CheckTextOptions } from '../../../shared/dates';
import { Icon } from '../../../shared/icon/icon';
import { liveValue } from '../../../shared/live';
import { placePopup } from '../../../shared/popup';
import type { CalendarElement, CalendarSelectDetail, DateDisabled } from '../calendar/calendar.types';
import type { NativeControl } from '../../../shared/field';
import { fieldText } from '../../../shared/event-target';

/**
 * A text field for a date, with a button that opens a calendar. It reads a date in any common form: `10/30/2026`,
 * `30 October 2026`, `Oct 30 2026`, `2026-10-30`, `103026`, `today`. When the user leaves the field, it writes the date in the
 * format of the page and shows it in words. The control submits an ISO date, such as `2026-10-30`. Follows the Date Picker Dialog pattern of the
 * WAI-ARIA Authoring Practices.
 *
 * `isDateDisabled` is a function that takes an ISO date and returns true when the date cannot be chosen.
 *
 * @fires input - When the user types, or chooses a date in the calendar.
 * @fires change - When the user commits a date, by leaving the field or by choosing a date in the calendar.
 * @part field - The form field around the label, hint, error, and input.
 * @part input - The native text input.
 * @part button - The button that opens the calendar.
 * @part popup - The popup that holds the calendar.
 * @part calendar - The calendar.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-date-picker',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../form-field/form-field.css',
    '../../feedback/inline-validation-message/inline-validation-message.css',
    '../text-input/text-input.css',
    '../../actions/button/button.css',
    'date-picker.css',
    '../../../shared/floating-label.css',
    'date-picker.host.css',
  ],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class CfDatePicker extends CfTextControl {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** The earliest date that can be chosen, as an ISO date such as 2026-10-30. */
  @Prop() min = '';
  /** The latest date that can be chosen, as an ISO date such as 2026-10-30. */
  @Prop() max = '';
  /** The date treated as today, as year-month-day. The default is the current date. */
  @Prop() today = '';
  /** The time zone that decides which day is today, as an IANA name. */
  @Prop() timeZone = '';
  /** An example of a valid date, shown as a hint. The default is July 1, 2026 in the format of the page's language: 07/01/2026 in English. */
  @Prop() example?: string;
  /** What the browser may fill in, as an autocomplete token. `bday` is for a date of birth: the browser fills it, and a phone shows the keys for figures. */
  @Prop() autocomplete = '';
  /** Makes the field fill the width of its container. */
  @Prop({ reflect: true }) fullWidth = false;
  /** A function that says whether a date cannot be chosen. */
  @Prop() isDateDisabled: DateDisabled | null = null;
  /** Whether the item is open. */
  @Prop({ reflect: true, mutable: true }) open = false;

  @State() _text = '';
  @State() _touched = false;
  // Whether the text changed since the field was last left.
  @State() isTyping = false;
  @State() _above = false;
  @State() _end = false;

  private textOf: string | undefined = undefined;
  // Whom the text is written for.
  private writtenFor: Reader | undefined = undefined;
  private placeWanted = false;
  private focusWanted = false;

  private readonly outsidePointer = (event: Event): void => {
    if (this.open && !event.composedPath().includes(this.host)) {
      this.closePopup();
    }
  };

  override connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener('pointerdown', this.outsidePointer, true);
  }

  disconnectedCallback(): void {
    document.removeEventListener('pointerdown', this.outsidePointer, true);
  }

  get limits(): CheckTextOptions {
    return {
      min: this.min,
      max: this.max,
      isDateDisabled: this.isDateDisabled,
      reader: readerOf(this.host),
      example: this.example,
      today: this.todayDate,
    };
  }

  get todayDate(): string {
    return todayOf(this.today, this.timeZone);
  }

  get calendar(): CalendarElement | null {
    return this.host.shadowRoot?.querySelector<CalendarElement>('cf-calendar') ?? null;
  }

  get button(): HTMLElement | null {
    return this.host.shadowRoot?.querySelector<HTMLElement>('.cf-date-picker__button') ?? null;
  }

  // A date the consumer sets fills the text. A date the user typed does not rewrite what was typed. When the page writes its dates another way, the text
  // follows, unless it is no date.
  componentWillRender(): void {
    const reader = readerOf(this.host);
    const isNew = this.value !== this.textOf;
    const isOtherWriting = this.writtenFor !== undefined && this.writtenFor !== reader && isValidISO(this.value);
    this.writtenFor = reader;
    if (isNew || isOtherWriting) {
      this._text = isValidISO(this.value) ? formatNumeric(this.value, reader) : '';
      this.textOf = this.value;
    }
  }

  get problem(): string {
    return checkText(this._text, this.limits).problem;
  }

  override get shownError(): string {
    return this.error || (this._touched ? this.problem : '');
  }

  override get describedBy(): string {
    return ['hint', this.shownError ? 'error' : ''].filter(Boolean).join(' ');
  }

  // The format, until the field holds a date. Then the date in words, so a person sees at once how 03/04/2026 was read.
  override renderHint(): VNode {
    const reader = readerOf(this.host);
    const format = { format: typedFormat(reader), example: this.example ?? formatNumeric('2026-07-01', reader) };
    return (
      <p class="cf-form-field__hint" id="hint">
        {this.hint ? `${this.hint} ` : ''}
        <span aria-live="polite">
          {this.isTyping || !isValidISO(this.value) ? textOf(reader, 'dateFormatHint', format) : formatFull(this.value, reader)}
        </span>
      </p>
    );
  }

  override renderError(): VNode | null {
    const message = this.shownError;
    return message ? (
      <p role="paragraph" class="cf-inline-validation-message" id="error">
        <Icon name="error" class="cf-inline-validation-message__icon" />
        <span class="cf-visually-hidden-text">{textOf(this.host, 'errorBefore')}</span>
        {message}
      </p>
    ) : null;
  }

  protected override copyValidity(control: NativeControl): void {
    const problem = this.error || this.problem;
    if (problem) {
      this.internals.setValidity({ customError: true }, problem, control);
    } else if (this.required && !this.value) {
      this.internals.setValidity({ valueMissing: true }, textOf(this.host, 'enterDate'), control);
    } else {
      this.internals.setValidity({});
    }
  }

  @Watch('open')
  onOpenChange(): void {
    if (this.open) {
      this.placeWanted = true;
    }
  }

  override componentDidRender(): void {
    super.componentDidRender();
    if (this.placeWanted) {
      this.placeWanted = false;
      const popup = this.host.shadowRoot?.querySelector<HTMLElement>('.cf-date-picker__popup');
      const field = this.host.shadowRoot?.querySelector('.cf-date-picker__field');
      if (popup && field) {
        ({ above: this._above, end: this._end } = placePopup(popup, field));
      }
    }
    if (this.focusWanted) {
      this.focusWanted = false;
      void this.calendar?.focusDate();
    }
  }

  // A reset also clears text that gave no value, which a change of the value alone would not.
  override formResetCallback(): void {
    super.formResetCallback();
    this.textOf = undefined;
    this._text = '';
    this.isTyping = false;
    this._touched = false;
  }

  /** What is wrong with the typed date, in words that state the fix. It is empty when nothing is wrong. It shows nothing and moves no focus. */
  @Method()
  async getProblem(): Promise<string> {
    return this.problem;
  }

  /** Opens the calendar and moves focus into it, unless the field is disabled or the calendar is open. */
  @Method()
  async show(): Promise<void> {
    await this.showPopup();
  }

  /** Closes the calendar. With `restoreFocus`, focus returns to the button that opened it. */
  @Method()
  async close(options: { restoreFocus?: boolean } = {}): Promise<void> {
    this.closePopup(options);
  }

  private async showPopup(): Promise<void> {
    if (this.disabled || this.open) {
      return;
    }
    await this.calendar?.reveal(this.value || undefined);
    this.open = true;
    this.focusWanted = true;
  }

  private closePopup({ restoreFocus = false }: { restoreFocus?: boolean } = {}): void {
    if (!this.open) {
      return;
    }
    this.open = false;
    if (restoreFocus) {
      this.button?.focus();
    }
  }

  private readonly handleFieldInput = (event: Event): void => {
    this._text = fieldText(event);
    this.isTyping = true;
    const { value } = checkText(this._text, this.limits);
    this.value = value;
    this.textOf = value;
    this.internals.setFormValue(this.formValue);
  };

  // The date is written in the format of the page once the person is done with it.
  private readonly handleFieldChange = (): void => {
    this._touched = true;
    this.settle();
    this.host.dispatchEvent(new Event('change', { bubbles: true }));
  };

  private settle(): void {
    this.isTyping = false;
    if (isValidISO(this.value)) {
      this._text = formatNumeric(this.value, readerOf(this.host));
    }
  }

  // Enter submits the form, as it does in a native single-line input. Alt+Arrow Down opens the calendar.
  private readonly handleInputKeydown = (event: KeyboardEvent): void => {
    if (event.key === 'ArrowDown' && event.altKey) {
      event.preventDefault();
      void this.showPopup();
    } else if (event.key === 'Enter' && !event.isComposing && this.form) {
      event.preventDefault();
      this._touched = true;
      this.settle();
      this.internals.setFormValue(this.formValue);
      this.form.requestSubmit();
    }
  };

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (event.key === 'Escape' && this.open) {
      event.stopPropagation();
      this.closePopup({ restoreFocus: true });
    }
  };

  // The calendar closes when the focus moves to another element of the page. Focus that goes to nothing, as when a screen reader moves on, leaves it open.
  private readonly handleFocusout = (event: FocusEvent): void => {
    const next = event.relatedTarget;
    if (this.open && next instanceof Node && !this.host.shadowRoot?.contains(next)) {
      this.closePopup();
    }
  };

  private readonly handleToggle = (): void => {
    if (this.open) {
      this.closePopup();
    } else {
      void this.showPopup();
    }
  };

  private readonly handleClose = (): void => {
    this.closePopup({ restoreFocus: true });
  };

  private readonly handleSelect = (event: CustomEvent<CalendarSelectDetail>): void => {
    this.pick(event.detail.value ?? '');
  };

  private readonly handleToday = (): void => {
    this.pick(this.todayDate);
  };

  // The user chose a date in the calendar.
  private pick(date: string): void {
    this._text = formatNumeric(date, readerOf(this.host));
    this.value = date;
    this.textOf = date;
    this.isTyping = false;
    this._touched = true;
    this.internals.setFormValue(this.formValue);
    this.host.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    this.host.dispatchEvent(new Event('change', { bubbles: true }));
    this.closePopup({ restoreFocus: true });
  }

  protected override get isEmpty(): boolean {
    return !this._text;
  }

  private renderField(): VNode {
    return (
      <div class="cf-date-picker__field">
        <input
          part="input"
          id="control"
          class="cf-text-input cf-date-picker__input"
          type="text"
          inputMode={this.autocomplete === 'bday' ? 'numeric' : undefined}
          autocomplete={this.autocomplete || 'off'}
          name={this.name || undefined}
          value={this._text}
          ref={liveValue(this._text)}
          required={this.required}
          disabled={this.disabled}
          aria-invalid={this.shownError ? 'true' : undefined}
          aria-describedby={this.describedBy}
          onInput={this.handleFieldInput}
          onChange={this.handleFieldChange}
          onKeyDown={this.handleInputKeydown}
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
            this.value ? textOf(this.host, 'changeDate', { date: formatLong(this.value, readerOf(this.host)) }) : textOf(this.host, 'chooseDate')
          }
          onClick={this.handleToggle}
        >
          <Icon name="calendar" class="cf-date-picker__icon" />
        </button>
      </div>
    );
  }

  private renderPopup(): VNode {
    return (
      <div part="popup" id="popup" class="cf-date-picker__popup" role="dialog" aria-label={textOf(this.host, 'chooseDate')} tabindex="-1">
        <cf-calendar
          part="calendar"
          plain
          value={this.value || undefined}
          today={this.today || undefined}
          timeZone={this.timeZone || undefined}
          min={this.min || undefined}
          max={this.max || undefined}
          isDateDisabled={this.isDateDisabled}
          onCf-select={this.handleSelect}
        ></cf-calendar>
        <div class="cf-date-picker__footer">
          <button
            type="button"
            class="cf-button cf-button--tertiary cf-button--sm"
            disabled={blocked(this.todayDate, this.limits)}
            onClick={this.handleToday}
          >
            {textOf(this.host, 'today')}
          </button>
          <button type="button" class="cf-button cf-button--tertiary cf-button--sm" onClick={this.handleClose}>
            {textOf(this.host, 'close')}
          </button>
        </div>
      </div>
    );
  }

  render(): VNode {
    const picker = {
      'cf-date-picker': true,
      'cf-date-picker--open': this.open,
      'cf-date-picker--above': this._above,
      'cf-date-picker--end': this._end,
      'cf-date-picker--full-width': this.fullWidth,
    };
    return (
      <div part="field" class={{ 'cf-form-field': true, 'cf-form-field--error': Boolean(this.shownError) }}>
        {this.renderAbove()}
        <div class={picker} onKeyDown={this.handleKeydown} onFocusout={this.handleFocusout}>
          {this.renderBox(this.renderField())}
          {this.renderPopup()}
        </div>
      </div>
    );
  }
}
