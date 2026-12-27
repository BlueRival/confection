import type { Sample } from '../../../../spec-support/sample.ts';

const WAVE = [0, 38, -22, 61, 14, -47, 29, -8, 52, -31, 17, 44, -19, 6];
const day = (n: number): string => `2026-10-${String(n).padStart(2, '0')}`;
const SERVICES = [
  { key: 'compute', label: 'Compute' },
  { key: 'analytics', label: 'Analytics' },
  { key: 'storage', label: 'Storage' },
  { key: 'network', label: 'Networking' },
];
const SPEND = Array.from({ length: 30 }, (_, i) => ({
  date: day(i + 1),
  values: {
    compute: Math.round(980 + 7 * i + (WAVE.at(i % WAVE.length) ?? 0)),
    analytics: Math.round(360 + 5 * i + (WAVE.at((i + 9) % WAVE.length) ?? 0) / 2),
    storage: Math.round(340 + 2 * i + (WAVE.at((i + 4) % WAVE.length) ?? 0) / 3),
    network: Math.round(190 + (WAVE.at((i + 7) % WAVE.length) ?? 0) / 4),
  },
}));
// October 17, 2026 is a Saturday, so the first two days of each week of this data are the weekend.
const SESSIONS = Array.from({ length: 14 }, (_, i) => ({
  date: day(i + 17),
  values: {
    desktop: Math.round(3300 + (WAVE.at(i % WAVE.length) ?? 0) * 8 - (i % 7 < 2 ? 1700 : 0)),
    phone: Math.round(1500 + (WAVE.at((i + 3) % WAVE.length) ?? 0) * 4 - (i % 7 < 2 ? 600 : 0)),
    tablet: Math.round(380 + (WAVE.at((i + 6) % WAVE.length) ?? 0) * 2),
  },
}));
const GAP = Array.from({ length: 12 }, (_, i) => ({
  date: day(i + 1),
  values: { compute: 1000 + 12 * i, analytics: i === 5 ? null : 380 + 6 * i, storage: 340 + 2 * i },
}));

export const samples: readonly Sample[] = [
  {
    name: 'Daily spend by service',
    tag: 'cf-stacked-area-chart',
    settings: {
      label: 'Daily spend by service, October 2026',
      format: 'currency',
      series: SERVICES,
      data: SPEND,
      summary: 'Compute is the largest service every day and total spend rises through October.',
    },
    html: '',
  },
  {
    name: 'Sessions by device, small',
    tag: 'cf-stacked-area-chart',
    settings: {
      label: 'Signed-in sessions by device, last 14 days',
      format: 'number',
      size: 'sm',
      series: [
        { key: 'desktop', label: 'Desktop' },
        { key: 'phone', label: 'Phone' },
        { key: 'tablet', label: 'Tablet' },
      ],
      data: SESSIONS,
      annotations: [{ date: day(24), text: 'Weekend' }],
      summary: 'Sessions drop on weekends, most of all on desktop.',
    },
    html: '',
  },
  {
    name: 'With a missing value, large',
    tag: 'cf-stacked-area-chart',
    settings: {
      label: 'Daily spend by service, October 2026',
      format: 'currency',
      size: 'lg',
      series: SERVICES.slice(0, 3),
      data: GAP,
      reference: { value: 2200, label: 'Daily budget' },
      summary: 'No day passed the daily budget of $2,200. Analytics has no value on October 6.',
    },
    html: '',
  },
];
