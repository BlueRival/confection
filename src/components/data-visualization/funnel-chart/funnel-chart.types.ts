/** One stage of the funnel. `ofFirst` and `ofBefore` are its shares in percent of the first stage and of the stage before it. */
export interface FunnelStage {
  readonly label: string;
  readonly value: number | null;
  readonly ofFirst: number | null;
  readonly ofBefore: number | null;
}

/** Where the stages stand: side by side on the line `base`, or under each other (`turned`) from the line `base` to the right. */
export interface Lane {
  readonly turned: boolean;
  readonly base: number;
}

/** What renderPlot measures once and the parts of the drawing share. */
export interface FunnelPlot extends Lane {
  readonly stages: readonly FunnelStage[];
  /** The names of the stages, cut into lines. */
  readonly lines: readonly (readonly string[])[];
  /** The room of one stage along the way through the funnel, and where the first one starts. */
  readonly step: number;
  readonly start: number;
  readonly sizes: readonly (number | null)[];
  readonly bends: readonly (readonly [number, number, number])[];
  /** Where the values stand in a narrow container. */
  readonly right: number;
  readonly text: (v: number | null) => string;
}
