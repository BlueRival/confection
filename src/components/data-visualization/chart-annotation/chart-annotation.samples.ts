import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const TEAMS: SampleValue = [
  { label: 'Records', value: 58280 },
  { label: 'Storefront', value: 43490 },
  { label: 'Billing', value: 73910 },
  { label: 'Support', value: 29890 },
];
const VISITS: SampleValue = [410, 430, 425, 440, 435, 690, 640, 610, 595, 600].map((visits, index) => ({
  date: `2026-10-${String(index + 12)}`,
  values: { visits },
}));
const PROJECTS: SampleValue = [
  ['Storefront', 5200, 14],
  ['Booking', 3100, 9],
  ['Records', 6400, 31],
  ['Billing', 7100, 17],
  ['Search', 1900, 4],
  ['Mobile', 4300, 11],
].map(([label = '', x = 0, y = 0]) => ({ id: label, label, x, y, group: 'live' }));

export const samples: readonly Sample[] = [
  {
    name: 'On a category',
    html: '<cf-bar-chart data-inner="spend" label="Spend by team, October 2026" format="currency" category-label="Team" value-label="Spend" summary="Billing spent the most in October."></cf-bar-chart>',
    inner: { spend: { data: TEAMS, annotations: [{ label: 'Billing', text: 'Loaded two years of old bills' }] } },
  },
  {
    name: 'On a date',
    html: '<cf-line-chart data-inner="visits" label="Visits a day, October 2026" summary="Visits rose by half on October 17 and stayed high."></cf-line-chart>',
    inner: {
      visits: { series: [{ key: 'visits', label: 'Visits' }], data: VISITS, annotations: [{ date: '2026-10-17', text: 'New booking page' }] },
    },
  },
  {
    name: 'On a point',
    html: '<cf-scatter-plot data-inner="projects" label="Open findings and monthly spend by project" x-label="Monthly spend" x-format="currency" y-label="Open findings" name-label="Project" summary="Records has twice as many findings as its spend suggests."></cf-scatter-plot>',
    inner: {
      projects: {
        data: PROJECTS,
        groups: [{ key: 'live', label: 'Live projects' }],
        annotations: [{ id: 'Records', text: 'Most findings: 31, after the summer launch' }],
      },
    },
  },
];
