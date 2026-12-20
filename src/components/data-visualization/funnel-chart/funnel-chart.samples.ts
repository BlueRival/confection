import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Online orders, from visit to purchase',
    tag: 'cf-funnel-chart',
    settings: {
      label: 'Online orders, from visit to purchase',
      valueLabel: 'Visitors',
      data: [
        { label: 'Visited the store', value: 12400 },
        { label: 'Viewed a product', value: 7900 },
        { label: 'Added to cart', value: 3100 },
        { label: 'Started checkout', value: 1850 },
        { label: 'Bought', value: 1240 },
      ],
      summary: 'One visitor in ten bought something. The largest loss is between viewing a product and adding it to the cart.',
    },
    html: '',
  },
  {
    name: 'Job applications by step, one with no data, large',
    tag: 'cf-funnel-chart',
    settings: {
      label: 'Job applications by step',
      size: 'lg',
      color: 4,
      categoryLabel: 'Step',
      valueLabel: 'Applicants',
      data: [
        { label: 'Applied', value: 320 },
        { label: 'Phone call', value: 96 },
        { label: 'Work sample', value: null },
        { label: 'Interview', value: 24 },
        { label: 'Offer', value: 3 },
      ],
      summary: 'Three of 320 applicants received an offer. The work sample step has no data.',
    },
    html: '',
  },
  {
    name: 'Permit requests by step, small',
    tag: 'cf-funnel-chart',
    settings: {
      label: 'Permit requests by step',
      size: 'sm',
      color: 2,
      categoryLabel: 'Step',
      valueLabel: 'Requests',
      data: [
        { label: 'Received', value: 840 },
        { label: 'Complete', value: 655 },
        { label: 'Approved', value: 610 },
      ],
      summary: 'Most requests that were complete were also approved.',
    },
    html: '',
  },
];
