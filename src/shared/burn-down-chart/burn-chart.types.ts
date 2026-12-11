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

// The place of an end label: where its text is anchored, its baseline, and how it is anchored.
export interface BurnLabelPlace {
  x: number;
  y: number;
  anchor: 'start' | 'middle';
}

// An end of a line at the height `ly`, with the place of its label, or null when the label does not show.
export interface BurnLabelled {
  l: BurnLine;
  end: BurnEnd;
  ly: number;
  place: BurnLabelPlace | null;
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
  lines: BurnLine[];
  actual: BurnLine[];
  labelled: BurnLabelled[];
}
