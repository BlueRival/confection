/** One level of the pyramid, top first. `share` is its share of the total in percent. */
export interface PyramidLevel {
  readonly label: string;
  readonly value: number | null;
  readonly share: number | null;
}

/** The room of the triangle that holds the levels: its middle, its top, its height, and the width of its base. */
export interface Triangle {
  readonly center: number;
  readonly top: number;
  readonly height: number;
  readonly base: number;
}

/** The shape of one level: its upper and lower edge, and half its width at each. A level without a size has no height. */
export interface LevelShape {
  readonly y0: number;
  readonly y1: number;
  readonly half0: number;
  readonly half1: number;
}

/** What renderPlot measures once and the parts of the drawing share. */
export interface PyramidPlot {
  readonly levels: readonly PyramidLevel[];
  readonly lines: readonly (readonly string[])[];
  readonly right: number;
  // How far the whole drawing moves from the left, so that it stands in the middle of a wide container.
  readonly shift: number;
  readonly triangle: Triangle;
  readonly shapes: readonly LevelShape[];
  // The middles of the texts of the levels, moved apart where the levels are thin.
  readonly rows: readonly number[];
  readonly text: (v: number | null) => string;
}

/** The detail of the event that tells which level is read: its number, its name, and its value (null when it has none). */
export interface PyramidPointFocus {
  readonly index: number;
  readonly label: string;
  readonly value: number | null;
}
