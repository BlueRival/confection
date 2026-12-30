import type { Example } from '../../spec-support/sample.ts';

// A fixed generator gives the same values on every load. Each value is the mean of 3 draws, so the shape is a hill.
const make = (n: number, seed: number, lo: number, hi: number): number[] => {
  let s = seed;
  const next = (): number => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
  return Array.from({ length: n }, () => Math.round(lo + ((next() + next() + next()) / 3) * (hi - lo)));
};

// Counts the values in steps of `width`, from `from` up to `to`. A value belongs to the step that starts at or below it, and the last step holds its end too.
const counted = (values: number[], from: number, to: number, width: number): { label: string; value: number }[] => {
  const steps = Math.round((to - from) / width);
  const stepOf = (value: number): number => Math.min(steps - 1, Math.floor((value - from) / width));
  return Array.from({ length: steps }, (_, i) => ({
    label: `${String(from + i * width)} to ${String(from + (i + 1) * width)}`,
    value: values.filter((value) => stepOf(value) === i).length,
  }));
};

export const example: Example = {
  title: 'Histogram',
  group: 'Charts',
  description:
    'How often values fall into each step of a range, such as how many requests took 100 to 200 ms. It is a `chart` with one bar for each step. A few lines of code count the values before the chart gets its data.',
  samples: [
    {
      name: 'Response time in milliseconds',
      tag: 'cf-chart',
      settings: {
        label: 'Requests by response time, in milliseconds',
        categoryLabel: 'Response time (ms)',
        valueLabel: 'Requests',
        data: counted(make(400, 7, 120, 900), 100, 900, 100),
        summary: 'Most of the 400 requests took between 400 and 650 ms.',
      },
      html: '',
    },
    {
      name: 'Days to close, large',
      tag: 'cf-chart',
      settings: {
        label: 'Findings by days to close',
        size: 'lg',
        color: 3,
        categoryLabel: 'Days to close',
        valueLabel: 'Findings',
        data: counted(make(180, 21, 1, 60), 0, 60, 6),
        summary: 'Most findings close in 20 to 40 days.',
      },
      html: '',
    },
    {
      name: 'Budget used in percent, small',
      tag: 'cf-chart',
      settings: {
        label: 'Projects by percent of the budget used',
        size: 'sm',
        color: 5,
        categoryLabel: 'Budget used (%)',
        valueLabel: 'Projects',
        data: counted(make(64, 3, 20, 120), 20, 120, 10),
        summary: 'Most of the 64 projects used 50% to 90% of their budget.',
      },
      html: '',
    },
  ],
};
