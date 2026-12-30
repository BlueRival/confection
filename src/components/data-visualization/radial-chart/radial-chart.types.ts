/** How a series is drawn around the circle. */
export type RadialType = 'bar' | 'line';

/** One series of the chart: the key of its values in each row, its name, how it is drawn, and its color from 1 to 8 (its place in the list when left out). */
export interface RadialSeries {
  readonly key: string;
  readonly label: string;
  readonly type?: RadialType;
  readonly color?: number;
}

/** A series as it is drawn. The one series of a chart without `series` has an empty key. */
export interface RadialPart {
  readonly key: string;
  readonly label: string;
  readonly type: RadialType;
  readonly color: number;
  /** The place among the bars of a category, or among the lines, from 0. */
  readonly place: number;
}
