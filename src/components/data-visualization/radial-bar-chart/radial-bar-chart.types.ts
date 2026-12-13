/** One category of the cycle. A value that is not a number is no data. */
export interface RadialBarPoint {
  readonly label: string;
  readonly value: number | null;
}

/** The detail of `bx-point-focus`. */
export interface RadialBarPointFocus extends RadialBarPoint {
  readonly index: number;
}
