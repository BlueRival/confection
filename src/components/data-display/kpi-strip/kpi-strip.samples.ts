import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const ITEMS: SampleValue = [
  { label: 'Active projects', value: '128', direction: 'increase', sentiment: 'positive', delta: '6', context: 'vs last month' },
  { label: 'Monthly spend', value: '$41,200', direction: 'increase', sentiment: 'negative', delta: '4.2%', context: 'vs last month' },
  { label: 'Open requests', value: '17', direction: 'decrease', sentiment: 'positive', delta: '3', context: 'vs last week' },
  { label: 'Uptime', value: '99.97', unit: '%', direction: 'none' },
];

export const samples: readonly Sample[] = [
  { name: 'Entries as a setting', tag: 'bx-kpi-strip', settings: { period: 'November 2026', items: ITEMS }, html: '' },
  { name: 'Stat blocks as content', tag: 'bx-kpi-strip', settings: { period: 'Last 7 days' }, html: '<bx-stat-block label="Requests" value="1,204"></bx-stat-block><bx-stat-block label="Errors" value="12" direction="decrease" sentiment="positive" delta="5"></bx-stat-block><bx-stat-block label="Median time" value="240" unit="ms"></bx-stat-block>' },
  { name: 'Large blocks with links', tag: 'bx-kpi-strip', settings: { period: 'Q4 2026', items: [{ label: 'Revenue', value: '$2.1M', size: 'large', href: '#revenue', direction: 'increase', sentiment: 'positive', delta: '9%' }, { label: 'Costs', value: '$1.4M', size: 'large', href: '#costs', direction: 'increase', sentiment: 'negative', delta: '2%' }] }, html: '' },
];
