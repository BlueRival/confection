import type { Sample } from '../../../../spec-support/sample.ts';

const STATUS = [
  { label: 'Open', value: 197 },
  { label: 'In progress', value: 64 },
  { label: 'Waiting for the team', value: 41 },
  { label: 'Accepted risk', value: 18 },
];
const SERVICES = [
  { label: 'Compute', value: 31200 },
  { label: 'Analytics', value: 12180 },
  { label: 'Storage', value: 9800 },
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
    name: 'Findings by status',
    tag: 'cf-pie-chart',
    settings: {
      label: 'Findings by status',
      format: 'number',
      data: STATUS,
      categoryLabel: 'Status',
      valueLabel: 'Findings',
      summary: 'Open findings are the largest group, 197 of 320.',
    },
    html: '',
  },
  {
    name: 'Spend by service, small',
    tag: 'cf-pie-chart',
    settings: {
      label: 'Spend by service',
      format: 'currency',
      size: 'sm',
      data: SERVICES,
      categoryLabel: 'Service',
      valueLabel: 'Spend, October 2026',
      summary: 'Compute was $31,200 of the $53,180 spent.',
    },
    html: '',
  },
  {
    name: 'Seven teams, large',
    tag: 'cf-pie-chart',
    settings: {
      label: 'Seven teams',
      format: 'number',
      size: 'lg',
      data: TEAMS,
      categoryLabel: 'Team',
      valueLabel: 'Open findings',
      summary: 'Storefront has the most open findings, 128 of 428.',
    },
    html: '',
  },
];
