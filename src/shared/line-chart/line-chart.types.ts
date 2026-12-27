// One series of a line chart: the key of its values in each row, its name, and the categorical color slot (1 to 8) that keeps its color when other series are removed.
export interface LineSeries {
  key: string;
  label: string;
  slot?: number;
}
