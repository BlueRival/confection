// A named range of the dial. `tone` is good, caution, bad, or neutral.
export interface GaugeBand {
  from: number;
  to: number;
  label: string;
  tone?: string;
}

// The geometry of the dial that the drawing parts share.
export interface GaugeDial {
  radius: number;
  thickness: number;
  cx: number;
  cy: number;
  mid: number;
  angle: (v: number) => number;
  at: (r: number, a: number) => [number, number];
}
