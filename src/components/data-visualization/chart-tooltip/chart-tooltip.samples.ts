import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const BILLING = [2310, 2350, 2290, 2420, 2460, 2380, 2510, 2560, 2490, 2620];
const SUPPORT = [1870, 1820, 1910, 1890, 1960, 2010, 1950, 2040, 2090, 2056];
const DAYS: SampleValue = BILLING.map((billing, index) => ({
  date: `2026-10-${String(index + 12)}`,
  values: { billing, support: SUPPORT[index] ?? null },
}));
const FINDINGS: SampleValue = [
  { label: 'Critical', value: 3 },
  { label: 'High', value: 14 },
  { label: 'Medium', value: 41 },
  { label: 'Low', value: 67 },
];
const PROJECTS: SampleValue = [
  ['Storefront', 5200, 14],
  ['Booking', 3100, 9],
  ['Records', 6400, 21],
  ['Billing', 7100, 17],
  ['Search', 1900, 4],
  ['Mobile', 4300, 15],
].map(([label = '', x = 0, y = 0]) => ({ id: label, label, x, y, group: 'live' }));

// A drawing that is no component: four bars, and the tooltip beside the last one.
const HEIGHTS = [44, 58, 71, 108];
const DRAWN = HEIGHTS.map(
  (height, index) =>
    `<rect x="${20 + index * 70}" y="${120 - height}" width="44" height="${height}" style="fill: var(--cf-color-dataviz-categorical-1)"></rect>`,
).join('');

export const samples: readonly Sample[] = [
  {
    name: 'Line chart: point at a day, or press Tab and the arrow keys',
    html: '<cf-line-chart data-inner="spend" label="Daily spend, October 2026" format="currency" summary="Billing spends more than Support every day."></cf-line-chart>',
    inner: {
      spend: {
        series: [
          { key: 'billing', label: 'Billing' },
          { key: 'support', label: 'Support' },
        ],
        data: DAYS,
      },
    },
  },
  {
    name: 'Bar chart and scatter plot: point at a bar or a point, or press Tab and the arrow keys',
    html: `<div class="cf-stack cf-stack--loose"><cf-bar-chart data-inner="findings" label="Open findings by severity" size="sm" category-label="Severity" value-label="Open findings" summary="Most open findings are low severity."></cf-bar-chart><cf-scatter-plot data-inner="projects" label="Open findings and monthly spend by project" size="sm" x-label="Monthly spend" x-format="currency" y-label="Open findings" name-label="Project" summary="Projects with more spend tend to have more open findings."></cf-scatter-plot></div>`,
    inner: { findings: { data: FINDINGS }, projects: { data: PROJECTS, groups: [{ key: 'live', label: 'Live projects' }] } },
  },
  {
    name: 'The markup for a chart that you draw yourself',
    html: `<div style="position: relative; inline-size: 25rem; max-inline-size: 100%"><svg viewBox="0 0 400 130" style="display: block; inline-size: 100%" role="img" aria-label="Bar chart of visits in four weeks">${DRAWN}</svg><div class="cf-chart-tooltip" aria-hidden="true" style="inset-inline-start: 71%; inset-block-start: 0.5rem"><span class="cf-chart-tooltip__value">1,080</span><span class="cf-chart-tooltip__label"><span class="cf-chart-tooltip__key" style="background: var(--cf-color-text-inverse)"></span>Week 4</span></div></div>`,
  },
];
