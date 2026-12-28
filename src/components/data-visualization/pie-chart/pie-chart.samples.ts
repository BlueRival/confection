import type { Sample } from '../../../../spec-support/sample.ts';

const STATUS = [
  { label: 'Open', value: 197 },
  { label: 'In progress', value: 64 },
  { label: 'Waiting for the team', value: 41 },
  { label: 'Accepted risk', value: 18 },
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
    name: 'Donut chart: open findings by 8 projects, the 2 smallest drawn as Other',
    tag: 'cf-pie-chart',
    settings: {
      donut: true,
      label: 'Open findings by project',
      centerLabel: 'Open findings',
      categoryLabel: 'Project',
      valueLabel: 'Findings',
      data: [
        { label: 'Records team', value: 128 },
        { label: 'Orders', value: 96 },
        { label: 'Storefront', value: 74 },
        { label: 'Booking', value: 61 },
        { label: 'Platform', value: 33 },
        { label: 'Analytics', value: 22 },
        { label: 'Archive', value: 14 },
        { label: 'Search', value: 9 },
      ],
      summary: 'Records team and Orders hold 51% of the 437 open findings.',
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
