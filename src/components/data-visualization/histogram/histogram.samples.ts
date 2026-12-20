import type { Sample } from '../../../../spec-support/sample.ts';

// A fixed generator gives the same values on every load. Each value is the mean of 3 draws, so the shape is a hill.
const make = (n: number, seed: number, lo: number, hi: number): number[] => {
  let s = seed;
  const next = (): number => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
  return Array.from({ length: n }, () => Math.round(lo + ((next() + next() + next()) / 3) * (hi - lo)));
};

export const samples: readonly Sample[] = [
  {
    name: 'Response time in milliseconds',
    tag: 'cf-histogram',
    settings: {
      label: 'Response time',
      format: 'number',
      unit: 'ms',
      countLabel: 'Requests',
      rangeLabel: 'Response time',
      data: make(400, 7, 120, 900),
      summary: 'Most of the 400 requests took between 400 and 650 ms.',
    },
    html: '',
  },
  {
    name: 'Days to close, color 3, large',
    tag: 'cf-histogram',
    settings: {
      label: 'Days to close a finding',
      format: 'number',
      unit: 'days',
      color: 3,
      size: 'lg',
      binCount: 10,
      countLabel: 'Findings',
      rangeLabel: 'Days to close',
      data: make(180, 21, 1, 60),
      summary: 'Most findings close in 20 to 40 days.',
    },
    html: '',
  },
  {
    name: 'Budget used in percent, small',
    tag: 'cf-histogram',
    settings: {
      label: 'Budget used by project',
      format: 'percent',
      color: 5,
      size: 'sm',
      min: 20,
      max: 120,
      binWidth: 10,
      countLabel: 'Projects',
      rangeLabel: 'Budget used',
      data: make(64, 3, 20, 120),
      summary: 'Most of the 64 projects used 50% to 90% of their budget.',
    },
    html: '',
  },
];
