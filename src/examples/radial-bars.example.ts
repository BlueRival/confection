import type { Example } from '../../spec-support/sample.ts';

const months = [
  ['Jan', 42],
  ['Feb', 48],
  ['Mar', 71],
  ['Apr', 96],
  ['May', 128],
  ['Jun', 151],
  ['Jul', 164],
  ['Aug', 158],
  ['Sep', 117],
  ['Oct', 84],
  ['Nov', 55],
  ['Dec', 61],
] as const;
const hours = [12, 8, 5, 4, 6, 14, 38, 82, 140, 162, 171, 158, 133, 149, 155, 147, 126, 98, 72, 54, 41, 33, 25, 17];

export const example: Example = {
  title: 'Bars around a circle',
  group: 'Charts',
  description:
    'Values of a cycle, where the end meets the start: the months of a year, the hours of a day. It is a `radial-chart`, which draws bars when nothing else is set.',
  samples: [
    {
      name: 'Bookings by month',
      tag: 'cf-radial-chart',
      settings: {
        label: 'Bookings by month',
        categoryLabel: 'Month',
        valueLabel: 'Bookings',
        data: months.map(([label, value]) => ({ label, value })),
        summary: 'Bookings are highest in July, four times the number of January.',
      },
      html: '',
    },
    {
      name: 'Calls by hour of the day, large',
      tag: 'cf-radial-chart',
      settings: {
        label: 'Calls by hour of the day',
        size: 'lg',
        color: 4,
        categoryLabel: 'Hour',
        valueLabel: 'Calls',
        data: hours.map((value, i) => ({ label: `${String(i).padStart(2, '0')}:00`, value })),
        summary: 'Most calls come between 08:00 and 16:00.',
      },
      html: '',
    },
    {
      name: 'Two bars for each part of the day',
      tag: 'cf-radial-chart',
      settings: {
        label: 'Visitors by part of the day',
        categoryLabel: 'Time',
        series: [
          { key: 'shop', label: 'Shop' },
          { key: 'cafe', label: 'Cafe' },
        ],
        data: [
          ['06:00', 20, 95],
          ['09:00', 110, 160],
          ['12:00', 180, 240],
          ['15:00', 210, 130],
          ['18:00', 160, 90],
          ['21:00', 40, 60],
        ].map(([label, shop, cafe]) => ({ label: String(label), values: { shop: Number(shop), cafe: Number(cafe) } })),
        summary: 'The cafe is busiest at 12:00, and the shop at 15:00.',
      },
      html: '',
    },
  ],
};
