/** One flow: an amount that goes from one item to another. `stage` is the stage it starts in, from 1, for items that are in more than one stage. */
export interface Flow {
  from: string;
  to: string;
  value: number;
  stage?: number;
}

/** The names of the items of each stage, from the top: one list for each stage. */
export type Order = readonly (readonly string[])[];

/** A color of the chart: one of the 8 series colors, or the neutral color of everything after them. */
export type Slot = number | 'other';

/** An item in one stage, which counts from 0, with its place in the drawing. */
export interface AlluvialNode {
  readonly name: string;
  readonly stage: number;
  readonly value: number;
  readonly slot: Slot;
  readonly y: number;
  readonly h: number;
}

/** A flow between two items with its place: the top of its band at both ends, and how thick the band is. */
export interface AlluvialBand {
  readonly from: AlluvialNode;
  readonly to: AlluvialNode;
  readonly value: number;
  readonly y0: number;
  readonly y1: number;
  readonly thickness: number;
}

export interface AlluvialLayout {
  readonly nodes: readonly AlluvialNode[];
  /** The bands in reading order: stage by stage, from the top. */
  readonly bands: readonly AlluvialBand[];
  readonly stages: number;
}
