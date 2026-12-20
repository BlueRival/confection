import type { Sample } from '../../../../spec-support/sample.ts';

const SPEND = [
  { label: 'Compute', value: 31200 },
  { label: 'Analytics', value: 12180 },
  { label: 'Storage', value: 9800 },
  { label: 'Networking', value: 5100 },
  { label: 'Logging', value: 1630 },
];
const SEVERITY = [
  { label: 'Critical', value: 3, color: 'severity-critical' },
  { label: 'High', value: 14, color: 'severity-high' },
  { label: 'Medium', value: 41, color: 'severity-medium' },
  { label: 'Low', value: 67, color: 'severity-low' },
];
const TEAMS = [
  { label: 'Storefront', value: 128 },
  { label: 'Records team', value: 96 },
  { label: 'Booking', value: 74 },
  { label: 'Billing', value: 61 },
  { label: 'Platform', value: 33 },
  { label: 'Support', value: 22 },
  { label: 'Search', value: 14 },
];

export const samples: readonly Sample[] = [
  {
    name: 'Spend by service, tall bar',
    tag: 'cf-proportion-bar',
    settings: {
      label: 'Spend by service',
      format: 'currency',
      form: 'tall',
      data: SPEND,
      categoryLabel: 'Service',
      valueLabel: 'Spend, October 2026',
      summary: 'Compute was 52% of the $59,910 spent in October 2026.',
    },
    html: '',
  },
  {
    name: 'Findings by severity, thin bar',
    tag: 'cf-proportion-bar',
    settings: {
      label: 'Open findings by severity',
      format: 'number',
      form: 'thin',
      data: SEVERITY,
      categoryLabel: 'Severity',
      valueLabel: 'Open findings',
      summary: 'Low findings are 54% of the 125 open findings.',
    },
    html: '',
  },
  {
    name: 'Seven teams, dense thin bar without legend',
    tag: 'cf-proportion-bar',
    settings: {
      label: 'Open findings by team',
      format: 'number',
      form: 'thin',
      dense: true,
      hideLegend: true,
      data: TEAMS,
      categoryLabel: 'Team',
      valueLabel: 'Open findings',
      summary: 'Storefront has 30% of the open findings.',
    },
    html: '',
  },
];
