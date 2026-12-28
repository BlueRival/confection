// A clock for choosing a time of day by hour and then by minute. It renders the clock inside its shadow root.
import { Component, Element, Event, Prop, State, Watch, h } from '@stencil/core';
import type { EventEmitter } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { formatTime, pad } from '../../../shared/times';
import { HALF_DAY, hourOptions, minuteOptions, nearest, readTime, textOf, timesIn } from './clock-face.helpers';
import type { ClockFaceSelectDetail, ClockOption, ClockView, MinuteStep, TimeLimits } from './clock-face.types';
import { languageOf, textOf as textIn } from '../../../shared/language/language';
import { usesHalfDays } from '../../../shared/language/formats';
import { targetOf } from '../../../shared/event-target';

/**
 * A clock for choosing a time of day. The person chooses the hour on the dial, then the minute. The numbers are a
 * `role="listbox"` with one tab stop, and the arrow keys move around the dial.
 *
 * `value` holds the time as hh:mm in 24 hours, such as `14:30`. It stays empty until both the hour and the minute are
 * chosen.
 *
 * @fires cf-select - When the user chooses a time. `detail.value` is the time as hh:mm in 24 hours.
 * @part clock - The surface around the time and the dial.
 * @part time - The row with the hour, the minute, and the choice of a.m. or p.m. A language that counts 24 hours has no a.m. or p.m.: its
 * dial holds all 24 hours, from 12 on an inner ring.
 * @part unit - The button that shows the hour or the minute and opens its dial.
 * @part half - The choice of a.m. or p.m.
 * @part dial - The round face that holds the numbers.
 * @part hand - The line from the middle of the dial to the chosen number.
 * @part option - One number on the dial.
 */
@Component({
  tag: 'cf-clock-face',
  styleUrls: ['../../../shared/shadow-base.css', 'clock-face.css', 'clock-face.host.css'],
  shadow: true,
})
export class CfClockFace {
  @Element() host!: HTMLElement;

  /** The chosen time, as hh:mm in 24 hours. Empty when no time is chosen. */
  @Prop({ reflect: true, mutable: true }) value = '';
  /** The accessible name of the clock. Without it, the text `time` of the language of the page: "Time" in English. */
  @Prop() label?: string;
  /** The earliest time that can be chosen, as hh:mm in 24 hours. */
  @Prop() min = '00:00';
  /** The latest time that can be chosen, as hh:mm in 24 hours. */
  @Prop() max = '23:59';
  /** The minutes between two numbers of the minute dial: 5, 10, 15, or 30. */
  @Prop() step: MinuteStep = 5;
  /** Draws the clock without its own border and padding, for use inside a popup. */
  @Prop({ reflect: true }) plain = false;

  @State() private view: ClockView = 'hour';
  // The number in the Tab order after the arrow keys moved, as its index on the dial.
  @State() private focusIndex: number | null = null;
  // What the person chose of a time that is not whole yet.
  @State() private draftHour: number | null = null;
  @State() private draftLate: boolean | null = null;

  private pendingFocus = false;

  /** When the user chooses a time. `detail.value` is the time as hh:mm in 24 hours. */
  @Event({ eventName: 'cf-select', bubbles: true, composed: true, cancelable: false }) cfSelect!: EventEmitter<ClockFaceSelectDetail>;

  private get limits(): TimeLimits {
    return { min: this.min, max: this.max, step: this.step };
  }

  private get time(): number | null {
    return readTime(this.value);
  }

  private get hour(): number | null {
    return this.time === null ? this.draftHour : Math.floor(this.time / 60);
  }

  // Whether the dial shows the afternoon. With nothing chosen it shows the first half of the day that has a free time.
  private get late(): boolean {
    if (this.hour !== null) {
      return this.hour >= 12;
    }
    return this.draftLate ?? !this.hasTimes(false);
  }

  private hasTimes(late: boolean): boolean {
    return timesIn(late ? HALF_DAY : 0, HALF_DAY, this.limits).length > 0;
  }

  private get options(): ClockOption[] {
    return this.view === 'hour'
      ? hourOptions(this.late, this.hour, { limits: this.limits, language: languageOf(this.host) })
      : minuteOptions(this.hour ?? (this.late ? 12 : 0), this.time, { limits: this.limits, language: languageOf(this.host) });
  }

