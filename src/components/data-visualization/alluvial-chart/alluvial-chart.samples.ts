import type { Sample } from '../../../../spec-support/sample.ts';

const BUDGET: [string, string, number][] = [
  ['Property tax', 'General fund', 412000],
  ['Sales tax', 'General fund', 268000],
  ['Grants', 'Projects fund', 145000],
  ['Permit fees', 'General fund', 61000],
  ['Permit fees', 'Projects fund', 24000],
  ['Donations', 'Projects fund', 900],
  ['General fund', 'Schools', 318000],
  ['General fund', 'Public safety', 226000],
  ['General fund', 'Parks', 109000],
  ['General fund', 'Offices', 88000],
  ['Projects fund', 'Roads', 121000],
  ['Projects fund', 'Parks', 48900],
];
const MOVES: [number, string, string, number][] = [
  [1, 'Free', 'Free', 3100],
  [1, 'Free', 'Basic', 820],
  [1, 'Free', 'Team', 90],
  [1, 'Basic', 'Basic', 1650],
  [1, 'Basic', 'Team', 310],
  [1, 'Basic', 'Free', 140],
  [1, 'Team', 'Team', 720],
  [1, 'Team', 'Basic', 60],
  [2, 'Free', 'Free', 2700],
  [2, 'Free', 'Basic', 540],
  [2, 'Basic', 'Basic', 2090],
  [2, 'Basic', 'Team', 380],
  [2, 'Basic', 'Free', 60],
  [2, 'Team', 'Team', 1080],
  [2, 'Team', 'Basic', 40],
];

export const samples: readonly Sample[] = [
  {
    name: 'Where a budget goes',
    tag: 'cf-alluvial-chart',
    settings: {
      label: 'Budget by source and use, 2026',
      format: 'currency',
      size: 'lg',
      stages: ['Source', 'Fund', 'Use'],
      data: BUDGET.map(([from, to, value]) => ({ from, to, value })),
      summary: 'Schools take $318,000 of the $910,900, more than any other use.',
    },
    html: '',
  },
  {
    name: 'How customers move between plans',
    tag: 'cf-alluvial-chart',
    settings: {
      label: 'Customers by plan, January to March 2026',
      stages: ['January', 'February', 'March'],
      valueLabel: 'Customers',
      data: MOVES.map(([stage, from, to, value]) => ({ stage, from, to, value })),
      summary: 'The Team plan grew from 780 to 1,460 customers, most of them from Basic.',
    },
    html: '',
  },
  {
    name: 'Two stages without names, small',
    tag: 'cf-alluvial-chart',
    settings: {
      label: 'Support requests by channel and team, October 2026',
      size: 'sm',
      hideTable: true,
      data: [
        { from: 'Email', to: 'Billing', value: 420 },
        { from: 'Email', to: 'Technical', value: 260 },
        { from: 'Chat', to: 'Technical', value: 510 },
        { from: 'Phone', to: 'Billing', value: 130 },
      ],
      summary: 'Chat brings two thirds of the technical requests.',
    },
    html: '',
  },
];
