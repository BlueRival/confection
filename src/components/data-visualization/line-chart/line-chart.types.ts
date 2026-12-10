// One series of a line chart: the key of its values in each row, its name, and the categorical color slot (1 to 8) that keeps its color when other series are removed.
export interface LineSeries {
  key: string;
  label: string;
  slot?: number;
}

// A note placed on the point of a series at a date.
export interface LineAnnotation {
  date: string;
  series?: string;
  text: string;
}
