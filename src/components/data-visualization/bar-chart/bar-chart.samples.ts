import type { Sample } from '../../../../spec-support/sample.ts';

const SPEND = [
  { label: 'Records team', value: 58280 },
  { label: 'Storefront', value: 43490 },
  { label: 'Billing', value: 73910 },
  { label: 'Support', value: 29890 },
  { label: 'Platform', value: 24010 },
];
const FINDINGS = [
  { label: 'Critical', value: 3 },
  { label: 'High', value: 14 },
  { label: 'Medium', value: 41 },
  { label: 'Low', value: 67 },
];
const CHANGE = [
  { label: 'Records team', value: 12.4 },
  { label: 'Storefront', value: -6.1 },
  { label: 'Billing', value: 21.8 },
  { label: 'Support', value: -2.3 },
  { label: 'Platform', value: 4.9 },
  { label: 'Search', value: 0.8 },
  { label: 'Mobile', value: -9.4 },
];

export const samples: readonly Sample[] = [
  {
    name: 'Spend by team with a budget line and a note',
    tag: 'cf-bar-chart',
    settings: {
      label: 'Spend by team, October 2026',
      format: 'currency',
      data: SPEND,
      categoryLabel: 'Team',
      valueLabel: 'Spend, October 2026',
      references: [{ value: 60000, label: 'Monthly budget' }],
      annotations: [{ label: 'Billing', text: 'Data backfill' }],
      summary: 'Billing is the only team over the $60,000 monthly budget.',
    },
    html: '',
  },
  {
    name: 'Counts, in another color, small',
    tag: 'cf-bar-chart',
    settings: {
      label: 'Open findings by severity',
      data: FINDINGS,
      color: 4,
      size: 'sm',
      categoryLabel: 'Severity',
      valueLabel: 'Open findings',
      summary: 'Most open findings are low severity. 3 are critical.',
    },
    html: '',
  },
  {
    name: 'Negative percent values, large, all labels',
    tag: 'cf-bar-chart',
    settings: {
      label: 'Budget change by team',
      format: 'percent',
      data: CHANGE,
      size: 'lg',
      labels: 'all',
      categoryLabel: 'Team',
      valueLabel: 'Change from September',
      summary: '3 teams spent less than in September. Billing spent 21.8% more.',
    },
    html: '',
  },
];
