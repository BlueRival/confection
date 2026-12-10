// One line of a burn chart: its key, its name, whether it is the ideal line, its color slot, and one value for every date (null where the date has no value yet).
export interface BurnLine {
  key: string;
  label: string;
  type: 'actual' | 'ideal';
  slot: number;
  values: (number | null)[];
}

// The last value of a line, and the index of its date.
export interface BurnEnd {
  i: number;
  v: number;
}

// An end of a line with the place of its label, and whether the label shows.
export interface BurnLabelled {
  l: BurnLine;
  end: BurnEnd;
  ly: number;
  show: boolean;
}

// What renderPlot measures once and the parts of the drawing share.
export interface BurnFrame {
  prefix: string;
  w: number;
  plotH: number;
  left: number;
  right: number;
  top: number;
  bottom: number;
  base: number;
  ts: number[];
  xs: number[];
  x: (t: number) => number;
  y: (v: number) => number;
  ticks: number[];
  fmtTick: (v: number) => string;
  labelOf: (v: number) => string;
  lines: BurnLine[];
  actual: BurnLine[];
  labelled: BurnLabelled[];
}
