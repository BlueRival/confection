import type { Example } from '../../spec-support/sample.ts';

const WAVE = [0, 38, -22, 61, 14, -47, 29, -8, 52, -31, 17, 44, -19, 6];
const day = (n: number): string => `2026-10-${String(n).padStart(2, '0')}`;
const make = (base: number, growth: number, phase: number): number[] =>
  Array.from({ length: 30 }, (_, i) => Math.round(base + growth * i + (WAVE.at((i + phase) % WAVE.length) ?? 0) * 2));
const STOREFRONT = make(2230, 6, 0);
const BOOKING = make(1830, 4, 5);
const RECORDS = make(1620, 9, 9);
const THREE = Array.from({ length: 30 }, (_, i) => ({
  label: day(i + 1),
  values: { storefront: STOREFRONT.at(i) ?? 0, booking: BOOKING.at(i) ?? 0, records: RECORDS.at(i) ?? 0 },
}));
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
const GAP = Array.from({ length: 30 }, (_, i) => ({
  label: day(i + 1),
  values: { storefront: STOREFRONT.at(i) ?? 0, booking: i >= 12 && i <= 14 ? null : (BOOKING.at(i) ?? 0), plan: 2250 + 8 * i },
}));

export const example: Example = {
  title: 'Line charts',
  group: 'Charts',
  description:
    'Lines to show how values change over dates. A `chart` with `type="line"` draws each series as a line. A series with `plan` is a dashed line, a missing value leaves a gap, and more than four lines each get a small chart of their own on one scale.',
  samples: [
    {
      name: 'Three series with a budget line',
      tag: 'cf-chart',
      settings: {
        type: 'line',
        label: 'Daily spend, October 2026',
        format: 'currency',
        series: [
          { key: 'storefront', label: 'Storefront' },
          { key: 'booking', label: 'Booking' },
          { key: 'records', label: 'Records team' },
        ],
        data: THREE,
        references: [{ value: 2600, label: 'Daily budget' }],
        summary: 'Storefront spends the most each day and stays under the $2,600 daily budget.',
      },
      html: '',
    },
    {
      name: 'Six series, each in a small chart of its own',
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
      name: 'A gap in the data, a plan, and a note, large',
      tag: 'cf-chart',
      settings: {
        type: 'line',
        label: 'Daily spend, October 2026',
        format: 'currency',
        size: 'lg',
        series: [
          { key: 'storefront', label: 'Storefront' },
          { key: 'booking', label: 'Booking', color: 3 },
          { key: 'plan', label: 'Storefront plan', plan: true },
        ],
        data: GAP,
        annotations: [{ at: day(12), series: 'booking', text: 'Booking was closed' }],
        summary: 'Booking has no data from October 13 to 15. Storefront stays near its plan.',
      },
      html: '',
    },
  ],
};
