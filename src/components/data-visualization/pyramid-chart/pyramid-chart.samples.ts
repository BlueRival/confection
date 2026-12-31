import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Staff by level',
    tag: 'cf-pyramid-chart',
    settings: {
      label: 'Staff by level',
      valueLabel: 'People',
      data: [
        { label: 'Directors', value: 12 },
        { label: 'Managers', value: 48 },
        { label: 'Team leads', value: 130 },
        { label: 'Staff', value: 610 },
      ],
      summary: 'Three of four people are staff. Directors and managers together are 8% of the total.',
    },
    html: '',
  },
  {
    name: 'Customers by plan, six levels, one with no data, large',
    tag: 'cf-pyramid-chart',
    settings: {
      label: 'Customers by plan',
      size: 'lg',
      color: 4,
      categoryLabel: 'Plan',
      valueLabel: 'Customers',
      data: [
        { label: 'Enterprise', value: 3 },
        { label: 'Business', value: 9 },
        { label: 'Nonprofit organizations', value: null },
        { label: 'Team', value: 240 },
        { label: 'Personal', value: 1900 },
        { label: 'Free', value: 14200 },
      ],
      summary: 'Most customers are on the free plan. The nonprofit plan has no data.',
    },
    html: '',
  },
  {
    name: 'Staff by level, two levels split into parts',
    tag: 'cf-pyramid-chart',
    settings: {
      label: 'Staff by level and place of work',
      valueLabel: 'People',
      data: [
        { label: 'Directors', value: 12 },
        { label: 'Managers', value: 48 },
        {
          label: 'Team leads',
          children: [
            { label: 'Stores', value: 80 },
            { label: 'Office', value: 50 },
          ],
        },
        {
          label: 'Staff',
          children: [
            { label: 'Stores', value: 420 },
            { label: 'Warehouse', value: 120 },
            { label: 'Office', value: 70 },
          ],
        },
      ],
      summary: 'Half of all people are staff in the stores.',
    },
    html: '',
  },
];
