import type { Example } from '../../spec-support/sample.ts';

const DAILY = [2840, 2910, 1620, 1580, 2980, 3040, 3010, 3120, 3090, 1710, 1650, 3180, 3260, 4860].map((value, i) => ({
  label: `2026-10-${String(i + 1).padStart(2, '0')}`,
  value,
}));

export const example: Example = {
  title: 'Bar charts',
  group: 'Charts',
  description:
    'Bars to compare one measure over days, two measures side by side, and the parts of a whole. All three are a `chart`. A row holds one value, or one for each entry of `series`. `stacked` puts the parts in one bar, and `orientation="horizontal"` draws the bars from left to right, which gives long names room.',
  samples: [
    {
      name: 'Daily spend with a budget line and a note',
      tag: 'cf-chart',
      settings: {
        label: 'Daily cloud spend, October 2026',
        format: 'currency',
        data: DAILY,
        valueLabel: 'Spend',
        references: [{ value: 4000, label: 'Daily budget' }],
        annotations: [{ at: '2026-10-14', text: 'Data backfill' }],
        summary: 'Spend dips on weekends and passed the budget of $4,000 once, on October 14.',
      },
      html: '',
    },
    {
      name: 'Bars side by side: budget and actual spend',
      tag: 'cf-chart',
      settings: {
        label: 'Budget and actual spend by team, October 2026',
        format: 'currency',
        size: 'lg',
        categoryLabel: 'Team',
        series: [
          { key: 'budget', label: 'Budget' },
          { key: 'actual', label: 'Actual' },
        ],
        data: [
          { label: 'Records team', values: { budget: 62000, actual: 58280 } },
          { label: 'Orders', values: { budget: 48000, actual: 43490 } },
          { label: 'Storefront', values: { budget: 70000, actual: 73910 } },
          { label: 'Booking', values: { budget: 34000, actual: 29890 } },
          { label: 'Platform', values: { budget: 26000, actual: 24010 } },
        ],
        annotations: [{ at: 'Storefront', series: 'actual', text: 'Extra machines for the sale' }],
        summary: 'Storefront spent $3,910 over budget. The other 4 teams stayed under budget.',
      },
      html: '',
    },
    {
      name: 'Horizontal stacked bars: findings by severity, largest first',
      tag: 'cf-chart',
      settings: {
        label: 'Open findings by team and severity',
        size: 'sm',
        orientation: 'horizontal',
        stacked: true,
        sort: 'value',
        categoryLabel: 'Team',
        series: [
          { key: 'critical', label: 'Critical', color: 'severity-critical' },
          { key: 'high', label: 'High', color: 'severity-high' },
          { key: 'medium', label: 'Medium', color: 'severity-medium' },
          { key: 'low', label: 'Low', color: 'severity-low' },
        ],
        data: [
          { label: 'Records team', values: { critical: 9, high: 31, medium: 58, low: 72 } },
          { label: 'Orders', values: { critical: 6, high: 25, medium: 53, low: 72 } },
          { label: 'Storefront', values: { critical: 12, high: 38, medium: 61, low: 80 } },
          { label: 'Booking', values: { critical: 3, high: 15, medium: 42, low: 67 } },
        ],
        summary: 'Storefront has the most open findings, 191, and the most critical ones, 12.',
      },
      html: '',
    },
  ],
};
