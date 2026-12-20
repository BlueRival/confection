import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Spend by project, largest first',
    tag: 'cf-horizontal-bar-chart',
    settings: {
      label: 'Spend by project',
      format: 'currency',
      categoryLabel: 'Project',
      valueLabel: 'Spend, October 2026',
      data: [
        { label: 'Records team', value: 58280 },
        { label: 'Orders', value: 43490 },
        { label: 'Storefront', value: 73910 },
        { label: 'Booking', value: 29890 },
        { label: 'Platform', value: 24010 },
        { label: 'Analytics', value: 18740 },
        { label: 'Search', value: 15220 },
        { label: 'Archive', value: 11980 },
      ],
      summary: 'Storefront spent the most, $73,910. Archive spent the least, $11,980.',
    },
    html: '',
  },
  {
    name: 'Open findings, data order, color 2',
    tag: 'cf-horizontal-bar-chart',
    settings: {
      label: 'Open findings by project',
      format: 'number',
      color: 2,
      sort: 'none',
      size: 'sm',
      categoryLabel: 'Project',
      valueLabel: 'Open findings',
      data: [
        { label: 'Records team', value: 128 },
        { label: 'Orders', value: 96 },
        { label: 'Storefront', value: 74 },
        { label: 'Booking', value: 61 },
        { label: 'Platform', value: 33 },
      ],
      summary: 'Records team has the most open findings, 128.',
    },
    html: '',
  },
  {
    name: 'Backup success rate, large',
    tag: 'cf-horizontal-bar-chart',
    settings: {
      label: 'Backup success rate',
      format: 'percent',
      color: 4,
      size: 'lg',
      categoryLabel: 'Project',
      valueLabel: 'Backups that succeeded',
      data: [
        { label: 'Records team', value: 99.6 },
        { label: 'Storefront', value: 98.9 },
        { label: 'Booking', value: 97.2 },
        { label: 'Orders', value: 94.8 },
        { label: 'Platform', value: 99.9 },
      ],
      summary: 'Orders has the lowest backup success rate, 94.8%.',
    },
    html: '',
  },
];
