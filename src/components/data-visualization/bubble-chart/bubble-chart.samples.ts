import type { Sample } from '../../../../spec-support/sample.ts';

const WORKLOADS = [
  { label: 'Storefront portal', x: 38200, y: 96, size: 412000, series: 'records' },
  { label: 'Search index', x: 27400, y: 91, size: 286000, series: 'records' },
  { label: 'Export jobs', x: 9100, y: 88, size: 58000, series: 'records' },
  { label: 'Sign-in service', x: 44900, y: 99, size: 9400, series: 'billing' },
  { label: 'Invoice runner', x: 21800, y: 94, size: 31000, series: 'billing' },
  { label: 'Ledger sync', x: 13600, y: 82, size: 6200, series: 'billing' },
  { label: 'Online orders', x: 31500, y: 79, size: 198000, series: 'support' },
  { label: 'Ticket desk', x: 12400, y: 85, size: 74000, series: 'support' },
  { label: 'Chat relay', x: 5200, y: 72, size: 8800, series: 'support' },
];
const GROUPS = [
  { key: 'records', label: 'Records team' },
  { key: 'billing', label: 'Billing' },
  { key: 'support', label: 'Support' },
];
const COMMON = {
  xLabel: 'Monthly spend',
  xFormat: 'currency',
  yLabel: 'Compliance score',
  format: 'percent',
  sizeLabel: 'Users',
  sizeUnit: 'users',
  nameLabel: 'Workload',
  groupLabel: 'Team',
};

export const samples: readonly Sample[] = [
  {
    name: 'Three teams',
    tag: 'cf-bubble-chart',
    settings: {
      ...COMMON,
      label: 'Workload spend, compliance score, and users, October 2026',
      series: GROUPS,
      data: WORKLOADS,
      summary: 'Spend and compliance are both highest for the storefront and sign-in workloads.',
    },
    html: '',
  },
  {
    name: 'With a compliance floor and a legend that hides teams',
    tag: 'cf-bubble-chart',
    settings: {
      ...COMMON,
      label: 'Workload spend, compliance score, and users, October 2026',
      series: GROUPS,
      data: WORKLOADS,
      size: 'lg',
      interactiveLegend: true,
      references: [{ axis: 'y', value: 90, label: 'Compliance floor, 90%', variant: 'threshold' }],
      summary: '5 workloads are under the 90% compliance floor.',
    },
    html: '',
  },
  {
    name: 'One team, small',
    tag: 'cf-bubble-chart',
    settings: {
      ...COMMON,
      label: 'Records team workloads, October 2026',
      series: [],
      data: WORKLOADS.filter((w) => w.series === 'records'),
      size: 'sm',
      summary: 'The storefront portal has the most users.',
    },
    html: '',
  },
];
