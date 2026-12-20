import type { Sample } from '../../../../spec-support/sample.ts';

const TABLE =
  '<table><thead><tr><th scope="col">Month</th><th scope="col">Spend</th></tr></thead><tbody><tr><td>August</td><td>$43,880</td></tr><tr><td>September</td><td>$44,530</td></tr><tr><td>October</td><td>$47,120</td></tr></tbody></table>';

export const samples: readonly Sample[] = [
  { name: 'Last 30 days with data', tag: 'cf-period-selection', settings: { period: 'last30', today: '2026-10-30' }, html: TABLE },
  {
    name: 'This fiscal year',
    tag: 'cf-period-selection',
    settings: { period: 'fiscal', today: '2026-10-30', label: 'Cloud spend period', headingLevel: 3 },
    html: '<p>Spend is shown for the fiscal year to date.</p>',
  },
  {
    name: 'Custom range',
    tag: 'cf-period-selection',
    settings: { period: 'custom', from: '08/15/2026', to: '10/15/2026', today: '2026-10-30' },
    html: TABLE,
  },
];
