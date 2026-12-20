import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Open findings by 8 projects, the 2 smallest drawn as Other',
    tag: 'cf-donut-chart',
    settings: {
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
    name: 'Findings by status, 4 parts',
    tag: 'cf-donut-chart',
    settings: {
      label: 'Findings by status',
      centerLabel: 'All findings',
      categoryLabel: 'Status',
      valueLabel: 'Findings',
      data: [
        { label: 'Open', value: 197 },
        { label: 'In progress', value: 64 },
        { label: 'Waiting for the project', value: 41 },
        { label: 'Accepted risk', value: 18 },
      ],
      summary: '197 of the 320 findings are open. 18 are accepted risks.',
    },
    html: '',
  },
  {
    name: 'Small ring, 3 parts',
    tag: 'cf-donut-chart',
    settings: {
      label: 'Storage by tier',
      size: 'sm',
      centerLabel: 'Stored',
      categoryLabel: 'Tier',
      valueLabel: 'Terabytes',
      unit: 'TB',
      data: [
        { label: 'Hot', value: 84 },
        { label: 'Cool', value: 212 },
        { label: 'Archive', value: 509 },
      ],
      summary: 'Archive holds 63% of the 805 TB stored.',
    },
    html: '',
  },
];
