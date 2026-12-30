/** One line of the chart: the key of its values in each row, its name, and its categorical color from 1 to 8 (its place in the list when left out). */
export interface RadialLineSeries {
  readonly key: string;
  readonly label: string;
  readonly slot?: number;
}
