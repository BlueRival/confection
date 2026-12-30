import type { Example } from '../../spec-support/sample.ts';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const lastYear = [310, 295, 340, 372, 418, 466, 512, 498, 431, 380, 335, 322];
const thisYear = [328, 320, 361, 410, 472, 548, 603, 581, null, null, null, null];
const temperature = [-4, -2, 3, 8, 14, 19, 22, 21, 16, 9, 3, -2];
const weekday = [12, 8, 5, 4, 6, 14, 38, 82, 140, 162, 171, 158, 133, 149, 155, 147, 126, 98, 72, 54, 41, 33, 25, 17];
const saturday = [24, 19, 14, 9, 7, 8, 12, 21, 38, 57, 74, 88, 96, 92, 84, 78, 71, 66, 62, 58, 55, 49, 41, 33];
const sunday = [31, 27, 20, 13, 9, 7, 9, 13, 22, 35, 47, 58, 66, 64, 59, 54, 50, 47, 45, 43, 38, 30, 22, 16];

export const example: Example = {
  title: 'Lines around a circle',
  group: 'Charts',
  description:
    'The same cycle more than once, such as this year and last year. It is a `radial-chart` with `type="line"`: each line closes from the last part to the first, and breaks where a value is missing.',
  samples: [
    {
      name: 'Energy use by month, this year so far and last year',
      tag: 'cf-radial-chart',
      settings: {
        type: 'line',
        label: 'Energy use by month, in MWh',
        unit: 'MWh',
        categoryLabel: 'Month',
        series: [
          { key: 'now', label: 'This year' },
          { key: 'before', label: 'Last year' },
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
      name: 'One line with values below zero, small',
      tag: 'cf-radial-chart',
      settings: {
        type: 'line',
        label: 'Average temperature by month, in degrees Celsius',
        size: 'sm',
        unit: 'degrees Celsius',
        categoryLabel: 'Month',
        series: [{ key: 'temperature', label: 'Temperature', color: 4 }],
        data: MONTHS.map((label, i) => ({ label, values: { temperature: temperature[i] ?? null } })),
        summary: 'The average is below zero from December to February, and highest in July.',
      },
      html: '',
    },
  ],
};
