import type { Sample } from '../../../../spec-support/sample.ts';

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

export const samples: readonly Sample[] = [
  {
    name: 'Bookings by month',
    tag: 'cf-radial-bar-chart',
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
    tag: 'cf-radial-bar-chart',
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
    name: 'Visits by day of the week, one day with no data, small',
    tag: 'cf-radial-bar-chart',
    settings: {
      label: 'Visits by day of the week',
      size: 'sm',
      color: 2,
      categoryLabel: 'Day',
      valueLabel: 'Visits',
      data: [
        { label: 'Monday', value: 3200 },
        { label: 'Tuesday', value: 3900 },
        { label: 'Wednesday', value: 4100 },
        { label: 'Thursday', value: 3700 },
        { label: 'Friday', value: 2800 },
        { label: 'Saturday', value: 1100 },
        { label: 'Sunday', value: null },
      ],
      summary: 'Visits are highest on Wednesday. Sunday has no data.',
    },
    html: '',
  },
];
