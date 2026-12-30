import type { Sample } from '../../../../spec-support/sample.ts';

const BUDGET: Record<string, string | number | boolean>[] = [
  { label: 'FY2026 budget', value: 4200000, total: true },
  { label: 'Compute', value: 1150000 },
  { label: 'Analytics', value: 2600000 },
  { label: 'Storage', value: -380000 },
  { label: 'Networking', value: 260000 },
  { label: 'Committed use discounts', value: -970000 },
  { label: 'Actual spend', total: true },
];
const BACKLOG: Record<string, string | number | boolean>[] = [
  { label: 'Open on October 1', value: 412, total: true },
  { label: 'New findings', value: 96 },
  { label: 'Fixed', value: -171 },
  { label: 'Accepted risk', value: -38 },
  { label: 'Open on October 31', total: true },
];
const TICKETS: Record<string, string | number | boolean>[] = [
  { label: 'Open on September 1', value: 58, total: true },
  { label: 'Opened', value: 140 },
  { label: 'Closed', value: -127 },
  { label: 'Merged', value: -9 },
  { label: 'Open on September 30', total: true },
];

export const samples: readonly Sample[] = [
  {
    name: 'Budget to actual spend',
    tag: 'cf-waterfall-chart',
    settings: {
      label: 'Budget to actual spend, FY2026',
      format: 'currency',
      categoryLabel: 'Step',
      data: BUDGET,
      references: [{ value: 5000000, label: 'Approved limit', variant: 'threshold' }],
      summary: 'Actual spend was $6.9 million, $2.7 million over the $4.2 million budget.',
    },
    html: '',
  },
  {
    name: 'Findings backlog, small',
    tag: 'cf-waterfall-chart',
    settings: {
      label: 'Open security findings, October 2026',
      format: 'number',
      size: 'sm',
      categoryLabel: 'Step',
      data: BACKLOG,
      summary: 'Open findings fell from 412 to 299 in October.',
    },
    html: '',
  },
  {
    name: 'Ticket queue, large',
    tag: 'cf-waterfall-chart',
    settings: {
      label: 'Open tickets, September 2026',
      format: 'number',
      size: 'lg',
      categoryLabel: 'Step',
      data: TICKETS,
      annotations: [{ at: 'Opened', text: 'Password change for everyone' }],
      summary: 'The queue grew from 58 to 62 open tickets in September.',
    },
    html: '',
  },
];
