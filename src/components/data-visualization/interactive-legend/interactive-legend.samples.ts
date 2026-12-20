import type { Sample } from '../../../../spec-support/sample.ts';

const PROJECTS = [
  { key: 'storefront', label: 'Storefront' },
  { key: 'booking', label: 'Booking' },
  { key: 'records', label: 'Records team' },
  { key: 'orders', label: 'Orders' },
];

export const samples: readonly Sample[] = [
  {
    name: 'Four series with last values',
    tag: 'cf-interactive-legend',
    settings: {
      label: 'Projects',
      items: PROJECTS.map((p, i) => ({ ...p, slot: i + 1, value: ['$2,330', '$1,930', '$1,880', '$1,420'].at(i) ?? '' })),
    },
    html: '',
  },
  {
    name: 'Dot shapes, one series off',
    tag: 'cf-interactive-legend',
    settings: { label: 'Projects', hidden: ['booking'], items: PROJECTS.map((p, i) => ({ ...p, slot: i + 1, shape: 'dot' })) },
    html: '',
  },
  {
    name: 'Mixed shapes with a neutral entry',
    tag: 'cf-interactive-legend',
    settings: {
      label: 'Measures',
      minVisible: 2,
      items: [
        { key: 'actual', label: 'Actual', slot: 1, shape: 'line' },
        { key: 'forecast', label: 'Forecast', slot: 2, shape: 'diamond' },
        { key: 'alerts', label: 'Alerts', slot: 3, shape: 'triangle' },
        { key: 'budget', label: 'Budget', tone: 'neutral', shape: 'line' },
      ],
    },
    html: '',
  },
];
