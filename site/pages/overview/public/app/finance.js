// The money: revenue, cost, and what a parcel costs on its way.
import { hubs } from './data.js';
import { chartCard, el, grid, screenTitle } from './dom.js';

const MONTHS = ['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'];
const monthly = () =>
  chartCard(
    { eyebrow: 'May to October', heading: 'Revenue and cost', takeaway: 'Revenue grew faster than cost in every month since July.' },
    el('cf-combo-chart', {
      label: 'Revenue and cost by month, in million dollars',
      format: 'currency',
      categoryLabel: 'Month',
      series: [
        { key: 'revenue', label: 'Revenue', type: 'bar' },
        { key: 'cost', label: 'Cost', type: 'line' },
      ],
      data: [312, 318, 326, 341, 352, 374].map((revenue, index) => ({
        label: MONTHS[index],
        values: { revenue: revenue * 1e6, cost: [281, 288, 291, 297, 303, 316][index] * 1e6 },
      })),
    }),
  );

const bridge = () =>
  chartCard(
    { eyebrow: 'October', heading: 'From revenue to profit', takeaway: 'Drivers and fuel take almost two thirds of the revenue.' },
    el('cf-waterfall-chart', {
      label: 'From revenue to profit, October 2026',
      format: 'currency',
      categoryLabel: 'Step',
      data: [
        { label: 'Revenue', value: 374e6, total: true },
        { label: 'Drivers', value: -168e6 },
        { label: 'Fuel', value: -72e6 },
        { label: 'Hubs', value: -51e6 },
        { label: 'Claims', value: -25e6 },
        { label: 'Profit', total: true },
      ],
    }),
  );

const costs = () =>
  chartCard(
    { eyebrow: 'October', heading: 'Cost by hub', takeaway: 'Los Angeles costs the most, and drivers are the largest part in every hub.' },
    el('cf-treemap', {
      label: 'Cost by hub and kind, October 2026',
      format: 'currency',
      itemLabel: 'Hub and kind',
      valueLabel: 'Cost',
      data: hubs.map(({ name }, index) => {
        const size = [31, 52, 44, 58, 76, 55][index] * 1e6;
        return {
          label: name,
          children: [
            ['Drivers', 0.53],
            ['Fuel', 0.23],
            ['Building', 0.16],
            ['Claims', 0.08],
          ].map(([label, part]) => ({ label, value: Math.round(size * part) })),
        };
      }),
    }),
  );

const hubScores = () =>
  chartCard(
    { eyebrow: 'October', heading: 'Denver against the network', takeaway: 'Denver is strong on claims and safety, and behind on time.' },
    el('cf-radar-chart', {
      label: 'Scores of the Denver hub and of all hubs',
      max: 100,
      categoryLabel: 'Score',
      series: [
        { key: 'denver', label: 'Denver' },
        { key: 'all', label: 'All hubs' },
      ],
      data: [
        ['On time', 71, 88],
        ['Claims', 93, 84],
        ['Safety', 95, 90],
        ['Cost', 76, 80],
        ['Customers', 82, 86],
      ].map(([label, denver, all]) => ({ label, values: { denver, all } })),
    }),
  );

export const finance = () => [
  screenTitle('Finance', 'October brought $374 million in revenue and $58 million in profit.'),
  el(
    'div',
    { class: 'app-grid app-grid--thirds' },
    el(
      'cf-card',
      {},
      el('cf-stat-block', { label: 'Revenue', value: '$374M', delta: '6.3%', direction: 'increase', sentiment: 'positive', context: 'vs September' }),
    ),
    el(
      'cf-card',
      {},
      el('cf-stat-block', {
        label: 'Cost of a parcel',
        value: '$11.70',
        delta: '$0.22',
        direction: 'decrease',
        sentiment: 'positive',
        context: 'vs September',
      }),
    ),
    el(
      'cf-card',
      {},
      el('cf-stat-block', { label: 'Claims', value: '$25M', delta: '2.1%', direction: 'increase', sentiment: 'negative', context: 'vs September' }),
    ),
  ),
  grid('halves', monthly(), bridge()),
  grid('halves', costs(), hubScores()),
];
