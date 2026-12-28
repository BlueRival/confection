import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const day = (n: number): string => `2026-10-${String(n).padStart(2, '0')}`;
const WAVE = [0, 38, -22, 61, 14, -47, 29, -8, 52, -31, 17, 44, -19, 6];
const make = (base: number, growth: number, phase: number): number[] =>
  Array.from({ length: 30 }, (_, i) => Math.round(base + growth * i + (WAVE.at((i + phase) % WAVE.length) ?? 0) * 2));
const STOREFRONT = make(2230, 6, 0);
const BOOKING = make(1830, 4, 5);
const RECORDS = make(1620, 9, 9);
const THREE_SERIES: SampleValue = [
  { key: 'storefront', label: 'Storefront' },
  { key: 'booking', label: 'Booking' },
  { key: 'records', label: 'Records team' },
];
const THREE: SampleValue = Array.from({ length: 30 }, (_, i) => ({
  date: day(i + 1),
  values: { storefront: STOREFRONT.at(i) ?? 0, booking: BOOKING.at(i) ?? 0, records: RECORDS.at(i) ?? 0 },
}));
const ONE_SERIES: SampleValue = [{ key: 'storefront', label: 'Storefront' }];
const ONE: SampleValue = Array.from({ length: 30 }, (_, i) => ({ date: day(i + 1), values: { storefront: STOREFRONT.at(i) ?? 0 } }));
const SERVICES: SampleValue = [
  { key: 'compute', label: 'Compute' },
  { key: 'storage', label: 'Storage' },
  { key: 'networking', label: 'Networking' },
  { key: 'analytics', label: 'Analytics' },
  { key: 'other', label: 'Other' },
];
const BY_SERVICE: SampleValue = [
  { label: 'Compute', value: 142300 },
  { label: 'Analytics', value: 96800 },
  { label: 'Storage', value: 41200 },
  { label: 'Networking', value: 18700 },
  { label: 'Other', value: 12400 },
];
const BY_ENVIRONMENT: SampleValue = [
  { label: 'Production', value: 189000 },
  { label: 'Test', value: 64000 },
  { label: 'Development', value: 58000 },
];
const FINDINGS: SampleValue = [
  { label: 'Critical', value: 3 },
  { label: 'High', value: 14 },
  { label: 'Medium', value: 41 },
  { label: 'Low', value: 67 },
];
const BY_TEAM: SampleValue = [
  { label: 'Storefront', values: { compute: 22400, storage: 8100, networking: 3900, analytics: 19800, other: 4080 } },
  { label: 'Booking', values: { compute: 17300, storage: 6400, networking: 2800, analytics: 14100, other: 2890 } },
  { label: 'Records team', values: { compute: 31200, storage: 9800, networking: 4100, analytics: 24600, other: 4210 } },
];
const PERIODS: SampleValue = [
  { value: '7', label: 'Last 7 days' },
  { value: '30', label: 'Last 30 days' },
  { value: '60', label: 'Last 60 days' },
];
const TEAMS: SampleValue = [
  { value: 'all', label: 'All teams' },
  { value: 'storefront', label: 'Storefront' },
  { value: 'booking', label: 'Booking' },
  { value: 'records', label: 'Records team' },
];
const SEVERITIES: SampleValue = [
  { value: 'all', label: 'All severities' },
  { value: 'critical', label: 'Critical' },
  { value: 'high', label: 'High' },
];

const select = (name: string, label: string, hint = ''): string =>
  `<cf-select slot="filters" data-inner="${name}" label="${label}"${hint ? ` hint="${hint}"` : ''}></cf-select>`;
const menu = (title: string, name: string): string =>
  `<cf-dropdown-menu slot="actions" data-inner="${name}" show="icon" variant="tertiary" size="sm" align="end" label="Actions for ${title}"></cf-dropdown-menu>`;
const ACTIONS: SampleValue = [
  { label: 'Download CSV', value: 'csv', icon: 'download' },
  { label: 'View full screen', value: 'fullscreen', icon: 'external' },
];
const card = (heading: string, takeaway: string, chart: string, id: string, eyebrow = 'Last 30 days'): string =>
  `<cf-card><cf-chart-layout eyebrow="${eyebrow}" heading="${heading}" level="3" takeaway="${takeaway}" as-of="October 30, 2026, 6:00 a.m. UTC" source="Billing export">${menu(heading, `${id}-menu`)}${chart}</cf-chart-layout></cf-card>`;
