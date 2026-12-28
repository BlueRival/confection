import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const WAVE = [0, 38, -22, 61, 14, -47, 29, -8, 52, -31, 17, 44, -19, 6];
const make = (base: number, growth: number, phase: number): number[] =>
  Array.from({ length: 30 }, (_, i) => Math.round(base + growth * i + (WAVE.at((i + phase) % WAVE.length) ?? 0) * 2));
const STOREFRONT = make(2230, 6, 0);
const BOOKING = make(1830, 4, 5);
const RECORDS = make(1620, 9, 9);
const SERIES: SampleValue = [
  { key: 'storefront', label: 'Storefront' },
  { key: 'booking', label: 'Booking' },
  { key: 'records', label: 'Records team' },
];
const DATA: SampleValue = Array.from({ length: 30 }, (_, i) => ({
  date: `2026-10-${String(i + 1).padStart(2, '0')}`,
  values: { storefront: STOREFRONT.at(i) ?? 0, booking: BOOKING.at(i) ?? 0, records: RECORDS.at(i) ?? 0 },
}));
const FINDINGS: SampleValue = [
  { label: 'Critical', value: 3 },
  { label: 'High', value: 14 },
  { label: 'Medium', value: 41 },
  { label: 'Low', value: 67 },
];
const SESSIONS: SampleValue = ['Oct 17', 'Oct 18', 'Oct 19', 'Oct 20', 'Oct 21', 'Oct 22', 'Oct 23', 'Oct 24'].map((label, i) => ({
  label,
  value: [460, 410, 1210, 1340, 1380, 1425, 1390, 470].at(i) ?? 0,
}));
const ACTIONS: SampleValue = [
  { label: 'Download CSV', value: 'csv', icon: 'download' },
  { label: 'View full screen', value: 'fullscreen', icon: 'external' },
];
const menu = (title: string): string =>
  `<cf-dropdown-menu slot="actions" data-inner="menu" show="icon" variant="tertiary" size="sm" align="end" label="Actions for ${title}"></cf-dropdown-menu>`;

export const samples: readonly Sample[] = [
  {
    name: 'Line chart with an actions menu',
    tag: 'cf-chart-layout',
    settings: {
      eyebrow: 'October 2026',
      heading: 'Daily cloud spend by team',
      takeaway: 'Records team spend grew fastest and no team passed the $2,600 daily budget.',
      asOf: 'October 30, 2026, 6:00 a.m. UTC',
      source: 'Billing export',
    },
    html:
      menu('Daily cloud spend by team') +
      '<cf-line-chart data-inner="spend" label="Daily spend, October 2026" format="currency" summary="Storefront spent the most each day. Records team spend grew fastest."></cf-line-chart>',
    inner: { menu: { items: ACTIONS }, spend: { series: SERIES, data: DATA, reference: { value: 2600, label: 'Daily budget' } } },
  },
  {
    name: 'Bar chart without an eyebrow, level 2',
    tag: 'cf-chart-layout',
    settings: {
      heading: 'Open security findings by severity',
      level: 2,
      takeaway: '3 critical findings need a fix by November 6, 2026.',
      asOf: 'October 30, 2026, 6:00 a.m. UTC',
      source: 'Security scanner',
    },
    html:
      menu('Open security findings by severity') +
      '<cf-bar-chart data-inner="findings" label="Open findings by severity" category-label="Severity" value-label="Open findings" summary="Low severity findings are the most common."></cf-bar-chart>',
    inner: { menu: { items: ACTIONS }, findings: { data: FINDINGS } },
  },
  {
    name: 'Heading only',
    tag: 'cf-chart-layout',
    settings: { eyebrow: 'Last 8 days', heading: 'Signed-in sessions' },
    html: '<cf-bar-chart data-inner="sessions" label="Signed-in sessions" category-label="Day" value-label="Sessions" size="sm" color="2" summary="Sessions drop on weekends."></cf-bar-chart>',
    inner: { sessions: { data: SESSIONS } },
  },
];
