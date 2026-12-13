// What the chart accepts for one bar: a number, null for a gap, or { label, value }.
export type MiniBarInput = number | null | { label?: string; value?: number | null };

export interface MiniBar {
  label: string;
  value: number | null;
}
