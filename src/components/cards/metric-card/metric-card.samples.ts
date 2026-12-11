import type { Sample } from '../../../../spec-support/sample.ts';

const CHART = '<svg slot="chart" viewBox="0 0 120 32" role="img" aria-label="Spend rose through October"><path d="M0 26 L20 22 L40 24 L60 15 L80 17 L100 8 L120 6" style="fill: none; stroke: var(--bx-color-dataviz-categorical-1); stroke-width: 2"></path></svg>';

export const samples: readonly Sample[] = [
  { name: 'A rise that is bad, with a chart and a link', tag: 'bx-metric-card', settings: { label: 'Spend this month', value: '$68,400', delta: '8.2%', direction: 'increase', sentiment: 'negative', context: 'compared with September', href: '#cost-report', linkText: 'View the cost report' }, html: CHART },
  { name: 'A fall that is good, accent', tag: 'bx-metric-card', settings: { variant: 'accent', label: 'Open findings', value: '42', delta: '11', direction: 'decrease', sentiment: 'positive', context: 'since last week' }, html: '' },
  { name: 'No change, subtle', tag: 'bx-metric-card', settings: { variant: 'subtle', label: 'Active projects', value: '214', context: 'as of October 31, 2026' }, html: '' },
];
