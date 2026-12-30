// A control that picks a number, or a lowest and a highest number, on a track. It renders the form field, slider, and text input
// inside its shadow root.
import { AttachInternals, Component, Element, Prop, State, h } from '@stencil/core';
import { CfFormControl } from '../../../shared/form-control';
import { liveValue } from '../../../shared/live';
import { savedEntries } from '../../../shared/form-state';
import type { FormValue } from '../../../shared/form-state';
import { numberText } from '../../../shared/number-text';
import { numberOf, onTrack, withUnit } from '../../../shared/slider/track';
import { SliderPair } from './slider.pair';
import { readerOf, textOf } from '../../../shared/language/language';
import { numberFormat, readNumber } from '../../../shared/language/numbers';
import { fieldText, targetOf } from '../../../shared/event-target';
import type { FieldAnswer } from '../../../shared/field.types';

/**
 * A control that picks a number on a track between a lowest and a highest value. It shows the chosen value and can
 * show a number field beside the track for an exact entry.
 *
 * With `range` it has two handles, for a lowest and a highest number, such as a price range. A handle never passes the other one. A press on the
 * track moves the handle that is closer. It then submits two values.
 *
 * @fires input - Native input event, while the user moves a handle.
 * @fires change - When the user commits a value.
 * @part field - The group around the label, value, hint, error, and control.
 * @part value - The chosen value, or both, shown beside the label.
 * @part track - The box that holds the rail and the native range inputs.
 * @part input - The native range input, with one handle.
 * @part start - The native range input of the lowest number, with `range`.
 * @part end - The native range input of the highest number, with `range`.
 * @part number - The number field, when `show-input` is set.
 * @part scale - The lowest and highest values under the track.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-slider',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../form-field/form-field.css',
    '../../feedback/inline-message/inline-message.css',
    '../text-input/text-input.css',
    'slider.css',
    'slider.host.css',
  ],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class CfSlider extends CfFormControl {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** The lowest value on the track. */
  @Prop() min = 0;
  /** The highest value on the track. */
  @Prop() max = 100;
  /** The distance between two values the thumb can rest on. */
  @Prop() step = 1;
  /** Text shown after the value, such as a unit. */
  @Prop() unit = '';
  /** Gives the track two handles, for a lowest and a highest number. They are in `start` and `end`, and `value` is not used. */
  @Prop({ reflect: true }) range = false;
  /** The lowest number that is chosen, with `range`. With no value it is the start of the track. */
  @Prop({ mutable: true }) start = '';
  /** The highest number that is chosen, with `range`. With no value it is the end of the track. */
  @Prop({ mutable: true }) end = '';
  /** What a screen reader says for the first handle, after the label. Without it, the text `lowest` of the language of the page: "lowest" in English. */
  @Prop() startLabel?: string;
  /** What a screen reader says for the second handle, after the label. Without it, the text `highest` of the language of the page: "highest" in English. */
  @Prop() endLabel?: string;
  /** The name the lowest number is sent under with a form. The default is the name followed by "-start". */
  @Prop() startName = '';
  /** The name the highest number is sent under with a form. The default is the name followed by "-end". */
  @Prop() endName = '';
  /** Shows a number field beside the track for an exact entry. It works with one handle. */
  @Prop({ reflect: true }) showInput = false;
  /** Hides the lowest and highest values under the track. */
  @Prop() hideScale = false;

  // The text in the number field while the user is typing in it.
  @State() draft: string | null = null;

  private initial = { value: '', start: '', end: '' };
  private readonly pair = new SliderPair(this);

  override connectedCallback(): void {
    super.connectedCallback();
    const [value = '', start = '', end = ''] = ['value', 'start', 'end'].map((name) => this.host.getAttribute(name) ?? '');
    this.initial = { value, start, end };
  }

  // The number the thumb sits on: the value, kept inside the range and on a step. With no value it is the midpoint.
  get number(): number {
    return onTrack(numberOf(this.value, (this.min + this.max) / 2), this);
  }

  protected override get answer(): FieldAnswer {
    return { value: this.range ? [this.start, this.end] : this.value };
  }

  override get formValue(): FormData | string | null {
    return this.range ? this.pair.entries(this.names) : String(this.number);
  }

  private get names(): readonly [string, string] {
    return [this.startName || (this.name && `${this.name}-start`), this.endName || (this.name && `${this.name}-end`)];
  }

  // The number as a person types it in the language of the page: its decimal mark, and no groups of thousands.
  private typed(n: number): string {
    return numberFormat(readerOf(this.host), { useGrouping: false, maximumFractionDigits: 20 }).format(n);
  }

  private text(n: number): string {
    return withUnit(n, this.unit ?? '', readerOf(this.host));
  }

  override formResetCallback(): void {
    Object.assign(this, this.initial);
    this.draft = null;
  }

  override formStateRestoreCallback(state: FormValue): void {
    const [start, end] = savedEntries(state) ?? [];
    if (start !== undefined && end !== undefined) {
      Object.assign(this, { start, end });
    } else if (typeof state === 'string') {
      this.value = state;
    }
  }

  // The thumb moved: the base handler takes the value, and the number field goes back to showing the slider's number.
  private readonly handleSliderInput = (event: Event): void => {
    this.handleInput(event);
    this.draft = null;
  };

  // The number field takes text. A valid number inside the range moves the thumb at once. The page
  // hears the native input event of the field, so this sends no second one.
  private readonly handleNumberInput = (event: Event): void => {
    this.draft = fieldText(event);
    const n = readNumber(readerOf(this.host), this.draft);
    if (!Number.isNaN(n) && n >= this.min && n <= this.max) {
      this.value = String(n);
      this.internals.setFormValue(this.formValue);
    }
  };

  // On commit the entry is kept inside the range and on a step, and the field shows the number the slider holds.
  private readonly handleNumberChange = (event: Event): void => {
    const input = targetOf(event, HTMLInputElement);
    const n = readNumber(readerOf(this.host), input.value);
    if (!Number.isNaN(n)) {
      this.value = String(n);
    }
    this.draft = null;
    this.internals.setFormValue(this.formValue);
    input.value = this.typed(this.number);
    this.host.dispatchEvent(new Event('change', { bubbles: true }));
  };

  private renderNumber() {
    if (!this.showInput || this.range) {
      return null;
    }
    const input = (
      <input
        part="number"
        class={{ 'cf-text-input': true, 'cf-slider__number': !this.unit, 'cf-text-input--has-suffix': Boolean(this.unit) }}
        type="text"
        inputMode="decimal"
        autocomplete="off"
        aria-label={textOf(this.host, 'exactValue', { field: this.label })}
        value={this.draft ?? this.typed(this.number)}
        ref={liveValue(this.draft ?? this.typed(this.number))}
        disabled={this.disabled}
        aria-invalid={this.shownError ? 'true' : undefined}
        onInput={this.handleNumberInput}
        onChange={this.handleNumberChange}
      />
    );
    return this.unit ? (
      <div class="cf-text-input__wrapper cf-slider__number-wrapper">
        {input}
        <span class="cf-text-input__suffix" aria-hidden="true">
          {this.unit}
        </span>
      </div>
    ) : (
      input
    );
  }

  private renderTrack(n: number) {
    return (
      <div part="track" class="cf-slider__track">
        <span class={{ 'cf-slider__rail': true, 'cf-slider__rail--disabled': this.disabled }} aria-hidden="true"></span>
        <progress
          class={{ 'cf-slider__fill': true, 'cf-slider__fill--disabled': this.disabled }}
          aria-hidden="true"
          tabindex={-1}
          max={this.max - this.min}
          value={n - this.min}
        ></progress>
        <input
          part="input"
          id="control"
          class="cf-slider__input"
          type="range"
          min={this.min}
          max={this.max}
          step={this.step}
          value={String(n)}
          ref={liveValue(String(n))}
          disabled={this.disabled}
          aria-valuetext={this.text(n)}
          aria-invalid={this.shownError ? 'true' : undefined}
          aria-describedby={this.describedBy}
          onInput={this.handleSliderInput}
          onChange={this.handleChange}
        />
      </div>
    );
  }

  // The chosen value beside the label: one number, or both.
  private get shownValue(): string {
    if (!this.range) {
      return this.text(this.number);
    }
    const { start, end } = this.pair.numbers;
    return textOf(this.host, 'fromTo', { from: numberText(start, readerOf(this.host)), to: this.text(end) });
  }

  // What a screen reader says for each of the two handles.
  private get handleNames(): { start: string; end: string } {
    return {
      start: `${this.label}, ${this.startLabel ?? textOf(this.host, 'lowest')}`,
      end: `${this.label}, ${this.endLabel ?? textOf(this.host, 'highest')}`,
    };
  }

  private renderScale() {
    return this.hideScale ? null : (
      <div part="scale" class="cf-slider__scale" aria-hidden="true">
        <span>{this.text(this.min)}</span>
        <span>{this.text(this.max)}</span>
      </div>
    );
  }

  render() {
    // Two handles are a group with the label as its name. One handle has the label itself.
    const group = this.range ? { role: 'group', 'aria-labelledby': 'label', 'aria-describedby': this.describedBy } : {};
    return (
      <div part="field" {...group} class={{ 'cf-slider': true, 'cf-slider--error': Boolean(this.error) }}>
        <div class="cf-slider__header">
          {this.renderLabel()}
          <output part="value" class="cf-slider__value" htmlFor={this.range ? 'control end' : 'control'}>
            {this.shownValue}
          </output>
        </div>
        {this.renderHint()}
        {this.renderError()}
        <div class="cf-slider__row">
          <div class="cf-slider__control">
            {this.range ? this.pair.render(this.handleNames, (n) => this.text(n)) : this.renderTrack(this.number)}
            {this.renderScale()}
          </div>
          {this.renderNumber()}
        </div>
      </div>
    );
  }
}
