/** How many minutes lie between two numbers of the minute dial. */
export type MinuteStep = 5 | 10 | 15 | 30;

/** Which dial shows. */
export type ClockView = 'hour' | 'minute';

/** What the `cf-select` event of the clock face carries: the time as hh:mm in 24 hours. */
export interface ClockFaceSelectDetail {
  value: string;
}

/** The times that can be chosen. `min` and `max` are hh:mm in 24 hours. */
export interface TimeLimits {
  readonly min: string;
  readonly max: string;
  readonly step: number;
}

/** One number on a dial. `turn` is its place on the circle in degrees, clockwise from the top, and `inner` puts it on the inner ring. */
export interface ClockOption {
  readonly value: number;
  readonly text: string;
  readonly name: string;
  readonly turn: number;
  readonly inner: boolean;
  readonly selected: boolean;
  readonly blocked: boolean;
}