  // The index of the number in the Tab order: the one with focus, else the chosen one, else the first that can be chosen.
  private get tabStop(): number {
    const { options } = this;
    return [this.focusIndex ?? -1, options.findIndex((o) => o.selected), options.findIndex((o) => !o.blocked)].find((i) => i >= 0) ?? 0;
  }

  @Watch('value')
  onValueChange(): void {
    this.draftHour = null;
    this.draftLate = null;
    this.focusIndex = null;
  }

  componentDidRender(): void {
    if (!this.pendingFocus) {
      return;
    }
    this.pendingFocus = false;
    this.host.shadowRoot?.querySelector<HTMLElement>('[role="option"][tabindex="0"]')?.focus();
  }

  private show(view: ClockView): void {
    this.view = view;
    this.focusIndex = null;
  }

  private setTime(time: number | null): void {
    if (time !== null) {
      this.value = textOf(time);
      this.cfSelect.emit({ value: this.value });
    }
  }

  private choose(option: ClockOption | undefined): void {
    if (!option || option.blocked) {
      return;
    }
    if (this.view === 'minute') {
      this.setTime((this.hour ?? (this.late ? 12 : 0)) * 60 + option.value);
      return;
    }
    const from = option.value * 60;
    if (this.time === null) {
      this.draftHour = option.value;
    } else {
      this.setTime(nearest(from + (this.time % 60), from, 60, this.limits));
    }
    this.show('minute');
    this.pendingFocus = true;
  }

  // The same hour and minute in the other half of the day, or the nearest time there that can be chosen.
  private chooseHalf(late: boolean): void {
    const from = late ? HALF_DAY : 0;
    this.focusIndex = null;
    if (this.time !== null) {
      this.setTime(nearest((this.time % HALF_DAY) + from, from, HALF_DAY, this.limits));
    } else {
      this.draftLate = late;
      if (this.draftHour !== null) {
        this.draftHour = (this.draftHour % 12) + (late ? 12 : 0);
      }
    }
  }

  // The event of the control inside stays inside. The page hears cf-select.
  private readonly handleHalf = (event: Event): void => {
    event.stopPropagation();
    this.chooseHalf(this.host.shadowRoot?.querySelector('cf-button-group')?.value === 'pm');
  };

  private indexOf(event: Event): number {
    const hit = targetOf(event, globalThis.Element).closest('[data-index]')?.getAttribute('data-index');
    return hit ? Number(hit) : -1;
  }

  // The second click of a double click on an hour would land on the minute that took its place.
  private readonly handleClick = (event: MouseEvent): void => {
    const index = this.indexOf(event);
    if (index < 0 || event.detail > 1) {
      return;
    }
    this.moveFocus(index);
    this.choose(this.options[index]);
  };

