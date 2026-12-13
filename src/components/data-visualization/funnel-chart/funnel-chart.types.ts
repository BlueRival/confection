import type { BandScale } from '../../../shared/chart.helpers';

/** One stage of the funnel. `ofFirst` and `ofBefore` are its shares in percent of the first stage and of the stage before it. */
export interface FunnelStage {
  readonly label: string;
  readonly value: number | null;
  readonly ofFirst: number | null;
  readonly ofBefore: number | null;
}

/** What renderPlot measures once and the parts of the drawing share. */
export interface FunnelPlot {
  readonly stages: readonly FunnelStage[];
  readonly lines: readonly (readonly string[])[];
  readonly left: number;
  readonly right: number;
  readonly center: number;
  readonly band: BandScale;
  // The width of the bar of a stage. A stage without a value has none.
  readonly width: (i: number) => number | null;
  readonly text: (v: number | null) => string;
}

/** The detail of the event that tells which stage is read: its number, its name, and its value (null when it has none). */
export interface FunnelPointFocus {
  readonly index: number;
  readonly label: string;
  readonly value: number | null;
}
