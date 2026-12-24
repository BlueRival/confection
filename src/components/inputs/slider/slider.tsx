// A control that picks a number on a track between a lowest and a highest value. It renders the form field, slider, and text input
// inside its shadow root.
import { AttachInternals, Component, Element, Prop, State, h } from '@stencil/core';
import { CfFormControl } from '../../../shared/form-control';
import { liveValue } from '../../../shared/live';
import { numberOf, onTrack, withUnit } from '../../../shared/slider/track';
import { languageOf, textOf } from '../../../shared/language/language';
import { numberFormat, readNumber } from '../../../shared/language/formats';
import { targetOf } from '../../../shared/event-target';

/**
 * A control that picks a number on a track between a lowest and a highest value. It shows the chosen value and can
 * show a number field beside the track for an exact entry.
 *
 * @fires input - Native input event, while the user moves the thumb.
 * @fires change - When the user commits a value.
 * @part field - The group around the label, value, hint, error, and control.
 * @part value - The chosen value, shown beside the label.
 * @part track - The box that holds the rail and the native range input.
 * @part input - The native range input.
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
    '../../feedback/inline-validation-message/inline-validation-message.css',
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
  /** Shows a number field beside the track for an exact entry. */
  @Prop({ reflect: true }) showInput = false;
  /** Hides the lowest and highest values under the track. */
  @Prop() hideScale = false;

  // The text in the number field while the user is typing in it.
  @State() draft: string | null = null;

  private initialValue = '';

  override connectedCallback(): void {
    super.connectedCallback();
    this.initialValue = this.host.getAttribute('value') ?? '';
  }

  // The number the thumb sits on: the value, kept inside the range and on a step. With no value it is the midpoint.
  get number(): number {
    return onTrack(numberOf(this.value, (this.min + this.max) / 2), this);
  }

  override get formValue(): string | null {
    return String(this.number);
  }

  // The number as a person types it in the language of the page: its decimal mark, and no groups of thousands.
  private typed(n: number): string {
    return numberFormat(languageOf(this.host), { useGrouping: false, maximumFractionDigits: 20 }).format(n);
  }

  private text(n: number): string {
    return withUnit(n, this.unit ?? '', languageOf(this.host));
  }

  override formResetCallback(): void {
    this.value = this.initialValue;
    this.draft = null;
  }

  // The thumb moved: the base handler takes the value, and the number field goes back to showing the slider's number.
  private readonly handleSliderInput = (event: Event): void => {
    this.handleInput(event);
    this.draft = null;
  };

  // The number field takes text. A valid number inside the range moves the thumb at once. The page
  // hears the native input event of the field, so this sends no second one.
  private readonly handleNumberInput = (event: Event): void => {
    this.draft = targetOf(event, HTMLInputElement).value;
    const n = readNumber(languageOf(this.host), this.draft);
    if (!Number.isNaN(n) && n >= this.min && n <= this.max) {
      this.value = String(n);
      this.internals.setFormValue(this.formValue);
    }
  };

  // On commit the entry is kept inside the range and on a step, and the field shows the number the slider holds.
  private readonly handleNumberChange = (event: Event): void => {
    const input = targetOf(event, HTMLInputElement);
    const n = readNumber(languageOf(this.host), input.value);
    if (!Number.isNaN(n)) {
      this.value = String(n);
    }
    this.draft = null;
    this.internals.setFormValue(this.formValue);
    input.value = this.typed(this.number);
    this.host.dispatchEvent(new Event('change', { bubbles: true }));
  };

  private renderNumber() {
    if (!this.showInput) {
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

  render() {
    const n = this.number;
    return (
      <div part="field" class={{ 'cf-slider': true, 'cf-slider--error': Boolean(this.error) }}>
        <div class="cf-slider__header">
          {this.renderLabel()}
          <output part="value" class="cf-slider__value" htmlFor="control">
            {this.text(n)}
          </output>
        </div>
        {this.renderHint()}
        {this.renderError()}
        <div class="cf-slider__row">
          <div class="cf-slider__control">
            {this.renderTrack(n)}
            {this.hideScale ? null : (
              <div part="scale" class="cf-slider__scale" aria-hidden="true">
                <span>{this.text(this.min)}</span>
                <span>{this.text(this.max)}</span>
              </div>
            )}
          </div>
          {this.renderNumber()}
        </div>
      </div>
    );
  }
}
