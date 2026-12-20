import type { Sample } from '../../../../spec-support/sample.ts';

const SERVICES = [
  { key: 'compute', label: 'Compute' },
  { key: 'storage', label: 'Storage' },
  { key: 'networking', label: 'Networking' },
  { key: 'analytics', label: 'Analytics' },
  { key: 'other', label: 'Other' },
];
const SPEND = [
  { label: 'Storefront', values: { compute: 22400, storage: 8100, networking: 3900, analytics: 19800, other: 4080 } },
  { label: 'Billing', values: { compute: 17300, storage: 6400, networking: 2800, analytics: 14100, other: 2890 } },
  { label: 'Records team', values: { compute: 31200, storage: 9800, networking: 4100, analytics: 24600, other: 4210 } },
  { label: 'Booking', values: { compute: 11900, storage: 5200, networking: 1900, analytics: 8300, other: 2590 } },
  { label: 'Platform', values: { compute: 9800, storage: 4300, networking: 2600, analytics: 5400, other: 1910 } },
];
const TWO = SPEND.map((d) => ({ label: d.label, values: { compute: d.values.compute, storage: d.values.storage } }));

export const samples: readonly Sample[] = [
  {
    name: 'Spend by service, largest first',
    tag: 'cf-stacked-bar-chart',
    settings: {
      label: 'Spend by team and service, October 2026',
      format: 'currency',
      categoryLabel: 'Team',
      series: SERVICES,
      data: SPEND,
      sort: 'total',
      summary: 'Records team spent the most, $73,910 of $229,580.',
    },
    html: '',
  },
  {
    name: 'Compute and storage, data order, small',
    tag: 'cf-stacked-bar-chart',
    settings: {
      label: 'Compute and storage spend by team, October 2026',
      format: 'currency',
      size: 'sm',
      categoryLabel: 'Team',
      series: SERVICES.slice(0, 2),
      data: TWO,
      sort: 'none',
      summary: 'Compute is the larger part of the two for every team.',
    },
    html: '',
  },
  {
    name: 'Spend by service, large',
    tag: 'cf-stacked-bar-chart',
    settings: {
      label: 'Spend by team and service, October 2026',
      format: 'currency',
      size: 'lg',
      categoryLabel: 'Team',
      series: SERVICES.slice(0, 4),
      data: SPEND,
      sort: 'total',
      summary: 'Analytics is the second largest service for most teams.',
    },
    html: '',
  },
];
