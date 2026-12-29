// Draws the parts of the color picker that hold no state of their own: a slider, the colors to choose from, and the sample of the color that is set.
import { h } from '@stencil/core';
import type { FunctionalComponent } from '@stencil/core';
import { hexOf, readColor } from './color-picker.helpers';
import type { ColorChoice } from './color-picker.types';
import { liveValue } from '../../../shared/live';

interface ChoicesProps {
  readonly colors: readonly ColorChoice[];
  /** The color that is set, as the control gives it. */
  readonly value: string;
  /** The name of the list for a screen reader. */
  readonly name: string;
  readonly choose: (code: string) => void;
}

/** The colors to choose from, or nothing when there are none. The one that is set is pressed. */
export const Choices: FunctionalComponent<ChoicesProps> = ({ colors, value, name, choose }) =>
  colors.length > 0 ? (
    <ul class="cf-color-picker__choices" aria-label={name}>
      {colors.map((color) => {
        const shade = readColor(color.value);
        return (
          <li key={color.value}>
            <button
              part="choice"
              type="button"
              class="cf-color-picker__choice cf-color-picker__ground"
              aria-label={color.label}
              aria-pressed={shade && value === hexOf(shade) ? 'true' : 'false'}
              onClick={() => {
                choose(color.value);
              }}
            >
              <span class="cf-color-picker__fill" style={{ background: color.value }}></span>
            </button>
          </li>
        );
      })}
    </ul>
  ) : null;

/** The color that is set, on a checkered ground that shows through a transparent one. */
export const Sample: FunctionalComponent<{ readonly value: string }> = ({ value }) => (
  <span class="cf-color-picker__sample cf-color-picker__ground">
    <span class="cf-color-picker__fill" style={{ background: value || 'transparent' }}></span>
  </span>
);

/** One slider of the popup: its name, its highest number, its number now, and how the number is said. */
export interface Track {
  readonly part: 'hue' | 'opacity';
  readonly label: string;
  readonly max: number;
  readonly now: number;
  readonly said: string;
  readonly rail: string;
}

interface TrackProps {
  readonly track: Track;
  /** The user moves the slider. */
  readonly move: (event: Event) => void;
  /** The user lets go of it. */
  readonly settle: () => void;
}

/** One slider over a rail that shows what it sets. It runs from left to right in every language, as its picture does. */
export const TrackSlider: FunctionalComponent<TrackProps> = ({ track: { part, label, max, now, said, rail }, move, settle }) => (
  <div class="cf-slider__track" dir="ltr">
    <span class="cf-color-picker__rail cf-color-picker__ground">
      <span class="cf-color-picker__fill" style={{ background: `linear-gradient(to right, ${rail})` }}></span>
    </span>
    <input
      part={part}
      id={part}
      class="cf-slider__input"
      type="range"
      min="0"
      max={String(max)}
      value={String(now)}
      ref={liveValue(String(now))}
      aria-label={label}
      aria-valuetext={said}
      onInput={move}
      onChange={settle}
    />
  </div>
);
