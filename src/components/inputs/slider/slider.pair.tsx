// The two handles of a slider with `range`: where they rest, how they move, and how they are drawn.
import { h } from '@stencil/core';
import type { VNode } from '@stencil/core';
import { liveValue } from '../../../shared/live';
import { numberOf, onTrack } from '../../../shared/slider/track';
import type { Track } from '../../../shared/slider/track';

type End = 'start' | 'end';

// What the two handles need from their slider.
interface Owner extends Track {
  readonly host: HTMLElement;
  readonly internals: ElementInternals;
  readonly formValue: FormData | string | null;
  readonly disabled: boolean;
  readonly shownError: string;
  start: string;
  end: string;
}

export class SliderPair {
  // The handle that a press on the track has taken, until the press ends.
  private pulled: End | null = null;

  constructor(private readonly slider: Owner) {}

  /** The two numbers the handles rest on. The highest is never under the lowest. */
  get numbers(): Record<End, number> {
    const { slider } = this;
    const start = onTrack(numberOf(slider.start, slider.min), slider);
    return { start, end: Math.max(start, onTrack(numberOf(slider.end, slider.max), slider)) };
  }

  /** Both numbers as a form gets them: 2 entries, or none without names. */
  entries([startName, endName]: readonly [string, string]): FormData | null {
    if (!startName || !endName) {
      return null;
    }
    const data = new FormData();
    data.append(startName, String(this.numbers.start));
    data.append(endName, String(this.numbers.end));
    return data;
  }

  // Moves a handle, up to the other one. Gives the number it rests on.
  private move(which: End, to: number): number {
    const { start, end } = this.numbers;
    const n = which === 'start' ? Math.min(onTrack(to, this.slider), end) : Math.max(onTrack(to, this.slider), start);
    this.slider[which] = String(n);
    this.slider.internals.setFormValue(this.slider.formValue);
    return n;
  }

  // The native input has moved its handle already, so a handle that went past the other one is put back here.
  private readonly handleInput = (which: End, event: Event): void => {
    if (event.target instanceof HTMLInputElement) {
      const n = this.move(which, Number(event.target.value));
      liveValue(String(n))(event.target);
    }
  };

  // The change event of an input stays inside the shadow root, so the host fires its own.
  private readonly tellChange = (): void => {
    this.slider.host.dispatchEvent(new Event('change', { bubbles: true }));
  };

  // The number under the pointer. The way is as long as the center of a handle can travel.
  private numberAt(event: PointerEvent, track: HTMLElement): number {
    const { min, max } = this.slider;
    const { left, width } = (track.querySelector('.cf-slider__way') ?? track).getBoundingClientRect();
    const share = (event.clientX - left) / Math.max(1, width);
    const along = getComputedStyle(track).direction === 'rtl' ? 1 - share : share;
    return min + along * (max - min);
  }

  private pull(event: PointerEvent, track: HTMLElement): void {
    if (!this.pulled) {
      return;
    }
    this.move(this.pulled, this.numberAt(event, track));
    this.slider.host.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
  }

  // The two inputs lie on each other, so only their handles take the pointer. A press beside the handles comes here.
  private readonly handlePointerDown = (event: PointerEvent): void => {
    const track = event.currentTarget;
    if (this.slider.disabled || event.button !== 0 || event.target instanceof HTMLInputElement || !(track instanceof HTMLElement)) {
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

  // When both handles rest past the middle, the first one lies on top: at the end of the track it is the one that can still move.
  private renderInput(which: End, label: string, text: (n: number) => string): VNode {
    const { min, max, step, disabled, shownError } = this.slider;
    const n = this.numbers[which];
    const front = which === 'start' && n > (min + max) / 2;
    return (
      <input
        part={which}
        id={which === 'start' ? 'control' : 'end'}
        type="range"
        class={{ 'cf-slider__input': true, 'cf-slider__input--range': true, 'cf-slider__input--front': front }}
        min={min}
        max={max}
        step={step}
        value={String(n)}
        ref={liveValue(String(n))}
        disabled={disabled}
        aria-label={label}
        aria-valuetext={text(n)}
        aria-invalid={shownError ? 'true' : undefined}
        onInput={(event: Event) => this.handleInput(which, event)}
        onChange={this.tellChange}
      />
    );
  }

  /** The track with both handles. `names` is what a screen reader says for each, and `text` writes a number with its unit. */
  render(names: Record<End, string>, text: (n: number) => string): VNode {
    const { min, max, disabled } = this.slider;
    const { start, end } = this.numbers;
    const share = (n: number): string => `${(n / (max - min || 1)) * 100}%`;
    return (
      <div
        part="track"
        class="cf-slider__track cf-slider__track--range"
        onPointerDown={this.handlePointerDown}
        onPointerMove={this.handlePointerMove}
        onPointerUp={this.handlePointerEnd}
        onPointerCancel={this.handlePointerEnd}
      >
        <span class={{ 'cf-slider__rail': true, 'cf-slider__rail--range': true, 'cf-slider__rail--disabled': disabled }} aria-hidden="true"></span>
        <span class="cf-slider__way" aria-hidden="true">
          <span
            class={{ 'cf-slider__span': true, 'cf-slider__span--disabled': disabled }}
            style={{ insetInlineStart: share(start - min), inlineSize: share(end - start) }}
          ></span>
        </span>
        {this.renderInput('start', names.start, text)}
        {this.renderInput('end', names.end, text)}
      </div>
    );
  }
}
