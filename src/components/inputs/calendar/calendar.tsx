// A month grid for choosing one date or a range of dates. It renders the calendar inside its shadow root.
import { Component, Element, Method, Prop, State, Watch, forceUpdate, Event, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import {
  addDays,
  addMonths,
  blocked,
  compare,
  daysInMonth,
  endOfMonth,
  endOfWeek,
  formatFull,
  formatMonth,
  isValidISO,
  parts,
  startOfMonth,
  startOfWeek,
  todayOf,
  toISO,
  uid as nextUid,
  weekday,
} from '../../../shared/dates';
import type { DateLimits } from '../../../shared/dates';
import { Icon } from '../../../shared/icon/icon';
import { insideLimits, yearsFor } from './calendar.choice';
import { focusChoice, moveInChoice } from './calendar.choice.focus';
import { Choice } from './calendar.choice.parts';
import { dayStateOf } from './calendar.day';
import type { CalendarSelectDetail, DateDisabled } from './calendar.types';
import { dateText, firstDayOfWeek } from '../../../shared/language/formats';
import { readerOf, textOf } from '../../../shared/language/language';
import { targetOf } from '../../../shared/event-target';

// The days of one week from its first day (Sunday is 0), taken from January 4 to 10, 2026, which start on a Sunday. They name the columns
// in the language of the page.
const weekFrom = (firstDay: number): string[] => Array.from({ length: 7 }, (_, i) => `2026-01-${String(4 + ((i + firstDay) % 7)).padStart(2, '0')}`);

/**
 * A month grid for choosing one date or a range of dates. Follows the Date Picker Dialog pattern of the WAI-ARIA
 * Authoring Practices: the grid is a `role="grid"` with one tab stop, and the arrow keys move by day.
 *
 * `value` holds the chosen date in single mode. `start` and `end` hold the range when `range` is set. Dates are ISO
 * strings such as `2026-10-30`. The title of a month opens a choice of months and years, so a date many years away is a few clicks. `isDateDisabled` is a function that takes an ISO date and returns true when the date
 * cannot be chosen.
 *
 * @fires cf-select - When the user chooses a date. `detail.value` in single mode. `detail.start` and `detail.end` in
 *   range mode, where `end` is empty after the first click of a range.
 * @part calendar - The surface around the months.
 * @part month - One month with its heading and grid.
 * @part header - The month heading row.
 * @part title - The month and year.
 * @part title-button - The button around the title, which opens the choice of a month and a year.
 * @part choice - The months and the years, in the place of the days while the choice is open.
 * @part month-option - One month of the choice.
 * @part year-option - One year of the choice.
 * @part nav-button - The previous month and next month buttons.
 * @part grid - The table of days.
 * @part weekday - A weekday column heading.
 * @part day - One date cell.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-calendar',
  styleUrls: ['../../../shared/shadow-base.css', '../../../shared/visually-hidden-text.css', 'calendar.css', 'calendar.host.css'],
  shadow: true,
})
export class CfCalendar {
  @Element() host!: HTMLElement;

  /** The chosen date in single mode, as an ISO date such as 2026-10-30. */
  @Prop({ reflect: true, mutable: true }) value = '';
  /** The first date of the range in range mode, as an ISO date. */
  @Prop({ reflect: true, mutable: true }) start = '';
  /** The last date of the range in range mode, as an ISO date. It is empty after the first click of a range. */
  @Prop({ reflect: true, mutable: true }) end = '';
  /** Chooses a range of dates in place of one date. */
  @Prop({ reflect: true }) range = false;
  /** How many months show side by side, from 1 to 3. */
  @Prop({ reflect: true }) months = 1;
  /** The earliest date that can be chosen, as an ISO date. */
  @Prop() min = '';
  /** The latest date that can be chosen, as an ISO date. */
  @Prop() max = '';
  /** The date treated as today, as year-month-day. The default is the current date. */
  @Prop() today = '';
  /** The time zone that decides which day is today, as an IANA name. */
  @Prop() timeZone = '';
  /** The first month shown, as year-month. The default is the month of the chosen date. */
  @Prop() view = '';
  /** Draws the calendar without its own border and padding, for use inside a popup. */
  @Prop({ reflect: true }) plain = false;
  /** A function that says whether a date cannot be chosen. */
  @Prop() isDateDisabled: DateDisabled | null = null;

  @State() _view = '';
  @State() _focus = '';
  @State() _hover = '';
  /** Which of the months on view shows the choice of a month and a year, or -1 for none. */
  @State() _choosing = -1;
  /** When the user chooses a date. `detail.value` in single mode. `detail.start` and `detail.end` in range mode, where `end` is empty after the first click of a range. */
  @Event({ eventName: 'cf-select', bubbles: true, composed: true, cancelable: false }) cfSelect!: EventEmitter<CalendarSelectDetail>;

  private readonly uid = nextUid('cf-calendar');
  private pendingFocus = '';
  private pendingChoice: 'month' | 'year' | 'title' | undefined;
  private closedChoice = 0;

  get todayDate(): string {
    return todayOf(this.today, this.timeZone);
  }

  get limits(): DateLimits {
    return { min: this.min, max: this.max, isDateDisabled: this.isDateDisabled };
  }

  // The first visible month: the month the consumer set with `view`, or the month of the chosen date, or this month.
  get firstMonth(): string {
    if (this._view) {
      return this._view;
    }
    const seed = [this.view && (this.view.length === 7 ? `${this.view}-01` : this.view), this.value, this.start, this.todayDate].find(isValidISO);
    return startOfMonth(seed ?? this.todayDate);
  }

  get monthStarts(): string[] {
    const count = Math.min(Math.max(Number(this.months) || 1, 1), 3);
    return Array.from({ length: count }, (_, i) => addMonths(this.firstMonth, i));
  }

  private get lastMonth(): string {
    return this.monthStarts.at(-1) ?? this.firstMonth;
  }

  private isVisible(date: string): boolean {
    return compare(date, this.firstMonth) >= 0 && compare(date, endOfMonth(this.lastMonth)) <= 0;
  }

  // The one date that sits in the Tab order: the date with focus, else the chosen date, else today, else the 1st.
  get tabDate(): string {
    const candidates = [this._focus, this.range ? this.start : this.value, this.todayDate];
    return candidates.find((d) => d && isValidISO(d) && this.isVisible(d)) ?? this.firstMonth;
  }

  @Watch('view')
  onViewChange(): void {
    if (!this.view) {
      return;
    }
    this._view = '';
    this._focus = '';
    this._choosing = -1;
  }

  /** Shows the month of a date and makes it the date in the Tab order, without moving focus. */
  @Method()
  async reveal(date?: string): Promise<void> {
    this.revealDate(date ?? (this.value || this.start || this.todayDate));
  }

  /** Moves keyboard focus into the grid, onto the date in the Tab order. */
  @Method()
  async focusDate(): Promise<void> {
    this.pendingFocus = 'tab';
    forceUpdate(this.host);
  }

  private revealDate(date: string): void {
    if (!isValidISO(date)) {
      return;
    }
    this._focus = date;
    this._choosing = -1;
    this.showMonthOf(date);
  }

  private showMonthOf(date: string): void {
    if (this.isVisible(date)) {
      return;
    }
    const count = this.monthStarts.length;
    this._view = compare(date, this.firstMonth) < 0 ? startOfMonth(date) : addMonths(startOfMonth(date), -(count - 1));
  }

  private cell(date: string): HTMLElement | null {
    return this.host.shadowRoot?.querySelector<HTMLElement>(`[data-date="${date}"]`) ?? null;
  }

  // Focus moves once the date is drawn: at once when its cell is there, else after the next drawing.
  private moveFocus(date: string): void {
    let target = date;
    if (this.min && compare(target, this.min) < 0) {
      target = this.min;
    }
    if (this.max && compare(target, this.max) > 0) {
      target = this.max;
    }
    this._focus = target;
    this.showMonthOf(target);
    const now = this.cell(target);
    if (now && this.isVisible(target)) {
      now.focus();
    } else {
      this.pendingFocus = target;
    }
  }

  componentDidRender(): void {
    const [wanted, root] = [this.pendingChoice, this.host.shadowRoot];
    this.pendingChoice = undefined;
    if (wanted && root) {
      focusChoice(root, wanted, this.closedChoice);
    }
    this.focusPendingDate();
  }

  private focusPendingDate(): void {
    const wanted = this.pendingFocus;
    if (!wanted) {
      return;
    }
    this.pendingFocus = '';
    this.cell(wanted === 'tab' ? this.tabDate : wanted)?.focus();
  }

  private toggleChoice(index: number): void {
    const isOpen = this._choosing === index;
    this.closedChoice = index;
    this._choosing = isOpen ? -1 : index;
    this.pendingChoice = isOpen ? 'title' : 'month';
  }

  // A year keeps the choice open for the month. A month closes it, and the focus goes on to the days.
  private choose(option: HTMLElement): void {
    const { kind, choose = '' } = option.dataset;
    if (option.getAttribute('aria-disabled') === 'true') {
      return;
    }
    const first = insideLimits(choose, this);
    this._view = addMonths(first, -Math.max(this._choosing, 0));
    if (kind === 'year') {
      this.pendingChoice = 'year';
      return;
    }
    this._choosing = -1;
    this.moveFocus(first);
  }

  private readonly handleChoiceClick = (event: MouseEvent): void => {
    const option = targetOf(event, globalThis.Element).closest<HTMLElement>('[data-choose]');
    if (option) {
      this.choose(option);
    }
  };

  private readonly handleChoiceKeydown = (event: KeyboardEvent): void => {
    const option = targetOf(event, globalThis.Element).closest<HTMLElement>('[data-choose]');
    if (event.key === 'Escape') {
      // Escape closes the choice alone, and not the popup around the calendar.
      event.stopPropagation();
      this.toggleChoice(this._choosing);
    } else if (option && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      this.choose(option);
    } else if (option) {
      moveInChoice(event, option);
    }
  };

  private shiftMonth(delta: number): void {
    this._view = addMonths(this.firstMonth, delta);
  }

  private select(date: string): void {
    if (blocked(date, this.limits)) {
      return;
    }
    this._focus = date;
    if (!this.range) {
      this.value = date;
      this.emit({ value: date });
      return;
    }
    const picking = Boolean(this.start) && !this.end;
    if (!picking || compare(date, this.start) < 0) {
      this.start = date;
      this.end = '';
    } else {
      this.end = date;
    }
    this._hover = '';
    this.emit({ start: this.start, end: this.end });
  }

  private emit(detail: CalendarSelectDetail): void {
    this.cfSelect.emit(detail);
  }

  private dateOf(event: Event): string | undefined {
    return targetOf(event, globalThis.Element).closest('[data-date]')?.getAttribute('data-date') ?? undefined;
  }

  private readonly handleClick = (event: MouseEvent): void => {
    const date = this.dateOf(event);
    if (!date) {
      return;
    }
    this.cell(date)?.focus();
    this.select(date);
  };

  private readonly handleHover = (event: PointerEvent): void => {
    if (this.range && this.start && !this.end) {
      this._hover = this.dateOf(event) ?? '';
    }
  };

  private readonly handleLeave = (): void => {
    this._hover = '';
  };

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    const date = this.dateOf(event);
    if (!date) {
      return;
    }
    const { key, shiftKey } = event;
    const moves: Record<string, () => string> = {
      ArrowLeft: () => addDays(date, -1),
      ArrowRight: () => addDays(date, 1),
      ArrowUp: () => addDays(date, -7),
      ArrowDown: () => addDays(date, 7),
      Home: () => startOfWeek(date, firstDayOfWeek(readerOf(this.host))),
      End: () => endOfWeek(date, firstDayOfWeek(readerOf(this.host))),
      PageUp: () => addMonths(date, shiftKey ? -12 : -1),
      PageDown: () => addMonths(date, shiftKey ? 12 : 1),
    };
    const target = Object.hasOwn(moves, key) ? moves[key] : undefined;
    if (target) {
      event.preventDefault();
      this.moveFocus(target());
    } else if (key === 'Enter' || key === ' ') {
      event.preventDefault();
      this.select(date);
    }
  };

  private renderDay(date: string, tabDate: string): VNode {
    const reader = readerOf(this.host);
    const [, , day] = parts(date) ?? [0, 0, 0];
    const s = dayStateOf(date, this, this._hover || this._focus);
    const off = blocked(date, this.limits);
    const isToday = date === this.todayDate;
    const classes = {
      'cf-calendar__cell': true,
      'cf-calendar__cell--today': isToday,
      'cf-calendar__cell--inside': Boolean(s.inside),
      'cf-calendar__cell--range-start': Boolean(s.first),
      'cf-calendar__cell--range-end': Boolean(s.last),
      'cf-calendar__cell--preview': Boolean(s.preview),
    };
    const selectedLike = s.selected || s.inside || (s.last && !s.preview);
    return (
      <td
        part="day"
        role="gridcell"
        class={classes}
        data-date={date}
        tabindex={date === tabDate ? '0' : '-1'}
        aria-selected={selectedLike ? 'true' : 'false'}
        aria-disabled={off ? 'true' : undefined}
        aria-current={isToday ? 'date' : undefined}
        aria-label={isToday ? textOf(this.host, 'dayIsToday', { date: formatFull(date, reader) }) : formatFull(date, reader)}
      >
        <span class="cf-calendar__day" aria-hidden="true">
          {day}
        </span>
      </td>
    );
  }

  private renderNav(direction: 'prev' | 'next', blockedNav: boolean): VNode {
    const label = textOf(this.host, direction === 'prev' ? 'previousMonth' : 'nextMonth');
    const step = (): void => this.shiftMonth(direction === 'prev' ? -1 : 1);
    return (
      <button part="nav-button" type="button" class="cf-calendar__nav" aria-label={label} disabled={blockedNav} onClick={step}>
        <Icon name={direction === 'prev' ? 'chevron-left' : 'chevron-right'} class="cf-calendar__nav-icon" />
      </button>
    );
  }

  private renderWeek(year: number, month: number, w: number, lead: number, total: number, tabDate: string): VNode {
    return (
      <tr role="row">
        {Array.from({ length: 7 }, (_, c) => {
          const dayNumber = w * 7 + c - lead + 1;
          return dayNumber < 1 || dayNumber > total ? (
            <td role="gridcell" class="cf-calendar__cell cf-calendar__cell--empty" aria-hidden="true"></td>
          ) : (
            this.renderDay(toISO(year, month, dayNumber), tabDate)
          );
        })}
      </tr>
    );
  }

  private renderMonth(first: string, index: number, count: number): VNode {
    const titleId = `${this.uid}-title-${index}`;
    const prevBlocked = Boolean(this.min) && compare(endOfMonth(addMonths(this.firstMonth, -1)), this.min) < 0;
    const nextBlocked = Boolean(this.max) && compare(startOfMonth(addMonths(this.lastMonth, 1)), this.max) > 0;
    return (
      <div part="month" class="cf-calendar__month">
        <div part="header" class="cf-calendar__header">
          {index === 0 ? this.renderNav('prev', prevBlocked) : <span class="cf-calendar__nav-space"></span>}
          {this.renderTitle(first, index, titleId)}
          {index === count - 1 ? this.renderNav('next', nextBlocked) : <span class="cf-calendar__nav-space"></span>}
        </div>
        {this._choosing === index ? this.renderChoice(first) : this.renderGrid(first, titleId)}
      </div>
    );
  }

  private renderGrid(first: string, titleId: string): VNode {
    const [year, month] = parts(first) ?? [0, 0];
    const lead = weekday(first, firstDayOfWeek(readerOf(this.host)));
    const total = daysInMonth(year, month);
    const weeks = Math.ceil((lead + total) / 7);
    const tabDate = this.tabDate;
    return (
      <table
        part="grid"
        class="cf-calendar__grid"
        role="grid"
        aria-labelledby={titleId}
        onClick={this.handleClick}
        onKeyDown={this.handleKeydown}
        onPointerOver={this.handleHover}
        onPointerLeave={this.handleLeave}
      >
        <thead>
          <tr role="row">
            {weekFrom(firstDayOfWeek(readerOf(this.host))).map((day) => (
              <th part="weekday" scope="col" class="cf-calendar__weekday" abbr={dateText(readerOf(this.host), day, 'weekdayLong')}>
                {dateText(readerOf(this.host), day, 'weekdayShort')}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{Array.from({ length: weeks }, (_, w) => this.renderWeek(year, month, w, lead, total, tabDate))}</tbody>
      </table>
    );
  }

  // The title is one part of the button, so a grid takes its name from the month alone.
  private renderTitle(first: string, index: number, titleId: string): VNode {
    return (
      <button
        part="title-button"
        type="button"
        class="cf-calendar__title-button"
        data-title={index}
        aria-expanded={this._choosing === index ? 'true' : 'false'}
        onClick={() => this.toggleChoice(index)}
      >
        <span part="title" class="cf-calendar__title" id={titleId} aria-live="polite">
          {formatMonth(first, readerOf(this.host))}
        </span>
        <span class="cf-visually-hidden-text">{textOf(this.host, 'chooseMonthAndYear')}</span>
        <Icon name="chevron-down" class="cf-calendar__title-icon" />
      </button>
    );
  }

  private renderChoice(first: string): VNode {
    const { min, max, todayDate: today } = this;
    return (
      <div
        part="choice"
        class="cf-calendar__choice"
        role="group"
        aria-label={textOf(this.host, 'chooseMonthAndYear')}
        onClick={this.handleChoiceClick}
        onKeyDown={this.handleChoiceKeydown}
      >
        <Choice
          reader={readerOf(this.host)}
          shown={first}
          today={today}
          years={yearsFor(first, today, { min, max })}
          limits={{ min, max }}
          names={{ months: textOf(this.host, 'months'), years: textOf(this.host, 'years') }}
        />
      </div>
    );
  }

  render(): VNode {
    const starts = this.monthStarts;
    return (
      <div part="calendar" class={{ 'cf-calendar': true, 'cf-calendar--plain': this.plain }}>
        <div class="cf-calendar__months">{starts.map((first, i) => this.renderMonth(first, i, starts.length))}</div>
      </div>
    );
  }
}
