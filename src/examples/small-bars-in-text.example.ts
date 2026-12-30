import type { Example } from '../../spec-support/sample.ts';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const named = (labels: string[], values: Array<number | null>) => values.map((value, i) => ({ label: labels.at(i) ?? '', value }));

export const example: Example = {
  title: 'Small bars in text',
  group: 'Charts',
  description:
    'A few values as small bars beside a number, such as the last seven days. It is a `chart` with `display="spark"`. `emphasizeLast` draws every bar but the last in a quiet color, and a value below zero hangs under the line.',
  samples: [
    {
      name: 'Failed sign-ins, last 7 days',
      tag: 'cf-chart',
      settings: { display: 'spark', label: 'Failed sign-ins, last 7 days', format: 'number', data: named(DAYS, [12, 9, 14, 7, 11, 3, 4]) },
      html: '',
    },
    {
      name: 'Spend, last bar emphasized',
      tag: 'cf-chart',
      settings: {
        display: 'spark',
        label: 'Spend, last 7 days',
        format: 'currency',
        color: 2,
        emphasizeLast: true,
        data: named(DAYS, [2210, 2290, 2340, 2260, 2410, 1480, 1390]),
      },
      html: '',
    },
    {
      name: 'Budget change by month, with a gap',
      tag: 'cf-chart',
      settings: {
        display: 'spark',
        label: 'Budget change by month',
        format: 'percent',
        color: 4,
        data: named(['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'], [3.1, 5.4, -2.2, null, -4.6, 2.7]),
      },
      html: '',
    },
  ],
};
