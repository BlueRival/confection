// One series of a radar chart: the key of its values in each row, its name, and its color slot (1 or 2).
export interface RadarSeries {
  key: string;
  label: string;
  slot?: number;
}

// Where the lines of the label of one axis go: the x of the anchor, the baseline of the first line, and the text anchor.
export interface RadarLabelPlace {
  x: number;
  first: number;
  anchor: 'start' | 'middle' | 'end';
}

// What renderPlot measures once and the parts of the drawing share.
export interface RadarPlot {
  cx: number;
  cy: number;
  R: number;
  lines: string[][];
  ticks: number[];
  scale: { t: number; shown: boolean }[];
  angle: (i: number) => number;
  at: (i: number, r: number) => [number, number];
  radius: (v: number) => number;
  fmtTick: (t: number) => string;
  labelAt: (i: number, R: number, count: number) => RadarLabelPlace;
}
