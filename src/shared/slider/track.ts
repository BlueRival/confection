// The numbers of a track: where a thumb can rest, and how a number is written with its unit. The slider and the range slider share it.
import { numberText } from '../number-text';
import type { Audience } from '../language/reader';

export interface Track {
  readonly min: number;
  readonly max: number;
  readonly step: number;
}

/** The number a thumb can rest on that is closest to `raw`: inside the track and on a step. */
export function onTrack(raw: number, { min, max, step }: Track): number {
  const size = step > 0 ? step : 1;
  const clamped = Math.min(max, Math.max(min, raw));
  const snapped = min + Math.round((clamped - min) / size) * size;
  return Number(Math.min(max, snapped).toFixed(10));
}

/** The number of a value that is text, or `otherwise` when the text is empty or is not a number. */
export function numberOf(value: string, otherwise: number): number {
  const text = String(value ?? '').trim();
  return text === '' || Number.isNaN(Number(text)) ? otherwise : Number(text);
}

/** Text for a number in the language, such as "30 days" or "75%". A unit that starts with a letter follows a space. */
export function withUnit(n: number, unit: string, reader: Audience): string {
  return `${numberText(n, reader)}${/^[A-Za-z]/.test(unit) ? ' ' : ''}${unit}`;
}
