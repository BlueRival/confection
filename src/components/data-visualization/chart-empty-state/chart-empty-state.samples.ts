import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Data not available yet, with an action',
    tag: 'cf-chart-empty-state',
    settings: {
      heading: 'No spend recorded for October 2026',
      text: 'Billing data for a month appears on the 2nd of the next month. The chart fills in then.',
      icon: 'calendar',
    },
    html: '<cf-button slot="actions" variant="secondary">Choose another month</cf-button>',
  },
  {
    name: 'No results, small',
    tag: 'cf-chart-empty-state',
    settings: { heading: 'No findings match these filters', text: 'Remove a filter to see more results.', icon: 'chart', size: 'sm' },
    html: '',
  },
  {
    name: 'Nothing registered, large',
    tag: 'cf-chart-empty-state',
    settings: {
      heading: 'No workloads to plot',
      text: 'Workloads appear here after they are registered in the inventory.',
      icon: 'document',
      size: 'lg',
      level: 2,
    },
    html: '',
  },
];
