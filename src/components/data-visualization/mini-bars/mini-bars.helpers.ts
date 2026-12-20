import type { MiniBar, MiniBarInput } from './mini-bars.types';

export const GAP = 2;
export const MAX_MARK = 24;
// Bars past this count are too thin to read, so the chart is the wrong form.
export const MAX_BARS = 24;

// The last MAX_BARS entries of the data, each as { label, value }.
export const barsOf = (data: readonly MiniBarInput[] | null | undefined): MiniBar[] =>
  (data ?? [])
    .slice(-MAX_BARS)
    .map((d) => (typeof d === 'number' || d === null ? { label: '', value: d } : { label: d.label ?? '', value: d.value ?? null }));
