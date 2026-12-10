/** The settings of one stat block, as a stat block and each entry of a KPI strip take them. */
export interface StatBlockData {
  readonly label?: string;
  readonly value?: string;
  readonly unit?: string;
  readonly size?: string;
  readonly centered?: boolean;
  readonly direction?: string;
  readonly sentiment?: string;
  readonly delta?: string;
  readonly context?: string;
  readonly href?: string;
}