const item = (body: string, wide = false): string => `<cf-chart-page-item${wide ? ' wide' : ''}>${body}</cf-chart-page-item>`;
const menus = (...ids: string[]): Record<string, SampleValue> => Object.fromEntries(ids.map((id) => [`${id}-menu`, { items: ACTIONS }]));

const trend = (tag: 'cf-line-chart' | 'cf-area-chart', name: string): string =>
  `<${tag} data-inner="${name}" label="Daily spend, October 2026" format="currency" summary="Spend rose slowly through October and stayed under the daily budget."></${tag}>`;
const hbar = (name: string): string =>
  `<cf-bar-chart orientation="horizontal" sort="value" data-inner="${name}" label="Spend by service" format="currency" category-label="Service" value-label="Spend, last 30 days" summary="Compute is the largest service."></cf-bar-chart>`;
const donut = (name: string): string =>
  `<cf-pie-chart donut data-inner="${name}" label="Spend by environment" center-label="Spend" format="currency" category-label="Environment" value-label="Spend" summary="Production is the largest environment of 3."></cf-pie-chart>`;
const bar = (name: string): string =>
  `<cf-bar-chart data-inner="${name}" label="Open findings by severity" category-label="Severity" value-label="Open findings" summary="Low severity findings are the most common."></cf-bar-chart>`;
const stacked = (name: string): string =>
  `<cf-bar-chart orientation="horizontal" stacked sort="value" data-inner="${name}" label="Spend by team and service" format="currency" category-label="Team" summary="Compute and analytics are the two largest services for every team."></cf-bar-chart>`;

export const samples: readonly Sample[] = [
  {
    name: 'Filters and five charts',
    tag: 'cf-chart-page',
    settings: {
      eyebrow: 'Budgets and security',
      heading: 'Platform spend and findings',
      statement: 'October 1, 2026 to October 30, 2026, all teams',
      lead: 'Spend and open security findings for the teams on the platform. The filters apply to every chart on this page.',
    },
    html: [
      select('period', 'Period', 'The last day is October 30, 2026.'),
      select('team', 'Team'),
      item(card('Daily spend compared with the budget', 'Daily spend stayed under the daily budget.', trend('cf-line-chart', 'daily'), 'a'), true),
      item(card('Spend by service', 'Compute is the largest service.', hbar('service'), 'b')),
      item(card('Spend by environment', 'Production is 61 percent of spend.', donut('environment'), 'c')),
      item(card('Open findings by severity', '3 critical findings need a fix by November 6, 2026.', bar('findings'), 'd', 'As of October 30, 2026')),
      item(card('Spend by team and service', 'Records team spent the most, mostly on compute.', stacked('team-service'), 'e')),
    ].join(''),
    inner: {
      period: { options: PERIODS, value: '30' },
      team: { options: TEAMS, value: 'all' },
      daily: { series: THREE_SERIES, data: THREE, reference: { value: 2600, label: 'Daily budget' } },
      service: { data: BY_SERVICE },
      environment: { data: BY_ENVIRONMENT },
      findings: { data: FINDINGS },
      'team-service': { series: SERVICES, data: BY_TEAM },
      ...menus('a', 'b', 'c', 'd', 'e'),
    },
  },
  {
    name: 'No filters, two charts',
    tag: 'cf-chart-page',
    settings: { heading: 'Spend by environment', headingLevel: 2, statement: 'September 2026, production and test' },
    html: [
      item(card('Storefront spend', 'Storefront spend grew 6 percent.', trend('cf-area-chart', 'single'), 'f', 'October 2026')),
      item(card('Spend by environment', 'Test is a fifth of spend.', donut('split'), 'g', 'September 2026')),
    ].join(''),
    inner: {
      single: { series: ONE_SERIES, data: ONE },
      split: { data: BY_ENVIRONMENT },
      ...menus('f', 'g'),
    },
  },
  {
    name: 'Custom filters label',
    tag: 'cf-chart-page',
    settings: {
      eyebrow: 'Security',
      heading: 'Open findings',
      lead: 'Findings that are open in the storefront projects.',
      filterLabel: 'Choose what to show',
      statement: 'As of October 30, 2026',
    },
    html: [
      select('severity', 'Severity'),
      item(card('Findings by severity', '125 findings are open.', bar('open'), 'h', 'As of October 30, 2026'), true),
    ].join(''),
    inner: { severity: { options: SEVERITIES, value: 'all' }, open: { data: FINDINGS }, ...menus('h') },
  },
];
