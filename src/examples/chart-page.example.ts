import type { Example } from '../../spec-support/sample.ts';

const day = (n: number): string => `2026-10-${String(n).padStart(2, '0')}`;
const WAVE = [0, 38, -22, 61, 14, -47, 29, -8, 52, -31, 17, 44, -19, 6];
const make = (base: number, growth: number, phase: number): number[] =>
  Array.from({ length: 30 }, (_, i) => Math.round(base + growth * i + (WAVE.at((i + phase) % WAVE.length) ?? 0) * 2));
const STOREFRONT = make(2230, 6, 0);
const BOOKING = make(1830, 4, 5);
const RECORDS = make(1620, 9, 9);
const SERIES = [
  { key: 'storefront', label: 'Storefront' },
  { key: 'booking', label: 'Booking' },
  { key: 'records', label: 'Records team' },
];
const DAILY = Array.from({ length: 30 }, (_, i) => ({
  label: day(i + 1),
  values: { storefront: STOREFRONT.at(i) ?? 0, booking: BOOKING.at(i) ?? 0, records: RECORDS.at(i) ?? 0 },
}));
const BY_SERVICE = [
  { label: 'Compute', value: 142300 },
  { label: 'Analytics', value: 96800 },
  { label: 'Storage', value: 41200 },
  { label: 'Networking', value: 18700 },
  { label: 'Other', value: 12400 },
];
const BY_ENVIRONMENT = [
  { label: 'Production', value: 189000 },
  { label: 'Test', value: 64000 },
  { label: 'Development', value: 58000 },
];
const PERIODS = [
  { value: '7', label: 'Last 7 days' },
  { value: '30', label: 'Last 30 days' },
  { value: '60', label: 'Last 60 days' },
];
const TEAMS = [
  { value: 'all', label: 'All teams' },
  { value: 'storefront', label: 'Storefront' },
  { value: 'booking', label: 'Booking' },
];
const card = (heading: string, takeaway: string, chart: string, eyebrow = 'Last 30 days'): string =>
  `<cf-card><cf-chart-layout eyebrow="${eyebrow}" heading="${heading}" level="2" takeaway="${takeaway}" as-of="October 30, 2026, 6:00 a.m. UTC" source="Billing export">${chart}</cf-chart-layout></cf-card>`;
const TREND = card(
  'Daily spend compared with the budget',
  'Daily spend stayed under the daily budget.',
  '<cf-line-chart data-inner="daily" label="Daily spend, October 2026" format="currency" summary="Spend rose slowly through October and stayed under the daily budget."></cf-line-chart>',
);
const SERVICE = card(
  'Spend by service',
  'Compute is the largest service.',
  '<cf-bar-chart orientation="horizontal" sort="value" data-inner="service" label="Spend by service" format="currency" category-label="Service" value-label="Spend, last 30 days" summary="Compute is the largest service."></cf-bar-chart>',
);
const ENVIRONMENT = card(
  'Spend by environment',
  'Production is 61 percent of spend.',
  '<cf-pie-chart donut data-inner="environment" label="Spend by environment" center-label="Spend" format="currency" category-label="Environment" value-label="Spend" summary="Production is the largest environment of 3."></cf-pie-chart>',
);
const header = (heading: string, lead: string): string => `<header class="cf-stack cf-stack--tight">
    <p class="cf-eyebrow-label">Budgets and security</p>
    <h1 class="cf-page-title">${heading}</h1>
    <p class="cf-lead-paragraph">${lead}</p>
  </header>`;

export const example: Example = {
  title: 'Chart page',
  group: 'Pages',
  description:
    'Several charts of one subject under shared filters. Under the `page-title` and a `lead-paragraph`, a `cluster` holds the filters, two or three `select`s that apply to every chart. A line with `role="status"` says which period and scope the charts show, so that a screen reader hears it when a filter changes. Each chart is a `card` with one `chart-layout`: the heading, the one thing to take from the chart, the chart, the source and the time of the data. The charts stand in a `grid` of two columns, and a chart of a trend over time takes a row of its own. Show at most six charts on a page.',
  samples: [
    {
      name: 'Filters and three charts',
      html: `<div class="cf-stack">
  ${header('Platform spend', 'Spend of the teams on the platform. The filters apply to every chart on this page.')}
  <div class="cf-cluster cf-cluster--bottom" role="group" aria-label="Filter the charts">
    <cf-select data-inner="period" label="Period"></cf-select>
    <cf-select data-inner="team" label="Team"></cf-select>
  </div>
  <p class="cf-label-text" role="status">October 1, 2026 to October 30, 2026, all teams</p>
  ${TREND}
  <div class="cf-grid cf-grid--cols-2">${SERVICE}${ENVIRONMENT}</div>
</div>`,
      inner: {
        period: { options: PERIODS, value: '30' },
        team: { options: TEAMS, value: 'all' },
        daily: { series: SERIES, data: DAILY, references: [{ value: 2600, label: 'Daily budget' }] },
        service: { data: BY_SERVICE },
        environment: { data: BY_ENVIRONMENT },
      },
    },
    {
      name: 'Two charts without filters',
      html: `<div class="cf-stack">
  ${header('Spend by service and environment', 'September 2026, production and test.')}
  <div class="cf-grid cf-grid--cols-2">${SERVICE}${ENVIRONMENT}</div>
</div>`,
      inner: { service: { data: BY_SERVICE }, environment: { data: BY_ENVIRONMENT } },
    },
  ],
};
