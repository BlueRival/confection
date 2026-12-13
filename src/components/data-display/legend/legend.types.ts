// One entry of a legend. `slot` is the chart color from 1 to 8, or a severity level. `color` is a palette color name.
export interface LegendItem {
  readonly label: string;
  readonly value?: string;
  readonly slot?: number | string;
  readonly color?: string;
}
