import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Figure with a good increase',
    tag: 'cf-stat-block',
    settings: { label: 'Active projects', value: '128', direction: 'increase', sentiment: 'positive', delta: '6', context: 'vs last month' },
    html: '',
  },
  {
    name: 'Large, centered, with a unit',
    tag: 'cf-stat-block',
    settings: { label: 'Uptime', value: '99.97', unit: '%', size: 'large', centered: true },
    html: '',
  },
  {
    name: 'Link with a bad change',
    tag: 'cf-stat-block',
    settings: {
      label: 'Monthly spend',
      value: '$41,200',
      direction: 'increase',
      sentiment: 'negative',
      delta: '4.2%',
      context: 'vs last month',
      href: '#spend',
    },
    html: '',
  },
];
