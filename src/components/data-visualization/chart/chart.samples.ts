import type { Sample } from '../../../../spec-support/sample.ts';

const WAVE = [0, 38, -22, 61, 14, -47, 29, -8, 52, -31, 17, 44, -19, 6];
const day = (n: number): string => `2026-10-${String(n).padStart(2, '0')}`;
const TEAMS = [
  { key: 'records', label: 'Records team', start: 22, rise: 2.1 },
  { key: 'orders', label: 'Orders', start: 18, rise: 2.4 },
  { key: 'storefront', label: 'Storefront', start: 34, rise: 1.7 },
  { key: 'booking', label: 'Booking', start: 9, rise: 2.6 },
  { key: 'platform', label: 'Platform', start: 38, rise: 1.4 },
  { key: 'archive', label: 'Archive', start: 6, rise: 2.9 },
];
const PATCHED = Array.from({ length: 30 }, (_, i) => ({
  label: day(i + 1),
  values: Object.fromEntries(
    TEAMS.map(({ key, start, rise }, k) => [
      key,
      Math.min(99.5, Math.round((start + rise * i + (WAVE.at((i + 3 * k) % WAVE.length) ?? 0) / 12) * 10) / 10),
    ]),
  ),
}));

export const samples: readonly Sample[] = [
  {
    name: 'Bars with a line: spend and budget',
    tag: 'cf-chart',
    settings: {
      label: 'Monthly cloud spend and budget, April to October 2026',
      format: 'currency',
      categoryLabel: 'Month',
      series: [
        { key: 'spend', label: 'Spend', type: 'bar' },
        { key: 'budget', label: 'Budget', type: 'line' },
      ],
      data: [
        { label: 'Apr', values: { spend: 286000, budget: 330000 } },
        { label: 'May', values: { spend: 301500, budget: 330000 } },
        { label: 'Jun', values: { spend: 324800, budget: 330000 } },
        { label: 'Jul', values: { spend: 318200, budget: 360000 } },
        { label: 'Aug', values: { spend: 352600, budget: 360000 } },
        { label: 'Sep', values: { spend: 371900, budget: 360000 } },
        { label: 'Oct', values: { spend: 389400, budget: 360000 } },
      ],
      references: [{ value: 420000, label: 'Yearly limit, by month' }],
      annotations: [{ at: 'Jul', series: 'budget', text: 'New budget year' }],
      summary: 'Spend passed the monthly budget in September and again in October.',
    },
    html: '',
  },
  {
    name: 'Six lines, each in a small chart of its own',
    tag: 'cf-chart',
    settings: {
      type: 'line',
      label: 'Servers patched, October 2026',
      format: 'percent',
      size: 'sm',
      min: 0,
      max: 100,
      series: TEAMS.map(({ key, label }) => ({ key, label })),
      data: PATCHED,
      summary: 'Every team patched more servers through October. Archive started lowest and rose fastest.',
    },
    html: '',
  },
  {
    name: 'A small chart that opens the full one',
    tag: 'cf-chart',
    settings: {
      display: 'spark',
      expandable: true,
      type: 'area',
      label: 'Servers patched by Orders, October 2026',
      format: 'percent',
      max: 100,
      data: PATCHED.map(({ label, values }) => ({ label, value: values['orders'] ?? null })),
    },
    html: '',
  },
];
