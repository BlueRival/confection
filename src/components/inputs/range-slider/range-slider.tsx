// A track with two thumbs that pick a lowest and a highest number. It uses the classes of the slider.
import { AttachInternals, Component, Element, Prop, h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { CfField } from '../../../shared/field';
import { liveValue } from '../../../shared/live';
import { numberText } from '../../../shared/number-text';
import { numberOf, onTrack, withUnit } from '../../../shared/slider/track';
import { savedEntries } from '../../../shared/form-state';
import type { FormValue } from '../../../shared/form-state';
import { languageOf, textOf } from '../../../shared/language/language';

type End = 'start' | 'end';

/**
 * A control that picks a lowest and a highest number on one track, such as a price range. A thumb never passes the
 * other one. A press on the track moves the thumb that is closer. The control submits two values.
 *
 * @fires input - While the user moves a thumb.
 * @fires change - When the user commits a value.
 * @part field - The group around the label, values, hint, error, and control.
 * @part value - The two chosen values, shown beside the label.
 * @part track - The box that holds the rail and the two native range inputs.
 * @part start - The native range input of the lowest value.
 * @part end - The native range input of the highest value.
 * @part scale - The lowest and highest values under the track.
 * @part icon - Each icon it shows.
 */
@Component({
  tag: 'cf-range-slider',
  styleUrls: [
    '../../../shared/shadow-base.css',
    '../../../shared/visually-hidden-text.css',
    '../form-field/form-field.css',
    '../../feedback/inline-validation-message/inline-validation-message.css',
    '../slider/slider.css',
    'range-slider.css',
    'range-slider.host.css',
  ],
  shadow: { delegatesFocus: true },
  formAssociated: true,
})
export class CfRangeSlider extends CfField {
  @Element() host!: HTMLElement;
  @AttachInternals() internals!: ElementInternals;

  /** The lowest value that is chosen. With no value it is the start of the track. */
  @Prop({ mutable: true }) start = '';
  /** The highest value that is chosen. With no value it is the end of the track. */
  @Prop({ mutable: true }) end = '';
  /** What a screen reader says for the first thumb, after the label. Without it, the text `lowest` of the language of the page: "lowest" in English. */
  @Prop() startLabel?: string;
  /** What a screen reader says for the second thumb, after the label. Without it, the text `highest` of the language of the page: "highest" in English. */
  @Prop() endLabel?: string;
  /** The name the lowest value is sent under with a form. The default is the name followed by "-start". */
  @Prop() startName = '';
  /** The name the highest value is sent under with a form. The default is the name followed by "-end". */
  @Prop() endName = '';
  /** The lowest value on the track. */
  @Prop() min = 0;
  /** The highest value on the track. */
  @Prop() max = 100;
  /** The distance between two values a thumb can rest on. */
  @Prop() step = 1;
  /** Text shown after the values, such as a unit. */
  @Prop() unit = '';
  /** Hides the lowest and highest values under the track. */
  @Prop() hideScale = false;

  private defaults = { start: '', end: '' };
  // The thumb that a press on the track has taken, until the press ends.
  private pulled: End | null = null;

  connectedCallback(): void {
    this.defaults = { start: this.host.getAttribute('start') ?? '', end: this.host.getAttribute('end') ?? '' };
  }

  // The two numbers the thumbs sit on. The highest is never under the lowest.
  private get numbers(): Record<End, number> {
    const start = onTrack(numberOf(this.start, this.min), this);
    return { start, end: Math.max(start, onTrack(numberOf(this.end, this.max), this)) };
  }

  // Both values as the form submits them: 2 entries, or none when the control has no name.
  override get formValue(): FormData | null {
    const startName = this.startName || (this.name && `${this.name}-start`);
    const endName = this.endName || (this.name && `${this.name}-end`);
    if (!startName || !endName) {
      return null;
    }
    const data = new FormData();
    data.append(startName, String(this.numbers.start));
    data.append(endName, String(this.numbers.end));
    return data;
  }

  formResetCallback(): void {
    this.start = this.defaults.start;
    this.end = this.defaults.end;
  }

  formStateRestoreCallback(state: FormValue): void {
    const [start, end] = savedEntries(state) ?? [];
    if (start === undefined || end === undefined) {
      return;
    }
    this.start = start;
    this.end = end;
  }

  // Moves a thumb, up to the other one. Gives the number it rests on.
  private move(which: End, to: number): number {
    const { start, end } = this.numbers;
    const n = which === 'start' ? Math.min(onTrack(to, this), end) : Math.max(onTrack(to, this), start);
    this[which] = String(n);
    this.internals.setFormValue(this.formValue);
    return n;
  }

  // The native input has moved its thumb already, so a thumb that went past the other one is put back here.
  private readonly handleInput = (which: End, event: Event): void => {
    if (!(event.target instanceof HTMLInputElement)) {
      return;
    }
    const n = this.move(which, Number(event.target.value));
    liveValue(String(n))(event.target);
  };

  // The change event of an input stays inside the shadow root, so the host fires its own.
  private readonly tellChange = (): void => {
    this.host.dispatchEvent(new Event('change', { bubbles: true }));
  };

  // The number under the pointer. The way is as long as the center of a thumb can travel.
  private numberAt(event: PointerEvent, track: HTMLElement): number {
    const { left, width } = (track.querySelector('.cf-range-slider__way') ?? track).getBoundingClientRect();
    const share = (event.clientX - left) / Math.max(1, width);
    const along = getComputedStyle(track).direction === 'rtl' ? 1 - share : share;
    return this.min + along * (this.max - this.min);
  }

  private pull(event: PointerEvent, track: HTMLElement): void {
    if (!this.pulled) {
      return;
    }
    this.move(this.pulled, this.numberAt(event, track));
    this.host.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
  }

  // The two inputs lie on each other, so only their thumbs take the pointer. A press beside the thumbs comes here.
  private readonly handlePointerDown = (event: PointerEvent): void => {
    const track = event.currentTarget;
    if (this.disabled || event.button !== 0 || event.target instanceof HTMLInputElement || !(track instanceof HTMLElement)) {
      return;
    }
    event.preventDefault();
    const { start, end } = this.numbers;
    const n = this.numberAt(event, track);
    this.pulled = n - start < end - n || n < start ? 'start' : 'end';
    track.setPointerCapture(event.pointerId);
    track.querySelector<HTMLInputElement>(`[part="${this.pulled}"]`)?.focus();
    this.pull(event, track);
  };

  private readonly handlePointerMove = (event: PointerEvent): void => {
    if (event.currentTarget instanceof HTMLElement) {
      this.pull(event, event.currentTarget);
    }
  };

  private readonly handlePointerEnd = (): void => {
    if (!this.pulled) {
      return;
    }
    this.pulled = null;
    this.tellChange();
  };

  // When both thumbs rest past the middle, the first one lies on top: at the end of the track it is the one that can still move.
  private renderInput(which: End, n: number): VNode {
    const front = which === 'start' && n > (this.min + this.max) / 2;
    return (
      <input
        part={which}
        id={which === 'start' ? 'control' : 'end'}
        type="range"
        class={{ 'cf-slider__input': true, 'cf-range-slider__input': true, 'cf-range-slider__input--front': front }}
        min={this.min}
        max={this.max}
        step={this.step}
        value={String(n)}
        ref={liveValue(String(n))}
        disabled={this.disabled}
        aria-label={`${this.label}, ${which === 'start' ? (this.startLabel ?? textOf(this.host, 'lowest')) : (this.endLabel ?? textOf(this.host, 'highest'))}`}
        aria-valuetext={withUnit(n, this.unit, languageOf(this.host))}
        aria-invalid={this.shownError ? 'true' : undefined}
        onInput={(event: Event) => this.handleInput(which, event)}
        onChange={this.tellChange}
      />
    );
  }

  private renderTrack({ start, end }: Record<End, number>): VNode {
    const share = (n: number): string => `${(n / (this.max - this.min || 1)) * 100}%`;
    return (
      <div
        part="track"
        class="cf-slider__track cf-range-slider__track"
        onPointerDown={this.handlePointerDown}
        onPointerMove={this.handlePointerMove}
        onPointerUp={this.handlePointerEnd}
        onPointerCancel={this.handlePointerEnd}
      >
        <span
          class={{ 'cf-slider__rail': true, 'cf-range-slider__rail': true, 'cf-slider__rail--disabled': this.disabled }}
          aria-hidden="true"
        ></span>
        <span class="cf-range-slider__way" aria-hidden="true">
          <span
            class={{ 'cf-range-slider__fill': true, 'cf-range-slider__fill--disabled': this.disabled }}
            style={{ insetInlineStart: share(start - this.min), inlineSize: share(end - start) }}
          ></span>
        </span>
        {this.renderInput('start', start)}
        {this.renderInput('end', end)}
      </div>
    );
  }

  render(): VNode {
    const numbers = this.numbers;
    return (
      <div
        part="field"
        role="group"
        aria-labelledby="label"
        aria-describedby={this.describedBy}
        class={{ 'cf-slider': true, 'cf-slider--error': Boolean(this.error) }}
      >
        <div class="cf-slider__header">
          {this.renderLabel()}
          <output part="value" class="cf-slider__value" htmlFor="control end">
            {textOf(this.host, 'fromTo', {
              from: numberText(numbers.start, languageOf(this.host)),
              to: withUnit(numbers.end, this.unit, languageOf(this.host)),
            })}
          </output>
        </div>
        {this.renderHint()}
        {this.renderError()}
        <div class="cf-slider__control">
          {this.renderTrack(numbers)}
          {this.hideScale ? null : (
            <div part="scale" class="cf-slider__scale" aria-hidden="true">
              <span>{withUnit(this.min, this.unit, languageOf(this.host))}</span>
              <span>{withUnit(this.max, this.unit, languageOf(this.host))}</span>
            </div>
          )}
        </div>
      </div>
    );
  }
}
