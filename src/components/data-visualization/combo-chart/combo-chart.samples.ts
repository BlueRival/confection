import type { Sample } from '../../../../spec-support/sample.ts';

const rows = (list: [string, number, number][], a: string, b: string): { label: string; values: Record<string, number> }[] =>
  list.map(([label, x, y]) => ({ label, values: { [a]: x, [b]: y } }));

export const samples: readonly Sample[] = [
  {
    name: 'Spend bars with a budget line',
    tag: 'cf-combo-chart',
    settings: {
      label: 'Monthly cloud spend and budget, April to October 2026',
      format: 'currency',
      categoryLabel: 'Month',
      series: [
        { key: 'spend', label: 'Spend', type: 'bar' },
        { key: 'budget', label: 'Budget', type: 'line' },
      ],
      data: rows(
        [
          ['Apr', 286000, 330000],
          ['May', 301500, 330000],
          ['Jun', 324800, 330000],
          ['Jul', 318200, 360000],
          ['Aug', 352600, 360000],
          ['Sep', 371900, 360000],
          ['Oct', 389400, 360000],
        ],
        'spend',
        'budget',
      ),
      annotations: [{ label: 'Jul', series: 'budget', text: 'New budget year' }],
      summary: 'Spend passed the monthly budget in September and again in October.',
    },
    html: '',
  },
  {
    name: 'Findings opened and closed, large',
    tag: 'cf-combo-chart',
    settings: {
      label: 'Security findings opened and closed each month, 2026',
      format: 'number',
      size: 'lg',
      categoryLabel: 'Month',
      series: [
        { key: 'opened', label: 'Opened', type: 'bar', slot: 3 },
        { key: 'closed', label: 'Closed', type: 'line', slot: 2 },
      ],
      data: rows(
        [
          ['May', 64, 41],
          ['Jun', 58, 52],
          ['Jul', 71, 66],
          ['Aug', 49, 63],
          ['Sep', 52, 74],
          ['Oct', 47, 69],
        ],
        'opened',
        'closed',
      ),
      summary: 'From August on, more findings were closed than opened each month.',
    },
    html: '',
  },
  {
    name: 'Visits and sign-ups, small',
    tag: 'cf-combo-chart',
    settings: {
      label: 'Visits and sign-ups by quarter, in thousands',
      format: 'number',
      size: 'sm',
      hideTable: true,
      categoryLabel: 'Quarter',
      series: [
        { key: 'visits', label: 'Visits (thousands)', type: 'bar' },
        { key: 'signups', label: 'Sign-ups (thousands)', type: 'line' },
      ],
      data: rows(
        [
          ['Q1', 120, 48],
          ['Q2', 135, 61],
          ['Q3', 150, 55],
          ['Q4', 182, 92],
        ],
        'visits',
        'signups',
      ),
      summary: 'Visits grew every quarter. Sign-ups fell in Q3 and were highest in Q4.',
    },
    html: '',
  },
];
