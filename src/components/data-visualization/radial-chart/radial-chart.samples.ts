import type { Sample } from '../../../../spec-support/sample.ts';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const lastYear = [310, 295, 340, 372, 418, 466, 512, 498, 431, 380, 335, 322];
const thisYear = [328, 320, 361, 410, 472, 548, 603, 581, null, null, null, null];
const weekday = [12, 8, 5, 4, 6, 14, 38, 82, 140, 162, 171, 158, 133, 149, 155, 147, 126, 98, 72, 54, 41, 33, 25, 17];
const saturday = [24, 19, 14, 9, 7, 8, 12, 21, 38, 57, 74, 88, 96, 92, 84, 78, 71, 66, 62, 58, 55, 49, 41, 33];
const sunday = [31, 27, 20, 13, 9, 7, 9, 13, 22, 35, 47, 58, 66, 64, 59, 54, 50, 47, 45, 43, 38, 30, 22, 16];

export const samples: readonly Sample[] = [
  {
    name: 'Energy use by month: this year as bars, last year as a line',
    tag: 'cf-radial-chart',
    settings: {
      label: 'Energy use by month, in MWh',
      unit: 'MWh',
      categoryLabel: 'Month',
      series: [
        { key: 'now', label: 'This year', type: 'bar' },
        { key: 'before', label: 'Last year', type: 'line' },
      ],
      data: MONTHS.map((label, i) => ({ label, values: { now: thisYear[i] ?? null, before: lastYear[i] ?? null } })),
      summary: 'Every month of this year so far used more energy than the same month of last year.',
    },
    html: '',
  },
  {
    name: 'Calls by hour of the day, three kinds of day, large',
    tag: 'cf-radial-chart',
    settings: {
      type: 'line',
      label: 'Calls by hour of the day',
      size: 'lg',
      categoryLabel: 'Hour',
      series: [
        { key: 'weekday', label: 'Weekdays' },
        { key: 'saturday', label: 'Saturday' },
        { key: 'sunday', label: 'Sunday' },
      ],
      data: weekday.map((value, i) => ({
        label: `${String(i).padStart(2, '0')}:00`,
        values: { weekday: value, saturday: saturday[i] ?? null, sunday: sunday[i] ?? null },
      })),
      summary: 'Weekday calls start at 07:00. Weekend calls start later and last into the evening.',
    },
    html: '',
  },
  {
    name: 'Visits by day of the week, one day with no data, small',
    tag: 'cf-radial-chart',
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
