/** One level above the current one. The drill-down adds `filter` and `scroll` to the levels it passes through. */
export interface DrillLevel {
  readonly id: string;
  readonly title: string;
  readonly filter?: string;
  readonly scroll?: number;
}

/** One choice of the filter. `text` is the words in the context line and defaults to the label. */
export interface DrillFilter {
  readonly value: string;
  readonly label: string;
  readonly text?: string;
}

/** The detail of `cf-drill-open` and `cf-drill-back`: the level now shown, the levels above it, and the filter. */
export interface DrillChange {
  readonly level: string;
  readonly title: string;
  readonly trail: DrillLevel[];
  readonly filter: string;
}