  private moveFocus(index: number): void {
    this.focusIndex = index;
    this.pendingFocus = true;
  }

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (this.indexOf(event) < 0) {
      return;
    }
    const { options } = this;
    // Until the next drawing the focus still sits on the old number, so the key counts for the number it moves to.
    const index = this.pendingFocus ? this.tabStop : this.indexOf(event);
    const count = options.length;
    const moves = new Map([
      ['ArrowRight', index + 1],
      ['ArrowDown', index + 1],
      ['ArrowLeft', index - 1],
      ['ArrowUp', index - 1],
      ['Home', 0],
      ['End', count - 1],
    ]);
    const target = moves.get(event.key);
    if (target !== undefined) {
      this.moveFocus((target + count) % count);
    } else if (event.key !== 'Enter' && event.key !== ' ') {
      return;
    } else if (!event.repeat) {
      this.choose(options[index]);
    }
    event.preventDefault();
  };

  private renderUnit(view: ClockView, text: string): VNode {
    const name = textIn(this.host, view);
    return (
      <button
        part="unit"
        type="button"
        class="cf-clock-face__unit"
        aria-pressed={this.view === view ? 'true' : 'false'}
        aria-label={`${name}, ${text || textIn(this.host, 'notChosen')}`}
        onClick={() => this.show(view)}
      >
        {text || '--'}
      </button>
    );
  }

  private get halfDays(): boolean {
    return usesHalfDays(languageOf(this.host));
  }

  private renderTime(): VNode {
    const { hour, time, halfDays } = this;
    return (
      <div part="time" class="cf-clock-face__time">
        {this.renderUnit('hour', hour === null ? '' : String(halfDays ? hour % 12 || 12 : hour))}
        <span class="cf-clock-face__colon" aria-hidden="true">
          :
        </span>
        {this.renderUnit('minute', time === null ? '' : pad(time % 60))}
        {halfDays && (
          <cf-button-group
            part="half"
            class="cf-clock-face__half"
            selection="single"
            label={textIn(this.host, 'amOrPm')}
            value={this.late ? 'pm' : 'am'}
            onInput={this.handleHalf}
          >
            <cf-button value="am" size="sm" disabled={!this.hasTimes(false)}>
              {textIn(this.host, 'am')}
            </cf-button>
            <cf-button value="pm" size="sm" disabled={!this.hasTimes(true)}>
              {textIn(this.host, 'pm')}
            </cf-button>
          </cf-button-group>
        )}
      </div>
    );
  }

  // The hand points at the chosen hour or minute, also at a minute between two numbers.
  private renderHand(): VNode | null {
    const at = this.view === 'hour' ? this.hour : this.time;
    if (at === null) {
      return null;
    }
    const angle = (this.view === 'hour' ? (at % 12) / 12 : (at % 60) / 60) * 2 * Math.PI;
    // The rings sit at 37% and 22% of the width of the dial, as in the styles; the box of the hand is 100 wide.
    const length = this.view === 'hour' && !this.halfDays && at >= 12 ? 22 : 37;
    const [x, y] = [length * Math.sin(angle), -length * Math.cos(angle)].map((n) => n.toFixed(2));
    const isBetween = this.view === 'minute' && !this.options.some((option) => option.selected);
    return (
      <svg part="hand" class="cf-clock-face__hand" viewBox="-50 -50 100 100" aria-hidden="true">
        <line x1="0" y1="0" x2={x} y2={y}></line>
        <circle r="1.5"></circle>
        {isBetween && <circle cx={x} cy={y} r="2.5"></circle>}
      </svg>
    );
  }

  // A mark for each hour, and on the dial of the minutes a finer one for each minute.
  private renderMarks(): VNode {
    return (
      <svg class="cf-clock-face__marks" viewBox="-50 -50 100 100" aria-hidden="true">
        {this.view === 'minute' && <circle class="cf-clock-face__mark cf-clock-face__mark--minute" r="46.75" pathLength={60}></circle>}
        <circle class="cf-clock-face__mark" r="46.25" pathLength={12}></circle>
      </svg>
    );
  }

  private renderDial(): VNode {
    const { options } = this;
    const { tabStop } = this;
    return (
      <div
        part="dial"
        class="cf-clock-face__dial"
        role="listbox"
        aria-label={textIn(this.host, this.view === 'hour' ? 'hours' : 'minutes')}
        onClick={this.handleClick}
        onKeyDown={this.handleKeydown}
      >
        {this.renderMarks()}
        {this.renderHand()}
        {options.map((option, i) => (
          <div
            part="option"
            role="option"
            class={{ 'cf-clock-face__option': true, 'cf-clock-face__option--inner': option.inner }}
            style={{ '--_turn': `${option.turn}deg` }}
            data-index={String(i)}
            tabindex={i === tabStop ? '0' : '-1'}
            aria-label={option.name}
            aria-selected={option.selected ? 'true' : 'false'}
            aria-disabled={option.blocked ? 'true' : undefined}
          >
            {option.text}
          </div>
        ))}
      </div>
    );
  }

  render(): VNode {
    const chosen = formatTime(this.time === null ? '' : this.value, languageOf(this.host));
    return (
      <div
        part="clock"
        class={{ 'cf-clock-face': true, 'cf-clock-face--plain': this.plain }}
        role="group"
        aria-label={chosen ? `${this.label ?? textIn(this.host, 'time')}, ${chosen}` : (this.label ?? textIn(this.host, 'time'))}
      >
        {this.renderTime()}
        {this.renderDial()}
      </div>
    );
  }
}
