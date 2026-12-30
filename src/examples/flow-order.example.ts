import type { Example, Sample } from '../../spec-support/sample.ts';

const MOVES: [string, string, number][] = [
  ['Free', 'Free', 3100],
  ['Free', 'Basic', 820],
  ['Free', 'Left', 640],
  ['Team', 'Team', 720],
  ['Team', 'Basic', 60],
  ['Basic', 'Basic', 1650],
  ['Basic', 'Team', 310],
  ['Basic', 'Left', 210],
];
const PLANS = ['Team', 'Basic', 'Free'];

const flows = (name: string, summary: string, order: string[][]): Sample => ({
  name,
  tag: 'cf-alluvial-chart',
  settings: {
    label: 'Customers by plan, January to February 2026',
    stages: ['January', 'February'],
    valueLabel: 'Customers',
    data: MOVES.map(([from, to, value]) => ({ stage: 1, from, to, value })),
    order,
    summary,
  },
  html: '',
});

export const example: Example = {
  title: 'Order of the items in each stage',
  group: 'Charts',
  description:
    'The same flows with and without a stated order. The setting `order` of `alluvial-chart` holds one list of names for each stage, from the top. A stage without a list takes the order that the chart finds.',
  samples: [
    flows('The order that the chart finds', 'Without a stated order, the items stand as the data names them.', []),
    flows('Every stage in a stated order', 'The Team plan is at the top in both months, and customers who left are at the bottom.', [
      PLANS,
      [...PLANS, 'Left'],
    ]),
    flows('Only the second stage in a stated order', 'Customers who left are at the top of February.', [[], ['Left']]),
  ],
};
