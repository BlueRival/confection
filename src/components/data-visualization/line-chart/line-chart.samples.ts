import type { Sample } from '../../../../spec-support/sample.ts';

const WAVE = [0, 38, -22, 61, 14, -47, 29, -8, 52, -31, 17, 44, -19, 6];
const day = (n: number): string => `2026-10-${String(n).padStart(2, '0')}`;
const make = (base: number, growth: number, phase: number): number[] =>
  Array.from({ length: 30 }, (_, i) => Math.round(base + growth * i + (WAVE.at((i + phase) % WAVE.length) ?? 0) * 2));
const STOREFRONT = make(2230, 6, 0);
const BOOKING = make(1830, 4, 5);
const RECORDS = make(1620, 9, 9);
const THREE = Array.from({ length: 30 }, (_, i) => ({
  date: day(i + 1),
  values: { storefront: STOREFRONT.at(i) ?? 0, booking: BOOKING.at(i) ?? 0, records: RECORDS.at(i) ?? 0 },
}));
const ONE = Array.from({ length: 30 }, (_, i) => ({ date: day(i + 1), values: { storefront: STOREFRONT.at(i) ?? 0 } }));
const GAP = Array.from({ length: 30 }, (_, i) => ({
  date: day(i + 1),
  values: { storefront: STOREFRONT.at(i) ?? 0, booking: i >= 12 && i <= 14 ? null : (BOOKING.at(i) ?? 0) },
}));

export const samples: readonly Sample[] = [
  {
    name: 'Three projects with a budget line',
    tag: 'cf-line-chart',
    settings: {
      label: 'Daily spend, October 2026',
      format: 'currency',
      series: [
        { key: 'storefront', label: 'Storefront' },
        { key: 'booking', label: 'Booking' },
        { key: 'records', label: 'Records team' },
      ],
      data: THREE,
      reference: { value: 2600, label: 'Daily budget' },
      summary: 'Storefront spends the most each day and stays under the $2,600 daily budget.',
    },
    html: '',
  },
  {
    name: 'One project as an area, large',
    tag: 'cf-line-chart',
    settings: {
      label: 'Daily spend, October 2026',
      format: 'currency',
      size: 'lg',
      area: true,
      series: [{ key: 'storefront', label: 'Storefront' }],
      data: ONE,
      summary: 'Storefront spend rose slowly through October.',
    },
    html: '',
  },
  {
    name: 'With a gap in the data, small',
    tag: 'cf-line-chart',
    settings: {
      label: 'Daily spend, October 2026',
      format: 'currency',
      size: 'sm',
      series: [
        { key: 'storefront', label: 'Storefront' },
        { key: 'booking', label: 'Booking', slot: 3 },
      ],
      data: GAP,
      annotations: [{ date: day(10), series: 'booking', text: 'Booking was closed' }],
      summary: 'Booking has no data from October 13 to 15.',
    },
    html: '',
  },
];
