// One series of a line chart: the key of its values in each row, its name, and the categorical color slot (1 to 8) that keeps its color when other series are removed.
// A series with `plan` is a plan, a target or a forecast and no measured data: its line is dashed, in a neutral color, with no label at its end.
export interface LineSeries {
  key: string;
  label: string;
  slot?: number;
  plan?: boolean;
}
