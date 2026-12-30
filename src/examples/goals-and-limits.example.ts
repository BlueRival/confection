import type { Example } from '../../spec-support/sample.ts';

const WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const rows = (values: readonly number[]): { label: string; value: number }[] => values.map((value, i) => ({ label: WEEK.at(i) ?? '', value }));

export const example: Example = {
  title: 'Goals and limits',
  group: 'Charts',
  description:
    'A line across a chart that shows a goal, a limit, or an average to compare the values with. Every chart takes such lines in the same way, in the setting `references`: each has a value, a label, and one of the looks `target` and `threshold`. A chart with two axes of values also takes the `axis` that the value is on.',
  samples: [
    {
      name: 'A goal in a bar chart',
      tag: 'cf-chart',
      settings: {
        label: 'Orders each day',
        categoryLabel: 'Day',
        data: rows([420, 510, 480, 610, 570]),
        references: [{ value: 500, label: 'Goal', variant: 'target' }],
        summary: 'Three of the five days reached the goal of 500 orders.',
      },
      html: '',
    },
    {
      name: 'A limit and an average in a line chart',
      tag: 'cf-chart',
      settings: {
        type: 'line',
        label: 'Response time each day',
        unit: 'ms',
        categoryLabel: 'Day',
        series: [{ key: 'time', label: 'Response time' }],
        data: rows([212, 236, 298, 251, 224]).map(({ label, value }) => ({ label, values: { time: value } })),
        references: [
          { value: 320, label: 'Limit', variant: 'threshold' },
          { value: 244, label: 'Average' },
        ],
        summary: 'The response time stayed under the limit of 320 ms on every day.',
      },
      html: '',
    },
    {
      name: 'A limit on each axis of a scatter plot',
      tag: 'cf-scatter-plot',
      settings: {
        label: 'Cost and use of each service',
        xLabel: 'Requests per second',
        yLabel: 'Cost per day',
        yFormat: 'currency',
        data: [
          { label: 'Search', x: 120, y: 340 },
          { label: 'Billing', x: 35, y: 410 },
          { label: 'Reports', x: 18, y: 120 },
          { label: 'Sign-in', x: 160, y: 180 },
          { label: 'Mail', x: 74, y: 90 },
        ],
        references: [
          { value: 300, label: 'Daily budget', axis: 'y', variant: 'threshold' },
          { value: 50, label: 'Low use', axis: 'x' },
        ],
        summary: 'Billing costs more than its budget and is used little.',
      },
      html: '',
    },
  ],
};
