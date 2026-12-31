/** A level of the pyramid or a part of one. `share` is its share of the total in percent. */
export interface PyramidPart {
  readonly label: string;
  readonly value: number | null;
  readonly share: number | null;
}

/** One level of the pyramid, top first, with the parts that it is split into. */
export interface PyramidLevel extends PyramidPart {
  readonly parts: readonly PyramidPart[];
}

/** One thing that the reader can move to: a whole level, or a part of it (`part` is its place in the level, or -1 for the level). */
export interface PyramidStop {
  readonly level: number;
  readonly part: number;
  readonly label: string;
  readonly series?: string;
  readonly value: number | null;
  readonly share: number | null;
}

/** The outline of a level or a part: its upper edge at `y0` from `a0` to `b0`, and its lower edge at `y1` from `a1` to `b1`. */
export interface Outline {
  readonly y0: number;
  readonly y1: number;
  readonly a0: number;
  readonly b0: number;
  readonly a1: number;
  readonly b1: number;
}

/** A value in words with its share, which is empty when there is none. */
export interface AmountText {
  readonly value: string;
  readonly share: string;
}

/** The texts of a level: its name in lines, its amount, and the names and amounts of its parts. */
export interface LevelTexts extends AmountText {
  readonly name: readonly string[];
  readonly parts: readonly (AmountText & { readonly label: string })[];
}

/** Where everything stands. */
export interface PyramidPlot {
  readonly height: number;
  readonly base: number;
  /** The height of one level, with the space under it. */
  readonly step: number;
  /** Whether the texts of the parts stand on their shapes. When one has no room, all stand beside the pyramid. */
  readonly inside: boolean;
  /** How far the whole drawing moves from the left, so that it stands in the middle of a wide container. */
  readonly shift: number;
}
