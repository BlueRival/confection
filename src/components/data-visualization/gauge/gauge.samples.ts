import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Budget used, watch band',
    tag: 'cf-gauge',
    settings: {
      label: 'Share of the FY2026 cloud budget used',
      format: 'percent',
      value: 82,
      min: 0,
      max: 100,
      bands: [
        { from: 0, to: 70, label: 'On track', tone: 'good' },
        { from: 70, to: 90, label: 'Watch', tone: 'caution' },
        { from: 90, to: 100, label: 'Over', tone: 'bad' },
      ],
      summary: '82% of the budget is used, in the Watch band, with 2 months left in the fiscal year.',
    },
    html: '',
  },
  {
    name: 'Patch compliance, target met, large',
    tag: 'cf-gauge',
    settings: {
      label: 'Servers patched within 30 days',
      format: 'percent',
      size: 'lg',
      value: 96.4,
      min: 0,
      max: 100,
      bands: [
        { from: 0, to: 80, label: 'Below target', tone: 'bad' },
        { from: 80, to: 95, label: 'Near target', tone: 'caution' },
        { from: 95, to: 100, label: 'Target met', tone: 'good' },
      ],
      summary: '96.4% of servers were patched within 30 days, above the 95% target.',
    },
    html: '',
  },
  {
    name: 'Error rate, small, over budget',
    tag: 'cf-gauge',
    settings: {
      label: 'Requests that failed, last hour',
      format: 'percent',
      size: 'sm',
      value: 3.4,
      min: 0,
      max: 5,
      bands: [
        { from: 0, to: 1, label: 'Healthy', tone: 'good' },
        { from: 1, to: 3, label: 'Elevated', tone: 'caution' },
        { from: 3, to: 5, label: 'Critical', tone: 'bad' },
      ],
      summary: '3.4% of requests failed in the last hour, in the Critical band.',
    },
    html: '',
  },
];
